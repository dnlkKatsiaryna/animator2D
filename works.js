/*
  All portfolio content lives here.

  WORK_ROWS is a list of rows. Each row is a list of works that sit side by side
  (2 or 3 per row). Tiles fill the available row width.
  To add a work: add it to a row, or start a new row with [ { ... } ].

  title:   caption under the tile
  type:    "rive" | "spine"  (used by the filter)
  poster:  image or .gif shown on the tile (for Rive: fallback if the .riv fails to load; optional)
  video:   MP4 file, played automatically in a loop when visible
  action:  optional interaction instruction shown beside Rive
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
    { title: "Wild", type: "spine", video: "assets/works/monster1.mp4", bg: "#000" },
    { title: "Scatter", type: "spine", poster: "assets/works/scatter.gif", bg: "#000" },
  ],
  // row 2
  [
    { title: "Zombie", type: "spine", video: "assets/works/zombie.mp4", bg: "#000" },
    { title: "Bonus", type: "spine", video: "assets/works/bonus.mp4", bg: "#000", zoom: 1.08 },
    { title: "Chest", type: "spine", video: "assets/works/chest1.mp4", bg: "#000", zoom: 1.08 },
  ],
  // row 3: three raccoons
  [
    { title: "Raccoon 1", type: "spine", video: "assets/works/enot idle.mp4", bg: "#ece2c6" },
    { title: "Raccoon 2", type: "spine", video: "assets/works/enot coin.mp4", bg: "#ece2c6" },
    { title: "Raccoon 3", type: "spine", video: "assets/works/enot 2.mp4", bg: "#ece2c6" }
  ],
  // row 4: Rive
  [
    {
      title: "UI Animation", type: "rive", action: "hover over and click on the buttons", bg: "#0a0a0a",
      rive: { src: "assets/rive/ui_animation.riv", artboard: "all elements", stateMachine: "State Machine 1" }
    },
    {
      title: "Purrfect Switch", type: "rive", action: "toggle on and off", bg: "#000",
      rive: { src: "assets/rive/purrfect-switch.riv", stateMachine: "State Machine 1" }
    }
  ],
  // row 5: Rive
  [
    {
      title: "Rabbit's Brain", type: "rive", action: "click on the rabbit and adjust the controls", bg: "#000",
      zoom: 1.05, zoomOrigin: "100% 100%",   // crops the grey strip on the top-left edge of the artboard
      rive: { src: "assets/rive/rabbits-brain.riv", stateMachine: "State Machine 1" }
    },
    {
      title: "Grumpy Boy", type: "rive", action: "move your cursor and click anywhere", bg: "#000",
      rive: { src: "assets/rive/grumpy-boy.riv", stateMachine: "State Machine 1" }
    }
  ],
  // row 6: Rive
  [
    {
      title: "Monster Shower", type: "rive", action: "click on the monster", bg: "#000",
      rive: { src: "assets/rive/dragonforshare.riv", stateMachine: "State Machine 1", onClick: "Trigger 1" }
    },
    {
      title: "Yuki’s Bedtime", type: "rive", action: "choose a mask and press Sleep", bg: "#efece6",
      rive: { src: "assets/rive/bedroom-sleep.riv", stateMachine: "State Machine 1", fit: "cover" }
    }
  ],
  // row 7: Rive
  [
    {
      title: "Don't Disturb", type: "rive", action: "click on the planet", bg: "#000",
      rive: { src: "assets/rive/dont-disturb.riv", stateMachine: "State Machine 1" }
    }
  ]
];
