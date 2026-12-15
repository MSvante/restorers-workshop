// Chapter 6: Italy. See docs/authoring.md for the format and docs/story-bible.md for the story.
Story.chapter({
  n: 6, name: 'Italy',
  stages: [
    {
      name: 'Naples',
      map: 'c6-1-naples.jpg',
      keyText: "Taped behind this picture: the key to the uncle's old workshop, on a string, with a cardboard tag in Assunta's hand. The last picture here can be restored now.",
      spots: { wright: [700, 95], turnervesuv: [880, 120], joli: [110, 330], hackertport: [330, 345], napleswindow: [550, 335], pozzuoli: [760, 330], aivazovsky: [910, 360], mergellina: [200, 505], vesuvmidnight: [470, 510], devito: [720, 500] },
      puzzles: [
        {
          id: 'wright', title: 'Vesuvius from Posillipo', tag: 'Joseph Wright of Derby, c. 1788', file: 'c6/wright', type: 'swap',
          memory: "Moonlight on one side of the bay and fire on the other, with a ship caught between. Pinned to the stretcher, a boarding card from the ship out of New York. Agnes: \"M. stood at the rail all morning, watching Naples come out of the haze. She said her father had described it exactly. He left out the noise.\""
        },
        {
          id: 'turnervesuv', title: 'Vesuvius in Eruption', tag: 'J. M. W. Turner, 1817', file: 'c6/turnervesuv', type: 'swap',
          memory: "The mountain throws its fire into a pink sky and the bay burns with it. On the back, a workshop rule in Italian, with M.'s English under it: \"Clean what is dirty. Mend what is broken. Leave the rest to God and the painter.\" Agnes: \"He quoted this at me in Paris, the day I scrubbed a sky too hard.\""
        },
        {
          id: 'joli', title: 'Largo di Castello, Naples', tag: 'Antonio Joli, c. 1760', file: 'c6/joli', type: 'trays',
          memory: "Half of Naples has turned out in the square below the castle, on horseback, in carriages and on foot. Inside the frame, a workshop label: \"R. and nephew, restorers.\" The nephew was fourteen, sent south from Venice, and homesick for the lagoon. The uncle's daughter, Assunta, is eighty-five and still keeps the shop."
        },
        {
          id: 'hackertport', title: 'The Port of Naples, with the Lantern and Vesuvius', tag: 'Jacob Philipp Hackert, 1771', file: 'c6/hackertport', type: 'seven',
          outline: [[0.885, 0.485], [0.915, 0.5], [0.945, 0.57], [0.958, 0.67], [0.94, 0.75], [0.845, 0.75], [0.838, 0.66], [0.855, 0.56]],
          memory: "Fishermen share out the catch below the lighthouse while Vesuvius smokes across the water. Up the back of the frame runs a ladder of pencil marks with dates, the way a child is measured against a doorpost. Assunta laughs: \"Papa measured him against every picture that came in. He grew a hand a year.\""
        },
        {
          id: 'napleswindow', title: 'A View of Naples through a Window', tag: 'Franz Ludwig Catel, 1824', file: 'c6/napleswindow', type: 'lens',
          memory: "A balcony door stands open on Naples, the curtain lifting and Vesuvius small in the distance. M.'s note, small and upright: \"The room he slept in at fourteen had this view. Assunta showed us. It is a storeroom now. I stood in it until Agnes came to fetch me.\""
        },
        {
          id: 'pozzuoli', title: 'View of the Gulf of Pozzuoli from Solfatara', tag: 'Jacob Philipp Hackert, 1803', file: 'c6/pozzuoli', type: 'jigsaw',
          memory: "Pines and a flowering agave above the gulf, and the islands floating in the haze. On the back, in a boy's careful Italian, a shopping list: lead white, ochre, cotton wool, patience. M. has written the English underneath. She taught herself Italian from his books, she says, the year she turned twelve."
        },
        {
          id: 'aivazovsky', title: 'Gulf of Naples', tag: 'Ivan Aivazovsky, 1845', file: 'c6/aivazovsky', type: 'loom',
          memory: "Evening over the bay, a cloud standing on the mountain, a boat drawn up on the sand. Agnes's note: \"Assunta asked if I was his wife. I said no. She said, 'Then you are the one from Paris.' Forty-five years, and Naples had heard of me first.\""
        },
        {
          id: 'mergellina', title: 'Neapolitan Fishermen in Mergellina', tag: 'Franz Ludwig Catel, c. 1825', file: 'c6/mergellina', type: 'rings',
          memory: "A fisherman's family rests in the mouth of a cave, with Vesuvius framed in the opening. Agnes: \"Assunta's mother fed him for two years. He paid her with a portrait, and she still has it. She would not show it to me. 'It is not finished,' she said. 'He was coming back to finish it.'\""
        },
        {
          id: 'vesuvmidnight', title: 'Mount Vesuvius at Midnight', tag: 'Albert Bierstadt, 1868', file: 'c6/vesuvmidnight', type: 'jigsaw',
          memory: "Lava runs red down the mountain at midnight, and nobody in the picture is running. A workshop note on the stretcher: \"Cleaned by L., aged fifteen. Too much spirit; see the sky.\" Agnes: \"He confessed this to me in Paris. The sky is still a little thin. I am not telling the museum.\""
        },
        {
          id: 'devito', title: 'Vesuvius Erupting, seen from Naples', tag: 'Camillo De Vito, c. 1820', file: 'c6/devito',
          finale: true, chain: ['jigsaw', 'lens'],
          memory: "A tourist's Vesuvius in gouache: smoke standing over the bay, gentlemen pointing at it from the quay. The uncle's workshop sold hundreds like it. Behind this one, in a boy's hand: \"Rome, the night train. Do not tell Mamma I am frightened.\" Two tickets for the same night train have been bought this week."
        }
      ]
    },
    {
      name: 'Rome',
      map: 'c6-2-rome.jpg',
      keyText: "Pinned behind this canvas: Signora Bruna's key to the copyists' cupboard at the gallery, her name still on the tag. The last picture here can be restored now.",
      puzzles: [
        {
          id: 'navona', title: 'Festival in Piazza Navona', tag: 'Giovanni Paolo Panini, 1729', file: 'c6/navona', type: 'trays',
          memory: "A festival in Piazza Navona: gentlemen in red, ladies in silk, a small dog busy under a cloak. Folded in the frame is a permit to copy in the Vatican galleries, with the photograph of a thin boy of sixteen. M. has kept the permit. Agnes has not asked for it, and has looked at it twice."
        },
        {
          id: 'artistroom', title: 'The Artist in His Room at the Villa Medici', tag: 'Léon Cogniet, 1817', file: 'c6/artistroom', type: 'lens',
          memory: "A young painter reads in a bare room at the French Academy, the window full of Rome. Agnes: \"His friend Étienne had a room like this. Étienne went home to Paris and wrote: come, there is work, there are roofs. That letter is why I met him. I should thank Étienne, or the opposite.\""
        },
        {
          id: 'obelisk', title: 'The Obelisk', tag: 'Hubert Robert, 1787', file: 'c6/obelisk', type: 'seven',
          outline: [[0.808, 0.415], [0.822, 0.405], [0.838, 0.42], [0.85, 0.46], [0.852, 0.77], [0.795, 0.77], [0.797, 0.46]],
          memory: "Ruins as tall as a cathedral, and an obelisk standing in the light beyond them. M.'s note: \"His teacher in Rome, a copyist called Signora Bruna, made him draw this obelisk a hundred times, 'until it stands up by itself.' Agnes says that is also how you raise a child. Then she went quiet.\""
        },
        {
          id: 'tivoli', title: 'The Waterfalls at Tivoli', tag: 'Claude-Joseph Vernet, 1737', file: 'c6/tivoli', type: 'loom',
          memory: "The falls at Tivoli pour off the rocks while two men fish below as if nothing were falling. Tucked in the frame, a postcard to Venice, never sent: \"Dear Elena, Rome is too big and I am too small. Do not tell Papa. Your L.\" Elena is his sister. M. has copied out the address."
        },
        {
          id: 'pincio', title: 'Monte Pincio, Rome', tag: 'Camille Corot, 1840-50', file: 'c6/pincio', type: 'jigsaw',
          memory: "The Villa Medici on its hill, a road in the sun, a few people out walking. Agnes: \"Corot painted Rome for three years as a young man, then went home and spent fifty more painting Italy from memory. I know how that is done. I did it with a person.\""
        },
        {
          id: 'cervara', title: 'La Cervara, the Roman Campagna', tag: 'Camille Corot, c. 1830-31', file: 'c6/cervara', type: 'jigsaw',
          memory: "The Roman Campagna, pale and dry, with riders crossing it slowly. M.'s note: \"Agnes walked too far today and would not say so. I carried her bag back to the pensione. She let me. That is new.\""
        },
        {
          id: 'colosseum', title: 'Inside the Colosseum', tag: 'Franz Ludwig Catel, c. 1823', file: 'c6/colosseum', type: 'swap',
          memory: "Inside the Colosseum, weeds over the arches and the visitors very small. On the back, a list of every picture he copied in Rome, forty-one of them, each signed \"copia\". Signora Bruna's rule: a copy that hides is a forgery; a copy that confesses is a lesson. Every canvas in the Paris crate confessed."
        },
        {
          id: 'cardsharps', title: 'The Cardsharps', tag: 'Caravaggio, c. 1595', file: 'c6/cardsharps', type: 'swap',
          memory: "A boy plays cards while two men cheat him, one reading his hand over his shoulder. Agnes: \"Caravaggio painted this in Rome, young and poor. L. copied it in Rome, younger and poorer. He said the boy was the only honest man he ever painted. I think he meant himself.\""
        },
        {
          id: 'fountains', title: 'The Fountains', tag: 'Hubert Robert, 1787-88', file: 'c6/fountains', type: 'rings',
          memory: "Washerwomen at a fountain among ruins far too grand for them. M.'s note: \"Agnes threw a coin into the Trevi today. She says it was to get rid of the change. She threw a second one when she thought I was not looking.\""
        },
        {
          id: 'pantheon', title: 'Interior of the Pantheon, Rome', tag: 'Giovanni Paolo Panini, 1747', file: 'c6/pantheon',
          finale: true, chain: ['swap', 'rings'],
          memory: "The Pantheon from inside, the sky a white coin in the roof and the crowd small beneath it. Behind it, a note from Signora Bruna to her pupil: \"Florence is under water and needs hands. Take the night train. Bring back clean nails.\" Agnes: \"He never had clean nails in his life.\" Florence, then."
        }
      ]
    },
    {
      name: 'Florence',
      map: 'c6-3-florence.jpg',
      keyText: 'Tucked behind this picture: the key to locker 16 in the old flood laboratory, with mud still dry in its teeth. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'arnomorning', title: 'One Morning on the Arno', tag: 'Telemaco Signorini, 1868', file: 'c6/arnomorning', type: 'jigsaw',
          memory: "Morning on the Arno, the river low and the cart ruts full of water. M.'s note: \"One November the river came into the city higher than a man. My father was sixteen. He came up from Rome on a lorry with a shovel. I did not know this until today.\""
        },
        {
          id: 'novella', title: 'Santa Maria Novella in Florence', tag: 'Telemaco Signorini, 1860', file: 'c6/novella', type: 'swap',
          memory: "The striped marble front of Santa Maria Novella, white and green in hard sun. Agnes: \"I had a striped dress that winter in Paris. He said it looked like this church. I thought he was being rude. He was being homesick.\""
        },
        {
          id: 'angelico', title: 'Coronation of the Virgin', tag: 'Fra Angelico, 1420s', file: 'c6/angelico', type: 'trays',
          memory: "Angels crowd round as the Virgin is crowned, all gold and blue and rose. A label from the flood laboratory lists by initials the hands that worked on it. The fourth is L. Beside it, in his young upright writing: \"Mud in the gold. Do not scrub. Lift.\" It had not begun to slope yet."
        },
        {
          id: 'lippi', title: 'Virgin and Child with Angels', tag: 'Fra Filippo Lippi, c. 1460', file: 'c6/lippi', type: 'seven',
          outline: [[0.4, 0.14], [0.55, 0.11], [0.7, 0.16], [0.72, 0.3], [0.75, 0.44], [0.88, 0.55], [0.93, 0.74], [0.95, 0.88], [0.7, 0.89], [0.36, 0.83], [0.36, 0.7], [0.48, 0.56], [0.42, 0.42], [0.47, 0.3], [0.4, 0.23]],
          memory: "The Virgin kneels in a meadow of flowers before the child, while angels lean in from the side. Taped to the back, a page from the laboratory register: forty days, one panel, one apprentice. Maestro Guido, who ran the laboratory, has written in the margin: \"Slow. Good. Again.\""
        },
        {
          id: 'bronzino', title: 'Portrait of a Woman', tag: 'Agnolo Bronzino, c. 1550', file: 'c6/bronzino', type: 'lens',
          memory: "A Florentine lady in black and gold holds a small book against her heart. Agnes: \"She looks at you as if she knows exactly what you have done and will not mention it. I have worn that face. I wore it at my daughter's wedding.\""
        },
        {
          id: 'botticelli', title: 'Virgin and Child with an Angel', tag: 'Sandro Botticelli, 1475-85', file: 'c6/botticelli', type: 'rings', cy: 0.3,
          memory: "The Virgin holds the child cheek to cheek while an angel waits at the side. M.'s note: \"Agnes looked at this for a long time and then went out. I found her on a bench by the river. She said, 'I held you like that. Once.' Then we went for coffee.\""
        },
        {
          id: 'delsarto', title: 'Portrait of a Woman', tag: 'Andrea del Sarto, c. 1518', file: 'c6/delsarto', type: 'loom',
          memory: "A young woman in black, white sleeves billowing, her fingers on a book. Agnes: \"M. says I need not tell my daughter yet. I said I have told her nothing her whole life and I am out of practice. M. laughed. It is a good laugh. It is his.\""
        },
        {
          id: 'gentleman', title: 'Portrait of a Gentleman', tag: 'Ridolfo Ghirlandaio, c. 1505', file: 'c6/gentleman', type: 'swap',
          memory: "An old Florentine in a black hood, a farm in the window behind him. In the frame, a carbon copy of a letter from Maestro Guido to the boy's father, a gilder in Venice: \"Your son is careless with solvents and careful with people. The first I can mend.\""
        },
        {
          id: 'villaflorence', title: 'View on the Grounds of a Villa near Florence', tag: 'Richard Parkes Bonington, 1826', file: 'c6/villaflorence', type: 'jigsaw',
          memory: "A terrace above Florence at evening, a peacock trailing past an old urn. M.'s note: \"Maestro Guido's widow gave us tea on a terrace. She said he made every apprentice learn one sentence before they touched anything. Agnes put down her cup and said it with her, word for word.\""
        },
        {
          id: 'colefirenze', title: 'View of Florence', tag: 'Thomas Cole, 1837', file: 'c6/colefirenze',
          finale: true, chain: ['lens', 'loom'],
          memory: "Florence from the hills at sunset: the dome, the tower, the river between. Behind it, a card that once hung over the laboratory sink: \"Il restauratore non aggiunge mai. A restorer never adds.\" Agnes: \"I have said that to every pupil I ever had, as if I had made it up.\" North now, to the lake."
        }
      ]
    },
    {
      name: 'Lake Como',
      map: 'c6-4-como.jpg',
      keyText: 'Hidden behind this picture: a boathouse key on a cork float, the kind that will not sink. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'carlotta', title: 'The Reception at Villa Carlotta', tag: 'Bartolomeo Giuliano, 1875', file: 'c6/carlotta', type: 'lens',
          memory: "Guests in silk step from a boat onto the stairs of the Villa Carlotta. A receipt in the frame: the villa paid a young restorer for one summer's work on its ceilings, and his lodging. M.'s note: \"His last work in Italy. The housekeeper's son remembers him whistling on the scaffold, out of tune.\""
        },
        {
          id: 'inganni', title: 'A Couple of Lombard Peasants with Their Animals', tag: 'Angelo Inganni, 1850', file: 'c6/inganni', type: 'seven',
          outline: [[0.335, 0.505], [0.385, 0.5], [0.41, 0.56], [0.42, 0.64], [0.47, 0.71], [0.505, 0.78], [0.52, 0.875], [0.4, 0.88], [0.245, 0.85], [0.26, 0.75], [0.295, 0.66], [0.305, 0.58]],
          memory: "A Lombard couple rest with their oxen and goats, the girl smiling at whoever is painting her. Agnes: \"His mother's people came from these hills. The woman in the post office told M. she has her grandmother's eyebrows, and would not let us go until we had eaten.\""
        },
        {
          id: 'hummel', title: 'Villa Carlotta on Lake Como', tag: 'Carl Hummel, 1874', file: 'c6/hummel', type: 'trays',
          memory: "The garden of the Villa Carlotta in full sun, a boat at the steps and mountains across the water. A note in the foreign hand, younger: \"Painted outside today, the first time. The light moves. You cannot argue with it. You can only be quicker.\" Agnes: \"He taught me that. In a park, in Paris, one summer.\""
        },
        {
          id: 'altvarenna', title: 'Varenna on Lake Como', tag: 'Rudolf von Alt, 1843', file: 'c6/altvarenna', type: 'swap',
          memory: "The road into Varenna along the water: cypresses, a church tower, a man resting on the wall. M.'s note: \"His grandmother's house is the third from the church. Strangers live there now. They let us stand in the garden. Agnes sat on the wall like the man in the picture and stayed there.\""
        },
        {
          id: 'gravedona', title: 'At the Fair of Gravedona', tag: 'Uberto Dell\'Orto, 1889', file: 'c6/gravedona', type: 'swap',
          memory: "Farmers wait with their cows at the fair above Gravedona, the lake grey behind them. Agnes: \"My knees have decided they are Italian. They will not hurry for anyone. M. says we are not in a hurry. It is the first time in my life that has been true.\""
        },
        {
          id: 'bossoli', title: 'A View of Lake Como and Menaggio', tag: 'Carlo Bossoli, 1847', file: 'c6/bossoli', type: 'jigsaw',
          memory: "A path winds down through the trees to Menaggio, with the point of Bellagio across the water. Tucked in the frame, a photograph of a young man in a rowing boat, squinting into the sun. M.'s note: \"I have his chin. Agnes says I also have his stubbornness, which does not show in photographs.\""
        },
        {
          id: 'varenna', title: 'Varenna, Lake Como', tag: 'Hans von Bartels, 1881', file: 'c6/varenna', type: 'jigsaw',
          memory: "A villa among cypresses on the water, roses hanging over the near shore. A letter in the foreign hand, to his sister: \"Elena, Étienne writes from Paris that there is work, and roofs enough for everyone. I am going to see. Do not let Mamma give my room to the cat.\""
        },
        {
          id: 'stelvio', title: 'Stelvio Road by Lago di Como', tag: 'Sanford Robinson Gifford, 1868', file: 'c6/stelvio', type: 'rings', cy: 0.42,
          memory: "A road cut through the rock above the lake, and one small figure walking out of the dark into the light. Agnes: \"This is the road he took over the mountains. He said he walked the last of it, so as to arrive in Paris poor enough to be an artist.\""
        },
        {
          id: 'stanfield', title: 'Lake Como', tag: 'Clarkson Stanfield, 1825', file: 'c6/stanfield', type: 'loom',
          memory: "Lake Como under heavy cloud, a white church on the shore, and a painter sitting on the rocks in the corner. M.'s note: \"Agnes painted this morning, by the water, for the first time in years. She would not show me. Later I found it drying on the windowsill. It is very good. It is of me.\""
        },
        {
          id: 'hayez', title: 'The Kiss', tag: 'Francesco Hayez, 1859', file: 'c6/hayez',
          finale: true, chain: ['jigsaw', 'swap'],
          memory: "A young man kisses a girl goodbye on a dark stair, one foot already on the step. Behind it, his last postcard from Italy: \"Over the mountains tomorrow. Keep my room.\" Pinned to it, a new card in an old woman's shaky hand: \"I kept it. Come. Elena.\" The train for Venice leaves at seven."
        }
      ]
    },
    {
      name: 'Venice',
      map: 'c6-5-venice.jpg',
      keyText: 'Hanging on a nail behind this picture: the key to his room. Elena says it was never once turned. The last picture here can be restored now.',
      puzzles: [
        {
          id: 'salute', title: 'The Church of Santa Maria della Salute', tag: 'Michele Marieschi, 1740-41', file: 'c6/salute', type: 'seven',
          outline: [[0.465, 0.19], [0.487, 0.22], [0.5, 0.3], [0.545, 0.38], [0.556, 0.46], [0.588, 0.52], [0.588, 0.67], [0.343, 0.67], [0.343, 0.52], [0.373, 0.46], [0.384, 0.38], [0.43, 0.3], [0.443, 0.22]],
          memory: "Gondolas crowd the water below the great white church of the Salute. M.'s note: \"Elena's door is on a canal behind this church. Agnes stood in front of it for ten minutes without ringing. Then she rang. An old woman opened it and said, in English, 'At last.'\""
        },
        {
          id: 'sanmarco', title: 'Piazza San Marco', tag: 'Bernardo Bellotto, c. 1740', file: 'c6/sanmarco', type: 'rings', cx: 0.42,
          memory: "Piazza San Marco under a high sky, the bell tower standing over everything. Elena's note, in careful English: \"Papa gilded frames in a shop behind this square. My brother swept the floor for gold dust and sold it to buy brushes. Papa knew. He swept less carefully on purpose.\""
        },
        {
          id: 'headwoman', title: 'Head of a Woman', tag: 'Antonio Guardi, c. 1739', file: 'c6/headwoman', type: 'lens',
          memory: "A young woman looks down over her shoulder, a red cap in her dark hair. Elena's note: \"My brother drew women all day and never finished one. Then he wrote from Paris that he had found the face he wanted, and that it would not sit still.\""
        },
        {
          id: 'carpaccio', title: 'The Miracle of the Relic of the Cross at the Rialto', tag: 'Vittore Carpaccio, c. 1496', file: 'c6/carpaccio', type: 'trays',
          memory: "A crowded morning at the old wooden Rialto bridge: gondolas, a procession, washing on the roofs. Agnes: \"Elena did not speak to me for the first hour. Then she spoke for six. She has kept every letter he sent. Some are about me. I asked her not to read those aloud. She read them aloud.\""
        },
        {
          id: 'grandcanal', title: 'The Grand Canal', tag: 'Francesco Guardi, c. 1760', file: 'c6/grandcanal', type: 'jigsaw',
          memory: "The Grand Canal at the Salute, the steps crowded and the boats waiting. One of the letters Elena kept, in the foreign hand: \"A., my sister keeps my room as if I come home for dinner. If ever you go to Venice, she will know you. I described you badly on purpose, so she must look hard.\""
        },
        {
          id: 'ricocanal', title: 'Canal in Venice', tag: 'Martín Rico, 1880s', file: 'c6/ricocanal', type: 'swap',
          memory: "A quiet canal, a garden wall, sunlight lying on the water. M.'s note: \"Elena is my aunt. I have an aunt. She is eighty-three, and she held my face in both hands in the doorway and did not let go for a long time. I did not mind.\""
        },
        {
          id: 'dogespalace', title: "The Doge's Palace", tag: 'Richard Parkes Bonington, 1826', file: 'c6/dogespalace', type: 'loom',
          memory: "Sails drying in front of the Doge's Palace on a windy morning. Elena: \"He left from this quay for the train north, with one bag and a box of brushes. I dusted his room every Saturday after. When a parcel came from Tokyo, I did not open it. It was not addressed to me.\""
        },
        {
          id: 'pontifical', title: 'Pontifical Ceremony in Santi Giovanni e Paolo', tag: 'Francesco Guardi, c. 1783', file: 'c6/pontifical', type: 'swap',
          memory: "A church packed for a ceremony, cardinals in red rows under the high vaults. Agnes: \"Elena took me to the church where they were both baptised. She lit two candles and gave me one. She did not say who it was for. Neither did I.\""
        },
        {
          id: 'palazzodario', title: 'Palazzo Dario', tag: 'Claude Monet, 1908', file: 'c6/palazzodario', type: 'jigsaw',
          memory: "The leaning front of a palace on the Grand Canal, in violet evening light. M.'s note: \"Agnes and Elena sat on the bed in his room this afternoon and said nothing for an hour. I think this is how sisters-in-law talk, when they never had the chance to be.\""
        },
        {
          id: 'stonemason', title: "The Stonemason's Yard", tag: 'Canaletto, c. 1725', file: 'c6/stonemason', cx: 0.42,
          finale: true, chain: ['jigsaw', 'loom', 'rings'],
          memory: "The stonemasons' yard on a bright morning, a child fallen in the square. It hung over his bed for fifty years. Behind it lay the parcel from Tokyo, unopened. Inside, the sixth scrap: a young woman's face. It is Agnes. On the back, his whole name at last: Luca Ferri. Agnes has bought two tickets north. Home.",
          reward: 'fragment'
        }
      ]
    }
  ]
});
