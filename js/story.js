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
    ]
  };
})();
