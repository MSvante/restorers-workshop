#!/usr/bin/env python3
"""Build js/mapdata.js: one old-style map sheet per chapter (2 to 7),
projected and clipped from Natural Earth (public domain, naturalearthdata.com).

  python3 tools/make-maps.py NE_DIR

NE_DIR holds these files from github.com/nvkelso/natural-earth-vector/tree/master/geojson:
  ne_10m_land, ne_10m_lakes, ne_10m_rivers_lake_centerlines,
  ne_10m_admin_0_boundary_lines_land, ne_50m_admin_0_countries,
  ne_50m_admin_1_states_provinces_lakes   (all .geojson)

Each sheet is a plain equirectangular projection scaled by cos(middle latitude), 1000 units
wide. The game places postcards with the same numbers (lon0, lat1, kx, k in the output).
"""
import json, math, os, sys

NE = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'mapdata.js')

# chapter: (west, east, south, north)
SHEETS = {
    2: (-4.0, 23.0, 49.4, 62.6),
    3: (-6.0, 10.0, 42.0, 51.6),
    4: (134.2, 141.4, 33.2, 37.6),
    5: (-127.0, -64.0, 23.0, 53.0),
    6: (6.0, 19.5, 38.0, 47.4),
    7: (6.5, 20.0, 45.3, 57.8),
}
W = 1000
MARGIN = 40


def load(name):
    with open(os.path.join(NE, name + '.geojson')) as f:
        return json.load(f)['features']


def rings_of(geom):
    if geom is None: return []
    if geom['type'] == 'Polygon': return geom['coordinates']
    if geom['type'] == 'MultiPolygon': return [r for poly in geom['coordinates'] for r in poly]
    return []


def lines_of(geom):
    if geom is None: return []
    if geom['type'] == 'LineString': return [geom['coordinates']]
    if geom['type'] == 'MultiLineString': return geom['coordinates']
    return []


def clip_poly(pts, x0, y0, x1, y1):
    def clip(pts, inside, inter):
        out = []
        if not pts: return out
        prev = pts[-1]
        for p in pts:
            if inside(p):
                if not inside(prev): out.append(inter(prev, p))
                out.append(p)
            elif inside(prev):
                out.append(inter(prev, p))
            prev = p
        return out

    def ix(a, b, x):
        t = (x - a[0]) / (b[0] - a[0]); return (x, a[1] + t * (b[1] - a[1]))

    def iy(a, b, y):
        t = (y - a[1]) / (b[1] - a[1]); return (a[0] + t * (b[0] - a[0]), y)

    pts = clip(pts, lambda p: p[0] >= x0, lambda a, b: ix(a, b, x0))
    pts = clip(pts, lambda p: p[0] <= x1, lambda a, b: ix(a, b, x1))
    pts = clip(pts, lambda p: p[1] >= y0, lambda a, b: iy(a, b, y0))
    pts = clip(pts, lambda p: p[1] <= y1, lambda a, b: iy(a, b, y1))
    return pts


def clip_line(pts, x0, y0, x1, y1):
    """Split a polyline into the runs that lie inside the rectangle (points outside dropped)."""
    runs, cur = [], []
    for p in pts:
        if x0 <= p[0] <= x1 and y0 <= p[1] <= y1:
            cur.append(p)
        else:
            if len(cur) > 1: runs.append(cur)
            cur = []
    if len(cur) > 1: runs.append(cur)
    return runs


def dp(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]; bx, by = pts[b]
        dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy)
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L if L > 1e-6 else math.hypot(px - ax, py - ay)
            if d > best: best, bi = d, i
        if best > tol:
            keep[bi] = True; stack.append((a, bi)); stack.append((bi, b))
    return [p for p, k in zip(pts, keep) if k]


def area(pts):
    s = 0
    for i in range(len(pts)):
        x0, y0 = pts[i - 1]; x1, y1 = pts[i]
        s += x0 * y1 - x1 * y0
    return abs(s) / 2


def fmt(pts, close):
    s = 'M' + ' '.join('%d %d' % (round(x), round(y)) for x, y in pts[:1])
    prev = (round(pts[0][0]), round(pts[0][1]))
    for x, y in pts[1:]:
        q = (round(x), round(y))
        if q == prev: continue
        s += 'l%d %d' % (q[0] - prev[0], q[1] - prev[1])
        prev = q
    return s + ('z' if close else '')


land = load('ne_10m_land')
lakes = load('ne_10m_lakes')
rivers = load('ne_10m_rivers_lake_centerlines')
borders = load('ne_10m_admin_0_boundary_lines_land')
countries = load('ne_50m_admin_0_countries')
states = [f for f in load('ne_50m_admin_1_states_provinces_lakes') if f['properties'].get('adm0_a3') == 'USA']

out = {}
for ch, (lon0, lon1, lat0, lat1) in SHEETS.items():
    latc = (lat0 + lat1) / 2
    kx = W / (lon1 - lon0)
    k = kx / math.cos(math.radians(latc))
    H = round((lat1 - lat0) * k)
    cx0, cy0, cx1, cy1 = -MARGIN, -MARGIN, W + MARGIN, H + MARGIN
    ext = 2.0  # degrees beyond the sheet that are still read in

    def proj(c):
        return ((c[0] - lon0) * kx, (lat1 - c[1]) * k)

    def near(ring):
        xs = [c[0] for c in ring]; ys = [c[1] for c in ring]
        return not (max(xs) < lon0 - ext or min(xs) > lon1 + ext or max(ys) < lat0 - ext or min(ys) > lat1 + ext)

    def polys(features, tol, minarea, filt=lambda p: True):
        res = []
        for f in features:
            if not filt(f['properties']): continue
            for ring in rings_of(f['geometry']):
                if not near(ring): continue
                pts = clip_poly([proj(c) for c in ring], cx0, cy0, cx1, cy1)
                if len(pts) < 3: continue
                pts = dp(pts + [pts[0]], tol)[:-1]
                if len(pts) < 3 or area(pts) < minarea: continue
                res.append(fmt(pts, True))
        return ''.join(res)

    def lines(features, tol, filt=lambda p: True):
        res = []
        for f in features:
            if not filt(f['properties']): continue
            for line in lines_of(f['geometry']):
                if not near(line): continue
                for run in clip_line([proj(c) for c in line], cx0, cy0, cx1, cy1):
                    run = dp(run, tol)
                    if len(run) > 1: res.append(fmt(run, False))
        return ''.join(res)

    sheet = {
        'w': W, 'h': H, 'lon0': lon0, 'lat1': lat1, 'kx': round(kx, 4), 'k': round(k, 4),
        'land': polys(land, 0.6, 3),
        'lakes': polys(lakes, 0.6, 12, lambda p: (p.get('scalerank') or 9) <= 4),
        'rivers': lines(rivers, 0.8, lambda p: p.get('featurecla') == 'River' and (p.get('scalerank') or 9) <= 6),
        'borders': lines(borders, 0.8),
    }
    regions = []
    tinted = states if ch == 5 else countries
    for f in tinted:
        p = f['properties']
        color = p.get('MAPCOLOR7') or 1
        if ch == 5: color = [2, 5, 3, 6, 1, 4, 7][sum(map(ord, p.get('name', ''))) % 7]
        d = polys([f], 1.0, 30)
        if d: regions.append({'c': int(color), 'd': d})
    if ch == 5:
        # Canada and Mexico around the states
        for f in countries:
            if f['properties'].get('ADM0_A3') in ('CAN', 'MEX'):
                d = polys([f], 1.0, 30)
                if d: regions.append({'c': int(f['properties']['MAPCOLOR7']), 'd': d})
    sheet['regions'] = regions
    out[ch] = sheet
    print(ch, 'h', H, 'bytes', sum(len(v) for v in sheet.values() if isinstance(v, str)) + sum(len(r['d']) for r in regions), file=sys.stderr)

with open(OUT, 'w') as f:
    f.write('// Generated by tools/make-maps.py from Natural Earth (public domain). Do not edit.\n')
    f.write('window.PinMaps = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print('wrote', OUT, os.path.getsize(OUT), file=sys.stderr)
