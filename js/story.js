// Story and puzzle data. Everything tunable about difficulty lives in `cfg`:
//   swap:   cols, rows, uneven (stretched tiles), rotate (tiles upside down)
//   rings:  rings, sectors, moves (length of the scramble; more = harder)
//   jigsaw: cols, rows, overlap, spin (upside-down pieces)
//   swap on an even grid: tiles of plain dark background are interchangeable
//   loom:   cols, rows, moves (how many pushes scrambled it; more = harder)
//   lens:   cols, rows, kinds (how many lenses are in play, 3 or 4), stack (1 or 2 per square),
//           labels (each square says which lenses lie on it; for the first one only)
// A stage with `feeds: true` rebuilds the scrambled start of the stage after it, not the
// finished picture. `cover` names the picture shown once restored, if not the last stage's.
// par: the time to beat, in seconds. It only counts on the one picture per chapter that the
// game marks with a clock (picked at random each game); beating it wins free-puzzle tokens.
// crop: [x, y, w, h] on a stage, as shares of the picture: the puzzle is only that detail of it.
// scene: a picture name from art.js. The paintings are real; the story around them is invented.
(function () {
  'use strict';

  window.Story = {
    title: "The Restorer's Workshop",
    intro: [
      'Agnes restored pictures for fifty years in the workshop behind her house. To learn a painter\'s hand she copied the masters, stroke for stroke. Three weeks ago she locked the door, posted the key to you, and has not been seen since.',
      'Her unfinished work hangs under dust sheets, and one cabinet is locked. Finish her work, picture by picture, and see what she left for you to find.'
    ],
    // Titles, tags and chapter names are hidden in the game until earned; keep `how` texts free of spoilers.
    // Shown when the picture hiding the chapter's key is restored. Which picture that is
    // changes every game, so the text must not depend on the picture. The key opens the
    // chapter's finale (the puzzle marked `finale: true`); the finale opens the next chapter.
    keys: {
      1: 'Found behind this picture: a small brass key. It fits the locked cabinet in the workshop. The last picture can be restored now.',
      2: 'Found rolled inside this canvas: a claim ticket for a crate left at the harbour office. The last picture can be restored now.',
      3: 'Pinned behind this canvas: the key to a studio under the roofs in the rue Lepic. The last picture can be restored now.',
      4: 'Folded behind this print: a visitor\'s pass to a restorer\'s storeroom in Ueno. The last picture can be restored now.'
    },
    chapters: { 1: 'Chapter 1: The workshop', 2: 'Chapter 2: Skagen', 3: 'Chapter 3: Paris', 4: 'Chapter 4: Edo' },
    // Prototypes: puzzle types being tried out. They show only in dev mode (?dev), in a row
    // under the map, and are not part of any chapter.
    //   windows: shapes (the outline of each thing, as [x, y] corners in shares of width and
    //            height; drawn by hand per picture), drift (speed)
    //   trays:   bands, cuts (most pieces per band), overlap
    //   seven:   shape (the hole, a string per row of triangles), at (its top left corner),
    //            side (triangle size), pieces (each lies turned at random; a tap turns it)
    bench: [
      {
        id: 'bench-windows', title: 'Prototype: Wandering Windows', tag: 'Holes shaped like things in the picture', memory: 'Prototype.', par: 300,
        how: 'The picture is in the dark. Each hole is cut to the shape of one thing in it, and they wander. Click a hole to mark it, then click the place it belongs. If you click on the thing it was cut from, it locks there. If not, it jumps to where you clicked and wanders on.',
        stages: [{ type: 'windows', scene: 'bedroom', cfg: { shapes: [[[0.234, 0.000], [0.386, 0.000], [0.389, 0.282], [0.316, 0.292], [0.242, 0.282]], [[0.520, 0.406], [0.555, 0.379], [0.591, 0.397], [0.593, 0.558], [0.560, 0.567], [0.529, 0.533], [0.517, 0.462]], [[0.002, 0.439], [0.047, 0.391], [0.069, 0.442], [0.085, 0.548], [0.152, 0.564], [0.166, 0.609], [0.159, 0.758], [0.142, 0.848], [0.121, 0.758], [0.050, 0.776], [0.036, 0.826], [0.014, 0.758], [0.026, 0.606]], [[0.152, 0.355], [0.302, 0.345], [0.358, 0.391], [0.323, 0.409], [0.323, 0.583], [0.308, 0.583], [0.302, 0.452], [0.223, 0.455], [0.221, 0.609], [0.204, 0.609], [0.196, 0.455], [0.178, 0.553], [0.166, 0.553], [0.166, 0.409]], [[0.617, 0.018], [0.664, 0.000], [0.700, 0.094], [0.656, 0.118]], [[0.425, 0.079], [0.543, 0.079], [0.543, 0.185], [0.425, 0.182]], [[0.097, 0.109], [0.119, 0.106], [0.148, 0.364], [0.125, 0.500], [0.104, 0.455], [0.095, 0.303]]], drift: 0.07, seed: 71 } }]
      },
      {
        id: 'bench-trays', title: 'Prototype: Five Trays', tag: 'Overlapping strips under coloured glass', memory: 'Prototype.', par: 300,
        how: 'The picture is cut into overlapping strips, sorted into five trays under coloured glass. Pick a tray, drag its strips onto the table and fit them together. A strip keeps the colour of its glass until it locks onto another strip. There is no board: build it anywhere.',
        stages: [{ type: 'trays', scene: 'grandejatte', cfg: { bands: 7, cuts: 3, overlap: 0.3, seed: 72 } }]
      },
      {
        id: 'bench-seven', title: 'Prototype: Seven', tag: 'Seven plain pieces fill a hole in the picture', memory: 'Prototype.', par: 300,
        how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
        stages: [{ type: 'seven', scene: 'apples', cfg: { shape: ['..xxx..', '..xxx..', '..xxx..', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx'], at: [0.413, 0], side: 0.0475, pieces: 7, seed: 73 } }]
      },
      {
        id: 'bench-seven-turn', title: 'Prototype: Seven, six-sided hole', tag: 'Seven plain pieces fill a six-sided hole', memory: 'Prototype.', par: 300,
        how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
        stages: [{ type: 'seven', scene: 'wave', cfg: { shape: ['..xxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.', '..xxxxxxx..'], at: [0.07, 0.1], side: 0.1, pieces: 7, seed: 74 } }]
      }
    ],
    puzzles: [
      {
        id: 'wave', chapter: 1, title: 'The Great Wave', tag: 'After Hokusai, 1830-33',
        how: 'Tap two tiles to swap them, or drag one onto another.',
        par: 60,
        stages: [{ type: 'swap', scene: 'wave', cfg: { cols: 4, rows: 3, seed: 7 } }],
        memory: 'Her first copy, made at nineteen, the week she taught you to hold a brush. "A restorer never adds," she said. "She only puts back what was there."'
      },
      {
        id: 'apples', chapter: 1, title: 'The Basket of Apples', tag: 'After Cezanne, c. 1893',
        how: 'Same swapping, but the tiles are different sizes and stretch to fit the slot they sit in.',
        par: 120,
        stages: [{ type: 'swap', scene: 'apples', cfg: { cols: 4, rows: 4, uneven: true, seed: 12 } }],
        memory: 'The table edge does not line up from one side of the cloth to the other. Cezanne did that on purpose, and she copied it faithfully. In the margin of her notes: "When a picture looks wrong, ask who wanted it that way."'
      },
      {
        id: 'grandejatte', chapter: 1, title: 'A Sunday on La Grande Jatte', tag: 'After Seurat, 1884-86',
        how: 'Drag the pieces together. They are uneven and overlap each other. Two pieces lock when they sit right, and from then on they move as one. There is no board: build it anywhere.',
        par: 150,
        stages: [{ type: 'jigsaw', scene: 'grandejatte', cfg: { cols: 4, rows: 3, overlap: 0.3, seed: 3 } }],
        memory: 'Thousands of dots, and she placed every one. On the back, in pencil: "Where it started. A Sunday, a river, and I should have stayed on my own side of it."'
      },
      {
        id: 'paris', chapter: 1, title: 'Paris Street; Rainy Day', tag: 'After Caillebotte, 1877',
        how: 'The picture is cut into rings and sectors around a round middle, and the middle is the empty place. Tap a piece next to the gap to slide it in: along its ring, or across from the ring beside it. Any piece of the inner ring can slide into the middle, and come out again at any side. Get every piece home and the hole ends up in the middle.',
        par: 150,
        stages: [{ type: 'rings', scene: 'paris', cfg: { rings: 2, sectors: 8, moves: 60, seed: 9 } }],
        memory: 'Everyone in this street is looking somewhere else. She once told you that is the best place to hide: a crowd where no one meets your eye. You thought she was talking about painting.'
      },
      {
        id: 'train', chapter: 1, title: 'Arrival of the Normandy Train', tag: 'After Monet, 1877. "Do not send"',
        how: 'Thirty pieces this time.',
        par: 360,
        stages: [{ type: 'jigsaw', scene: 'train', cfg: { cols: 6, rows: 5, overlap: 0.3, seed: 21 } }],
        memory: 'A station full of steam, and a label that says "Do not send." She never refused a job in her life, and she always said she had never left the country. So who ordered a railway station, and why did she keep it?'
      },
      {
        id: 'bedroom', chapter: 1, title: 'The Bedroom', tag: 'After Van Gogh, 1889',
        how: 'The picture is woven from rows and columns. Drag a square sideways to push its whole row, or up or down to push its whole column. What leaves one edge comes back in at the other.',
        par: 180,
        stages: [{ type: 'loom', scene: 'bedroom', cfg: { cols: 4, rows: 3, moves: 4, seed: 61 } }],
        memory: 'A plain room, painted three times by a man who wanted one place that stayed the same. Agnes kept this copy over her own bed. On the back: "Everyone should have one room nobody else has been in."'
      },
      {
        id: 'chariot', chapter: 1, title: 'The Sun Chariot', tag: 'Trundholm, Bronze Age. National Museum of Denmark',
        how: 'Twenty tiles to swap. The plain dark ones are all alike: any of them fits any dark slot.',
        par: 180,
        stages: [{ type: 'swap', scene: 'chariot', cfg: { cols: 5, rows: 4, seed: 63 } }],
        memory: 'Not a painting but her photograph of the Sun Chariot: a bronze horse pulling the sun across the sky, ploughed up from a bog in 1902. Her note: "Three thousand years in the dark and the gold still holds. Some things wait to be found."'
      },
      {
        id: 'portrait', chapter: 1, finale: true, title: 'Self-Portrait', tag: 'After Van Gogh, 1887. From the locked cabinet',
        how: 'Two stages. First swap the stretched tiles, and tap a selected tile again to turn it the right way up. What you rebuild is not the finished picture: it is a disc of scrambled rings, exactly as the second stage finds it. Then slide the ring pieces home, so that the hole ends up in the middle.',
        par: 480,
        stages: [
          { type: 'swap', scene: 'portrait', feeds: true, cfg: { cols: 5, rows: 4, uneven: true, rotate: true, seed: 31 } },
          { type: 'rings', scene: 'portrait', cfg: { rings: 3, sectors: 6, moves: 120, seed: 5 } }
        ],
        memory: 'Locked away: the copy she was working on the morning she left. Tucked behind the stretcher: a letter she did not post and a train ticket north. One scrap of painted canvas is left over. It belongs to none of the pictures in this room. You keep it.',
        reward: 'fragment'
      }
      ,
      // ---- Chapter 2. She took these apart and mixed the pieces: more of them, and upside down.
      {
        id: 'skagen', chapter: 2, title: "Summer Evening on Skagen's Southern Beach", tag: 'After Kroyer, 1893',
        how: 'Swap the tiles. Some are upside down: tap a selected tile again to turn it.',
        par: 180,
        stages: [{ type: 'swap', scene: 'skagen', cfg: { cols: 5, rows: 4, rotate: true, seed: 41 } }],
        memory: 'The ticket north ends at Skagen. The woman who let Agnes a room hands you a roll of canvases: "She said someone would come." On the first, two women walk away along the beach. Agnes wrote on the back: "We walked like this every evening that summer."'
      },
      {
        id: 'blueroom', chapter: 2, title: 'Sunlight in the Blue Room', tag: 'After Anna Ancher, 1891',
        how: 'Push rows sideways and columns up or down. More squares this time, and more pushes went into the tangle.',
        par: 360,
        stages: [{ type: 'loom', scene: 'blueroom', cfg: { cols: 4, rows: 5, moves: 7, seed: 62 } }],
        memory: 'A child sits with her back to you in a blue room full of sun. Agnes\'s note: "I had a room this colour once, and someone small in it." Your mother was an only child. That is what you were always told.'
      },
      {
        id: 'hurra', chapter: 2, title: 'Hip, Hip, Hurrah!', tag: 'After Kroyer, 1888',
        how: 'Three rings of eight pieces around the centre, and one gap. Slide pieces along a ring, across to the next one, or through the middle. The hole must end up in the middle.',
        par: 240,
        stages: [{ type: 'rings', scene: 'hurra', cfg: { rings: 3, sectors: 8, moves: 200, seed: 43 } }],
        memory: 'A garden table, glasses raised. Her note says: "Count the glasses, then count the people. One of us was not toasting." You count twice. She is right.'
      },
      {
        id: 'pynten', chapter: 2, title: 'Will He Round the Point?', tag: 'After Michael Ancher, 1885',
        how: 'Pieces may be upside down. Tap a piece, or a group you have built, to turn it. Pieces lock when they face the same way, so you can build the whole picture upside down if you like.',
        par: 300,
        stages: [{ type: 'jigsaw', scene: 'pynten', cfg: { cols: 5, rows: 5, overlap: 0.3, spin: true, seed: 42 } }],
        memory: 'Fishermen on the shore, all watching a boat you cannot see. "Everyone on that beach knew whether he would make it," she wrote. "Nobody said. That is how this town keeps a secret: by all looking the same way."'
      },
      {
        id: 'dust', chapter: 2, title: 'Dust Motes Dancing in the Sunbeams', tag: 'After Hammershoi, 1900',
        how: 'Thirty pieces, some upside down. Tap a piece or a group to turn it. Work from the light.',
        par: 600,
        stages: [{ type: 'jigsaw', scene: 'dust', cfg: { cols: 5, rows: 6, overlap: 0.3, spin: true, seed: 45 } }],
        memory: 'An empty room, a window, a door with no handle. This is the only copy she signed. Under the signature: "This is what a room looks like after you take one person out of it."'
      },
      {
        id: 'horns', chapter: 2, title: 'The Golden Horns of Gallehus', tag: 'Reconstructions, National Museum of Denmark',
        how: 'Twenty-five tiles, and some are upside down: tap a selected tile again to turn it. The plain dark ones are all alike: any of them fits any dark slot, either way up.',
        par: 360,
        stages: [{ type: 'swap', scene: 'horns', cfg: { cols: 5, rows: 5, rotate: true, seed: 44 } }],
        memory: 'Two horns of solid gold, found a century apart in the same field, stolen in 1802 and melted down for coins. Everything you see is a copy made from drawings. Agnes underlined one line in her notes: "A good copy is the only way some things survive."'
      },
      {
        id: 'cauldron', chapter: 2, title: 'The Gundestrup Cauldron', tag: 'Silver, Iron Age. National Museum of Denmark',
        how: 'Every square has been distorted. Pick a lens below and tap a square to lay it on, tap again to take it off. Mirror swaps left and right. Flip swaps top and bottom. Slide makes the left and right halves trade places. Lift does the same for top and bottom. A square may need two lenses, or none. A square under glass says which lenses lie on it.',
        par: 420,
        stages: [{ type: 'lens', scene: 'cauldron', cfg: { cols: 4, rows: 3, kinds: 4, stack: 2, labels: true, seed: 48 } }],
        memory: 'A silver cauldron taken apart and laid in a bog two thousand years ago, on purpose, plate by plate. Agnes photographed it through her own lenses. Her note: "Someone dismantled this carefully so it could be put together again. That is not the same as hiding it."'
      },
      {
        id: 'bonfire', cover: 'bonfire', chapter: 2, finale: true, title: 'Midsummer Eve Bonfire on Skagen Beach', tag: 'After Kroyer, 1906',
        how: 'Two stages. First slide the ring pieces home, so that the hole ends up in the middle. What you rebuild is still distorted: it is the picture as the second stage finds it. Then lay the lenses to set every square right. This time the squares do not say which lenses lie on them.',
        par: 720,
        stages: [
          { type: 'rings', scene: 'bonfireround', feeds: true, cfg: { rings: 3, sectors: 8, moves: 220, seed: 46 } },
          { type: 'lens', scene: 'bonfireround', cfg: { cols: 4, rows: 4, kinds: 4, stack: 2, seed: 47 } }
        ],
        memory: 'The whole town around a fire. Rolled inside this last canvas is a second scrap. It joins the first along one edge, and together they show part of a hand holding a brush. It is not her hand. Someone else painted the picture these came from.',
        reward: 'fragment'
      },
      // ---- Chapter 3: Paris. The other painter's copies. New: Seven. The finale has three stages.
      {
        id: 'twosisters', chapter: 3, title: "Two Sisters (On the Terrace)", tag: "After Renoir, 1881",
        how: "Thirty-six pieces, some upside down. Tap a piece or a group to turn it. Pieces lock when they face the same way.",
        par: 540,
        stages: [{ type: 'jigsaw', scene: 'twosisters', cfg: { cols: 6, rows: 6, overlap: 0.3, spin: true, seed: 81 } }],
        memory: "The crate from the harbour office was posted in Paris forty years ago and never collected. Eight canvases wrapped in French newspaper, and the brushwork is not hers. On the back of this one: \"For A. The little one already has your hands.\""
      },
      {
        id: 'lilies', chapter: 3, title: "Water Lilies", tag: "After Monet, 1906",
        how: "Lay the lenses to set every square right: Mirror, Flip, Slide and Lift. A square may need two, or none. The squares do not say which lenses lie on them.",
        par: 420,
        stages: [{ type: 'lens', scene: 'lilies', cfg: { cols: 4, rows: 4, kinds: 4, stack: 2, seed: 82 } }],
        memory: "Water with no shore and no sky. A note is tucked into the stretcher, in the same foreign hand: \"You asked where the picture ends. It does not. That was your whole trouble with me.\""
      },
      {
        id: 'wheat', chapter: 3, title: "Stacks of Wheat (End of Summer)", tag: "After Monet, 1890-91",
        how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
        par: 240,
        stages: [{ type: 'seven', scene: 'wheat', cfg: { shape: ['....xxx....', '...xxxxx...', '..xxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx'], at: [0.571, 0.265], side: 0.1165, pieces: 7, seed: 83 } }],
        memory: "Two stacks in the last light. He painted the same field again and again, the note says, \"because you would not sit for me, and the field never refused.\" Agnes kept the letter. She never answered it."
      },
      {
        id: 'millinery', chapter: 3, title: "The Millinery Shop", tag: "After Degas, 1879-86",
        how: "Thirty stretched tiles, and some are upside down: tap a selected tile again to turn it.",
        par: 420,
        stages: [{ type: 'swap', scene: 'millinery', cfg: { cols: 6, rows: 5, uneven: true, rotate: true, seed: 84 } }],
        memory: "A shop full of hats and nobody buying. Pencilled on the frame: \"Rue de la Paix, where she worked the first winter.\" Agnes always said she learned her trade at home. She learned it selling hats in Paris, and painting at night."
      },
      {
        id: 'bath', chapter: 3, title: "The Child's Bath", tag: "After Cassatt, 1893",
        how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
        par: 300,
        stages: [{ type: 'seven', scene: 'bath', cfg: { shape: ['xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx'], at: [0.65, 0.7155], side: 0.0469, pieces: 7, seed: 85 } }],
        memory: "A woman washes a child's feet. You have seen that small dark head before, in a blue room full of sun. In the corner, under the paint, someone has written a name and scraped it out again."
      },
      {
        id: 'rowers', chapter: 3, title: "The Rowers' Lunch", tag: "After Renoir, 1875",
        how: "Three rings of eight around the middle. Slide pieces along a ring, across to the next one, or through the middle. The hole must end up in the middle.",
        par: 420,
        stages: [{ type: 'rings', scene: 'rowers', cfg: { rings: 3, sectors: 8, moves: 260, seed: 86 } }],
        memory: "Lunch by the river, three friends and an empty chair. On the back: \"The Sunday you did not come.\" It is the river from her first copy. She was on the other bank."
      },
      {
        id: 'toilette', chapter: 3, title: "Woman at Her Toilette", tag: "After Morisot, 1875-80",
        how: "Push rows sideways and columns up or down. What leaves one edge comes back in at the other.",
        par: 420,
        stages: [{ type: 'loom', scene: 'toilette', cfg: { cols: 5, rows: 4, moves: 8, seed: 87 } }],
        memory: "A woman seen from behind, pinning up her hair before a mirror that shows nothing. His note: \"You never let me paint your face. So I painted everyone else's and thought of yours.\""
      },
      {
        id: 'moulin', chapter: 3, cover: 'moulin', finale: true, title: "At the Moulin Rouge", tag: "After Toulouse-Lautrec, 1892-95. From the studio in the rue Lepic",
        how: "Three stages. First swap the stretched tiles and turn the ones that are upside down. What you rebuild is a tangle of rows and columns. Push those straight, and you have a disc of scrambled rings. Slide the rings home, so that the hole ends up in the middle.",
        par: 900,
        stages: [
          { type: 'swap', scene: 'moulinround', feeds: true, cfg: { cols: 5, rows: 5, uneven: true, rotate: true, seed: 88 } },
          { type: 'loom', scene: 'moulinround', feeds: true, cfg: { cols: 4, rows: 4, moves: 6, seed: 89 } },
          { type: 'rings', scene: 'moulinround', cfg: { rings: 3, sectors: 8, moves: 200, seed: 90 } }
        ],
        memory: "In the studio under the roofs, still on the easel, the last of his copies: a crowded table at night, and at the edge a face lit green from below. Behind it is a third scrap of canvas. It shows the corner of a striped dress. The woman bathing the child wore that dress.",
        reward: 'fragment'
      },
      // ---- Chapter 4: Edo. Prints the daughter restored. New: Five Trays. The finale has three stages.
      {
        id: 'shower', chapter: 4, title: "Sudden Shower over Shin-Ohashi Bridge", tag: "Hiroshige, 1857",
        how: "The picture is cut into overlapping strips, sorted into five trays under coloured glass. Pick a tray, drag its strips onto the table and fit them together. A strip keeps the colour of its glass until it locks onto another strip. There is no board: build it anywhere.",
        par: 480,
        stages: [{ type: 'trays', scene: 'shower', cfg: { bands: 8, cuts: 3, overlap: 0.3, seed: 91 } }],
        memory: "People run for cover on a bridge in the rain. A stamp on the back reads \"Restored, Ueno\" with last year's date. Beside it, in Agnes's hand: \"She does better work than I ever did.\""
      },
      {
        id: 'plum', chapter: 4, cover: 'plum', title: "Plum Garden at Kameido", tag: "Hiroshige, 1857",
        how: "Three rings of eight around the middle, and a longer tangle than before. The hole must end up in the middle.",
        par: 420,
        stages: [{ type: 'rings', scene: 'plumround', cfg: { rings: 3, sectors: 8, moves: 300, seed: 92 } }],
        memory: "A plum branch so close that it hides the garden behind it. A label in two languages: \"Repaired by M., daughter of a restorer, she tells us.\" Agnes was here. She stood in this storeroom and read the same label."
      },
      {
        id: 'kajikazawa', chapter: 4, title: "Kajikazawa in Kai Province", tag: "Hokusai, c. 1830-33",
        how: "Push rows sideways and columns up or down. Twenty-four squares, and ten pushes went into the tangle.",
        par: 480,
        stages: [{ type: 'loom', scene: 'kajikazawa', cfg: { cols: 6, rows: 4, moves: 10, seed: 93 } }],
        memory: "A fisherman leans out over the sea, holding four lines. Agnes's note: \"He cannot see what he has caught. He only knows the lines are still taut. Forty years I held mine and never pulled.\""
      },
      {
        id: 'kanbara', chapter: 4, title: "Evening Snow at Kanbara", tag: "Hiroshige, c. 1833-34",
        how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
        par: 300,
        stages: [{ type: 'seven', scene: 'kanbara', cfg: { shape: ['xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx'], at: [0.48, 0.411], side: 0.0731, pieces: 7, seed: 94 } }],
        memory: "Three travellers in the snow, and none of them looks at the others. On the back: \"I walked past her door twice. The third time it was snowing and I had run out of reasons.\""
      },
      {
        id: 'ejiri', chapter: 4, title: "Ejiri in Suruga Province", tag: "Hokusai, c. 1830-33",
        how: "Thirty stretched tiles, and some are upside down: tap a selected tile again to turn it.",
        par: 420,
        stages: [{ type: 'swap', scene: 'ejiri', cfg: { cols: 6, rows: 5, uneven: true, rotate: true, seed: 95 } }],
        memory: "A gust tears the papers out of a traveller's hands and sends them over the fields. Agnes: \"Everything I meant to say to her went like that, the moment she opened the door.\""
      },
      {
        id: 'fireworks', chapter: 4, title: "Fireworks at Ryogoku", tag: "Hiroshige, 1858",
        how: "Thirty-five pieces, some upside down, and most of them are night sky. Tap a piece or a group to turn it.",
        par: 600,
        stages: [{ type: 'jigsaw', scene: 'fireworks', cfg: { cols: 5, rows: 7, overlap: 0.3, spin: true, seed: 96 } }],
        memory: "Fireworks over the river, and the whole city on the bridge to watch. This note is not in Agnes's hand: \"Mother arrived the night of the fireworks. We stood on the bridge and did not know how to begin.\""
      },
      {
        id: 'cat', chapter: 4, title: "Asakusa Rice Fields and Torinomachi Festival", tag: "Hiroshige, 1857",
        how: "Strips under coloured glass again, and more of them. A strip keeps the colour of its glass until it locks onto another strip.",
        par: 540,
        stages: [{ type: 'trays', scene: 'cat', cfg: { bands: 10, cuts: 3, overlap: 0.3, seed: 97 } }],
        memory: "A white cat at a window, watching a procession it will not join. A new handwriting, small and upright: \"She sits like this every morning in my front room, looking out. I have not asked how long she means to stay.\""
      },
      {
        id: 'oniji', chapter: 4, finale: true, title: "The Actor Otani Oniji III as Edobei", tag: "Sharaku, 1794. From the storeroom in Ueno",
        how: "Three stages. First fit the strips from the five trays together. What you rebuild is still distorted. Lay the lenses to set every square right, and you have a picture of scrambled tiles. Swap those into place and turn the ones that are upside down.",
        par: 900,
        stages: [
          { type: 'trays', scene: 'oniji', feeds: true, cfg: { bands: 8, cuts: 2, overlap: 0.3, seed: 98 } },
          { type: 'lens', scene: 'oniji', feeds: true, cfg: { cols: 4, rows: 5, kinds: 4, stack: 2, seed: 99 } },
          { type: 'swap', scene: 'oniji', cfg: { cols: 4, rows: 5, uneven: true, rotate: true, seed: 100 } }
        ],
        memory: "An actor with his hands thrust out, caught in the moment before he acts. Behind the print lies a fourth scrap: a child's shoulder, and a hand resting on it. On the back, in the small upright hand: \"If you have come this far, you are family. There are three more.\"",
        reward: 'fragment'
      }
    ]
  };
})();
