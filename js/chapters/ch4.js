// Chapter 4: Japan. See docs/authoring.md for the format and docs/story-bible.md for the story.
Story.chapter({
  n: 4, name: 'Japan',
  stages: [
    {
      name: 'Edo', map: 'edo.jpg',
      keyText: 'Folded behind this print: a visitor\'s pass to a restorer\'s storeroom in Ueno. The last picture can be restored now.',
      spots: { shower: [500, 455], plum: [150, 430], kajikazawa: [860, 500], kanbara: [330, 250], ejiri: [610, 300], fireworks: [700, 520], cat: [900, 250], suido: [180, 210], kinryuzan: [760, 390], oniji: [462, 175] },
      puzzles: [
        {
          id: 'shower', title: "Sudden Shower over Shin-Ohashi Bridge", tag: "Hiroshige, 1857",
          how: "The picture is cut into overlapping strips, sorted into five trays under coloured glass. Pick a tray, drag its strips onto the table and fit them together. A strip keeps the colour of its glass until it locks onto another strip. There is no board: build it anywhere.",
          par: 480,
          stages: [{ type: 'trays', scene: 'shower', cfg: { bands: 8, cuts: 3, overlap: 0.3, seed: 91 } }],
          memory: "People run for cover on a bridge in the rain. A stamp on the back reads \"Restored, Ueno\" with last year's date. Beside it, in Agnes's hand: \"She does better work than I ever did.\""
        },
        {
          id: 'plum', cover: 'plum', title: "Plum Garden at Kameido", tag: "Hiroshige, 1857",
          how: "Three rings of eight around the middle, and a longer tangle than before. The hole must end up in the middle.",
          par: 420,
          stages: [{ type: 'rings', scene: 'plumround', cfg: { rings: 3, sectors: 8, moves: 300, seed: 92 } }],
          memory: "A plum branch so close that it hides the garden behind it. A label in two languages: \"Repaired by M., daughter of a restorer, she tells us.\" Agnes was here. She stood in this storeroom and read the same label."
        },
        {
          id: 'kajikazawa', title: "Kajikazawa in Kai Province", tag: "Hokusai, c. 1830-33",
          how: "Push rows sideways and columns up or down. Twenty-four squares, and ten pushes went into the tangle.",
          par: 480,
          stages: [{ type: 'loom', scene: 'kajikazawa', cfg: { cols: 6, rows: 4, moves: 10, seed: 93 } }],
          memory: "A fisherman leans out over the sea, holding four lines. Agnes's note: \"He cannot see what he has caught. He only knows the lines are still taut. Forty years I held mine and never pulled.\""
        },
        {
          id: 'kanbara', title: "Evening Snow at Kanbara", tag: "Hiroshige, c. 1833-34",
          how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
          par: 300,
          stages: [{ type: 'seven', scene: 'kanbara', cfg: { shape: ['xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx'], at: [0.48, 0.411], side: 0.0731, pieces: 7, seed: 94 } }],
          memory: "Three travellers in the snow, and none of them looks at the others. On the back: \"I walked past her door twice. The third time it was snowing and I had run out of reasons.\""
        },
        {
          id: 'ejiri', title: "Ejiri in Suruga Province", tag: "Hokusai, c. 1830-33",
          how: "Thirty stretched tiles, and some are upside down: tap a selected tile again to turn it.",
          par: 420,
          stages: [{ type: 'swap', scene: 'ejiri', cfg: { cols: 6, rows: 5, uneven: true, rotate: true, seed: 95 } }],
          memory: "A gust tears the papers out of a traveller's hands and sends them over the fields. Agnes: \"Everything I meant to say to her went like that, the moment she opened the door.\""
        },
        {
          id: 'fireworks', title: "Fireworks at Ryogoku", tag: "Hiroshige, 1858",
          how: "Thirty-five pieces, some upside down, and most of them are night sky. Tap a piece or a group to turn it.",
          par: 600,
          stages: [{ type: 'jigsaw', scene: 'fireworks', cfg: { cols: 5, rows: 7, overlap: 0.3, spin: true, seed: 96 } }],
          memory: "Fireworks over the river, and the whole city on the bridge to watch. This note is not in Agnes's hand: \"Mother arrived the night of the fireworks. We stood on the bridge and did not know how to begin.\""
        },
        {
          id: 'cat', title: "Asakusa Rice Fields and Torinomachi Festival", tag: "Hiroshige, 1857",
          how: "Strips under coloured glass again, and more of them. A strip keeps the colour of its glass until it locks onto another strip.",
          par: 540,
          stages: [{ type: 'trays', scene: 'cat', cfg: { bands: 10, cuts: 3, overlap: 0.3, seed: 97 } }],
          memory: "A white cat at a window, watching a procession it will not join. A new handwriting, small and upright: \"She sits like this every morning in my front room, looking out. I have not asked how long she means to stay.\""
        },
        {
          id: 'suido', title: "Suido Bridge and Surugadai", tag: "Hiroshige, 1857", file: 'c4/suido', type: 'swap',
          memory: "A paper carp the size of a house swims over the city on the boys' festival. On the back, in the small upright hand: \"My teacher hung one out for me every May, though I was a girl. He said the carp did not mind.\""
        },
        {
          id: 'kinryuzan', title: "Kinryuzan Temple at Asakusa", tag: "Hiroshige, 1856", file: 'c4/kinryuzan', type: 'lens',
          memory: "A great red lantern hangs in a temple gate, and the snow comes down behind it. Agnes, on the mount: \"Asakusa. M. bought me a hot drink and paid before I could. I let her. It is the first thing I have let anyone do for me in years.\""
        },
        {
          id: 'oniji', finale: true, title: "The Actor Otani Oniji III as Edobei", tag: "Sharaku, 1794. From the storeroom in Ueno",
          how: "Three stages. First fit the strips from the five trays together. What you rebuild is still distorted. Lay the lenses to set every square right, and you have a picture of scrambled tiles. Swap those into place and turn the ones that are upside down.",
          par: 900,
          stages: [
            { type: 'trays', scene: 'oniji', feeds: true, cfg: { bands: 8, cuts: 2, overlap: 0.3, seed: 98 } },
            { type: 'lens', scene: 'oniji', feeds: true, cfg: { cols: 4, rows: 5, kinds: 4, stack: 2, seed: 99 } },
            { type: 'swap', scene: 'oniji', cfg: { cols: 4, rows: 5, uneven: true, rotate: true, seed: 100 } }
          ],
          memory: "An actor with his hands thrust out, caught in the moment before he acts. Behind the print is a page from a railway guide: the stations of the Tokaido, the old road west. In the small upright hand: \"We have taken the slow road. Mother wants to see the way my father came.\""
        }
      ]
    },
    {
      name: "The Tokaido road", map: "c4-2-tokaido.jpg",
      spots: { hara: [140, 90], rokugo: [870, 100], mishima: [120, 300], shono: [360, 320], okabe: [910, 300], fuchu: [250, 470], arai: [470, 480], okazaki: [700, 470], yokkaichi: [640, 280], kameyama: [880, 470] },
      keyText: "Tucked behind this print: two tickets for the train west, punched, and a list of the old post stations with most of them ticked. The last picture here can be restored now.",
      puzzles: [
        {
          id: 'rokugo', title: "Ferry on the Rokugo River", tag: "Kiyonaga, c. 1784", file: 'c4/rokugo', type: 'jigsaw',
          memory: "A ferry crosses the river at Kawasaki, the first stop out of the city, and nobody aboard looks at the water. A letter in the foreign hand: \"A., we landed at Yokohama with one trunk and her. The ferryman would not take my money for her. He lifted her over the side as if she were his own.\""
        },
        {
          id: 'mishima', title: "Mishima: Morning Mist", tag: "Hiroshige, c. 1833-34", file: 'c4/mishima', type: 'lens',
          memory: "Travellers pass a shrine gate, and the mist has taken everything but the nearest of them. Agnes, in pencil on the mount: \"She asked what he was like. I said tall. It was the only true thing I could find in time, and she nodded as if I had said a great deal.\""
        },
        {
          id: 'shono', title: "Shono: Driving Rain", tag: "Hiroshige, c. 1833-34", file: 'c4/shono', type: 'swap',
          memory: "Bearers run downhill with their heads down, and the rain comes in sideways. In the small upright hand: \"Mother walks faster than I do. She says she has stood still for forty-five years and has no patience left for it. We were wet through by noon. She laughed.\""
        },
        {
          id: 'okabe', title: "Okabe: Utsu Mountain", tag: "Hiroshige, c. 1833-34", file: 'c4/okabe', type: 'loom',
          memory: "A path squeezes between two steep green mountains. A letter, the ink gone brown: \"A., the little one sleeps on my back all through the pass. When she wakes she pulls my hair to make me stop at every stream. I stop. Who else is there to obey?\""
        },
        {
          id: 'fuchu', title: "Fuchu: The Abe River", tag: "Hiroshige, c. 1833-34", file: 'c4/fuchu', type: 'trays',
          memory: "Porters carry travellers across a wide river, the water up to their waists. M.: \"We crossed by the new bridge, which was dull. Mother said she would rather have been carried. I offered. She laughed, and then she took my arm for the rest of the day.\""
        },
        {
          id: 'arai', title: "Arai: Ferryboats", tag: "Hiroshige, c. 1833-34", file: 'c4/arai', type: 'seven',
          outline: [[0.43, 0.25], [0.49, 0.17], [0.6, 0.15], [0.67, 0.31], [0.62, 0.46], [0.61, 0.62], [0.53, 0.67], [0.44, 0.63], [0.42, 0.48]],
          memory: "Two boats cross the bay: one carries a lord's baggage under flags, the other everyone else. Agnes: \"On the ferry M. showed me how to fold a paper crane. Her fingers are quicker than mine. I folded one badly, and she kept it. I saw her put it in her purse.\""
        },
        {
          id: 'okazaki', title: "Okazaki: Yahagi Bridge", tag: "Hiroshige, c. 1833-34", file: 'c4/okazaki', type: 'rings',
          memory: "A procession crosses a bridge so long that its far end is lost among the houses. Behind it, an inn's receipt for two rooms, paid in Agnes's name. Underneath, in the small upright hand: \"She took two rooms and then slept in a chair in mine.\""
        },
        {
          id: 'yokkaichi', title: "Yokkaichi: Mie River", tag: "Hiroshige, c. 1833-34", file: 'c4/yokkaichi', type: 'swap',
          memory: "A man chases his hat along a dyke while a willow bends in the wind. Agnes: \"Lost my hat at Yokkaichi. M. laughed out loud, then looked frightened that she had. I would give a great deal more than a hat to hear it again.\""
        },
        {
          id: 'kameyama', title: "Kameyama: Clear Weather after Snow", tag: "Hiroshige, c. 1833-34", file: 'c4/kameyama', type: 'jigsaw',
          memory: "A procession climbs a white slope under pines heavy with snow. M.: \"My teacher's wife bought my first winter coat. She sewed my name into it in two alphabets, in case my father's people ever came looking. Nobody came, until this winter.\""
        },
        {
          id: 'hara', title: "Hara: Mount Fuji in the Morning", tag: "Hiroshige, c. 1833-34", file: 'c4/hara', finale: true, chain: ['jigsaw', 'swap'],
          memory: "Two travellers walk under a mountain so tall that its peak breaks through the frame. On thin blue paper, in the foreign hand: \"A., every morning I paint this mountain and every morning it will not sit for me. It is like you in that.\" Beneath, M.: \"We are going to the lake below it.\""
        }
      ]
    },
    {
      name: "Mount Fuji", map: "c4-3-fuji.jpg",
      spots: { redfuji: [140, 90], mishimapass: [860, 90], yoshida: [120, 300], senju: [330, 320], totomi: [620, 300], kanaya: [880, 300], fujimigahara: [140, 480], umezawa: [500, 480], mannen: [740, 470], misaka: [900, 480] },
      keyText: "Wedged behind this print: a ticket for the ferry across the lake, and a postcard of the mountain, written on and never sent. The last picture here can be restored now.",
      puzzles: [
        {
          id: 'mishimapass', title: "Mishima Pass in Kai Province", tag: "Hokusai, c. 1830-33", file: 'c4/mishimapass', type: 'jigsaw',
          memory: "Three men link arms around a huge tree to measure it, and the mountain watches. M.: \"Mother tried to put her arms around me on the station platform. Neither of us knew where our hands should go. We are better at it now. Not good.\""
        },
        {
          id: 'yoshida', title: "Yoshida on the Tokaido", tag: "Hokusai, c. 1830-33", file: 'c4/yoshida', type: 'lens',
          memory: "In a teahouse, women show the travellers the mountain through an open window. Agnes: \"The landlady asked if M. was my daughter. I said yes before I could think. M. poured the tea and did not spill a drop. Her hands shook afterwards.\""
        },
        {
          id: 'senju', title: "Senju in Musashi Province", tag: "Hokusai, c. 1830-33", file: 'c4/senju', type: 'swap',
          memory: "A man leads a horse past the sluice gates, and the horse has eyes only for the grass. M.: \"I remember being lifted up to touch a horse's nose. My father's hands were under my arms. I remember the hands, and not his face.\""
        },
        {
          id: 'totomi', title: "In the Mountains of Totomi Province", tag: "Hokusai, c. 1830-33", file: 'c4/totomi', type: 'loom',
          memory: "Sawyers work a great beam propped high in the air, and smoke rises from a fire below. Agnes: \"M. works like her teacher: slowly, and nothing added. I work fast and talk to the picture. She says her father did too. She did not say it kindly. Then she did.\""
        },
        {
          id: 'kanaya', title: "Fuji from Kanaya on the Tokaido", tag: "Hokusai, c. 1830-32", file: 'c4/kanaya', type: 'trays',
          memory: "Porters carry a whole procession over a broad river, the water breaking white around them. A letter in the foreign hand: \"A., there are no bridges on these rivers, by law. A small girl crosses on my shoulders and calls it flying. I wish you could hear her.\""
        },
        {
          id: 'fujimigahara', title: "Fujimigahara in Owari Province", tag: "Hokusai, c. 1830-33", file: 'c4/fujimigahara', type: 'seven',
          outline: [[0.535, 0.215], [0.64, 0.24], [0.73, 0.33], [0.785, 0.46], [0.795, 0.6], [0.77, 0.74], [0.71, 0.85], [0.62, 0.92], [0.51, 0.935], [0.41, 0.9], [0.33, 0.81], [0.29, 0.68], [0.285, 0.54], [0.32, 0.39], [0.39, 0.28], [0.46, 0.23]],
          memory: "A cooper works inside an enormous barrel, and through it, far off, the mountain sits like a pebble. Agnes: \"Among his papers is a sketch of this, made in the first year. M. thinks he drew it for her. I think it was for me. We have agreed not to settle it.\""
        },
        {
          id: 'umezawa', title: "Umezawa in Sagami Province", tag: "Hokusai, c. 1830-33", file: 'c4/umezawa', type: 'rings',
          memory: "Cranes stand in a marsh below the mountain, and two more fly in. M.: \"Mother says cranes keep one mate for life. I said that is a story for children. She said yes, and she ought to have told it to me when I was one.\""
        },
        {
          id: 'mannen', title: "Beneath Mannen Bridge at Fukagawa", tag: "Hokusai, c. 1830-33", file: 'c4/mannen', type: 'swap',
          memory: "Under the arch of a tall bridge, far away, the mountain fits exactly. A label on the back, in a hand that is neither Agnes's nor M.'s: \"Returned in good order from the Ueno workshop, with thanks to the daughter.\" The inn hangs it in the hall. M. pretends not to be proud."
        },
        {
          id: 'misaka', title: "Misaka Pass in Kai Province", tag: "Hiroshige, 1858", file: 'c4/misaka', type: 'jigsaw',
          memory: "A path drops steeply to a lake, and the mountain rises white on the far side. Agnes: \"Painted it from the jetty this morning. The first brush I have held for myself in twenty years. M. watched and said nothing. Then she said: you hold it the way I do.\""
        },
        {
          id: 'redfuji', title: "A Mild Breeze on a Fine Day", tag: "Hokusai, c. 1830-33", file: 'c4/redfuji', finale: true, chain: ['swap', 'rings'], cx: 0.6,
          memory: "The mountain alone, red in the early sun, under a sky of small clouds. Behind it, in the small upright hand: \"My father worked in Kyoto first, for a temple, before he came to Ueno. Mother wants to see what he restored there. So do I. I have never been.\""
        }
      ]
    },
    {
      name: "Kyoto", map: "c4-4-kyoto.jpg",
      keyText: "Slipped behind this print: a temple's receipt for a gift, made out in two names, and a note of the hours its gates are open. The last picture here can be restored now.",
      puzzles: [
        {
          id: 'kiyomizu', title: "Kiyomizu Temple", tag: "Hiroshige, c. 1834", file: 'c4/kiyomizu', type: 'jigsaw',
          memory: "A temple stands on its stilts above a hillside of blossom, and below it people take tea under lanterns. M.: \"The old priest remembered the foreigner with the little girl. He said I sat under the veranda all day drawing on the boards with water. I still do that when I am thinking.\""
        },
        {
          id: 'gion', title: "The Gion Shrine in Snow", tag: "Hiroshige, c. 1834", file: 'c4/gion', type: 'lens',
          memory: "Two women walk under umbrellas through a shrine gate in falling snow. Agnes: \"M. bought two charms. One is for safe travel. She would not tell me what the other was for. The priest told me afterwards: it is for a family that has been apart.\""
        },
        {
          id: 'kinkakuji', title: "The Temple of the Golden Pavilion", tag: "Hiroshige, c. 1834", file: 'c4/kinkakuji', type: 'swap',
          memory: "A golden pavilion stands at the edge of its pond, with a round hill behind. Agnes, on the mount: \"His work is here. A screen in a side hall, cleaned and mended the year she was born, or near it. I knew his hand at once. I had forgotten that I would.\""
        },
        {
          id: 'tsuten', title: "Red Maples at the Tsuten Bridge", tag: "Hiroshige, c. 1834", file: 'c4/tsuten', type: 'loom',
          memory: "Autumn maples hang over a gorge, and people sit beneath them, eating and drinking. M.: \"Mother asked what my teacher was like. I said: patient, and he smelled of glue. She said her other daughter hated that smell as a child. She stopped there. I did not ask.\""
        },
        {
          id: 'arashiyama', title: "Cherry Blossoms at Arashiyama", tag: "Hiroshige, c. 1834", file: 'c4/arashiyama', type: 'trays',
          memory: "A boat shoots down a fast river between banks of cherry blossom. A letter in the foreign hand: \"A., I take the child to the river and tell her about a woman who painted water better than I ever could. She asks if the woman is coming. I say perhaps. Forgive me that.\""
        },
        {
          id: 'katada', title: "Descending Geese at Katada", tag: "Hiroshige, c. 1834", file: 'c4/katada', type: 'seven',
          outline: [[0.495, 0.50], [0.53, 0.50], [0.545, 0.58], [0.57, 0.66], [0.585, 0.79], [0.645, 0.82], [0.625, 0.885], [0.58, 0.905], [0.45, 0.905], [0.415, 0.84], [0.445, 0.78], [0.45, 0.66], [0.49, 0.58]],
          memory: "Geese come down over the lake, and a sailing boat makes for the shore. M.: \"My teacher's wife used to say a child left with you is a letter you must answer every day. She answered me for forty years. Today I wrote to her grave that Mother has come.\""
        },
        {
          id: 'yodo', title: "The Yodo River", tag: "Hiroshige, c. 1834", file: 'c4/yodo', type: 'rings',
          memory: "A crowded passenger boat goes downriver by moonlight, and a seller paddles alongside. Agnes: \"The night boat, because M. took it as a child and wanted to again. She fell asleep against my shoulder within ten minutes. I did not move for two hours.\""
        },
        {
          id: 'shijo', title: "Evening Cool on the Riverbed at Shijo", tag: "Hiroshige, c. 1834", file: 'c4/shijo', type: 'swap',
          memory: "People eat on platforms over the river in the cool of the evening, and lanterns light the far bank. M.: \"Mother eats everything she is given and then describes it at length. My teacher was the same. I seem to collect people who talk with their mouths full.\""
        },
        {
          id: 'goldfish', title: "Goldfish", tag: "Utamaro, c. 1802", file: 'c4/goldfish', type: 'jigsaw',
          memory: "A mother leans on a box while her small son peers into a bowl of goldfish. M. has written only: \"Restored for a family in Kyoto. I did this one three times. The child's face would not come right. I did not know then what I was trying to put back.\""
        },
        {
          id: 'ishiyama', title: "Autumn Moon at Ishiyama", tag: "Hiroshige, c. 1834", file: 'c4/ishiyama', finale: true, chain: ['jigsaw', 'lens'],
          memory: "A full moon over a temple on a hill, and a long bridge far off across the lake. Behind it, a letter forty years old from an inn on the Kiso road, addressed to the Ueno workshop: \"We are keeping a parcel for the child's mother, as he asked.\" Nobody knew who the mother was. Until now."
        }
      ]
    },
    {
      name: "The Kiso road", map: "c4-5-kiso.jpg",
      keyText: "Folded behind this print: a hand-drawn map of the old mountain road, with one inn marked in red ink. The last picture here can be restored now.",
      puzzles: [
        {
          id: 'itahana', title: "Itahana", tag: "Eisen, c. 1835-36", file: 'c4/itahana', type: 'jigsaw',
          memory: "Travellers bend into the snow beside a river at night. Agnes: \"The mountain road in winter. My knees are sixty-five, whatever the rest of me thinks. M. carries my bag and pretends it is light. I pretend to believe her. We are both good at this now.\""
        },
        {
          id: 'karuizawa', title: "Karuizawa", tag: "Hiroshige, c. 1835-38", file: 'c4/karuizawa', type: 'lens',
          memory: "A traveller lights his pipe at a bonfire in the dark while the horse waits. A letter in the foreign hand, the writing loose and large: \"A., I am not well this winter. We go back to Tokyo by the mountain road, slowly. She asks why I cough. I say it is the cold.\""
        },
        {
          id: 'nojiri', title: "The Ina River Bridge at Nojiri", tag: "Eisen, c. 1835-36", file: 'c4/nojiri', type: 'swap',
          memory: "A bridge hangs high over a gorge, and a white torrent pours out beneath it. M.: \"I remember a bridge like this, being told not to look down, and looking down. After that a hand on my shoulder, the whole way across. It is the last thing I remember of him.\""
        },
        {
          id: 'amida', title: "Amida Falls in the Far Reaches of the Kiso Road", tag: "Hokusai, c. 1833", file: 'c4/amida', type: 'loom',
          memory: "A waterfall pours from a round pool at the top of a cliff, and three people sit on the rocks to watch. Agnes: \"M. asked if I thought of her. I said every day. That is not true. Some days I would not let myself. Those were the worst days.\""
        },
        {
          id: 'ono', title: "Ono Falls on the Kiso Road", tag: "Hokusai, c. 1833", file: 'c4/ono', type: 'trays',
          memory: "A tall waterfall falls beside a small red shrine, and travellers stop on the bridge to look. M.: \"Mother left a coin at the shrine for my father. She did not know what to say, so she said his name. I have never heard anyone say it but me.\""
        },
        {
          id: 'seba', title: "Seba", tag: "Hiroshige, c. 1835-38", file: 'c4/seba', type: 'seven',
          outline: [[0.22, 0.895], [0.3, 0.84], [0.5, 0.785], [0.595, 0.76], [0.6, 0.67], [0.625, 0.605], [0.665, 0.625], [0.665, 0.71], [0.66, 0.8], [0.66, 0.84], [0.57, 0.895], [0.42, 0.95], [0.24, 0.965]],
          memory: "A boatman poles a laden boat home under a full moon and wind-blown willows. Agnes: \"We talk at night now. She tells me about her teacher. I tell her about my other daughter. She asks if she may meet her. I have not yet said that my other daughter does not know she exists.\""
        },
        {
          id: 'nagakubo', title: "Nagakubo", tag: "Hiroshige, c. 1835-38", file: 'c4/nagakubo', type: 'rings',
          memory: "Travellers cross a long bridge at moonrise, and two dogs play in the road. M.: \"The innkeeper's granddaughter met us at the bridge with a lantern. Her grandmother kept the parcel forty years and died last spring. We are a year late. Mother cried. I have not, yet.\""
        },
        {
          id: 'mochizuki', title: "Mochizuki", tag: "Hiroshige, c. 1835-38", file: 'c4/mochizuki', type: 'swap',
          memory: "Travellers climb a road under tall pines by moonlight. A letter in the foreign hand, never posted: \"A., the woman at the inn nursed us both through the worst week. When I am well I will send her something of value. I have nothing of value but you, and that I cannot send.\""
        },
        {
          id: 'suhara', title: "Suhara", tag: "Hiroshige, c. 1835-38", file: 'c4/suhara', type: 'jigsaw',
          memory: "Travellers run for a shrine as a downpour flattens everything. Agnes: \"Rain all day, so M. mended a print for the innkeeper and I held the lamp. Forty-five years I have done this for other people's pictures. I never once held the lamp for my own child.\""
        },
        {
          id: 'oi', title: "Oi", tag: "Hiroshige, c. 1835-38", file: 'c4/oi', finale: true, chain: ['jigsaw', 'lens', 'swap'],
          memory: "Travellers huddle under snow-laden hats on a mountain road. In the parcel at the inn, wrapped in oilcloth, lies a fourth scrap: a child's shoulder, and a hand resting on it. With it, in the small upright hand: \"If you have come this far, you are family. There are three more.\" And a ticket for the ship to San Francisco.",
          reward: 'fragment'
        }
      ]
    }

  ]
});
