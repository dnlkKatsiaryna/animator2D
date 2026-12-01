/*
  All portfolio content lives here.

  WORK_ROWS is a list of rows. Each row is a list of works that sit side by side
  (2 or 3 per row). Every animation tile has the same size.
  To add a work: add it to a row, or start a new row with [ { ... } ].

  title:   caption under the tile
  type:    "rive" | "spine"  (used by the filter)
  poster:  image shown on the tile (and as fallback if the .riv fails to load)
  bg:      tile background colour (match the animation's background)
  zoom:    optional, 1.05 = crop 5% off the edges (hides borders in screenshots)

  Interactive Rive: add a "rive" object, the tile then loads the .riv and goes live.
    rive: {
      src: "assets/rive/file.riv",
      artboard: "Artboard",            // optional
      stateMachine: "State Machine 1",
      onClick: "Trigger 1",            // optional: trigger fired on click / tap
      hint: "Click the monster"        // optional small caption inside the tile
    }
*/
window.WORK_ROWS = [
  // row 1
  [
    { title: "Wild", type: "spine", poster: "assets/works/wild.png", bg: "#000" },
    { title: "Scatter", type: "spine", poster: "assets/works/scatter.png", bg: "#000", zoom: 1.06 }
  ],
  // row 2
  [
    { title: "Zombie", type: "spine", poster: "assets/works/zombie.png", bg: "#000" },
    { title: "Bonus", type: "spine", poster: "assets/works/bonus.png", bg: "#000", zoom: 1.08 }
  ],
  // row 3: three raccoons
  [
    { title: "Raccoon 1", type: "spine", poster: "assets/works/raccoon-1.png", bg: "#ece2c6" },
    { title: "Raccoon 2", type: "spine", poster: "assets/works/raccoon-2.png", bg: "#ece2c6" },
    { title: "Raccoon 3", type: "spine", poster: "assets/works/raccoon-3.png", bg: "#ece2c6" }
  ],
  // row 4: Rive
  [
    { title: "Cat Buttons", type: "rive", poster: "assets/works/cat-buttons.png", bg: "#0a0a0a", zoom: 1.03 },
    { title: "Character", type: "rive", poster: "assets/works/boy.png", bg: "#000", zoom: 1.08 },
    {
      title: "Red Monster", type: "rive", poster: "assets/works/red-monster.png", bg: "#000",
      rive: {
        src: "assets/rive/dragonforshare.riv",
        artboard: "Artboard",
        stateMachine: "State Machine 1",
        onClick: "Trigger 1",
        hint: "Click the monster"
      }
    }
  ]
];
