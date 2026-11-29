/*
  All portfolio content lives here. To add a work, copy one block and edit it.

  type:    "rive" | "spine"  (used by the filter)
  poster:  image shown on the card (and as fallback if the .riv fails to load)
  ratio:   media frame shape, "width / height"
  bg:      frame background colour
  fit:     "contain" (whole image visible) or "cover" (fills the frame)

  Interactive Rive: add a "rive" object. The card then loads the .riv and
  becomes live (hover / click go to your state machine).
    rive: {
      src: "assets/rive/cat-buttons.riv",
      artboard: "Main",              // optional
      stateMachine: "State Machine 1",
      onClick: "Trigger 1",          // optional: name of a trigger to fire on click / tap
      hint: "Hover and click"        // small caption under the animation
    }
*/
window.WORKS = [
  {
    title: "Wild Monster & Zombie",
    type: "spine",
    desc: "Slot game symbols with bone rigging and layered effects: idle, win and attack loops.",
    poster: "assets/works/wild-zombie.png",
    ratio: "2048 / 919",
    bg: "#000",
    fit: "contain"
  },
  {
    title: "Scatter Symbol",
    type: "spine",
    desc: "Spine rig with mesh-deformed leaves and a reactive face for the slot scatter feature.",
    poster: "assets/works/scatter.png",
    ratio: "1 / 1",
    bg: "#000",
    fit: "contain"
  },
  {
    title: "Cat Buttons",
    type: "rive",
    desc: "Interactive UI buttons: the cat reacts to hover and press through a Rive state machine.",
    poster: "assets/works/cat-buttons.png",
    ratio: "1 / 1",
    bg: "#0a0a0a",
    fit: "contain"
    // rive: { src: "assets/rive/cat-buttons.riv", stateMachine: "State Machine 1", hint: "Hover and click" }
  },
  {
    title: "Bonus Intro",
    type: "spine",
    desc: "Bonus feature title with orbiting rings, light rays and sparkles.",
    poster: "assets/works/bonus.png",
    ratio: "1 / 1",
    bg: "#000",
    fit: "contain"
  },
  {
    title: "Character with Expressions",
    type: "rive",
    desc: "Bone-rigged character driven by parameters: eyes, mouth and arms react to inputs.",
    poster: "assets/works/boy.png",
    ratio: "1 / 1",
    bg: "#000",
    fit: "contain"
    // rive: { src: "assets/rive/boy.riv", stateMachine: "State Machine 1", hint: "Move the cursor" }
  },
  {
    title: "Raccoon Mascot",
    type: "spine",
    desc: "Mascot for a mobile game: idle, coin reward and flip states.",
    poster: "assets/works/raccoon.png",
    ratio: "2048 / 484",
    bg: "#ebe2c8",
    fit: "contain"
  },
  {
    title: "Red Monster",
    type: "rive",
    desc: "Friendly monster character built for app onboarding.",
    poster: "assets/works/red-monster.png",
    ratio: "570 / 550",      // exact artboard size, so there are no bars around the animation
    bg: "#000",
    fit: "contain",
    rive: {
      src: "assets/rive/dragonforshare.riv",
      artboard: "Artboard",
      stateMachine: "State Machine 1",
      onClick: "Trigger 1",          // trigger fired when the visitor clicks / taps
      hint: "Click the monster"
    }
  }
];
