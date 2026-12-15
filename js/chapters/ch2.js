// Chapter 2: The North. See docs/authoring.md for the format and docs/story-bible.md for the story.
Story.chapter({
  n: 2, name: 'The North',
  stages: [
    {
      name: 'Skagen', map: 'skagen.jpg',
      keyText: 'Found rolled inside this canvas: a list in Agnes\'s hand of the museums of the North, from Bergen to London, and under it: "Work my way round. Do not go home yet." The last picture here can be restored now.',
      spots: { skagen: [548, 400], blueroom: [470, 268], hurra: [640, 222], pynten: [330, 262], dust: [190, 420], bonfire: [800, 122], horns: [330, 510], cauldron: [70, 520], launch: [700, 470], sleeping: [900, 330] },
      puzzles: [
        {
          id: 'skagen', title: "Summer Evening on Skagen's Southern Beach", tag: 'After Kroyer, 1893',
          how: 'Swap the tiles. Some are upside down: tap a selected tile again to turn it.',
          par: 180,
          stages: [{ type: 'swap', scene: 'skagen', cfg: { cols: 5, rows: 4, rotate: true, seed: 41 } }],
          memory: 'The ticket north ends at Skagen. The woman who let Agnes a room hands you a roll of canvases: "She said someone would come." On the first, two women walk away along the beach. Agnes wrote on the back: "We walked like this every evening that summer."'
        },
        {
          id: 'blueroom', title: 'Sunlight in the Blue Room', tag: 'After Anna Ancher, 1891',
          how: 'Push rows sideways and columns up or down. More squares this time, and more pushes went into the tangle.',
          par: 360,
          stages: [{ type: 'loom', scene: 'blueroom', cfg: { cols: 4, rows: 5, moves: 7, seed: 62 } }],
          memory: 'A child sits with her back to you in a blue room full of sun. Agnes\'s note: "I had a room this colour once, and someone small in it." Your mother was an only child. That is what you were always told.'
        },
        {
          id: 'hurra', title: 'Hip, Hip, Hurrah!', tag: 'After Kroyer, 1888',
          how: 'Three rings of eight pieces around the centre, and one gap. Slide pieces along a ring, across to the next one, or through the middle. The hole must end up in the middle.',
          par: 240,
          stages: [{ type: 'rings', scene: 'hurra', cfg: { rings: 3, sectors: 8, moves: 200, seed: 43 } }],
          memory: 'A garden table, glasses raised. Her note says: "Count the glasses, then count the people. One of us was not toasting." You count twice. She is right.'
        },
        {
          id: 'pynten', title: 'Will He Round the Point?', tag: 'After Michael Ancher, 1885',
          how: 'Pieces may be upside down. Tap a piece, or a group you have built, to turn it. Pieces lock when they face the same way, so you can build the whole picture upside down if you like.',
          par: 300,
          stages: [{ type: 'jigsaw', scene: 'pynten', cfg: { cols: 5, rows: 5, overlap: 0.3, spin: true, seed: 42 } }],
          memory: 'Fishermen on the shore, all watching a boat you cannot see. "Everyone on that beach knew whether he would make it," she wrote. "Nobody said. That is how this town keeps a secret: by all looking the same way."'
        },
        {
          id: 'dust', title: 'Dust Motes Dancing in the Sunbeams', tag: 'After Hammershoi, 1900',
          how: 'Thirty pieces, some upside down. Tap a piece or a group to turn it. Work from the light.',
          par: 600,
          stages: [{ type: 'jigsaw', scene: 'dust', cfg: { cols: 5, rows: 6, overlap: 0.3, spin: true, seed: 45 } }],
          memory: 'An empty room, a window, a door with no handle. This is the only copy she signed. Under the signature: "This is what a room looks like after you take one person out of it."'
        },
        {
          id: 'horns', title: 'The Golden Horns of Gallehus', tag: 'Reconstructions, National Museum of Denmark',
          how: 'Twenty-five tiles, and some are upside down: tap a selected tile again to turn it. The plain dark ones are all alike: any of them fits any dark slot, either way up.',
          par: 360,
          stages: [{ type: 'swap', scene: 'horns', cfg: { cols: 5, rows: 5, rotate: true, seed: 44 } }],
          memory: 'Two horns of solid gold, found a century apart in the same field, stolen in 1802 and melted down for coins. Everything you see is a copy made from drawings. Agnes underlined one line in her notes: "A good copy is the only way some things survive."'
        },
        {
          id: 'cauldron', title: 'The Gundestrup Cauldron', tag: 'Silver, Iron Age. National Museum of Denmark',
          how: 'Every square has been distorted. Pick a lens below and tap a square to lay it on, tap again to take it off. Mirror swaps left and right. Flip swaps top and bottom. Slide makes the left and right halves trade places. Lift does the same for top and bottom. A square may need two lenses, or none. A square under glass says which lenses lie on it.',
          par: 420,
          stages: [{ type: 'lens', scene: 'cauldron', cfg: { cols: 4, rows: 3, kinds: 4, stack: 2, labels: true, seed: 48 } }],
          memory: 'A silver cauldron taken apart and laid in a bog two thousand years ago, on purpose, plate by plate. Agnes photographed it through her own lenses. Her note: "Someone dismantled this carefully so it could be put together again. That is not the same as hiding it."'
        },
        {
          id: 'launch', title: 'Launching the Boat, Skagen', tag: 'After Oscar Björck, 1884', file: 'c2/launch',
          type: 'trays',
          memory: 'Fishermen put their shoulders to a boat and run it into the surf. A Swede painted it; Agnes copied it the summer she could no longer bend to help. Her note: "Here they launch every boat together. Nobody asks whose it is."'
        },
        {
          id: 'sleeping', title: 'Sleeping Child', tag: 'After Christian Krohg, 1883', file: 'c2/sleeping',
          type: 'seven',
          outline: [[0.53, 0.37], [0.72, 0.37], [0.74, 0.62], [0.75, 0.95], [0.49, 0.95], [0.49, 0.64]],
          memory: 'A fisherman\'s little girl asleep in a red bed, her shoes left by the chair. Agnes\'s copy is not quite faithful: the hair is darker than Krohg painted it, and the quilt is blue. On the back, in pencil: "June. Two hours while she slept."'
        },
        {
          id: 'bonfire', cover: 'bonfire', finale: true, title: 'Midsummer Eve Bonfire on Skagen Beach', tag: 'After Kroyer, 1906',
          how: 'Two stages. First slide the ring pieces home, so that the hole ends up in the middle. What you rebuild is still distorted: it is the picture as the second stage finds it. Then lay the lenses to set every square right. This time the squares do not say which lenses lie on them.',
          par: 720,
          stages: [
            { type: 'rings', scene: 'bonfireround', feeds: true, cfg: { rings: 3, sectors: 8, moves: 220, seed: 46 } },
            { type: 'lens', scene: 'bonfireround', cfg: { cols: 4, rows: 4, kinds: 4, stack: 2, seed: 47 } }
          ],
          memory: 'The whole town round a fire on the beach. On Midsummer Eve they burn a straw witch to send her away over the sea. Agnes wrote under it: "I am going the same way. The Bergen boat leaves on Tuesday. Nobody here will ask, and nobody at home must know."'
        }
      ]
    },    {
      name: 'Norway', map: 'c2-2-bergen.jpg',
      keyText: 'Tucked into the frame of this copy: a copyist\'s permit from the National Gallery in Oslo, stamped on every weekday for a month. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'bergen', title: 'Bergen Seen from the Northern Inlet', tag: 'After J.C. Dahl, 1836', file: 'c2/bergen',
          type: 'swap',
          memory: 'Bergen from the water, the way the boat brings you in. Her Norwegian canvases are still rolled in a cupboard at the old gallery, behind a stack of empty frames. On the first, in her hand: "Arrived. Rain. Nobody here knows me. Good."'
        },
        {
          id: 'freshbreeze', title: 'Fresh Breeze on the Norwegian Coast', tag: 'After Hans Gude, 1876', file: 'c2/freshbreeze',
          type: 'swap',
          memory: 'A schooner running before the wind, and a small boat behind it that it will not wait for. Her note: "Copied this three times. The sea is easy. It is the small boat I cannot get right."'
        },
        {
          id: 'kragero', title: 'Street in Kragerø', tag: 'After Frits Thaulow, 1882', file: 'c2/kragero',
          type: 'jigsaw',
          memory: 'A steep street in snow, and children sledging down the middle of it. On the back is her list of costs for the week: canvas, turpentine, rent, bread. At the bottom she wrote "mittens, small", and then drew a line through it.'
        },
        {
          id: 'summernight', title: 'Summer Night', tag: 'After Kitty Kielland, 1886', file: 'c2/summernight',
          type: 'jigsaw',
          memory: 'A still lake in the pale northern night that never gets properly dark. Agnes wrote: "A woman painted this, and they hung it on the wall with the men. I sat in front of it for a week before I dared to start."'
        },
        {
          id: 'simoa', title: 'Winter at the River Simoa', tag: 'After Frits Thaulow, 1883', file: 'c2/simoa',
          type: 'rings',
          memory: 'Open water in a frozen river, and one small figure rowing across. The son of her landlady, an old man now, remembers her: she paid on time, she ate standing up, and once he found her asleep at the table over a letter with a French stamp, unopened.'
        },
        {
          id: 'whitehorse', title: 'Spring with a White Horse', tag: 'After Nikolai Astrup, 1914-15', file: 'c2/whitehorse',
          type: 'loom',
          memory: 'A white horse grazing below a farm, and the whole valley in blossom. Agnes went inland in August to see the place. Her note: "The woman at the farm lost a child once and does not talk about it either. We got on."'
        },
        {
          id: 'voice', title: 'Summer Night. The Voice', tag: 'After Edvard Munch, 1896', file: 'c2/voice',
          type: 'lens',
          memory: 'A woman in a pale dress waits among the trees on a light night, for someone who is not coming. In Agnes\'s copy the face is left bare canvas. Pencilled on the stretcher: "Could not. Not this month."'
        },
        {
          id: 'foxgloves', title: 'Foxgloves', tag: 'After Nikolai Astrup, 1909', file: 'c2/foxgloves',
          type: 'trays',
          memory: 'Tall foxgloves in a birch wood, and a stream running through. Her note is practical: "Pretty, and poison. Mother grew them by the door and told us never to touch." It is the only time in all her notes that she mentions her mother.'
        },
        {
          id: 'stetind', title: 'Stetind in Fog', tag: 'After Peder Balke, 1864', file: 'c2/stetind',
          type: 'seven',
          outline: [[0.41, 0.11], [0.50, 0.11], [0.52, 0.25], [0.57, 0.31], [0.70, 0.40], [0.86, 0.42], [0.98, 0.50], [0.90, 0.58], [0.70, 0.56], [0.55, 0.52], [0.35, 0.50], [0.19, 0.48], [0.20, 0.40], [0.28, 0.33], [0.40, 0.25]],
          memory: 'A mountain like a raised fist, half lost in fog. Balke painted it from memory, years after he sailed past it. Agnes underlined that in the gallery catalogue, and wrote beside it: "So it can be done."'
        },
        {
          id: 'bridal', title: 'Bridal Procession on the Hardangerfjord', tag: 'After Tidemand and Gude, 1848', file: 'c2/bridal',
          finale: true, chain: ['jigsaw', 'lens'],
          memory: 'A bride rowed across the fjord in her crown, the whole wedding following in the boats. Agnes never sold this copy. On the back: "Not for me, any of that. Stockholm next. The museum there lets copyists in all winter, and it is warm."'
        }
      ]
    },
    {
      name: 'Stockholm', map: 'c2-3-stockholm.jpg',
      keyText: 'Under the backing paper of this copy: a railway ticket from Stockholm to Amsterdam by way of Copenhagen. Across it, in her hand: "Do not get off." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'riddarfjarden', title: 'Riddarfjärden, Stockholm', tag: 'After Eugène Jansson, 1898', file: 'c2/riddarfjarden',
          type: 'swap',
          memory: 'Stockholm across the water at night, every lamp doubled. Her canvases from that winter are with a framer in the old town, whose father kept them against a bill she never came back to pay. On the back: "Dark at three. I work by the lamps."'
        },
        {
          id: 'beckholmen', title: 'Steamboats at Beckholmen, Stockholm', tag: 'After Prince Eugen, 1894', file: 'c2/beckholmen',
          type: 'swap',
          memory: 'Steamers frozen in at the quay, snow on the near bank. The prince who painted it left his house to the nation, and Agnes copied there on Thursdays. The guard asked what she was running from. "Denmark," she told him, which she noted was true enough.'
        },
        {
          id: 'dailybread', title: 'Our Daily Bread', tag: 'After Anders Zorn, 1886', file: 'c2/dailybread',
          type: 'jigsaw',
          memory: 'A woman tends the pot at the edge of a field while the others work on. Agnes\'s note: "Somebody always has to stay behind and mind the fire. I was never any good at it."'
        },
        {
          id: 'studycorner', title: 'Esbjörn at the Study Corner', tag: 'After Carl Larsson, 1912', file: 'c2/studycorner',
          type: 'jigsaw',
          memory: 'A boy reading in a sunny corner, a painter\'s son in a painter\'s house. Agnes copied three of the Larsson children that winter. On this one she wrote: "Enough of other people\'s children. Back to boats and weather."'
        },
        {
          id: 'blacksmiths', title: 'Spanish Blacksmiths', tag: 'After Ernst Josephson, 1881', cx: 0.5, cy: 0.15, file: 'c2/blacksmiths',
          type: 'rings',
          memory: 'Two smiths with their arms folded, grinning at the painter, and an old woman behind them. Agnes noted that Josephson later lost his mind "and went on painting anyway, and better. I copy him to see how that is done."'
        },
        {
          id: 'birchbreakfast', title: 'Breakfast under the Big Birch', tag: 'After Carl Larsson, c. 1896', file: 'c2/birchbreakfast',
          type: 'loom',
          memory: 'A family breakfast outdoors at a long table under a birch. Agnes painted her copy in February with cold fingers. At the end of the table she added one more chair, empty, which Larsson never painted.'
        },
        {
          id: 'kitchen', title: 'The Kitchen', tag: 'After Carl Larsson, c. 1898', file: 'c2/kitchen',
          type: 'lens',
          memory: 'Two little girls in a yellow kitchen, the bigger one helping the smaller. Folded in with it, a note from Signe, the old copyist who worked beside her: "You asked how old a child must be before it remembers faces. Three, I think. Do not do the sum, dear."'
        },
        {
          id: 'wildducks', title: 'Wild Ducks', tag: 'After Bruno Liljefors, 1887', file: 'c2/wildducks',
          type: 'trays',
          memory: 'Ducks among the water lilies: a summer, copied in a Stockholm winter. On the back is a row of pencil strokes, five to a gate, and under them: "Days since June." There are two hundred and three.'
        },
        {
          id: 'grouse', title: 'Black Grouse', tag: 'After Bruno Liljefors, 1894', file: 'c2/grouse',
          type: 'seven',
          outline: [[0.27, 0.20], [0.32, 0.19], [0.36, 0.24], [0.45, 0.24], [0.50, 0.23], [0.55, 0.19], [0.60, 0.20], [0.59, 0.23], [0.55, 0.28], [0.53, 0.38], [0.48, 0.46], [0.36, 0.46], [0.30, 0.38], [0.27, 0.36], [0.24, 0.31], [0.25, 0.24]],
          memory: 'A black grouse calling from the top of a pine. Liljefors painted birds as they are, Agnes wrote, "not posed. You have to wait for them. You have to be ready to wait a long time and see nothing."'
        },
        {
          id: 'midsummer', title: 'Midsummer Dance', tag: 'After Anders Zorn, 1897', file: 'c2/midsummer', cy: 0.6,
          finale: true, chain: ['swap', 'rings'],
          memory: 'Couples whirling on a light night by the maypole. She copied it in spring, when the light came back. Her note: "Nearly a year since Skagen. Amsterdam, then. The Dutch paint quiet rooms where nothing happens. I should like that."'
        }
      ]
    },
    {
      name: 'Amsterdam', map: 'c2-4-amsterdam.jpg',
      keyText: 'Pinned behind this canvas: a sailing list for the night boat from the Hook of Holland to Harwich, with one date ringed twice. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'watermill', title: 'The Watermill with the Great Red Roof', tag: 'After Meindert Hobbema, c. 1665', file: 'c2/watermill',
          type: 'swap',
          memory: 'A red-roofed mill among dark trees. Her Amsterdam canvases have spent all these years in the attic of a canal house, wrapped in oilcloth. Pinned to the first: "A room with a window over the water. Six guilders. I stay until the work runs out."'
        },
        {
          id: 'windmill', title: 'The Windmill at Wijk bij Duurstede', tag: 'After Jacob van Ruisdael, c. 1670', file: 'c2/windmill',
          type: 'swap',
          memory: 'A windmill on the river bank under a heavy sky. Agnes\'s note: "Ruisdael made the mill bigger than it was, so it could hold up the whole sky. People do that too."'
        },
        {
          id: 'nicholas', title: 'The Feast of Saint Nicholas', tag: 'After Jan Steen, 1665-68', file: 'c2/nicholas',
          type: 'jigsaw',
          memory: 'Saint Nicholas morning: one child hugging a new doll, one in tears over a switch in his shoe. Her note is short. "A whole month copying children. Stupid. Asked them for a landscape next."'
        },
        {
          id: 'singel', title: 'The Singel Bridge at the Paleisstraat', tag: 'After George Hendrik Breitner, 1898', file: 'c2/singel',
          type: 'jigsaw',
          memory: 'A bridge over a canal in snow, women hurrying past in furs. The landlady\'s daughter, grown old in the same house, remembers the Danish girl who painted at the window: "She went down for the post every morning. For weeks nothing came. Then something did, and she stopped going down."'
        },
        {
          id: 'merrydrinker', title: 'The Merry Drinker', tag: 'After Frans Hals, 1628-30', file: 'c2/merrydrinker', cy: 0.2,
          type: 'rings',
          memory: 'A man in a black hat lifts his glass and grins at you. A slip of paper in the frame says: "The only face I could manage this spring. He is so pleased with himself. Somebody ought to be."'
        },
        {
          id: 'swan', title: 'The Threatened Swan', tag: 'After Jan Asselijn, c. 1650', file: 'c2/swan',
          type: 'loom',
          memory: 'A swan rears up with its wings spread to guard its nest from a dog you can hardly see. On the back, in pencil, pressed hard: "Look at her. Nobody told her it was hopeless."'
        },
        {
          id: 'littlestreet', title: 'The Little Street', tag: 'After Johannes Vermeer, c. 1658', file: 'c2/littlestreet',
          type: 'lens',
          memory: 'A quiet street in Delft: a woman sewing in a doorway, two children at play on the pavement. Agnes took the train to look for it. "The houses are gone. You can still stand where he stood. I did, for an hour."'
        },
        {
          id: 'avercamp', title: 'Ice Scene', tag: 'After Hendrick Avercamp, c. 1610', file: 'c2/avercamp',
          type: 'trays',
          memory: 'Half a town out on the ice, skating, falling, courting. Agnes\'s note: "More than a hundred people, every one of them doing something. I counted twice, the way I did the glasses at Skagen."'
        },
        {
          id: 'milkmaid', title: 'The Milkmaid', tag: 'After Johannes Vermeer, c. 1660', file: 'c2/milkmaid',
          type: 'seven',
          outline: [[0.50, 0.17], [0.58, 0.14], [0.66, 0.19], [0.69, 0.30], [0.72, 0.38], [0.73, 0.52], [0.74, 0.62], [0.75, 0.82], [0.73, 1.0], [0.52, 1.0], [0.52, 0.76], [0.43, 0.72], [0.42, 0.62], [0.36, 0.63], [0.29, 0.60], [0.29, 0.49], [0.36, 0.44], [0.42, 0.40], [0.47, 0.33], [0.48, 0.25]],
          memory: 'A maid pours milk in a thin, careful stream, wasting none. Folded behind this canvas is a letter with a French stamp, in a foreign hand: "She is well. She drinks her milk and sleeps all night. Tell me where to send your things. L."'
        },
        {
          id: 'nightwatch', title: 'The Night Watch', tag: 'After Rembrandt, 1642', file: 'c2/nightwatch',
          finale: true, chain: ['trays', 'loom'],
          memory: 'A company of guardsmen marching out into the light, everyone moving at once. Agnes spent six weeks on her copy. On the back is the address of a harbour office in London, and under it: "Answered him. Told him London. I will be gone again before anything comes."'
        }
      ]
    },
    {
      name: 'London', map: 'c2-5-london.jpg',
      keyText: 'Folded behind this canvas: a printed card from a harbour office near London Bridge. "Second notice. Goods awaiting collection." The last picture here can be restored now.',
      spots: { temeraire: [440, 85] },
      puzzles: [
        {
          id: 'haywain', title: 'The Hay Wain', tag: 'After John Constable, 1821', file: 'c2/haywain',
          type: 'swap',
          memory: 'A hay cart standing in a millstream on a summer day. Her London canvases come from a boarding house in Pimlico, kept in the cellar "in case the Danish girl wrote". On the back: "Last stop. Then home, and nobody need ever know."'
        },
        {
          id: 'battersea', title: 'Nocturne: Blue and Gold, Old Battersea Bridge', tag: 'After Whistler, c. 1872-75', file: 'c2/battersea',
          type: 'swap',
          memory: 'A bridge over the river at night, two lamps and a boatman. Agnes\'s note: "He painted the Thames in the dark so nobody could argue with him about the details. I see the point of that."'
        },
        {
          id: 'butterfly', title: 'The Painter\'s Daughters Chasing a Butterfly', tag: 'After Gainsborough, c. 1756', file: 'c2/butterfly',
          type: 'jigsaw',
          memory: 'Two small sisters run hand in hand after a butterfly. Gainsborough painted his own daughters. Agnes wrote one word on the back of her copy and rubbed it out again. Held to the light, it reads "sisters".'
        },
        {
          id: 'westminster', title: 'Reflections on the Thames, Westminster', tag: 'After Atkinson Grimshaw, 1880', file: 'c2/westminster',
          type: 'jigsaw',
          memory: 'The Embankment by moonlight, wet and gleaming, a woman walking alone. A retired attendant at the gallery remembers a Danish copyist who came at opening time and left at closing, "and in between she never once looked at the door".'
        },
        {
          id: 'burning', title: 'The Burning of the Houses of Lords and Commons', tag: 'After Turner, 1835', file: 'c2/burning', cx: 0.35,
          type: 'rings',
          memory: 'Parliament on fire, the whole river lit orange, and crowds on the bridge to watch. Her note: "Turner took a boat out to see it burn, and painted it twice. Some people go towards the fire. I have always gone the other way."'
        },
        {
          id: 'rainsteam', title: 'Rain, Steam and Speed', tag: 'After Turner, 1844', file: 'c2/rainsteam',
          type: 'loom',
          memory: 'A train comes at you over a bridge out of the rain, and somewhere on the track ahead of it a hare is running. Agnes\'s note: "Find the hare. Everybody misses the hare."'
        },
        {
          id: 'andrews', title: 'Mr and Mrs Andrews', tag: 'After Gainsborough, c. 1750', file: 'c2/andrews',
          type: 'lens',
          memory: 'A young couple pose under an oak with their fields behind them, and a patch of her lap left unpainted. Agnes wrote: "Some say he left it for a pheasant, some say for a baby that had not come yet. I would leave it."'
        },
        {
          id: 'flatford', title: 'Flatford Mill', tag: 'After John Constable, 1816-17', file: 'c2/flatford',
          type: 'trays',
          memory: 'A boy on a towing horse at a lock on a summer river. Her note: "Constable never went abroad. He said he had all he needed at home. I am going home. I will try to believe him."'
        },
        {
          id: 'salisbury', title: 'Salisbury Cathedral from the Bishop\'s Grounds', tag: 'After John Constable, c. 1825', file: 'c2/salisbury',
          type: 'seven',
          outline: [[0.57, 0.14], [0.64, 0.14], [0.65, 0.42], [0.65, 0.55], [0.72, 0.57], [0.79, 0.60], [0.86, 0.67], [0.86, 0.77], [0.51, 0.77], [0.50, 0.62], [0.56, 0.55], [0.56, 0.42]],
          memory: 'A cathedral spire framed by trees, cattle at the water. Tucked into the frame is a railway ticket home, bought, and dated a year to the week after Skagen. Her note: "Eleven days on the spire. When it is dry I go."'
        },
        {
          id: 'temeraire', title: 'The Fighting Temeraire', tag: 'After Turner, 1839', file: 'c2/temeraire',
          finale: true, chain: ['jigsaw', 'loom', 'lens'],
          memory: 'An old warship towed upriver at sunset to be broken up. Rolled inside: a claim ticket for a crate sent from Paris and never collected, and a second scrap of canvas. It joins the first along one edge, and together they show part of a hand holding a brush. It is not her hand.',
          reward: 'fragment'
        }
      ]
    }
  ]
});
