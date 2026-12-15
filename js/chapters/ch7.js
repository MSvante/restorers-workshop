// Chapter 7: The way home. See docs/authoring.md for the format and docs/story-bible.md for the story.
// Agnes and Marta go north from Venice, slowly, and the notes are written to you.
Story.chapter({
  n: 7, name: 'The way home',
  stages: [
    {
      name: 'The Alps', map: 'c7-1-alps.jpg',
      keyText: 'Tied behind this picture with string: the key to the hotel storeroom, on a wooden tag marked "for the grandchild". The last picture here can be restored now.',
      puzzles: [
        {
          id: 'midday', title: 'Midday in the Alps', tag: 'Giovanni Segantini, 1891', file: 'c7/midday', type: 'seven',
          outline: [[0.30, 0.265], [0.44, 0.285], [0.42, 0.34], [0.455, 0.45], [0.445, 0.55], [0.435, 0.78], [0.42, 0.85], [0.29, 0.85], [0.265, 0.78], [0.27, 0.50], [0.26, 0.40], [0.215, 0.375], [0.24, 0.33]],
          memory: 'A shepherd girl shades her eyes and looks down the path. The note on the back is addressed to you: "You will be a day behind us, no more. We go slowly now. My knees have opinions about mountains."'
        },
        {
          id: 'woodcutter', title: 'The Woodcutter', tag: 'Ferdinand Hodler, 1910', file: 'c7/woodcutter', type: 'lens',
          memory: 'A man swings an axe with his whole body, as if the tree had wronged him. The small upright hand: "My teacher in Ueno said my father split our wood like this every winter morning. I was too small to remember. I am trying to."'
        },
        {
          id: 'darkrigi', title: 'The Dark Rigi', tag: 'J. M. W. Turner, 1842', file: 'c7/darkrigi', type: 'swap',
          memory: 'A mountain still dark against a lake turning gold, and one boat already out. Agnes: "Luca walked over these mountains at twenty, going the other way, with one shirt and a box of brushes. He told me so the night we met. I pretended not to be impressed."'
        },
        {
          id: 'schmadribach', title: 'The Schmadribach Falls', tag: 'Joseph Anton Koch, 1821-22', file: 'c7/schmadribach', type: 'swap',
          memory: 'A waterfall drops out of the snow into a valley of black pines. Pencilled on the stretcher, small and upright: "Agnes walks ahead and waits for me at every bend, pretending to admire the view. I pretend not to notice. We are both getting better at it."'
        },
        {
          id: 'niesen', title: 'The Niesen', tag: 'Ferdinand Hodler, 1910', file: 'c7/niesen', type: 'trays',
          memory: 'A green mountain under a sky full of curling cloud. The hotel\'s label: "Cleaned by the two ladies in room 12, in place of the bill." Under it, in Agnes\'s hand: "Marta did the sky. I did the mountain. Ask her which was harder. She will lie to be kind."'
        },
        {
          id: 'eiger', title: 'Eiger, Monch and Jungfrau in the Morning Sun', tag: 'Ferdinand Hodler, 1908', file: 'c7/eiger', type: 'loom',
          memory: 'Three white peaks in the first sun, above a lake of mist. The restorer\'s label is signed with a whole name for the first time: "Marta Ferri, Tokyo." Agnes has added underneath: "It was always Marta. I was afraid to write it down. You may say it now."'
        },
        {
          id: 'uri', title: 'By the Lake of Uri', tag: 'Alexandre Calame, 1849', file: 'c7/uri', type: 'jigsaw',
          memory: 'A blue lake shut in between cliffs, the far peaks still in snow. Agnes: "We took the slow boat across. Marta slept with her head on my shoulder. Forty years ago I would have given anything for that weight. It weighs exactly what I thought."'
        },
        {
          id: 'wetterhorn', title: 'The Wetterhorn with the Reichenbach Valley', tag: 'Joseph Anton Koch, 1824', file: 'c7/wetterhorn', type: 'jigsaw',
          memory: 'A peak like a tooth above a river full of stones. On the back, a list in Agnes\'s hand: things to say to your mother. Every line is crossed out but the last: "Start with the truth. The rest can wait."'
        },
        {
          id: 'avemaria', title: 'Ave Maria at the Crossing', tag: 'Giovanni Segantini, 1886', file: 'c7/avemaria', type: 'rings', cx: 0.5, cy: 0.56,
          memory: 'A boat full of sheep crosses a still lake at evening, a mother bent over her child in the stern. Marta: "Agnes would not do this one. She said her hands were tired. I did it alone, and when I looked up she was asleep in the chair. I let her sleep."'
        },
        {
          id: 'homefromwood', title: 'Return from the Wood', tag: 'Giovanni Segantini, 1890', file: 'c7/homefromwood',
          finale: true, chain: ['jigsaw', 'swap'],
          memory: 'A woman drags a sledge of firewood through the snow towards a village and its church. The last picture in the hotel storeroom. Behind it: the stubs of two tickets for the night train to Vienna, and Agnes\'s note: "The way home is longer than the way out. Somebody should have told me."'
        }
      ]
    },
    {
      name: 'Vienna', map: 'c7-2-vienna.jpg',
      keyText: 'Clipped behind this picture: a pass to the museum\'s conservation studio, made out to "A. and M., visiting restorers, and one more". The last picture here can be restored now.',
      puzzles: [
        {
          id: 'edith', title: 'Portrait of Edith', tag: 'Egon Schiele, 1915', file: 'c7/edith', type: 'seven',
          outline: [[0.35, 0.21], [0.66, 0.21], [0.64, 0.38], [0.69, 0.48], [0.74, 0.60], [0.84, 0.79], [0.81, 0.87], [0.50, 0.885], [0.19, 0.87], [0.17, 0.80], [0.26, 0.60], [0.31, 0.48], [0.37, 0.38]],
          memory: 'A young woman stands very straight in a dress of coloured stripes. Marta has drawn a small arrow to the skirt: "Like the scrap." Agnes has answered underneath: "No. Mine were narrower, and blue. I cannot tell you the year, but I can tell you the stripes."'
        },
        {
          id: 'mada', title: 'Mada Primavesi', tag: 'Gustav Klimt, 1912-13', file: 'c7/mada', type: 'lens',
          memory: 'A girl of nine plants her feet and stares the painter down. Agnes: "Marta at nine, her teacher says, would not sit still for a photograph. I have no picture of her at nine. I have none at all. I have started a box."'
        },
        {
          id: 'cottagegarden', title: 'Cottage Garden', tag: 'Gustav Klimt, 1905-07', file: 'c7/cottagegarden', type: 'trays',
          memory: 'A garden so full of flowers that there is no path left through it. Marta: "Agnes bought seeds at the market today, for a garden five days away by train. That is how I know she means to stay home this time."'
        },
        {
          id: 'fourtrees', title: 'Four Trees', tag: 'Egon Schiele, 1917', file: 'c7/fourtrees', type: 'loom',
          memory: 'Four trees against a red evening, the third already bare. Agnes, to you: "Your mother is the only one of us who does not know. It is not your secret, but you will carry it the last part of the way. Carry it gently. I will do the telling."'
        },
        {
          id: 'stephansdom', title: 'St Stephen\'s Cathedral', tag: 'Rudolf von Alt, 1832', file: 'c7/stephansdom', type: 'swap',
          memory: 'The cathedral above a busy square, every window counted. Agnes: "Alt painted this city for seventy years and never tired of it. I used to think people who stayed in one place had no courage. It takes a different kind."'
        },
        {
          id: 'laundry', title: 'Houses with Laundry', tag: 'Egon Schiele, 1914', file: 'c7/laundry', type: 'swap',
          memory: 'Crooked houses by a river, washing strung out under every window. Marta: "My teacher said a house with washing out is a house with children in it. Agnes counted the lines in this one, twice, and then went quiet for the rest of the afternoon."'
        },
        {
          id: 'grandmother', title: 'Grandmother with Three Grandchildren', tag: 'Ferdinand Georg Waldmuller, 1854', file: 'c7/grandmother', type: 'jigsaw',
          memory: 'Three girls crowd round an old woman\'s chair while one of them reads aloud. Agnes: "This is what I wanted to be for you, and was, a little. Now I want it for Marta as well. She is forty-five. I will have to be quick."'
        },
        {
          id: 'naschmarkt', title: 'The Naschmarkt in Vienna', tag: 'Carl Moll, 1894', file: 'c7/naschmarkt', type: 'jigsaw',
          memory: 'Market stalls and white umbrellas under a grey morning sky, a church dome beyond. Marta: "We bought apricots. Agnes bargained in German she learned forty years ago in a museum queue. She lost, and was delighted."'
        },
        {
          id: 'unterach', title: 'Church in Unterach on the Attersee', tag: 'Gustav Klimt, 1916', file: 'c7/unterach', type: 'rings', cx: 0.5, cy: 0.45,
          memory: 'A church and its houses crowd down to the water, painted from a boat. Agnes: "Klimt worked from the lake, through a telescope, so nobody could stand behind him. I understand him. You always stood behind me at the bench. I never minded."'
        },
        {
          id: 'kammeravenue', title: 'Avenue in the Park of Schloss Kammer', tag: 'Gustav Klimt, 1912', file: 'c7/kammeravenue',
          finale: true, chain: ['jigsaw', 'lens'],
          memory: 'An avenue of old trees closes over a road that leads to a yellow house. On the label Agnes wrote a line, crossed it out, and wrote it again: "I was afraid that if I went home I would have to explain everything. Marta says that is the point of going home." Pinned below: two tickets to Dresden.'
        }
      ]
    },
    {
      name: 'Dresden', map: 'c7-3-dresden.jpg',
      keyText: 'Hung on a nail behind this picture: a numbered brass tag from the museum\'s studio, and a slip in the small upright hand: "The last one is on the easel. We left it for you." The last picture here can be restored now.',
      puzzles: [
        {
          id: 'wanderer', title: 'Wanderer above the Sea of Fog', tag: 'Caspar David Friedrich, 1818', file: 'c7/wanderer', type: 'seven',
          outline: [[0.455, 0.33], [0.53, 0.33], [0.535, 0.385], [0.575, 0.41], [0.605, 0.47], [0.585, 0.52], [0.565, 0.59], [0.525, 0.62], [0.50, 0.695], [0.395, 0.695], [0.405, 0.60], [0.405, 0.48], [0.415, 0.41], [0.455, 0.385]],
          memory: 'A man stands on a rock above a sea of fog, his back to us. Agnes: "I stood like this for forty years, very proud, seeing nothing below. It turns out you do not need to see the way down. You only need someone to walk it with."'
        },
        {
          id: 'neumarkt', title: 'The Neumarkt in Dresden from the Judenhof', tag: 'Bernardo Bellotto, 1749-51', file: 'c7/neumarkt', type: 'lens',
          memory: 'Dresden\'s New Market, every stone and window set down exactly. Agnes: "The city was burned flat, and they built it again by looking at Bellotto. Remember that the next time anyone tells you a copy is not real work."'
        },
        {
          id: 'kreuzruins', title: 'The Ruins of the Old Kreuzkirche', tag: 'Bernardo Bellotto, 1765', file: 'c7/kreuzruins', type: 'jigsaw',
          memory: 'A church tower broken open after a siege, and people already sorting the rubble into heaps. Marta: "Agnes put the tip of her brush on one stone and said, start with this one. She says it about everything. It is good advice. I am writing it down for you."'
        },
        {
          id: 'window', title: 'Woman at a Window', tag: 'Caspar David Friedrich, 1822', file: 'c7/window', type: 'swap',
          memory: 'A woman at the painter\'s window, her back to the room, watching masts go by on the river. Agnes: "Your mother stood at my workshop window like this at six, waiting for me to finish. I always said five more minutes. Tell her I am sorry. No. I will tell her myself."'
        },
        {
          id: 'coselgarden', title: 'View of the Elbe from the Cosel Garden', tag: 'Johan Christian Dahl, 1822', file: 'c7/coselgarden', type: 'jigsaw',
          memory: 'A single sail on the Elbe, pines and birches dark on the near bank. Marta: "Dahl came here from Norway meaning to stay a year, and stayed forty. Agnes says the North always calls you back in the end. She said it as if it were good news."'
        },
        {
          id: 'barge', title: 'Morning on the Elbe', tag: 'Carl Gustav Carus, 1827', file: 'c7/barge', type: 'swap',
          memory: 'A woman in a wide straw hat sits in a boat on the Elbe, the city towers faint ahead. Agnes: "Carus was a doctor who painted on Sundays. Luca said that was the wrong way round. I have decided they were both right, which is a thing I never used to decide."'
        },
        {
          id: 'studiowindow', title: 'The Studio Window', tag: 'Carl Gustav Carus, c. 1823', file: 'c7/studiowindow', type: 'rings', cx: 0.5, cy: 0.42,
          memory: 'A painter\'s window, half open on an evening sky. Marta: "The museum lent us a room above the studio. Agnes leaves the window open all night, though it is cold. She says she has kept enough windows shut."'
        },
        {
          id: 'bridgesnow', title: 'The Augustus Bridge in Snow', tag: 'Gotthardt Kuehl, 1897', file: 'c7/bridgesnow', type: 'loom',
          memory: 'The old bridge under snow, people bent into the wind. Agnes: "I stood on this bridge for an hour at twenty, a ticket back to Paris in one pocket and a ticket home in the other. I went home. I have wondered every day since. Not today."'
        },
        {
          id: 'potterymarket', title: 'The Dresden Pottery Market', tag: 'Gotthardt Kuehl, c. 1913', file: 'c7/potterymarket', type: 'trays',
          memory: 'Pots and bowls set out in rows on a market square. Marta: "Agnes bought a blue bowl for your mother and wrapped it in her own scarf. She says it is for washing brushes. It is not for washing brushes."'
        },
        {
          id: 'elbeview', title: 'Dresden from the Right Bank of the Elbe', tag: 'Bernardo Bellotto, 1748', file: 'c7/elbeview',
          finale: true, chain: ['jigsaw', 'swap'],
          memory: 'Dresden from across the river: the long bridge, the domes, the boats drawn up on the bank. Tucked behind it, a timetable with one train ringed, and Agnes\'s note: "North tomorrow, as far as the sea. After that there is only water between us and home."'
        }
      ]
    },
    {
      name: 'The Baltic coast', map: 'c7-4-baltic.jpg',
      keyText: 'Found behind this picture: the key to a bathing hut on the beach, where the last canvas was left to dry. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'eldena', title: 'The Ruins of Eldena', tag: 'Caspar David Friedrich, c. 1825', file: 'c7/eldena', type: 'seven',
          outline: [[0.65, 0.14], [0.70, 0.105], [0.82, 0.075], [0.885, 0.06], [0.915, 0.12], [0.925, 0.28], [0.92, 0.50], [0.86, 0.58], [0.75, 0.60], [0.62, 0.68], [0.50, 0.65], [0.42, 0.57], [0.43, 0.50], [0.465, 0.41], [0.50, 0.35], [0.555, 0.29], [0.60, 0.24]],
          memory: 'The broken wall of an abbey above the dunes, a farmhouse tucked into its ruins. Agnes: "People moved into the ruin and made a home of it, and nobody asked the abbey. That is the only way it is ever done. Remember it when we arrive."'
        },
        {
          id: 'sailingship', title: 'On the Sailing Ship', tag: 'Caspar David Friedrich, 1818-19', file: 'c7/sailingship', type: 'lens',
          memory: 'A young couple sit hand in hand on the bow, a town rising out of the haze ahead. Agnes: "He painted this the year he married. Luca and I had one winter and a Sunday I did not come. I tell you this so that you will not waste yours."'
        },
        {
          id: 'greifswaldport', title: 'The Harbour at Greifswald', tag: 'Caspar David Friedrich, 1818-20', file: 'c7/greifswaldport', type: 'swap',
          memory: 'Ships at anchor in a yellow dusk, men hauling a boat up the bank. Marta: "The ferry goes from a harbour like this. Agnes has asked me three times what time it sails. She is not forgetful. She is counting."'
        },
        {
          id: 'orphans', title: 'Orphans in Lubeck', tag: 'Gotthardt Kuehl, 1884', file: 'c7/orphans', type: 'swap',
          memory: 'Girls in red sit sewing by a tall window in a bare hall. Agnes: "Marta stood in front of this one a long time. Then she said, I was never an orphan. I had a father who carried me round the world and a teacher who kept me. I said nothing. I am learning when to say nothing."'
        },
        {
          id: 'sailmaker', title: 'The Sailmaker\'s Workshop in Lubeck', tag: 'Gotthardt Kuehl, 1880', file: 'c7/sailmaker', type: 'jigsaw',
          memory: 'Sailcloth spread across a workshop floor, a lamp hanging low over it. Marta: "Agnes put her hand on the canvas in the picture as if it were real. Luca bought his canvas from a sailmaker, she said, cheaper and it never tore. She still knows things like that about him."'
        },
        {
          id: 'netmenders', title: 'The Net Menders', tag: 'Max Liebermann, 1887-89', file: 'c7/netmenders', type: 'jigsaw',
          memory: 'Women mend nets on the dunes in a high wind; one stands and looks out to sea. Marta: "Agnes says she was always the one looking out while others did the mending. Tonight she asked me to show her how I mend a tear. Nobody has asked me that before."'
        },
        {
          id: 'woodedisland', title: 'Memory of a Wooded Island in the Baltic', tag: 'Carl Gustav Carus, 1834-35', file: 'c7/woodedisland', type: 'loom',
          memory: 'Old oaks on a green island, the sea grey behind them. Agnes, to you: "I have been a tree like these, so long in one place I forgot I could have stood anywhere. When we are home, help me plant two more. One for Marta, one for your mother."'
        },
        {
          id: 'balticcoast', title: 'Coastal Landscape on the Baltic', tag: 'Gotthardt Kuehl, 1914', file: 'c7/balticcoast', type: 'trays',
          memory: 'A rocky point in a blue sea, painted fast and thick. Agnes telephoned your mother from the hotel tonight, Marta writes. "She came back and sat down and said only: she will be there. Then she asked for a glass of wine, which she never does."'
        },
        {
          id: 'riders', title: 'Two Riders on the Beach', tag: 'Max Liebermann, 1901', file: 'c7/riders', type: 'rings', cx: 0.5, cy: 0.5,
          memory: 'Two riders walk their horses side by side along the surf. Agnes: "Marta and I walked the beach this morning, side by side, and said nothing for an hour. It was the best conversation we have had."'
        },
        {
          id: 'chalkcliffs', title: 'Chalk Cliffs on Rugen', tag: 'Caspar David Friedrich, 1818', file: 'c7/chalkcliffs',
          finale: true, chain: ['jigsaw', 'lens'],
          memory: 'White cliffs fall away to a still sea, a woman in red at the edge. With it in the hut, two ferry tickets and Agnes\'s note: "When you read this we will be on the water. Go home and light the lamp in the workshop. Your mother is coming. She said yes before I could explain."'
        }
      ]
    },
    {
      name: 'Home', map: 'workshop',
      keyText: 'Found behind this picture: a note in three hands, Agnes\'s, Marta\'s and your mother\'s: "Come to the bench. We are all here." The last picture here can be restored now.',
      spots: { cornerroom: [95, 130], pitcher: [390, 160], firststeps: [100, 320], almond: [400, 320], courtyard: [880, 90], motherchild: [880, 330], knitting: [100, 490], cradle: [590, 480], gardentable: [880, 490], sleepychild: [705, 95] },
      puzzles: [
        {
          id: 'cornerroom', title: 'A Corner of the Artist\'s Room in Paris', tag: 'Gwen John, 1907-09', file: 'c7/cornerroom', type: 'seven',
          outline: [[0.14, 0.52], [0.20, 0.505], [0.27, 0.52], [0.33, 0.57], [0.45, 0.605], [0.52, 0.63], [0.52, 0.72], [0.55, 0.83], [0.33, 0.855], [0.18, 0.80], [0.17, 0.70], [0.155, 0.60]],
          memory: 'A wicker chair, a table with a few flowers, a window, and nobody in the room. Agnes\'s favourite picture, she tells you at last: "A room waiting for someone to come back. I have been the room and I have been the someone. The someone is harder."'
        },
        {
          id: 'pitcher', title: 'Young Woman with a Water Pitcher', tag: 'Johannes Vermeer, c. 1662', file: 'c7/pitcher', type: 'lens',
          memory: 'A woman opens a window with one hand and holds a jug with the other, in no hurry at all. The museum that owns it wrote months ago and waited. Agnes reads the letter twice and laughs. Marta is already mixing the blues.'
        },
        {
          id: 'firststeps', title: 'First Steps, after Millet', tag: 'Vincent van Gogh, 1890', file: 'c7/firststeps', type: 'rings', cx: 0.6, cy: 0.5,
          memory: 'A father kneels with his arms out, a mother lets go, and a child walks between them for the first time. Your mother stands in the doorway looking at it. Then she asks Marta, very politely, how old she was when she learned to walk.'
        },
        {
          id: 'almond', title: 'Almond Blossom', tag: 'Vincent van Gogh, 1890', file: 'c7/almond', type: 'loom',
          memory: 'Almond blossom against a blue sky, painted for a baby the week he was born. Agnes leaves a note on your bench: "Every child should have one picture made only for them. Marta never had hers. We are going to see about that."'
        },
        {
          id: 'courtyard', title: 'A Courtyard in Delft at Evening', tag: 'Pieter de Hooch, c. 1657', file: 'c7/courtyard', type: 'swap',
          memory: 'Evening in a brick courtyard: a maid carries a jug, a woman sits spinning by the wall. Marta writes on the back, in English and then in Japanese: "Home, the first week. Everyone very polite. Agnes burns the toast. Your mother laughs, at last."'
        },
        {
          id: 'motherchild', title: 'Interior with a Woman and a Child', tag: 'Pieter de Hooch, c. 1655-60', file: 'c7/motherchild', type: 'swap',
          memory: 'A mother and a small girl by a table, a maid in the yard beyond the open door. On the back, a third handwriting, round and quick. Your mother\'s: "I always wanted a sister. I was told it was too late. It was not."'
        },
        {
          id: 'knitting', title: 'The Knitting Lesson', tag: 'Jean-Francois Millet, 1869', file: 'c7/knitting', type: 'jigsaw',
          memory: 'A mother bends over a girl\'s hands to show her a stitch. Agnes, to you: "I taught you like this, hand over hand. A man in Ueno taught Marta. Your mother I taught nothing, and she is learning now, at forty. Nobody is too late. I have checked."'
        },
        {
          id: 'cradle', title: 'The Cradle', tag: 'Berthe Morisot, 1872', file: 'c7/cradle', type: 'jigsaw',
          memory: 'A young mother watches her baby sleep behind a veil of white gauze. Your mother is restoring this one, slowly. Agnes put a brush in her hand on the first day and she has not put it down. Marta checks her work and says nothing, which from Marta is praise.'
        },
        {
          id: 'gardentable', title: 'Children at a Table in the Garden, Eragny', tag: 'Camille Pissarro, 1892', file: 'c7/gardentable', type: 'trays',
          memory: 'Children round a table under the trees, the grass full of sun. Marta: "We ate in the garden tonight, four of us at one table, and for a whole hour nobody spoke of the past. Agnes says that is the best review a family can get."'
        },
        {
          id: 'sleepychild', title: 'Mother About to Wash Her Sleepy Child', tag: 'Mary Cassatt, 1880', file: 'c7/sleepychild',
          finale: true, chain: ['jigsaw', 'swap', 'rings'], cx: 0.5, cy: 0.41,
          memory: 'All seven pieces lie on the bench. The seventh was in your mother\'s house all along, in a box of Agnes\'s gloves. Together: a young woman in a striped dress, a basin, a sleepy child, and at the edge his hand with a brush. "He got my face right," Agnes says. Marta takes her hand. Your mother takes the other. You light the lamp.',
          reward: 'fragment'
        }
      ]
    }
  ]
});
