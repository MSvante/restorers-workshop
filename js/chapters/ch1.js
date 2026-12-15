// Chapter 1: The workshop. See docs/authoring.md for the format and docs/story-bible.md for the story.
Story.chapter({
  n: 1, name: 'The workshop',
  stages: [
    {
      name: 'The workshop', map: 'workshop',
      keyText: 'Found behind this picture: a small brass key. It fits the locked cabinet in the workshop. The last picture here can be restored now.',
      spots: { wave: [130, 170], apples: [370, 215], grandejatte: [700, 285], paris: [882, 130], portrait: [330, 372], train: [860, 440], bedroom: [560, 320], chariot: [100, 480], huntersinsnow: [745, 105], arnolfini: [480, 520] },
      puzzles: [
        {
          id: 'wave', title: 'The Great Wave', tag: 'After Hokusai, 1830-33',
          how: 'Tap two tiles to swap them, or drag one onto another.',
          par: 60,
          stages: [{ type: 'swap', scene: 'wave', cfg: { cols: 4, rows: 3, seed: 7 } }],
          memory: 'Her first copy, made at nineteen, the week she taught you to hold a brush. "A restorer never adds," she said. "She only puts back what was there."'
        },
        {
          id: 'apples', title: 'The Basket of Apples', tag: 'After Cezanne, c. 1893',
          how: 'Same swapping, but the tiles are different sizes and stretch to fit the slot they sit in.',
          par: 120,
          stages: [{ type: 'swap', scene: 'apples', cfg: { cols: 4, rows: 4, uneven: true, seed: 12 } }],
          memory: 'The table edge does not line up from one side of the cloth to the other. Cezanne did that on purpose, and she copied it faithfully. In the margin of her notes: "When a picture looks wrong, ask who wanted it that way."'
        },
        {
          id: 'grandejatte', title: 'A Sunday on La Grande Jatte', tag: 'After Seurat, 1884-86',
          how: 'Drag the pieces together. They are uneven and overlap each other. Two pieces lock when they sit right, and from then on they move as one. There is no board: build it anywhere.',
          par: 150,
          stages: [{ type: 'jigsaw', scene: 'grandejatte', cfg: { cols: 4, rows: 3, overlap: 0.3, seed: 3 } }],
          memory: 'Thousands of dots, and she placed every one. On the back, in pencil: "Where it started. A Sunday, a river, and I should have stayed on my own side of it."'
        },
        {
          id: 'paris', title: 'Paris Street; Rainy Day', tag: 'After Caillebotte, 1877',
          how: 'The picture is cut into rings and sectors around a round middle, and the middle is the empty place. Tap a piece next to the gap to slide it in: along its ring, or across from the ring beside it. Any piece of the inner ring can slide into the middle, and come out again at any side. Get every piece home and the hole ends up in the middle.',
          par: 150,
          stages: [{ type: 'rings', scene: 'paris', cfg: { rings: 2, sectors: 8, moves: 60, seed: 9 } }],
          memory: 'Everyone in this street is looking somewhere else. She once told you that is the best place to hide: a crowd where no one meets your eye. You thought she was talking about painting.'
        },
        {
          id: 'train', title: 'Arrival of the Normandy Train', tag: 'After Monet, 1877. "Do not send"',
          how: 'Thirty pieces this time.',
          par: 360,
          stages: [{ type: 'jigsaw', scene: 'train', cfg: { cols: 6, rows: 5, overlap: 0.3, seed: 21 } }],
          memory: 'A station full of steam, and a label that says "Do not send." She never refused a job in her life, and she always said she had never left the country. So who ordered a railway station, and why did she keep it?'
        },
        {
          id: 'bedroom', title: 'The Bedroom', tag: 'After Van Gogh, 1889',
          how: 'The picture is woven from rows and columns. Drag a square sideways to push its whole row, or up or down to push its whole column. What leaves one edge comes back in at the other.',
          par: 180,
          stages: [{ type: 'loom', scene: 'bedroom', cfg: { cols: 4, rows: 3, moves: 4, seed: 61 } }],
          memory: 'A plain room, painted three times by a man who wanted one place that stayed the same. Agnes kept this copy over her own bed. On the back: "Everyone should have one room nobody else has been in."'
        },
        {
          id: 'chariot', title: 'The Sun Chariot', tag: 'Trundholm, Bronze Age. National Museum of Denmark',
          how: 'Twenty tiles to swap. The plain dark ones are all alike: any of them fits any dark slot.',
          par: 180,
          stages: [{ type: 'swap', scene: 'chariot', cfg: { cols: 5, rows: 4, seed: 63 } }],
          memory: 'Not a painting but her photograph of the Sun Chariot: a bronze horse pulling the sun across the sky, ploughed up from a bog in 1902. Her note: "Three thousand years in the dark and the gold still holds. Some things wait to be found."'
        },
        {
          id: 'huntersinsnow', title: 'The Hunters in the Snow', tag: 'After Bruegel, 1565', file: 'c1/huntersinsnow', type: 'jigsaw',
          memory: 'Three hunters trudge home through the snow with one thin fox to show for it. Her copy has a single change: a small figure in red on the ice, which Bruegel never painted. On the stretcher, in pencil: "Allowed once. Do not tell my teacher."'
        },
        {
          id: 'arnolfini', title: 'The Arnolfini Portrait', tag: 'After van Eyck, 1434', file: 'c1/arnolfini', type: 'rings', cx: 0.5, cy: 0.42,
          memory: 'A merchant and his wife in a narrow room, and in the round mirror behind them, two more people standing in the doorway. Agnes copied the mirror twice, the second time larger. Her note: "Always find out who else was in the room."'
        },
        {
          id: 'portrait', finale: true, title: 'Self-Portrait', tag: 'After Van Gogh, 1887. From the locked cabinet',
          how: 'Two stages. First swap the stretched tiles, and tap a selected tile again to turn it the right way up. What you rebuild is not the finished picture: it is a disc of scrambled rings, exactly as the second stage finds it. Then slide the ring pieces home, so that the hole ends up in the middle.',
          par: 480,
          stages: [
            { type: 'swap', scene: 'portrait', feeds: true, cfg: { cols: 5, rows: 4, uneven: true, rotate: true, seed: 31 } },
            { type: 'rings', scene: 'portrait', cfg: { rings: 3, sectors: 6, moves: 120, seed: 5 } }
          ],
          memory: 'Locked away: the copy she was working on the morning she left. Behind the stretcher hangs an old iron key on a loop of string, with a tag in her hand: "Attic. Mind the fourth stair. Most of my life is up there in boxes." In all your visits, that hatch was never open.'
        }
      ]
    },
    {
      name: 'The attic', map: 'c1-2-attic.jpg',
      keyText: 'Found behind this picture: a key on a faded ribbon. It fits the sea chest under the eaves. The last picture here can be restored now.',
      spots: { childrensgames: [130, 120], grapeeaters: [340, 110], redboy: [540, 95], boyonram: [760, 110], goyakite: [900, 330], skippingrope: [120, 330], devoschildren: [340, 300], guardhouse: [250, 510], philipprosper: [480, 520], edwardvi: [720, 520] },
      puzzles: [
        {
          id: 'childrensgames', title: "Children's Games", tag: 'After Bruegel, 1560', file: 'c1/childrensgames', type: 'swap',
          memory: 'A whole town of children at play: hoops, stilts, leapfrog, a pretend wedding. Agnes counted them in the margin of her sketchbook and wrote the total. Under it she wrote a second number, one higher, and crossed it out.'
        },
        {
          id: 'grapeeaters', title: 'Grape and Melon Eaters', tag: 'After Murillo, c. 1650', file: 'c1/grapeeaters', type: 'jigsaw',
          memory: 'Two ragged boys in Seville feast on grapes and a melon, cheeks full. The copy was rolled up in a cot, painted white and far older than your mother. On the rail, a strip of tape that once held a name has been peeled away. Only the glue is left.'
        },
        {
          id: 'redboy', title: 'Manuel Osorio Manrique de Zuniga', tag: 'After Goya, 1787-88', file: 'c1/redboy', type: 'rings', cx: 0.5, cy: 0.55,
          memory: 'A small boy in red holds a magpie on a string while three cats stare at it. In the attic this copy hangs very low on the wall, at the eye height of a child of three. Her note: "Hung at the right height. Never moved it."'
        },
        {
          id: 'boyonram', title: 'Boy on a Ram', tag: 'After Goya, 1786-87', file: 'c1/boyonram', type: 'lens',
          memory: 'A boy rides a black ram like a pony, whip raised, delighted with himself. It stood against a hatbox of baby clothes folded in French tissue paper, never worn. On the lid, her note: "Bought in a hurry. Too small by the time I could have used them."'
        },
        {
          id: 'goyakite', title: 'The Kite', tag: 'After Goya, 1777-78', file: 'c1/goyakite', type: 'jigsaw',
          memory: 'Young people in a meadow fly a kite against a big blue sky. The copy is bright and careless, painted fast. Pencilled on the frame: "The summer at the coast. Painted it to stop thinking." Under it, a year. Your mother was not born for another four.'
        },
        {
          id: 'skippingrope', title: 'The Skipping Rope', tag: 'After Sorolla, 1911', file: 'c1/skippingrope', type: 'swap',
          memory: 'Children skip round a pond in a park, one of them caught in mid-air. In the trunk under this copy lies a real skipping rope with painted wooden handles, sized for a child of six. The tag on it is in her hand: "For a sixth birthday. Never sent. I had no address."'
        },
        {
          id: 'devoschildren', title: "Magdalena and Jan-Baptist de Vos", tag: 'After Cornelis de Vos, c. 1622', file: 'c1/devoschildren', type: 'jigsaw',
          memory: 'A painter\'s own two small children, dressed in their best. Agnes\'s note on the back: "He painted his children. I copied somebody else\'s." Then, in a different pencil, years later by the look of it: "That is not fair to myself. But it is true."'
        },
        {
          id: 'edwardvi', title: 'Edward VI as a Child', tag: 'After Holbein, c. 1538', file: 'c1/edwardvi', type: 'loom',
          memory: 'A prince not yet two, dressed like a king, holding a gold rattle as if it were a sceptre. In a sock behind the stretcher there is a real rattle, silver, tarnished black. Agnes engraved everything she owned. This one has no name on it at all.'
        },
        {
          id: 'guardhouse', title: 'The Guardhouse', tag: 'After Teniers, c. 1645', file: 'c1/guardhouse', type: 'swap',
          memory: 'A guardroom heaped with armour, a drum and a torn flag, while the soldiers talk at the back. Under the eaves the attic is just as full: lamps, trunks, rolled rugs. Her note: "Everything you cannot throw out, and cannot look at either."'
        },
        {
          id: 'philipprosper', title: 'Prince Philip Prosper', tag: 'After Velazquez, 1659', file: 'c1/philipprosper',
          finale: true, chain: ['swap', 'lens'],
          memory: 'A pale little prince stands by a red velvet chair where his small dog lies watching. In the sea chest under the copy: a christening gown, never worn, and a card in her hand: "The rest is in the library, behind the atlases. I could not keep it up here with the gown."'
        }
      ]
    },
    {
      name: 'The library', map: 'c1-3-library.jpg',
      keyText: 'Found behind this picture: a tiny key on a green ribbon. It opens the glass-fronted case behind the atlases. The last picture here can be restored now.',
      spots: { erasmus: [120, 140], peasantmirror: [340, 110], durerhare: [560, 90], goldsmith: [800, 120], ambassadors: [920, 330], stluke: [110, 330], moneylender: [500, 330], wedigh: [700, 300], goyaletter: [560, 520], gisze: [820, 500] },
      puzzles: [
        {
          id: 'erasmus', title: 'Erasmus Writing', tag: 'After Holbein, 1523', file: 'c1/erasmus', type: 'swap',
          memory: 'A scholar in profile writes at his desk, eyes down, all attention. Agnes kept this copy above her own writing table. Tucked into the frame: an envelope with a French stamp, addressed to her at this house, postmarked Paris. It is empty. She kept the envelope and not the letter.'
        },
        {
          id: 'peasantmirror', title: 'Two Peasants Looking at a Mirror', tag: 'After Jan Massys, c. 1550', file: 'c1/peasantmirror', type: 'lens',
          memory: 'Two old peasants laugh at their own faces in a hand mirror. Agnes left the glass blank. Her note: "Could not do the faces in the mirror. Tried four times." Pinned behind it is another envelope with a French stamp. The address slopes the wrong way: a foreign hand.'
        },
        {
          id: 'durerhare', title: 'Young Hare', tag: 'After Durer, 1502', file: 'c1/durerhare', type: 'seven',
          outline: [[0.30, 0.10], [0.48, 0.08], [0.50, 0.20], [0.55, 0.30], [0.58, 0.07], [0.69, 0.10], [0.69, 0.42], [0.75, 0.47], [0.78, 0.60], [0.75, 0.68], [0.83, 0.79], [0.82, 0.87], [0.66, 0.88], [0.55, 0.85], [0.36, 0.80], [0.26, 0.74], [0.15, 0.67], [0.11, 0.52], [0.14, 0.36], [0.24, 0.29], [0.31, 0.26]],
          memory: 'A young hare, every hair painted one at a time. Her copy lies pressed in a big book on Durer, and the next pages hold three letters with French stamps, read soft. One line is underlined, in the foreign hand: "Come back for the summer, A. The light here waits for you."'
        },
        {
          id: 'goldsmith', title: 'A Goldsmith in his Shop', tag: 'After Petrus Christus, 1449', file: 'c1/goldsmith', type: 'swap',
          memory: 'A goldsmith weighs a ring for a young couple, and a round mirror on his counter shows the street outside. Agnes\'s note: "The street where I worked was all jewellers\' windows. I looked in them every morning. I never once went in."'
        },
        {
          id: 'ambassadors', title: 'The Ambassadors', tag: 'After Holbein, 1533', file: 'c1/ambassadors', type: 'jigsaw',
          memory: 'Two young envoys stand among globes, books and a lute with a broken string, and a smear across the floor turns into a skull when you look from the side. Her note: "Everything out in the open, and the one thing that matters painted so you cannot see it straight on."'
        },
        {
          id: 'stluke', title: 'Saint Luke Drawing the Virgin', tag: 'After Rogier van der Weyden, c. 1435-40', file: 'c1/stluke', type: 'jigsaw',
          memory: 'A painter kneels to draw a mother as she nurses her child. In the library this copy hangs over the glass case. Her note is short: "Somebody once asked me to sit for him like this. I said no. I said no to everything that winter, except the one thing."'
        },
        {
          id: 'moneylender', title: 'The Moneylender and his Wife', tag: 'After Massys, 1514', file: 'c1/moneylender', type: 'rings', cx: 0.5, cy: 0.55,
          memory: 'A moneylender weighs coins while his wife turns the pages of her prayer book without reading them. Agnes\'s note: "She is counting too." Folded small inside the frame: a ticket for a train from Paris, one way, third class, dated early in a spring.'
        },
        {
          id: 'wedigh', title: 'Hermann von Wedigh', tag: 'After Holbein, 1532', file: 'c1/wedigh', type: 'loom',
          memory: 'A young merchant looks straight at you, one hand on a closed book with a slip of paper in it. Agnes copied the slip and left it blank. Behind the copy, a picture postcard of a Paris street with nothing written on it but one letter, "L.", in the foreign hand.'
        },
        {
          id: 'goyaletter', title: 'The Letter', tag: 'After Goya, c. 1814-19', file: 'c1/goyaletter', type: 'swap',
          memory: 'A young woman under a parasol reads a letter in the sun while washerwomen work behind her. Agnes\'s note: "Goya lets her read it in the street. I read mine in the cellar, twice, and then never again."'
        },
        {
          id: 'gisze', title: 'The Merchant Georg Gisze', tag: 'After Holbein, 1532', file: 'c1/gisze',
          finale: true, chain: ['jigsaw', 'loom'],
          memory: 'A merchant at his desk among letters, scales and a glass vase of carnations. In the glass case behind it, the letters are all there: thirty-one in the foreign hand, tied with a hair ribbon, each beginning "My A.". On top lies the garden studio key, and her note: "Now you may as well see both easels."'
        }
      ]
    },
    {
      name: 'The garden studio', map: 'c1-4-gardenstudio.jpg',
      keyText: 'Found behind this picture: the key to the long paint cupboard at the back of the studio. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'sorollagarden', title: 'Garden of the Sorolla House', tag: 'After Sorolla, 1918', file: 'c1/sorollagarden', type: 'swap',
          memory: 'A Spanish garden of tiled paths, fountains and roses, made by a painter so that he would have something to paint. Agnes\'s note: "Built the studio so I could paint outdoors without going anywhere. That was the whole idea. It worked for forty years."'
        },
        {
          id: 'wifedaughters', title: 'My Wife and Daughters in the Garden', tag: 'After Sorolla, 1910', file: 'c1/wifedaughters', type: 'jigsaw',
          memory: 'A painter\'s wife and two daughters sit among the flowers of his garden. Behind this copy the second easel stands folded against the wall. It is older than the studio, not the kind sold here, and the maker\'s stamp burnt into one leg is not in Danish.'
        },
        {
          id: 'cupandrose', title: 'A Cup of Water and a Rose', tag: 'After Zurbaran, c. 1630', file: 'c1/cupandrose', type: 'seven',
          outline: [[0.36, 0.19], [0.45, 0.15], [0.64, 0.15], [0.74, 0.19], [0.77, 0.33], [0.74, 0.46], [0.70, 0.48], [0.69, 0.72], [0.62, 0.76], [0.50, 0.76], [0.44, 0.72], [0.43, 0.57], [0.40, 0.56], [0.36, 0.42], [0.35, 0.30]],
          memory: 'A cup of water and a single rose on a silver plate, against the dark. Agnes painted her copy out here, and the rose she used is pressed behind the frame, brown now. Her note: "A cup of water for someone who has come a long way. Nobody came."'
        },
        {
          id: 'woodenvessel', title: 'Flowers in a Wooden Vessel', tag: 'After Jan Brueghel, 1606-07', file: 'c1/woodenvessel', type: 'trays',
          memory: 'A great bouquet of tulips, irises and roses that never flower in the same month. Agnes\'s note: "He painted each one in its own season and put them together afterwards. You can do that in a picture. Not with people."'
        },
        {
          id: 'gardenoflove', title: 'The Garden of Love', tag: 'After Rubens, c. 1633', file: 'c1/gardenoflove', type: 'loom',
          memory: 'Couples in silk gather in a garden full of cherubs and fountains, everyone in love at once. Agnes copied it the year she married your grandfather. Her note on the back is short: "Not like this. Kind, though. He was always kind."'
        },
        {
          id: 'villamedici', title: 'The Garden of the Villa Medici', tag: 'After Velazquez, c. 1630', file: 'c1/villamedici', type: 'swap',
          memory: 'A corner of a Roman garden, a boarded-up arch and two men talking, painted outdoors in a single afternoon. On the tray of the second easel lies a palette, long dry, in colours Agnes never used: a deep Venetian red, and a green she once called "foreign".'
        },
        {
          id: 'harvesters', title: 'The Harvesters', tag: 'After Bruegel, 1565', file: 'c1/harvesters', type: 'jigsaw',
          memory: 'Harvesters eat their lunch under a pear tree while the wheat waits, and one sleeps flat on his back. Agnes painted this copy out in the garden, on the second easel; the pinholes match. Her note: "Used the other easel this once. It leans to the left, like him."'
        },
        {
          id: 'tiffany', title: 'Louis Comfort Tiffany', tag: 'After Sorolla, 1911', file: 'c1/tiffany', type: 'rings', cx: 0.45, cy: 0.5,
          memory: 'A glassmaker in a white suit paints in his garden, his easel set up among the flowers. Agnes copied it twice and kept the one with the easel. Her note: "Two easels in a garden make a happy picture. One is only work."'
        },
        {
          id: 'isabellabrant', title: 'Portrait of Isabella Brant', tag: 'After Rubens, c. 1620-25', file: 'c1/isabellabrant', type: 'lens',
          memory: 'A painter\'s wife smiles across the studio at him, a little amused. Agnes\'s note: "She let him paint her face. She must have trusted him a great deal." Under the paint of her copy, faint in a raking light, another face was started and painted out.'
        },
        {
          id: 'meninas', title: 'Las Meninas', tag: 'After Velazquez, 1656', file: 'c1/meninas',
          finale: true, chain: ['jigsaw', 'rings'], cx: 0.5, cy: 0.8,
          memory: 'A painter at his huge canvas, a little princess and her maids in front, and the king and queen only a reflection in a mirror at the back. Hanging from the second easel: the cellar key, and her note: "I am sorry about the cellar. Everything I could not hang up is down there."'
        }
      ]
    },
    {
      name: 'The cellar', map: 'c1-5-cellar.jpg',
      keyText: 'Found behind this picture: a heavy key with a paper tag that says "Trunk". It fits the tin trunk under the cellar stairs. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'fruitbowl', title: 'Flowers and Fruit in a Porcelain Bowl', tag: 'After Juan de Zurbaran, c. 1645', file: 'c1/fruitbowl', type: 'seven',
          outline: [[0.24, 0.42], [0.27, 0.34], [0.35, 0.29], [0.47, 0.31], [0.58, 0.35], [0.70, 0.38], [0.76, 0.46], [0.73, 0.53], [0.68, 0.62], [0.62, 0.68], [0.61, 0.73], [0.41, 0.73], [0.40, 0.68], [0.33, 0.62], [0.27, 0.52]],
          memory: 'A white porcelain bowl heaped with fruit, jasmine scattered along the ledge. Agnes stored apples down here every autumn, and this copy hung over the racks. Her note, in the corner: "Keep in the dark. Turn often. Take out the one that spoils the rest."'
        },
        {
          id: 'oldwomaneggs', title: 'Old Woman Cooking Eggs', tag: 'After Velazquez, 1618', file: 'c1/oldwomaneggs', type: 'jigsaw',
          memory: 'An old woman cooks eggs in a clay dish while a boy brings oil and a melon. Agnes\'s note: "Painted at nineteen to prove I could do brass and glass. I could." Under it, in pencil, two dates nine months apart, and nothing else.'
        },
        {
          id: 'snydersmarket', title: 'Still Life with Dead Game, Fruits, and Vegetables in a Market', tag: 'After Snyders, 1614', file: 'c1/snydersmarket', type: 'trays',
          memory: 'A market stall piled with game, fruit and vegetables, and a stallholder in red grinning over it all. Agnes dated her copy the winter she came home. Her note: "Every inch filled, so there is no room left to think." It is the busiest thing she ever painted.'
        },
        {
          id: 'peeterscheeses', title: 'Still Life with Cheeses, Almonds and Pretzels', tag: 'After Clara Peeters, c. 1615', file: 'c1/peeterscheeses', type: 'swap',
          memory: 'Cheeses, almonds, pretzels and a fine knife on a table, laid out like a portrait. Agnes\'s note: "Clara Peeters signed her name on the knife handle. That is how a woman signed things then: small, and where you have to look for it."'
        },
        {
          id: 'beuckelaerfire', title: 'The Four Elements: Fire', tag: 'After Beuckelaer, 1570', file: 'c1/beuckelaerfire', type: 'jigsaw',
          memory: 'A huge kitchen: meat on the spit, birds being plucked, a fire roaring, and far at the back, small in a doorway, the story the picture is really about. Agnes\'s note: "The important part always happens in the back room while everyone is busy in front."'
        },
        {
          id: 'alchemist', title: 'The Alchemist', tag: 'After Teniers, c. 1631', file: 'c1/alchemist', type: 'loom',
          memory: 'An old alchemist bends over his furnace in a cluttered cellar while his helpers work at the back. Agnes\'s copy hung beside the boiler. Her note: "He is trying to make gold out of nothing. I tried to make a whole life out of half of one. Similar results."'
        },
        {
          id: 'waterseller', title: 'The Waterseller of Seville', tag: 'After Velazquez, c. 1620', file: 'c1/waterseller', type: 'lens',
          memory: 'An old water seller hands a boy a glass of water with a fig in it, and neither of them smiles. Agnes\'s note: "You do not paint the glass. You paint what is behind it." Folded in a twist of paper under the note: a lock of fine, dark baby hair.'
        },
        {
          id: 'melendezfish', title: 'Still Life with Fish, Bread, and Kettle', tag: 'After Melendez, c. 1772', file: 'c1/melendezfish', type: 'rings', cx: 0.5, cy: 0.5,
          memory: 'A fish, a great loaf, a kettle and an orange on a kitchen ledge: plain food painted like treasure. Agnes\'s note: "Melendez died poor and painted every loaf as if it were the last one. I understand him a little better each winter."'
        },
        {
          id: 'gamefowl', title: 'Still Life with Game Fowl', tag: 'After Sanchez Cotan, c. 1600-03', file: 'c1/gamefowl', type: 'swap',
          memory: 'Birds and a cabbage hang on strings in a stone window, a cold larder in Toledo. It hangs at the foot of the cellar stairs. Her old note: "Painted by a monk. He knew waiting is a kind of work." Under it, in fresh pencil, dated the day she left: "Gone to fetch someone. I have waited long enough."'
        },
        {
          id: 'marthamary', title: 'Christ in the House of Martha and Mary', tag: 'After Velazquez, 1618', file: 'c1/marthamary',
          finale: true, chain: ['jigsaw', 'rings', 'lens'], cx: 0.05, cy: 0.5,
          memory: 'A young cook pounds garlic, close to tears, while an old woman makes her listen. In the trunk: a letter in Agnes\'s hand to Paris, stamped and never posted; a train ticket north, to the end of the line; and a scrap of painted canvas that belongs to none of the pictures in this house. You keep it.',
          reward: 'fragment'
        }
      ]
    }
  ]
});
