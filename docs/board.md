# The board

**Idea.** You are piecing Agnes's route together on the wall of her workshop. The hub is a cork
wall. Each chapter is a sheet pinned to it: a pencil drawing of her house for chapter 1, and old
hand-tinted maps for the rest (the North, France, Japan, America, Italy, the way home). Every place
you have reached is a postcard pinned near its spot on the map, or a snapshot for the rooms of the
house. One red string runs from pin to pin, in the order you travelled, down the whole wall and
across the cork between sheets. Where a chapter changes, the ticket that took you there rides on the
string (railway ticket north, claim ticket, shipping label to Yokohama, steamers to San Francisco
and Naples, the night train over the Alps). There are no tabs: you get from place to place along
the string.

## What the player sees

1. **First load.** The cork wall with an empty pencil sketch of the house and an empty "scraps"
   sheet in the corner. Over it, Agnes's letter ("A letter, with a key in it"). *Open the workshop*.
2. **The first arrival.** A brass letterbox slides down at the top of the screen. A snapshot of the
   workshop drops out of it, flutters across, and lands on the house drawing. A red pin pushes in.
   A note: "Pinned up: the workshop. Tap it to go in." The next room is already pencilled in as a
   dashed circle with a question mark, joined to the pin by a dashed pencil line. That is "where
   next".
3. **Going in.** Tapping a postcard zooms it up into the place: the place's photograph, large and
   white-bordered, with its ten pictures pinned on it as small prints (a sealed envelope with a wax
   seal for the locked finale, a dashed gold outline for the timed one). Above it are the place's
   name and chapter. To move on you go back to the board and follow the string. Each unrestored
   print shows the drawn mark of its kind of puzzle (`js/icons.js`; a finale shows one mark per
   stage), and the drawer lists the kinds met so far. When a key is found, the wax seal on the
   last print cracks in two and falls away with its envelope (`?dev&stage=3-2&unseal`). Below are her notebook, on lined paper, and a note pinned beside it with what was found
   here (the key text) and the day you arrived.
4. **Playing.** The puzzle screen is the shared runner on a dark bench. Its title shows where you
   are ("Paris · Looking Glass") and the back button says "‹ Paris". Story cards are the back of the
   picture, on paper, with the rewards pencilled in red.
5. **Arriving at a new place.** When a finale opens the next place, the card's button reads *Pin it
   up and travel on*. The photograph shrinks back onto its postcard and the wall scrolls down to
   where you are going. For a new chapter, its map sheet drops onto the cork. Then the letterbox
   opens, the new postcard comes through it and is pinned, and the red string pulls out from the last
   pin to the new one, with the ticket clipped onto it, and then you go straight into the new place. Going back to an
   earlier place (to replay pictures for hints or free puzzles) is only done from the board. The postcard carries a stamp for its country
   (10 ØRE, 25 C, 3 SEN, 2 CENTS...) and a postmark with the place name and **the real date you got
   there**. Over time the wall becomes a record of your own journey.
6. **On the wall over time.** Each postcard shows ten little squares for its pictures. A finished
   place gets a red RESTORED stamp. A small brass key hangs from a postcard once its key is found.
   "You are here" hangs under the place you were last in, and the top rail always offers *Go to
   ‹place›*. The scraps of canvas (pieces of Cassatt's *Mother About to Wash Her Sleepy Child*,
   the last painting) collect in the corner, each torn to fit its real place. They lie a little
   askew until all seven are in, then sit flush.

7. **Clues can be read again.** The brass key hanging from a postcard's pin opens the key's note
   and the picture it was found behind. A ticket on the string opens the story text it came with.
   The scraps sheet (or the scraps count on the top rail) opens the scraps large, each with where
   it was found and its text.
8. **The seventh scrap.** When the last finale is restored, the scraps come together on the bench.
   The seventh drops in from above, all seven slide flush, the torn edges fade, and a gilt frame
   goes round them. The places they came from are listed in order (the cellar → London → Brittany
   → the Kiso road → New York → Venice → Home). Then a last red string is drawn from Home back up
   the edge of the wall to the workshop snapshot where it all began, and the wall scrolls up
   following it. From then on the corner shows the whole painting, framed.

**The string** is pinned, not just stretched. Inside a sheet it winds round small brass pins to
stay off the postcards: no stretch crosses a postcard, and a string leaving a pin downwards goes
first to the card's corner. Between chapters it leaves the map by its foot or over the free cork
margin, and comes into the next sheet from its head, its free side, or round underneath it,
whichever lays the least string on the maps. The ticket rides on the longest stretch of cork.

**On a phone** the wall is shown close up: a strip 780 px wide that you drag sideways, with
postcards about 165 px wide. A round brass button at the bottom steps back to *Whole route* (the
wall fitted to the screen) and back again. The choice is remembered on the device. The first
arrival tells you that the wall can be dragged. The corner (scraps and drawer) sits above the
wall; the place photo scrolls sideways inside the place view. `prefers-reduced-motion` drops
every flight, zoom, assembly and string animation, and the wall just updates.

## Files

`index.html`, `style.css`, `js/game.js` (the board, the place view and the puzzle runner),
`js/sheets.js` (map styling and the house drawing), `js/mapdata.js` (generated by
`tools/make-maps.py`), `js/icons.js` (the marks of the puzzle types), `assets/` (cork, paper
grain, postcard crops; see `assets/SOURCES.md`). The save is `restorers-workshop-v1`; dev mode
has its own. Dev parameters besides `?dev&stage=` and `?dev&play=`: `?dev&upto=3-2` builds a
game that has travelled as far as 3-2 (fresh on every load, good for screenshots), `&arrive=3-2`
replays an arrival, `&unseal` (with `stage=`) breaks the seal of that place, and `?dev&whole`
plays the seventh-scrap moment. `tools/drive.mjs` is a small headless-Chrome driver (steps
`wait:ms`, `shot:name`, `js:code`); `tools/flow-test.js` plays a place through with free puzzles.

## What I would do next

- Pinch-zoom on the phone wall instead of the two fixed zoom levels.
- A smarter router for the string inside a sheet. Today it detours round one postcard at a
  time, which sometimes leaves a zig-zag of two or three pins (France, where the route doubles
  back, is the busiest).
- Sound: the letterbox flap, the pin, the string pulled taut.
- On the very first visit, let the house sheet be drawn in pencil as you watch, before the first
  snapshot arrives.
