// Chapter 3: France. See docs/authoring.md for the format and docs/story-bible.md for the story.
Story.chapter({
  n: 3, name: 'France',
  stages: [
    {
      name: 'Paris', map: 'paris.jpg',
      keyText: 'Pinned behind this canvas: the key to a studio under the roofs in the rue Lepic. The last picture here can be restored now.',
      spots: { twosisters: [560, 470], lilies: [880, 500], wheat: [720, 250], millinery: [480, 280], bath: [330, 480], rowers: [150, 470], toilette: [620, 130], blutefin: [90, 130], placehavre: [900, 110], moulin: [205, 215] },
      puzzles: [
        {
          id: 'twosisters', title: "Two Sisters (On the Terrace)", tag: "After Renoir, 1881",
          how: "Thirty-six pieces, some upside down. Tap a piece or a group to turn it. Pieces lock when they face the same way.",
          par: 540,
          stages: [{ type: 'jigsaw', scene: 'twosisters', cfg: { cols: 6, rows: 6, overlap: 0.3, spin: true, seed: 81 } }],
          memory: "The crate from the harbour office was posted in Paris forty years ago and never collected. Eight canvases wrapped in French newspaper, and the brushwork is not hers. On the back of this one: \"For A. The little one already has your hands.\""
        },
        {
          id: 'lilies', title: "Water Lilies", tag: "After Monet, 1906",
          how: "Lay the lenses to set every square right: Mirror, Flip, Slide and Lift. A square may need two, or none. The squares do not say which lenses lie on them.",
          par: 420,
          stages: [{ type: 'lens', scene: 'lilies', cfg: { cols: 4, rows: 4, kinds: 4, stack: 2, seed: 82 } }],
          memory: "Water with no shore and no sky. A note is tucked into the stretcher, in the same foreign hand: \"You asked where the picture ends. It does not. That was your whole trouble with me.\""
        },
        {
          id: 'wheat', title: "Stacks of Wheat (End of Summer)", tag: "After Monet, 1890-91",
          how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
          par: 240,
          stages: [{ type: 'seven', scene: 'wheat', cfg: { shape: ['....xxx....', '...xxxxx...', '..xxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx'], at: [0.571, 0.265], side: 0.1165, pieces: 7, seed: 83 } }],
          memory: "Two stacks in the last light. He painted the same field again and again, the note says, \"because you would not sit for me, and the field never refused.\" Agnes kept the letter. She never answered it."
        },
        {
          id: 'millinery', title: "The Millinery Shop", tag: "After Degas, 1879-86",
          how: "Thirty stretched tiles, and some are upside down: tap a selected tile again to turn it.",
          par: 420,
          stages: [{ type: 'swap', scene: 'millinery', cfg: { cols: 6, rows: 5, uneven: true, rotate: true, seed: 84 } }],
          memory: "A shop full of hats and nobody buying. Pencilled on the frame: \"Rue de la Paix, where she worked the first winter.\" Agnes always said she learned her trade at home. She learned it selling hats in Paris, and painting at night."
        },
        {
          id: 'bath', title: "The Child's Bath", tag: "After Cassatt, 1893",
          how: 'One thing has been cut out of the picture. Seven plain pieces fill the hole exactly. Tap a piece to turn it, drag it to move it. A piece snaps wherever it fits inside the hole. Fill the whole hole and the missing part comes back.',
          par: 300,
          stages: [{ type: 'seven', scene: 'bath', cfg: { shape: ['xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx'], at: [0.65, 0.7155], side: 0.0469, pieces: 7, seed: 85 } }],
          memory: "A woman washes a child's feet. You have seen that small dark head before, in a blue room full of sun. In the corner, under the paint, someone has written a name and scraped it out again."
        },
        {
          id: 'rowers', title: "The Rowers' Lunch", tag: "After Renoir, 1875",
          how: "Three rings of eight around the middle. Slide pieces along a ring, across to the next one, or through the middle. The hole must end up in the middle.",
          par: 420,
          stages: [{ type: 'rings', scene: 'rowers', cfg: { rings: 3, sectors: 8, moves: 260, seed: 86 } }],
          memory: "Lunch by the river, three friends and an empty chair. On the back: \"The Sunday you did not come.\" It is the river from her first copy. She was on the other bank."
        },
        {
          id: 'toilette', title: "Woman at Her Toilette", tag: "After Morisot, 1875-80",
          how: "Push rows sideways and columns up or down. What leaves one edge comes back in at the other.",
          par: 420,
          stages: [{ type: 'loom', scene: 'toilette', cfg: { cols: 5, rows: 4, moves: 8, seed: 87 } }],
          memory: "A woman seen from behind, pinning up her hair before a mirror that shows nothing. His note: \"You never let me paint your face. So I painted everyone else's and thought of yours.\""
        },
        {
          id: 'blutefin', title: "Terrace at the Moulin de Blute-Fin, Montmartre", tag: "After Van Gogh, 1887", file: 'c3/blutefin', type: 'swap',
          memory: "A wooden lookout above the roofs of Montmartre, two figures at the rail. The concierge in the rue Lepic kept it for the tenant who never came back. On the stretcher: \"Three hundred steps from my door. You climbed them in your shop shoes and said Paris looked small. You were lying, A., and laughing.\""
        },
        {
          id: 'placehavre', title: "The Place du Havre, Paris", tag: "After Pissarro, 1893", file: 'c3/placehavre', type: 'trays',
          memory: "Cabs and umbrellas in the square outside the Gare Saint-Lazare. Pasted to the back is a railway timetable: trains to Vernon, Sundays, the 7.40 underlined twice. Below it, very small, in Agnes's hand: \"Yes.\""
        },
        {
          id: 'moulin', cover: 'moulin', finale: true, title: "At the Moulin Rouge", tag: "After Toulouse-Lautrec, 1892-95. From the studio in the rue Lepic",
          how: "Three stages. First swap the stretched tiles and turn the ones that are upside down. What you rebuild is a tangle of rows and columns. Push those straight, and you have a disc of scrambled rings. Slide the rings home, so that the hole ends up in the middle.",
          par: 900,
          stages: [
            { type: 'swap', scene: 'moulinround', feeds: true, cfg: { cols: 5, rows: 5, uneven: true, rotate: true, seed: 88 } },
            { type: 'loom', scene: 'moulinround', feeds: true, cfg: { cols: 4, rows: 4, moves: 6, seed: 89 } },
            { type: 'rings', scene: 'moulinround', cfg: { rings: 3, sectors: 8, moves: 200, seed: 90 } }
          ],
          memory: "In the studio under the roofs, still on the easel, the last of his Paris copies: a crowded table at night, and at the edge a face lit green from below. Tucked into the frame is a card from an inn at Giverny: one room, June to September, \"for two painters\"."
        }
      ]
    },
    {
      name: 'Giverny', map: 'c3-2-giverny.jpg',
      spots: { 'giverny-andelys': [400, 505] },
      keyText: 'Found behind this picture: a brass key on a wooden tag, room 4 at the inn, where his canvases have waited in a cupboard for forty-five years. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'giverny-poppies', title: "Poppy Field (Giverny)", tag: "After Monet, 1890-91", file: 'c3/poppies', type: 'swap',
          memory: "A field of poppies under a row of poplars, one of the canvases he left at the inn. On the back: \"Painted the morning you came. You walked straight into the field in your good shoes, and I let the red have you.\""
        },
        {
          id: 'giverny-bridge', title: "Water Lily Pond", tag: "After Monet, 1900", file: 'c3/lilypond', type: 'seven',
          outline: [[0.20, 0.27], [0.35, 0.21], [0.55, 0.17], [0.75, 0.18], [1.0, 0.21], [1.0, 0.37], [0.75, 0.35], [0.55, 0.35], [0.40, 0.38], [0.31, 0.45], [0.26, 0.49], [0.21, 0.45], [0.20, 0.34]],
          memory: "A green footbridge over a pond of lilies. He painted it from the lane, the note says, because the gardeners would not let him in. \"You stood on my shoulders to see over the wall and told me what was there. I painted what you told me.\""
        },
        {
          id: 'giverny-irises', title: "Irises", tag: "After Monet, 1914-17", file: 'c3/irises', type: 'rings',
          memory: "Irises crowd the water until there is no edge left. A dried flower is tied to the stretcher with thread, brown and thin as paper. The label: \"A. picked it from the great man's garden. I said it was stealing. She said it was restoring.\""
        },
        {
          id: 'giverny-haymaking', title: "Haymaking at Eragny", tag: "After Pissarro, 1892", file: 'c3/haymaking', type: 'jigsaw',
          memory: "Haymakers at work under apple trees. On the back is a list in Agnes's hand: bread, cheese, two peaches, turpentine, \"his hat, which he will forget\". It is the only list of hers you have ever seen with a joke in it."
        },
        {
          id: 'giverny-andelys', title: "Les Andelys, Cote d'Aval", tag: "After Signac, 1886", file: 'c3/andelys', type: 'loom',
          memory: "A river town made of dots, and a white bank in the sun. A boatman's ticket is pasted to the back: one boat, one day, two passengers. In the foreign hand: \"You rowed. I was not allowed to. You said Danish girls are born holding oars.\""
        },
        {
          id: 'giverny-vetheuil', title: "Vetheuil", tag: "After Monet, 1901", file: 'c3/vetheuil', type: 'swap',
          memory: "A church on a hill and its double in the river, pink in the evening. His note: \"We missed the last train and walked home along the water. You said nothing for an hour, and then that you would never forget this, as if it were a sad thing.\""
        },
        {
          id: 'giverny-garden', title: "Woman in a Garden", tag: "After Morisot, 1882-83", file: 'c3/womangarden', type: 'lens',
          memory: "A woman in dark blue sits in a garden, her face shaded by her hat. \"The nearest you ever came to sitting for me,\" he wrote. \"You were reading and did not know. When you saw it, you took my brush and painted the hat bigger.\""
        },
        {
          id: 'giverny-flowers', title: "Spring Flowers", tag: "After Monet, 1864", file: 'c3/springflowers', type: 'trays',
          memory: "Lilacs, peonies and roses heaped up in a garden. A note in Agnes's hand, the pencil pressed hard: \"From the inn garden. Madame says he is a good man. Madame says a great many things.\""
        },
        {
          id: 'giverny-portmarly', title: "The Seine at Port-Marly, Piles of Sand", tag: "After Sisley, 1875", file: 'c3/portmarly', type: 'jigsaw',
          memory: "Sand heaped on a quay, and boats on a bright river. On the back, a quick pencil sketch of a woman rowing, dated late August. \"The last good day,\" he wrote. \"You were ill in the morning and well by noon, and neither of us thought about it.\""
        },
        {
          id: 'giverny-bennecourt', finale: true, title: "On the Bank of the Seine, Bennecourt", tag: "After Monet, 1868. From room 4 at the inn", file: 'c3/bennecourt', chain: ['swap', 'lens'],
          memory: "A woman in a striped dress sits on the riverbank, a boat waiting below her. Folded behind it is the inn's bill for the summer, paid on the first of September, and his line across the bottom: \"She takes the morning train north. I take the night train south.\""
        }
      ]
    },
    {
      name: 'Provence', map: 'c3-3-tarascon.jpg',
      keyText: 'Found behind this picture: a frame-maker\'s receipt for one canvas, kept back "until the gentleman sends word". The last picture here can be restored now.',
      puzzles: [
        {
          id: 'arles-poetsgarden', title: "The Poet's Garden", tag: "After Van Gogh, 1888", file: 'c3/poetsgarden', type: 'swap',
          memory: "A public garden in Arles, thick with bushes in a yellow light. A frame-maker's granddaughter found his canvases in the loft. \"He came in October with one bag,\" her grandfather used to say, \"and asked for any work at all. He paid his rent in pictures.\""
        },
        {
          id: 'arles-mistral', title: "Arlesiennes (Mistral)", tag: "After Gauguin, 1888", file: 'c3/mistral', type: 'jigsaw',
          memory: "Women in black shawls walk against the wind past a red fence. A letter, never sent: \"A., the wind here blows for three days, and everyone forgives what is said while it blows. I have said a great deal to you this week.\""
        },
        {
          id: 'arles-arlesienne', title: "L'Arlesienne: Madame Ginoux", tag: "After Van Gogh, 1888-89", file: 'c3/arlesienne', type: 'lens',
          memory: "A woman at a cafe table, chin on her hand, books in front of her. On the back, in the foreign hand: \"She reads all day and looks at no one. I paint her because she is not you. And because she is, a little.\""
        },
        {
          id: 'arles-oleanders', title: "Oleanders", tag: "After Van Gogh, 1888", file: 'c3/oleanders', type: 'rings', cx: 0.48, cy: 0.5,
          memory: "A jug of oleanders and two yellow books on a table. Down the stretcher he kept a list of letters, one every Monday: October, November, December, January, February. Every line ends the same way: \"no answer\"."
        },
        {
          id: 'arles-cypresses', title: "Wheat Field with Cypresses", tag: "After Van Gogh, 1889", file: 'c3/cypresses', type: 'loom',
          memory: "Wheat in a hot wind, and a cypress like a dark flame. The note is short, for him: \"Walked out to the fields so as not to wait for the post. The post came anyway, with nothing in it.\""
        },
        {
          id: 'arles-lestaque', title: "The Bay of Marseille, Seen from L'Estaque", tag: "After Cezanne, c. 1885", file: 'c3/lestaque', type: 'swap',
          memory: "Red roofs above a blue bay, and the hills beyond Marseille. On the back: \"A ship leaves this bay every day for somewhere. I count them. One day I will be on one, A., and you will not know which.\""
        },
        {
          id: 'arles-saintevictoire', title: "Mont Sainte-Victoire", tag: "After Cezanne, c. 1904", file: 'c3/saintevictoire', type: 'jigsaw',
          memory: "A mountain built of patches of blue and ochre. Pencilled on the stretcher: \"A day's walk to Aix, to see the mountain the old man paints. It would not sit for me either. Nothing in this country will.\""
        },
        {
          id: 'arles-dovecote', title: "The Pigeon Tower at Bellevue", tag: "After Cezanne, 1890", file: 'c3/pigeontower', type: 'seven',
          outline: [[0.33, 0.31], [0.40, 0.25], [0.50, 0.24], [0.525, 0.28], [0.525, 0.60], [0.33, 0.60], [0.33, 0.48], [0.31, 0.42]],
          memory: "A round dovecote among dark trees, its roof in the sun. His note: \"The farmer says pigeons always come home, however far you carry them. I asked him how far. He laughed and said not as far as Denmark.\""
        },
        {
          id: 'arles-planetrees', title: "The Large Plane Trees", tag: "After Van Gogh, 1889", file: 'c3/planetrees', type: 'trays',
          memory: "Road menders under huge plane trees, the trunks twisting like smoke. A print-seller's card is tucked into the frame: he had begun to copy for tourists, three francs a picture. Across it he wrote \"Saving\". He does not say for what."
        },
        {
          id: 'arles-berceuse', finale: true, title: "Madame Roulin Rocking the Cradle (La berceuse)", tag: "After Van Gogh, 1889. Kept back by the frame-maker", file: 'c3/berceuse', chain: ['jigsaw', 'loom'],
          memory: "A woman holds the rope of a cradle we cannot see. Folded behind it is the only letter Agnes ever sent him, four lines, posted in June: \"A girl. Born on the ninth. I cannot keep her. The boat from Denmark reaches Le Havre on the twelfth of September. A.\""
        }
      ]
    },
    {
      name: 'The Normandy coast', map: 'c3-4-lehavre.jpg',
      keyText: 'Found behind this picture: a pass for the quays at Le Havre, stamped twice, seven months apart. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'normandy-pourville', title: "Cliff Walk at Pourville", tag: "After Monet, 1882", file: 'c3/pourville', type: 'jigsaw',
          memory: "Two women on a cliff path in the wind, the sea all round them. At Etretat a fisherman's daughter kept his canvases. Her mother told her he walked the cliffs every day that September, \"always looking north, like a man expecting a parcel\"."
        },
        {
          id: 'normandy-arch', title: "Etretat: The Beach and the Falaise d'Amont", tag: "After Monet, 1885", file: 'c3/etretatbeach', type: 'loom',
          memory: "A white arch of cliff and boats drawn up on the shingle. His note: \"The sea has worn a door through the rock. Patience, the fishermen say. I have none. I have nineteen days.\""
        },
        {
          id: 'normandy-cliff', title: "The Cliff at Etretat", tag: "After Courbet, after 1872", file: 'c3/courbetcliff', type: 'rings', cx: 0.45, cy: 0.5,
          memory: "A dark arch of rock over a cold sea, two boats pulled high. On the back is a tide table for September with one date ringed in red, the twelfth, and beside it in pencil: \"High water at noon. They will come in on the tide.\""
        },
        {
          id: 'normandy-villas', title: "Villas at Trouville", tag: "After Caillebotte, 1884", file: 'c3/trouvillevillas', type: 'swap',
          memory: "Fine villas with red roofs above a pale sea. A note: \"I asked at every house for a room with a cot in it. They looked at my hands, which are a painter's, and at my coat, which is a poor man's, and said no.\""
        },
        {
          id: 'normandy-dock', title: "The Dock of Deauville", tag: "After Boudin, 1891", file: 'c3/dockdeauville', type: 'swap',
          memory: "A tall ship at rest in a quiet dock. Tucked into the frame is a page from a harbour log: the steamer from Denmark, in on the twelfth of September. Among the passengers, one line in a clerk's neat hand: \"Infant, female, in the care of a nurse.\""
        },
        {
          id: 'normandy-storm', title: "Approaching Storm", tag: "After Boudin, 1864", file: 'c3/approachingstorm', type: 'lens',
          memory: "Bathing huts and a crowd in wide skirts under a dark sky. His letter that night: \"She came off the boat in a Danish nurse's arms, and the nurse would not say your name. She did not need to. M. frowns exactly as you do when you match a colour.\""
        },
        {
          id: 'normandy-boats', title: "The Departure of the Boats, Etretat", tag: "After Monet, 1885", file: 'c3/departure', type: 'trays',
          memory: "Boats set out under red sails while the village watches. A child's bonnet is folded between the stretcher bars, hand-knitted, the wool soft from washing. Pinned to it, a slip in Agnes's hand: \"For the wind. Do not let her get cold.\""
        },
        {
          id: 'normandy-customs', title: "The Customs House at Varengeville", tag: "After Monet, 1897", file: 'c3/customshouse', type: 'seven',
          outline: [[0.07, 0.55], [0.18, 0.38], [0.34, 0.33], [0.35, 0.25], [0.45, 0.27], [0.46, 0.33], [0.60, 0.49], [0.58, 0.74], [0.35, 0.79], [0.08, 0.80]],
          memory: "A stone customs house alone on a cliff top. A widow let it to him for the winter, his note says, but the wind came through the walls. \"No place for a baby. We go west, where they say the air is softer.\""
        },
        {
          id: 'normandy-deauville', title: "The Beach at Deauville", tag: "After Boudin, 1864", file: 'c3/deauville', type: 'jigsaw',
          memory: "People sit in the wind beside a bathing hut, a flag on its pole. Along the bottom edge, in the foreign hand: \"Learning: bottles, pins, songs. I know no Danish songs. I sing her Venetian ones, and she sleeps anyway.\""
        },
        {
          id: 'normandy-sainteadresse', finale: true, title: "The Beach at Sainte-Adresse", tag: "After Monet, 1867. From the fisherman's house at Etretat", file: 'c3/sainteadresse', chain: ['trays', 'swap'],
          memory: "Fishing boats on the beach at Sainte-Adresse, with the harbour of Le Havre just round the point. Pinned behind is a passenger list for a steamer to New York the next April: a painter, and his daughter, ten months old. Beside his name, a forwarding address in Brittany."
        }
      ]
    },
    {
      name: 'Brittany', map: 'c3-5-saintmalo.jpg',
      keyText: 'Found behind this picture: the key to a room at the Pension Gloanec, his initial cut into the wooden tag. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'brittany-farm', title: "A Farm in Brittany", tag: "After Gauguin, c. 1894", file: 'c3/bretonfarm', type: 'swap',
          memory: "A farm under heavy trees, red roofs among the fields. The Pension Gloanec in Pont-Aven still keeps its old registers. For that winter, one line: \"L., painter, and M., five months.\" His canvases have been in the attic ever since, left against the rent."
        },
        {
          id: 'brittany-goulphar', title: "Rocks at Port-Goulphar, Belle-Ile", tag: "After Monet, 1886", file: 'c3/portgoulphar', type: 'swap',
          memory: "Rocks standing in a dark sea off Belle-Ile. His note: \"Letters to A., written: eleven. Posted: none. You asked me not to write. It is the first thing you ever asked me for, so I do it.\""
        },
        {
          id: 'brittany-haystacks', title: "Haystacks in Brittany", tag: "After Gauguin, 1890", file: 'c3/haystacks', type: 'trays',
          memory: "Haystacks, cows and a woman in a white cap, the fields laid out like cloth. On the back is a list of words in three columns: milk, sleep, mother. The French and the Italian are his. The Danish is in another hand, and stops after the third word."
        },
        {
          id: 'brittany-belon', title: "Blessing of a Yacht on the Belon River", tag: "After Maurice Denis, 1899", file: 'c3/belon', type: 'jigsaw',
          memory: "Boats dressed with flags on the river, and people watching from under the trees. His note: \"Sunday. M. watched the boats for an hour without a sound. She will be a painter or a sailor. I hope a sailor. They are paid.\""
        },
        {
          id: 'brittany-mill', title: "Pont-Aven, the Mill", tag: "After Boudin, 1897", file: 'c3/pontavenmill', type: 'jigsaw',
          memory: "A mill by a rushing stream, two women washing at the water. The landlady's daughter wrote it down for her own children: \"The painter walked the baby along the river every morning, singing, and the washerwomen told him everything he was doing wrong.\""
        },
        {
          id: 'brittany-pontaven', title: "Landscape at Pont-Aven", tag: "After Serusier, 1890", file: 'c3/serusierpontaven', type: 'rings', cx: 0.62, cy: 0.5,
          memory: "Yellow quarries above Pont-Aven, and two men at work. Pinned behind it is the landlady's account for February, with one extra line in her hand: \"A fair young lady, one night, asked for the painter. Left before breakfast. Paid for both.\""
        },
        {
          id: 'brittany-sables', title: "The Beach of Les Grands Sables at Le Pouldu", tag: "After Serusier, 1890", file: 'c3/grandssables', type: 'loom',
          memory: "A beach of yellow sand at Le Pouldu, haystacks red along its edge. His note, written the morning after: \"You held her all night and did not sleep. In the morning you asked me not to write. I have kept harder promises, A., but not many.\""
        },
        {
          id: 'brittany-pardon', title: "Procession or Pardon at Perros-Guirec", tag: "After Maurice Denis, 1891", file: 'c3/pardon', type: 'lens',
          memory: "Women in white caps walk in procession under banners. On the back: \"The women here have taken her over. They pass her from lap to lap at the pardon and tell me I hold her like a picture I am afraid to drop.\""
        },
        {
          id: 'brittany-douarnenez', title: "Douarnenez in Sunshine", tag: "After Maufra, 1897", file: 'c3/douarnenez', type: 'seven',
          outline: [[0.245, 0.295], [0.27, 0.31], [0.30, 0.355], [0.33, 0.385], [0.342, 0.45], [0.336, 0.475], [0.238, 0.475], [0.235, 0.40]],
          memory: "Fishing boats under brown sails cross the bay at Douarnenez. Tucked into the frame is a letter on thin paper from Tokyo: a restorer in Ueno has work for a careful pair of hands, a room above the workshop and, in time, a school nearby for a little girl."
        },
        {
          id: 'brittany-girls', finale: true, title: "Two Breton Girls by the Sea", tag: "After Gauguin, 1889. From the attic of the Pension Gloanec", file: 'c3/twogirls', chain: ['jigsaw', 'lens', 'rings'], cy: 0.35,
          memory: "Two girls stand barefoot by the sea. Behind the canvas is a trunk label in his hand: Pension Gloanec, Pont-Aven, his last address in France, to Yokohama. Tied to it is an envelope with Japanese stamps, posted years later, holding a third scrap of canvas: the corner of a striped dress. The woman bathing the child in the Paris crate wore that dress.",
          reward: 'fragment'
        }
      ]

    }
  ]
});
