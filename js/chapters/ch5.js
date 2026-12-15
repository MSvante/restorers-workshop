// Chapter 5: America. See docs/authoring.md for the format and docs/story-bible.md for the story.
// Told backwards: Agnes and M. land in San Francisco and cross to New York, the way L. came
// west with the baby forty-odd years before. He paid his way by cleaning pictures and left a
// letter to "A." behind each one; they restore the same collections and add their own notes.
Story.chapter({
  n: 5, name: 'America',
  stages: [
    {
      name: 'San Francisco', map: 'c5-1-sanfrancisco.jpg',
      spots: { seacove: [95, 515] },
      keyText: 'Taped behind this picture: the key to the ship\'s line strongroom, on a tag in Agnes\'s hand: "For whoever comes after us." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'seacove', title: 'Sea Cove', tag: 'Albert Bierstadt, c. 1880-90', file: 'c5/seacove', type: 'loom',
          memory: 'Cypresses lean over a quiet cove where the Pacific comes in. It hangs in the hotel room Agnes and M. took off the boat. Agnes\'s note on the back: "Two beds. She took the one by the window without asking. I let her. I have given her nothing else."'
        },
        {
          id: 'approaching', title: 'Approaching Storm', tag: 'William Keith, 1880', file: 'c5/approaching', type: 'rings', cx: 0.32,
          memory: 'A hay wagon hurries home under a black sky. On the stretcher, an old ship\'s line label: "Cleaned on account. L." Under it, in M.\'s small upright hand: "He paid for our passage to Yokohama with pictures. The clerk wrote that I slept in a basket under his table."'
        },
        {
          id: 'butler', title: 'Early Spring, California', tag: 'Edward B. Butler, 1918', file: 'c5/butler', type: 'jigsaw',
          memory: 'Green hills in spring, and tall gum trees that came here from the other side of the world. Agnes writes: "M. says the trees look homesick. I said trees do not get homesick. She said nothing for an hour. She is right, of course."'
        },
        {
          id: 'sfwatkins', title: 'San Francisco', tag: 'Carleton Watkins, 1864', file: 'c5/sfwatkins', type: 'jigsaw',
          memory: 'The whole city seen from a hill, roof after roof down to the bay. A letter in the foreign hand, folded small: "A., this is the last town on the edge of the world. Tomorrow the sea. She sleeps in a drawer at the boarding house and does not mind at all."'
        },
        {
          id: 'hurricane', title: 'Clipper Ship "Hurricane" of New York', tag: 'Fanny Palmer, 1852', file: 'c5/hurricane', type: 'seven',
          outline: [[0.15, 0.73], [0.24, 0.62], [0.33, 0.50], [0.44, 0.16], [0.53, 0.16], [0.62, 0.09], [0.69, 0.09], [0.74, 0.25], [0.82, 0.54], [0.86, 0.77], [0.84, 0.84], [0.36, 0.85], [0.23, 0.78]],
          memory: 'A clipper under every sail she has. The clerk\'s daughter remembers a foreign man on a ladder cleaning it, forty years ago. "He sang to the baby in his own language," Agnes writes. "I did not know he sang. I did not stay long enough to know most things."'
        },
        {
          id: 'comet', title: 'Clipper Ship "Comet" in a Hurricane', tag: 'Charles Parsons, 1855', file: 'c5/comet', type: 'swap',
          memory: 'A clipper on her side in a storm, masts down, the sea over her deck. Agnes\'s note: "M. was sick the whole crossing from Yokohama. So was I. We took turns holding the basin. It is the most we have said to each other yet."'
        },
        {
          id: 'cliffhouse', title: 'Cliff House and Seal Rock', tag: 'Carleton Watkins, 1868-69', file: 'c5/cliffhouse', type: 'swap',
          memory: 'A house on a cliff over the Pacific, and rocks out in the surf. A letter from L. tucked into the mount: "They say the seals shout all night. She shouts back. A., you would laugh. You did not laugh enough with me, and that was my fault."'
        },
        {
          id: 'steamerinside', title: 'Interior of an American Steamship', tag: 'Utagawa Yoshikazu, 1861', file: 'c5/steamerinside', type: 'lens',
          memory: 'The inside of an American steamship as a Japanese printmaker imagined it, all ladders and strangers in tall hats. M. writes: "My teacher kept this print in the storeroom in Ueno. He told me it was the ship that brought me. I thought it was a story. It was not."'
        },
        {
          id: 'tavernier', title: 'Dance in a Roundhouse at Clear Lake', tag: 'Jules Tavernier, 1878', file: 'c5/tavernier', type: 'trays',
          memory: 'Dancers turn in firelight under a great round roof, painted by a Frenchman who never went home. In the hotel\'s old books: "Restored by L., for two weeks\' board." Agnes has written beside it: "He was always the foreigner somewhere. So was I, that winter."'
        },
        {
          id: 'steamship', title: 'Arrival and Departure of an American Steamship', tag: 'Utagawa Yoshikazu, 1861. From the ship\'s line strongroom', file: 'c5/steamship',
          finale: true, chain: ['swap', 'lens'],
          memory: 'A steamship comes and goes at once, and the whole waterfront turns out to see. In the line\'s ledger, a sailing forty-odd years back: "One adult, one infant. Passage worked." With it, a train ticket east, to the mountains. The clerk says two ladies took that train this morning.'
        }
      ]
    },
    {
      name: 'The West', map: 'c5-2-greenriver.jpg',
      keyText: 'Behind this picture: the key to the hotel storeroom, with a card in M.\'s hand: "Please lock it again after you." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'merced', title: 'Merced River, Yosemite Valley', tag: 'Albert Bierstadt, 1866', file: 'c5/merced', type: 'swap',
          memory: 'Granite walls stand in still water, and the light comes down the valley like a held breath. The hotel register has two names, a week old. Beside them, Agnes: "Room 12. M. wants to walk to the falls at five in the morning. I said no. We go at five."'
        },
        {
          id: 'keithfalls', title: 'Yosemite Falls, from Glacier Point', tag: 'William Keith, 1879', file: 'c5/keithfalls', type: 'swap',
          memory: 'A waterfall so long it looks like a thread dropped from the rim. M.\'s note: "At the top Mother held my sleeve. She said it was for her balance. She has very good balance."'
        },
        {
          id: 'hillyosemite', title: 'View of Yosemite Valley', tag: 'Thomas Hill, 1885', file: 'c5/hillyosemite', type: 'jigsaw',
          memory: 'The whole valley at once: a waterfall, the great cliffs, a river over stones. A letter in the foreign hand: "A., the guide says ice cut this valley, slowly, over a very long time. I tell her that is how you will thaw. She is one year old and agrees with everything."'
        },
        {
          id: 'lakelouise', title: 'Canadian Rockies (Lake Louise)', tag: 'Albert Bierstadt, c. 1889', file: 'c5/lakelouise', type: 'jigsaw',
          memory: 'Green water under snow peaks, and dead trees lying at the edge like dropped matches. Agnes: "She asked what her father looked like. I described a young man. She is older now than he ever was. We sat with that a while."'
        },
        {
          id: 'starrking', title: 'Mount Starr King, Yosemite', tag: 'Albert Bierstadt, 1866', file: 'c5/starrking', type: 'rings', cx: 0.62,
          memory: 'A lake under a dome of rock, cattle grazing, and a broken sky. In the backing, wrapped in tissue, a small knitted mitten. M.\'s note: "Too small for any hand I remember having. He kept it, so it was mine."'
        },
        {
          id: 'firtrees', title: 'Fir Trees and Storm Clouds', tag: 'Albert Bierstadt, c. 1870', file: 'c5/firtrees', type: 'loom',
          memory: 'Storm clouds pile up over a line of firs, with one patch of blue holding on. Agnes\'s note: "Argued about the varnish. She is right about the varnish. I told her so, which surprised us both."'
        },
        {
          id: 'sierras', title: 'Summit of the Sierras', tag: 'Thomas Moran, 1872-75', file: 'c5/sierras', type: 'lens',
          memory: 'Snow peaks rise over a sea of mist, and one pine holds on to the rocks in front. A letter from L.: "The train climbs all night. She sleeps on my coat on the floor. A., I am not brave. I only do not know how to stop."'
        },
        {
          id: 'nevadafalls', title: 'Nevada Falls, Yosemite', tag: 'Albert Bierstadt, 1872-73', file: 'c5/nevadafalls', type: 'trays',
          memory: 'White water roars down through dark pines, and two small figures stand at the edge to watch. M. writes: "A woman at the hotel said we must be mother and daughter, we argue the same way. Mother said yes. It is the first time she has said it to anyone."'
        },
        {
          id: 'vaquero', title: 'A Mexican Vaquero', tag: 'Frederic Remington, 1890', file: 'c5/vaquero', type: 'seven',
          outline: [[0.45, 0.22], [0.65, 0.23], [0.63, 0.31], [0.71, 0.37], [0.73, 0.50], [0.85, 0.65], [0.81, 0.71], [0.75, 0.74], [0.75, 0.86], [0.69, 0.86], [0.65, 0.80], [0.55, 0.80], [0.50, 0.83], [0.39, 0.82], [0.37, 0.72], [0.31, 0.65], [0.29, 0.55], [0.24, 0.47], [0.16, 0.46], [0.14, 0.40], [0.20, 0.34], [0.32, 0.31], [0.40, 0.36], [0.46, 0.30], [0.46, 0.26]],
          memory: 'A rider in a red blanket sits his horse in the heat. A railway hotel label, and L.\'s note on it: "A cowhand held her while I cleaned his employer\'s pictures. He said she was the quietest passenger on the line. She has your quiet, A."'
        },
        {
          id: 'landers', title: 'The Rocky Mountains, Lander\'s Peak', tag: 'Albert Bierstadt, 1863. From the hotel storeroom', file: 'c5/landers',
          finale: true, chain: ['swap', 'rings'], cx: 0.6, cy: 0.5,
          memory: 'Snow peaks over a waterfall and a lake, and a camp in the meadow below. Behind the canvas, a letter from the spring: "A., we came up the river from St. Louis. I cleaned pictures for passage on the boats. She learned to stand on the deck of a steamer." The porter says the ladies went east, to the river.'
        }
      ]
    },
    {
      name: 'The Mississippi', map: 'c5-3-stpaul.jpg',
      keyText: 'Found behind this picture: the key to the steamboat company\'s storeroom, and a card in Agnes\'s hand: "Second shelf. Mind the step." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'furtraders', title: 'Fur Traders Descending the Missouri', tag: 'George Caleb Bingham, 1845', file: 'c5/furtraders', type: 'rings', cx: 0.45,
          memory: 'Two men and a black cat drift down a misty river in a dugout. Agnes\'s note: "M. says the cat is the only one who knows where they are going. She is getting funnier. Or I am learning to hear it."'
        },
        {
          id: 'fisherman', title: 'Mississippi Fisherman', tag: 'George Caleb Bingham, c. 1850', file: 'c5/fisherman', type: 'seven',
          outline: [[0.27, 0.25], [0.37, 0.24], [0.46, 0.29], [0.41, 0.33], [0.39, 0.40], [0.47, 0.46], [0.48, 0.52], [0.53, 0.62], [0.60, 0.67], [0.59, 0.76], [0.45, 0.78], [0.42, 0.70], [0.38, 0.59], [0.28, 0.59], [0.20, 0.58], [0.16, 0.53], [0.13, 0.48], [0.15, 0.38], [0.21, 0.33], [0.29, 0.31]],
          memory: 'A man in a straw hat fishes from the bank, his back against a tree, in no hurry at all. A letter from L.: "A., I am learning to wait like the fishermen here. She does not cry now when the boat whistles. I still jump."'
        },
        {
          id: 'conqueror', title: 'The Tow Boat Conqueror', tag: 'James Guy Evans, 1852', file: 'c5/conqueror', type: 'trays',
          memory: 'A towboat hauls two tall ships upriver, flags on every mast. On the frame, a company label: "Cleaned, very fine work. Paid in passage to St. Louis, man and child." M. has drawn a small tick beside it, as if she were checking the work.'
        },
        {
          id: 'pepin', title: 'View of Lake Pepin, Minnesota', tag: 'Robert S. Duncanson, 1862', file: 'c5/pepin', type: 'jigsaw',
          memory: 'The river widens into a lake between low bluffs. Agnes: "On deck at dusk she told me about her teacher in Ueno, who kept her father\'s brushes for forty years and never used them. I have not been so ashamed, or so grateful, in one evening."'
        },
        {
          id: 'roundingbend', title: '"Rounding a Bend" on the Mississippi', tag: 'Fanny Palmer, 1866', file: 'c5/roundingbend', type: 'jigsaw',
          memory: 'A steamboat rounds a bend at night, a rocket going up in salute. A letter from L.: "When two boats pass they fire rockets. She claps her hands. I think of the Sunday you did not come, and then I clap too."'
        },
        {
          id: 'midnightrace', title: 'Midnight Race on the Mississippi', tag: 'Currier and Ives, 1875', file: 'c5/midnightrace', type: 'lens',
          memory: 'Two steamboats race side by side at midnight, sparks pouring from their stacks. M. writes: "Mother cannot sleep on boats. Neither can I. We played cards until the pilot came down to complain. She cheats. So do I."'
        },
        {
          id: 'raceon', title: 'A Race on the Mississippi', tag: 'Currier and Ives, 1870', file: 'c5/raceon', type: 'loom',
          memory: 'Two steamboats race past a green bluff. Agnes: "His initials are scratched into the stretcher, with a date. M. put her finger on the letters and kept it there a long time. I went out on deck."'
        },
        {
          id: 'ohioriver', title: 'The Ohio River near Wheeling', tag: 'Lefevre James Cranstone, 1859-60', file: 'c5/ohioriver', type: 'swap',
          memory: 'A steamboat comes down the Ohio under pale hills, on its way to the Mississippi. L.: "A., we came by rail as far as the river and by water after. Everyone on board wants to hold her. She will grow up thinking the whole world is kind."'
        },
        {
          id: 'moonlight', title: 'Moonlight on the Mississippi', tag: 'Currier and Ives, 1868-76', file: 'c5/moonlight', type: 'swap',
          memory: 'A steamboat slides under a full moon, every window lit. Agnes\'s note: "M. asked if I loved him. I said I was nineteen. She said that was not an answer. It was the only one I had then. I have a better one now."'
        },
        {
          id: 'champions', title: 'The Champions of the Mississippi', tag: 'Fanny Palmer, 1866. From the steamboat company\'s storeroom', file: 'c5/champions',
          finale: true, chain: ['jigsaw', 'loom'],
          memory: 'Three steamboats race by moonlight while men on the bank feed a fire. Behind it, the company\'s oldest letter book, one page marked: L.\'s receipt for passage, "from Gloucester, by the cars." Pinned to it, M.\'s note: "The sea again. Mother says she can bear one more coast."'
        }
      ]
    },
    {
      name: 'New England', map: 'c5-4-gloucester.jpg',
      keyText: 'Found behind this picture: a pass for the museum\'s storeroom, made out in M.\'s hand to "the restorer\'s family". The last picture here can be restored now.',
      puzzles: [
        {
          id: 'twilight', title: 'Twilight in the Wilderness', tag: 'Frederic Edwin Church, 1860', file: 'c5/twilight', type: 'swap',
          memory: 'A red sky burns over a dark river in the woods. Agnes\'s note: "M. has never seen a New England autumn. She says the maples are like the ones in Ueno, only louder. I have started writing down the things she says."'
        },
        {
          id: 'gloucester', title: 'Stage Fort across Gloucester Harbor', tag: 'Fitz Henry Lane, 1862', file: 'c5/gloucester', type: 'swap',
          memory: 'Gloucester harbour at sunset, boats drawn up on the stones, the water like glass. L.: "A., I have work here for the winter, cleaning sea pictures for a museum. She has a cold, a red nose and a very poor opinion of snow."'
        },
        {
          id: 'appledore', title: 'The Little Pond, Appledore', tag: 'Childe Hassam, 1890', file: 'c5/appledore', type: 'jigsaw',
          memory: 'A small pond among rocks and wild roses, on an island off the coast. Agnes writes: "We took the steamer out. M. painted, and I watched her hold the brush. She holds it the way he did, lightly, between two fingers, as if it might fly off."'
        },
        {
          id: 'hummingbird', title: 'Hummingbird and Apple Blossoms', tag: 'Martin Johnson Heade, 1875', file: 'c5/hummingbird', type: 'jigsaw', level: -1,
          memory: 'A hummingbird hangs under a branch of apple blossom. On the back, in the foreign hand: "A., spring came. She took four steps today, from the stove to my knees. I had no one to tell, so I am telling the back of a painting."'
        },
        {
          id: 'schooners', title: 'Two Boys Watching Schooners', tag: 'Winslow Homer, 1880', file: 'c5/schooners', type: 'rings', cx: 0.6,
          memory: 'Two boys sit on a pink rock and watch the schooners go out. M.: "The museum has a photograph of the restorers that winter. A tall man, a child on his shoulders. Mother looked once, then asked for a copy, very politely, as if it did not matter."'
        },
        {
          id: 'northeaster', title: 'Northeaster', tag: 'Winslow Homer, 1895', file: 'c5/northeaster', type: 'loom',
          memory: 'A wave breaks white over black rocks in a winter gale. L.\'s letter: "The sea here is not the sea we crossed. That one was grey and polite. This one shouts. A., I think I write to you so as not to shout."'
        },
        {
          id: 'nantucket', title: 'Winding Yarn', tag: 'Eastman Johnson, 1872', file: 'c5/nantucket', type: 'lens',
          memory: 'A kitchen with a fire, a woman winding yarn while a man tells her a long story. Agnes\'s note: "M. asked what I will tell my other daughter. I said everything. She said: then start with me. So I have."'
        },
        {
          id: 'headlands', title: 'New England Headlands', tag: 'Childe Hassam, 1899', file: 'c5/headlands', type: 'trays',
          memory: 'White houses on a rocky headland, and the sea full of sails beyond. The museum\'s visitors\' book has two names in two hands, last Tuesday. Beside hers M. has written: "We have argued all the way up the coast. The curator thought we were old friends."'
        },
        {
          id: 'bostonharbor', title: 'Harbor of Boston', tag: 'Fitz Henry Lane, c. 1846-47', file: 'c5/bostonharbor', type: 'seven',
          outline: [[0.65, 0.42], [0.70, 0.39], [0.79, 0.41], [0.84, 0.53], [0.86, 0.62], [0.84, 0.70], [0.84, 0.78], [0.80, 0.84], [0.65, 0.84], [0.61, 0.80], [0.65, 0.70], [0.63, 0.63], [0.65, 0.54]],
          memory: 'A tall ship lies at anchor in a golden haze. L.: "A., they say the ships from Le Havre still put in here. I go down to meet every one. I do not know what I hope to see coming down the gangway."'
        },
        {
          id: 'eaglehead', title: 'Eagle Head, Manchester, Massachusetts', tag: 'Winslow Homer, 1870. From the museum storeroom', file: 'c5/eaglehead',
          finale: true, chain: ['jigsaw', 'lens'],
          memory: 'Three women on the sand after bathing, one wringing out her hair, a small dog at their feet. Behind it, his first letter from America: "A., we landed in New York with one bag and her. A dealer there gave me work. I will write from every place." M.\'s note: "New York, then. Where he began."'
        }
      ]
    },
    {
      name: 'New York', map: 'c5-5-bowery.jpg',
      keyText: 'Found behind this picture: the key to the dealer\'s strongroom, and a note in Agnes\'s hand: "The last one in America. Then the sea." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'hudson', title: 'Up the Hudson', tag: 'George Bellows, 1908', file: 'c5/hudson', type: 'swap',
          memory: 'The Hudson from a high bank, a tug pushing upriver, the trees still bare. Agnes\'s note: "Our last week in America. M. wants to see everything. I want to sit down. We have agreed: she sees everything, and I sit down near it."'
        },
        {
          id: 'nystreet', title: 'New York Street', tag: 'Childe Hassam, 1902', file: 'c5/nystreet', type: 'swap',
          memory: 'Snow on a New York street, a woman in a long coat crossing, the lamp lit early. A letter from L.: "A., we have one room and one window. I paint the street from it all day, so as not to paint your face."'
        },
        {
          id: 'mouquins', title: 'At Mouquin\'s', tag: 'William Glackens, 1905', file: 'c5/mouquins', type: 'jigsaw',
          memory: 'A man and a woman in blue at a restaurant table late at night. Agnes: "We dined at a place like this. M. ordered for us both, in better English than mine. I do not know when she became the one who looks after me."'
        },
        {
          id: 'skatingpond', title: 'Central Park, Winter: The Skating Pond', tag: 'Charles Parsons, 1862', file: 'c5/skatingpond', type: 'jigsaw',
          memory: 'The whole city on the ice, falling and laughing. M. writes: "The dealer\'s old daybook: \'Foreign restorer, with infant. Very honest. Slow.\' Mother laughed until she cried. She says he was always slow. She says it as if it were the best thing she knows about him."'
        },
        {
          id: 'citypark', title: 'A City Park', tag: 'William Merritt Chase, c. 1887', file: 'c5/citypark', type: 'rings', cx: 0.42,
          memory: 'A long path through a city park, a woman alone on a bench in the shade. L.: "A., I sit with her on a bench in the park and tell her about you. She does not understand a word yet. That is why I can say it."'
        },
        {
          id: 'seaside', title: 'At the Seaside', tag: 'William Merritt Chase, c. 1892', file: 'c5/seaside', type: 'loom',
          memory: 'Parasols on a beach, red and yellow against a blue sky. Agnes\'s note: "M. waded into the sea up to her knees and shouted at me to come. I am sixty-four years old. I came."'
        },
        {
          id: 'balcony', title: 'On a Balcony', tag: 'Mary Cassatt, 1878-79', file: 'c5/balcony', type: 'lens',
          memory: 'A woman in white reads the paper on a balcony among the flowers, and does not look up. M.: "Mother says she sat like this in Paris that winter, pretending to read. She was waiting for a door to open across the street."'
        },
        {
          id: 'lovewinter', title: 'Love of Winter', tag: 'George Bellows, 1914', file: 'c5/lovewinter', type: 'trays',
          memory: 'Skaters in bright coats on a frozen pond under blue hills. The earliest of his letters: "A., we have arrived. It is so cold. She is warm against me. I would have stayed in Paris for one word from you. You did not send it, and so we are here."'
        },
        {
          id: 'madamex', title: 'Madame X', tag: 'John Singer Sargent, 1883-84', file: 'c5/madamex', type: 'seven',
          outline: [[0.40, 0.13], [0.48, 0.11], [0.55, 0.14], [0.60, 0.22], [0.57, 0.26], [0.63, 0.27], [0.67, 0.34], [0.69, 0.45], [0.74, 0.55], [0.73, 0.62], [0.69, 0.64], [0.71, 0.75], [0.81, 0.78], [0.96, 0.82], [0.96, 0.89], [0.81, 0.92], [0.66, 0.96], [0.39, 0.96], [0.35, 0.80], [0.36, 0.65], [0.32, 0.58], [0.21, 0.57], [0.19, 0.49], [0.22, 0.42], [0.24, 0.33], [0.31, 0.29], [0.37, 0.27], [0.37, 0.20]],
          memory: 'A woman in a black dress turns her face away. Agnes writes: "He said I would never let him paint my face. M. says this woman would not have let him either. She is right. I see now it was not him I was hiding from."'
        },
        {
          id: 'goldenstate', title: 'The Golden State Entering New York Harbor', tag: 'Fitz Henry Lane, 1854. From the dealer\'s strongroom', file: 'c5/goldenstate',
          finale: true, chain: ['jigsaw', 'swap', 'lens'],
          memory: 'A clipper comes into New York harbour under full sail, small boats all around her. Behind it lies a fifth scrap of his canvas: the rim of a basin, and water. With it, two tickets on a ship for Naples, and M.\'s note: "His home. He meant to take me there one day. We will go instead."',
          reward: 'fragment'
        }
      ]
    }
  ]
});
