#!/usr/bin/env python3
"""Download one public-domain picture, scale it, and print its credit line.

  python3 tools/fetch.py SOURCE OUT.jpg [--long 1000]

SOURCE is one of
  aic:<id>               Art Institute of Chicago (artic.edu/artworks/<id>), public domain only
  met:<objectID>         The Met Open Access (metmuseum.org/art/collection/search/<id>), public domain only
  cma:<id>               Cleveland Museum of Art Open Access, CC0 only
  commons:<File title>   Wikimedia Commons, e.g. "commons:File:Foo.jpg" (licence is printed; check it)
  url:<https://...>      any direct image link (you must check the licence yourself)

The picture is scaled so its long side is at most --long pixels (default 1000) and saved as
a JPEG of about 150-350 kB. The last line printed is a Markdown table row for the SOURCES file:
| file | work | artist | date | source |
Exit code 2 when the work is not public domain / CC0 (nothing is saved).
"""
import io, json, sys, time, urllib.parse, urllib.request
from PIL import Image

UA = 'RestorersWorkshop/1.0 (open-source browser puzzle game; asset fetcher)'

def get(url, tries=6):
    delay = 2
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'AIC-User-Agent': UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and i < tries - 1:
                time.sleep(delay); delay *= 2; continue
            raise
        except (urllib.error.URLError, TimeoutError):
            if i < tries - 1: time.sleep(delay); delay *= 2; continue
            raise

def js(url): return json.loads(get(url))

def aic(i):
    d = js(f'https://api.artic.edu/api/v1/artworks/{i}?fields=id,title,artist_title,artist_display,date_display,image_id,is_public_domain')['data']
    if not d.get('is_public_domain'): fail(f'aic:{i} is not public domain')
    if not d.get('image_id'): fail(f'aic:{i} has no image')
    img = get(f"https://www.artic.edu/iiif/2/{d['image_id']}/full/843,/0/default.jpg")
    return img, d['title'], d.get('artist_title') or d.get('artist_display', '').split('\n')[0], d.get('date_display', ''), f'AIC {i}, public domain'

def met(i):
    d = js(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{i}')
    if not d.get('isPublicDomain'): fail(f'met:{i} is not public domain')
    url = d.get('primaryImage') or d.get('primaryImageSmall')
    if not url: fail(f'met:{i} has no image')
    return get(url), d['title'], d.get('artistDisplayName') or d.get('culture') or 'Unknown', d.get('objectDate', ''), f'The Met {i}, CC0'

def cma(i):
    d = js(f'https://openaccess-api.clevelandart.org/api/artworks/{i}')['data']
    if d.get('share_license_status') != 'CC0': fail(f'cma:{i} is not CC0')
    im = (d.get('images') or {})
    url = (im.get('print') or im.get('web') or {}).get('url')
    if not url: fail(f'cma:{i} has no image')
    who = ', '.join(c.get('description', '').split(' (')[0] for c in d.get('creators') or []) or d.get('culture', [''])[0] if isinstance(d.get('culture'), list) else ''
    return get(url), d['title'], who or 'Unknown', d.get('creation_date', ''), f'Cleveland Museum of Art {i}, CC0'

def commons(title):
    if not title.startswith('File:'): title = 'File:' + title
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 1280})
    pages = js('https://commons.wikimedia.org/w/api.php?' + q)['query']['pages']
    page = next(iter(pages.values()))
    if 'imageinfo' not in page: fail(f'commons: no such file {title}')
    ii = page['imageinfo'][0]; md = ii.get('extmetadata', {})
    v = lambda k: (md.get(k, {}).get('value') or '').replace('\n', ' ')
    import re
    strip = lambda s: re.sub('<[^>]+>', '', s).strip()
    lic = strip(v('LicenseShortName'))
    print('Commons licence:', lic, file=sys.stderr)
    return get(ii.get('thumburl') or ii['url']), strip(v('ObjectName')) or title[5:], strip(v('Artist')) or 'Unknown', strip(v('DateTimeOriginal')), f'Wikimedia Commons "{title}", {lic}'

def url(u): return get(u), '', '', '', u

def fail(msg):
    print(msg, file=sys.stderr); sys.exit(2)

def main():
    args = sys.argv[1:]
    if len(args) < 2 or args[0] in ('-h', '--help'): print(__doc__); sys.exit(1)
    src, out = args[0], args[1]
    long = int(args[args.index('--long') + 1]) if '--long' in args else 1000
    kind, _, ref = src.partition(':')
    fn = {'aic': aic, 'met': met, 'cma': cma, 'commons': commons, 'url': url}.get(kind)
    if not fn: fail('unknown source ' + src)
    data, title, artist, date, credit = fn(ref)
    im = Image.open(io.BytesIO(data)).convert('RGB')
    im.thumbnail((long, long), Image.LANCZOS)
    import os
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    q = 86
    while True:
        buf = io.BytesIO(); im.save(buf, 'JPEG', quality=q, optimize=True, progressive=True)
        if buf.tell() < 380000 or q <= 70: break
        q -= 4
    open(out, 'wb').write(buf.getvalue())
    print(f'saved {out}: {im.width}x{im.height}, {buf.tell() // 1000} kB', file=sys.stderr)
    print(f'| {os.path.basename(out)} | {title} | {artist} | {date} | {credit} |')

if __name__ == '__main__':
    main()
