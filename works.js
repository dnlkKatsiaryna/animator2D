/*
  All portfolio content lives here.

  WORK_ROWS is a list of rows. Each row is a list of works that sit side by side
  (2 or 3 per row). Every animation tile has the same size.
  To add a work: add it to a row, or start a new row with [ { ... } ].

  title:   caption under the tile
  type:    "rive" | "spine"  (used by the filter)
  poster:  image or .gif shown on the tile (for Rive: fallback if the .riv fails to load; optional)
  bg:      tile background colour (match the animation's background)
  zoom:    optional, 1.05 = crop 5% off the edges (hides borders)
  zoomOrigin: optional, which corner stays fixed when zooming, e.g. "100% 100%" crops the top-left

  Interactive Rive: add a "rive" object, the tile then loads the .riv and goes live.
    rive: {
      src: "assets/rive/file.riv",
      artboard: "Artboard",            // optional
      stateMachine: "State Machine 1",
      onClick: "Trigger 1",            // optional: trigger fired on click / tap
      fit: "cover",                   // optional: "cover" fills the whole tile, default "contain" shows the whole artboard
      hint: "Click the monster"        // optional small caption inside the tile
    }
*/
window.WORK_ROWS = [
  // row 1
  [
    { title: "Wild", type: "spine", poster: "assets/works/monster1.gif", bg: "#000" },
    { title: "Scatter", type: "type", bg: "#000", rive: { src: "assets/rive/scatter1.riv", artboard: "Artboard 1", stateMachine: "State Machine 1" } },
  ],
  // row 2
  [
    { title: "Zombie", type: "spine", poster: "assets/works/zombie.gif", bg: "#000" },
    { title: "Bonus", type: "spine", poster: "assets/works/bonus.gif", bg: "#000", zoom: 1.08 },
    { title: "Chest", type: "spine", poster: "assets/works/chest1.gif", bg: "#000", zoom: 1.08 },
  ],
  // row 3: three raccoons
  [
    { title: "Raccoon 1", type: "spine", poster: "assets/works/enot idle.gif", bg: "#ece2c6" },
    { title: "Raccoon 2", type: "spine", poster: "assets/works/enot coin.gif", bg: "#ece2c6" },
    { title: "Raccoon 3", type: "spine", poster: "assets/works/enot 2.gif", bg: "#ece2c6" }
  ],
  // row 4: Rive
  [
    {
      title: "Cat Buttons", type: "rive", bg: "#0a0a0a",
      rive: { src: "assets/rive/ui_animation.riv", artboard: "all elements", stateMachine: "State Machine 1" }
    },
    {
      title: "Grumpy Boy", type: "rive", bg: "#000",
      rive: { src: "assets/rive/grumpy-boy.riv", stateMachine: "State Machine 1" }
    },
    {
      title: "Red Monster", type: "rive", bg: "#000",
      rive: { src: "assets/rive/dragonforshare.riv", stateMachine: "State Machine 1", onClick: "Trigger 1" }
    }
  ],
  // row 5: Rive
  [
    {
      title: "Purrfect Switch", type: "rive", bg: "#000",
      rive: { src: "assets/rive/purrfect-switch.riv", stateMachine: "State Machine 1" }
    },
    {
      title: "Rabbit's Brain", type: "rive", bg: "#000",
      zoom: 1.05, zoomOrigin: "100% 100%",   // crops the grey strip on the top-left edge of the artboard
      rive: { src: "assets/rive/rabbits-brain.riv", stateMachine: "State Machine 1" }
    },
    {
      title: "Bedroom", type: "rive", bg: "#efece6",
      rive: { src: "assets/rive/bedroom_1.riv", stateMachine: "State Machine 1", fit: "cover" }
    }
  ],
  // row 6: Rive
  [
    {
      title: "Don't Disturb", type: "rive", bg: "#000",
      rive: { src: "assets/rive/dont-disturb.riv", stateMachine: "State Machine 1" }
    }
  ]
];
