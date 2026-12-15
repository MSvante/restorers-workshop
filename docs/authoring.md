# Writing a chapter

The game has 7 chapters. Each chapter has 5 stages (places), and each stage has 10 pictures:
nine that are open from the start, and a finale that opens when the picture hiding the stage's
key is restored (which picture that is, is picked at random per game). The finale of a stage
opens the next stage; the finale of a chapter's fifth stage opens the next chapter.

Each chapter lives in its own file, `js/chapters/chN.js`, with its pictures in `pictures/cN/`
and its map photos in `pictures/maps/`. The story is in `docs/story-bible.md`.

## The format

```js
// Chapter 5: America. See docs/authoring.md and docs/story-bible.md.
Story.chapter({
  n: 5, name: 'America',
  stages: [
    {
      name: 'San Francisco',               // shown on the stage tab once the stage is open
      map: 'c5-1-sanfrancisco.jpg',        // a file in pictures/maps/, or 'workshop' (the drawn one)
      keyText: 'Found behind this picture: ... The last picture here can be restored now.',
      spots: { goldengate: [120, 300] },   // optional: place spots by hand, in a 1000 x 600 map
      puzzles: [
        {
          id: 'goldengate',                 // unique in the whole game: lowercase, digits, dashes
          title: 'The Golden Gate',         // hidden until restored
          tag: 'Thomas Hill, 1880',         // artist and date (see the bible for "After ...")
          file: 'c5/goldengate',            // pictures/c5/goldengate.jpg
          type: 'swap',                     // see the types below
          memory: '...'                     // the story text shown when it is restored
        },
        // ... eight more ...
        {
          id: 'mission', title: '...', tag: '...', file: 'c5/mission',
          finale: true, chain: ['jigsaw', 'rings'],   // stages, played in this order
          memory: '...'
          // reward: 'fragment' on the finale of the chapter's fifth stage only
        }
      ]
    }
    // ... four more stages
  ]
});
```

That is all a puzzle needs. Its size, par time and instructions are worked out from how far
into the game it is (`js/content.js`, `GEN`), so later chapters are harder by themselves.

Optional fields on a puzzle:

| Field | Meaning |
|---|---|
| `cx`, `cy` | Where a square crop sits (0 = left/top, 1 = right/bottom; default 0.5). Used by `rings` and by any finale whose chain has `rings`. Set it so the square holds the interesting part. |
| `outline` | `seven` only, and required: the thing cut out of the picture, as `[[x, y], ...]` corners in shares of the picture's width and height (0 to 1). The hole covers every triangle that is at least a quarter inside it. |
| `level` | Make one puzzle harder or easier: `+1` is a stage further on, `-1` a stage back. |
| `how`, `par`, `cfg` | Override the generated instructions, par time (seconds) or puzzle settings. Rarely needed. |

## Puzzle types

| type | Name in game | Good pictures |
|---|---|---|
| `swap` | Mosaic Drift | Anything with clear structure. |
| `jigsaw` | Palimpsest | Anything; avoid big plain areas (sky, wall) unless you want it hard. |
| `rings` | Clockwork Halo | Uses a square crop: needs an interesting middle. Set `cy`/`cx`. |
| `loom` | The Loom | Strong shapes and colours; it is the hardest type, one per stage at most. |
| `lens` | Looking Glass | Pictures where mirrored or flipped squares look clearly wrong (people, buildings, text). |
| `trays` | Five Trays | Colourful, busy pictures. |
| `seven` | Seven | Pictures with one clear object (a boat, a vase, a person, a house, a mountain top). Needs `outline`. |

A finale `chain` has 2 types (stages 1 to 4 of a chapter) or 3 (stage 5). Every type after the
first must be `swap`, `rings`, `loom` or `lens` (they can be photographed scrambled, which is
what the stage before rebuilds). `seven` cannot be in a chain. If the chain has `rings`, the
whole finale uses the square crop.

Mix per stage (nine ordinary pictures): about 2 swap, 2 jigsaw, 1 rings, 1 loom, 1 lens,
1 trays, 1 seven. Every stage should use at least five types. Chapter 1 brings the types in
slowly (see the bible).

## Pictures

- Public domain only, preferably from museum open-access collections. Fetch with
  `python3 tools/fetch.py SOURCE pictures/cN/<id>.jpg`. Sources: `aic:<id>` (Art Institute of
  Chicago), `met:<id>` (The Met), `cma:<id>` (Cleveland Museum of Art), `commons:File:...`
  (Wikimedia Commons; check that the printed licence is public domain). The tool refuses
  works that are not public domain, scales them and prints a table row for the sources file.
- Search: AIC `https://api.artic.edu/api/v1/artworks/search?q=...&query[term][is_public_domain]=true&fields=id,title,artist_title,date_display,image_id&limit=50`;
  Met `https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&isPublicDomain=true&q=...`;
  Cleveland `https://openaccess-api.clevelandart.org/api/artworks/?q=...&cc0=1&has_image=1&limit=50`.
  Be gentle with the APIs: no more than about one request a second.
- Look at every picture before using it (open the .jpg). Good: colourful, detailed, sharp,
  clearly about the place, varied between pictures. Not: sketches, faded or damaged
  photographs, near-monochrome prints (a few strong ones are fine), very dark pictures,
  pictures wider than 2:1 or taller than 1:2, nudity, violence.
- No paintings by Danish painters in the new stages.
- Keep a sources file, `pictures/cN/SOURCES.md`, with one table row per picture and per map
  (the row `tools/fetch.py` prints).

## Maps

One per stage: a real photograph of the place (historic photographs such as the Photochrom
prints in the Library of Congress are ideal), landscape, at least 1400 px wide. Fetch with
`python3 tools/fetch.py SOURCE pictures/maps/cN-S-<place>.jpg --long 1800`. The map is shown
1000 x 600, cropped to fill. The spots go in three rows (top, middle, bottom) unless you place
them with `spots`; place them by hand if the automatic places cover something important.

The board also pins a postcard of each place: a 480 x 320 crop of the same map photograph in
`assets/thumbs/` with the same file name, for example
`python3 -c "from PIL import Image, ImageOps; ImageOps.fit(Image.open('pictures/maps/c5-1-sanfrancisco.jpg'), (480, 320)).save('assets/thumbs/c5-1-sanfrancisco.jpg', quality=82)"`.

## Checking your work

1. `node tools/check.mjs N` checks chapter N: ten pictures per stage, files present, finales,
   outlines, sizes. It must print `No errors.`
2. The game runs at `http://localhost:5000/`. In dev mode every stage is open:
   `http://localhost:5000/?dev&stage=5-2` shows a map, `http://localhost:5000/?dev&play=<id>`
   opens a puzzle.
3. `node tools/shot.mjs <out dir> <url> [url ...]` saves screenshots and prints page errors.
   Look at every `seven` puzzle this way: the black hole must cover the whole object, and not
   much else. Look at every map with its spots, and at every `rings` puzzle's square crop.
