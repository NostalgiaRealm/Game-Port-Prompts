// This function also runs inside the standalone HTML and in the example generator.
export const tasks = {
  build: { title: "Port", file: "request.txt", goal: "Build and verify the full local port" },
  plan: { title: "Research", file: "research.txt", goal: "Research the game and return the porting brief only" },
  test: { title: "Test", file: "testing.txt", goal: "Run the scoped tests and report the evidence" }
};

export function fileGoal(task) {
  const { goal, file } = tasks[task];
  return "/goal " + goal + " described in docs/" + file + " in this project. Respect its scope and verify the requested outcome.";
}

export function compose(rules, options) {
  const { task, title, source, folder, graphics, desktop, notes } = options;
  const game = title.trim() || "the supplied game";
  const project = folder.trim() || "the current project folder";
  const media = source.trim() || (task === "test" ? "use available reference material in the project" : "original/ inside the project");
  const targets = desktop ? "Browser, Windows, Linux and macOS" : "Browser only";
  const display = {
    auto: "Identify the game's display mode from the supplied material.",
    flat: "2D. Preserve the authored proportions and map pointer input to the visible play area.",
    three: "3D. Adapt the view and controls to the device."
  }[graphics];
  const brief = [
    "# " + tasks[task].title + " " + game,
    "",
    "- Project folder — " + project,
    "- Original game files — " + media,
    "- Targets — " + targets,
    "- Graphics — " + display
  ];
  if (notes.trim()) brief.push("", "## Project details", "", notes.trim());

  const scope = {
    plan: "Research only. Return a plan and a ready-to-use prompt. Do not start a build, modify files, run the game or publish anything.",
    build: "Build and test the complete port locally. Use only material I supply or explicitly authorize for this project. Keep deployment, uploads and public releases outside this task.",
    test: "Test the existing port and report the results. Treat every implementation or repair instruction below as an acceptance check. Report gaps and propose fixes without editing the game. Preserve the code, current releases and live services. Use disposable test data."
  }[task];
  const sections = [
    brief.join("\n"),
    "## Goal and scope\n\n" + scope + "\n\n" +
      "Use one active goal for this assignment if supported. Check for an existing matching goal first. Otherwise track the same outcome with a checklist. Continue through recoverable failures and verify the requested outcome. If a necessary input is missing, name it and continue any independent work.",
    rules.research,
    rules.release
  ];

  if (task === "plan") {
    sections.push(rules.plan);
    sections.push("Include the clean source build, independent static hosting and a real gameplay check in the brief. Cover browser cache upgrades, web hosts that refuse downloads or cut them short, sound that keeps playing while files load on a mobile connection, slow Android loading and a reading of the processor time per picture at normal speed, where 4 ms or less on the busiest thread is enough for slow phones. Plan one browser during development and one full round of browsers, Android and packages on the release build. Plan one complete representative activity with save and relaunch, a heap growth check and brief checks of other reachable content. Include a check that objects do not stutter against the camera, at several frame rates and after hours of play, and list the original clocks and camera rates it depends on.");
    if (desktop) {
      sections.push("Include offline personal builds for Windows, Linux and macOS. The macOS apps can be built and signed ad hoc on Linux. Require a visible first frame before input on cold and saved-profile Wine launches, with native Windows evidence recorded separately.");
    }
    if (graphics !== "flat") {
      sections.push("For 3D gameplay, include responsive framing, a 0.25×–5× render scale in 0.25× steps, MSAA Off/2×/4×/8×, and a Show FPS counter toggle in the settings cogwheel. Require a Z-buffer of at least 24 bits in every buffer, and 16× anisotropic filtering with mipmaps on by default, with a fallback for WebKit and devices without it.");
    }
    return sections.join("\n\n");
  }

  sections.push(rules[task], rules.schedule, rules.quiet);
  if (task === "build") {
    sections.push(rules.editions, rules.reuse, rules.recovery);
  } else {
    sections.push("Compare documented language coverage with the packages.");
  }
  sections.push(rules.screens, rules.chooser, rules.play, rules.flicker, rules.tables, rules.controller, rules.touch, rules.hidden);
  if (graphics === "three") sections.push(rules.graphics);
  if (graphics === "auto") {
    sections.push(rules.graphics.replace("## Check 3D rendering and in-game settings", "## For 3D gameplay only, check rendering and in-game settings"));
  }
  if (graphics !== "three") {
    sections.push("For 2D gameplay, keep fixed-aspect artwork proportional and hit areas aligned after resizing. If there is a graphics cogwheel, include Show FPS counter, off by default. Preserve its saved setting when F9 hides all overlays added by the port.");
  }
  sections.push(rules.testing, rules.web);
  if (desktop) sections.push(rules.desktop);
  if (task === "build") sections.push(rules.handoff);
  return sections.join("\n\n");
}
