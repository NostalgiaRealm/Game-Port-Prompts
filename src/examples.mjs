export const examples = {
  build: {
    task: "build",
    title: "Comet Circuit (2001, Windows)",
    source: "original/Comet Circuit/",
    folder: "ports/comet-circuit/",
    graphics: "three",
    desktop: true,
    notes: "The discs contain English and Spanish editions. Use Harbor Loop for the representative race. Compare steering, braking and controller vibration with the supplied reference recordings."
  },
  plan: {
    task: "plan",
    title: "Willow’s Workshop (1997, Windows)",
    source: "original/Workshop Disc/",
    folder: "ports/workshop/",
    graphics: "flat",
    desktop: false,
    notes: "Identify the script format and check whether Print sends the picture to the system printer. Use the postcard activity for the first check."
  },
  test: {
    task: "test",
    title: "Willow’s Workshop (1997, Windows)",
    source: "reference/Workshop Disc/",
    folder: "ports/workshop/",
    graphics: "flat",
    desktop: false,
    notes: "Play the postcard activity, cancel the print dialog, then save and reopen the card. Check the paint and music rooms briefly."
  }
};
