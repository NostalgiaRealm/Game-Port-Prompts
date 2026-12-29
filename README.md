# Game Port Prompts

Turn a game title and a folder of files into a prompt for Codex, Claude Code or another coding agent. Start with a feasibility check, request a complete local port, or test a port you already have.

**[Open the prompt builder](https://nostalgiarealm.github.io/Game-Port-Prompts/)** · [Download the offline builder](https://github.com/NostalgiaRealm/Game-Port-Prompts/releases/latest/download/Game-Port-Prompts.html) · [Read an example prompt](examples/build.txt)

## First time here?

1. Choose **Research** if you want to understand the game and find existing projects before doing any work. Choose **Build a port** to start implementation or **Test a port** for a test report.
2. Enter the game title. If you have the original files in an `original/` folder inside your project, the defaults work. Otherwise, enter their path. Give your coding agent access to the project and files.
3. Pick **2D**, **3D** or **Let agent identify**. Choose browser only or add Windows, Linux and macOS. Put anything special, such as a language edition, known problem or level to test, in **Extra details**.
4. Select **Copy prompt** and paste it into your coding agent. Read the resulting scope before starting. The agent runs the work locally. Publishing a game needs separate instructions.

Use **Try an example** to fill the form with a fictional game. The builder works offline and keeps entries in the page. It sends nothing to an AI service. The generated prompt includes the paths and notes you enter, so check them before pasting.

[![A 3D racing game example in the prompt builder](preview.png)](https://nostalgiarealm.github.io/Game-Port-Prompts/)

## Prefer a text file?

You can copy and adapt these prompts for your own projects. Each example is a complete prompt. Replace the short game description at the top with your own details. The rest can stay as written.

| Task | Example | What the agent should return |
| --- | --- | --- |
| Research | [Willow’s Workshop](examples/plan.txt) | An existing-port search, technical assessment and a project-specific brief. |
| Build | [Comet Circuit](examples/build.txt) | A local browser and desktop port with source, test evidence and handoff instructions. |
| Test | [Willow’s Workshop](examples/test.txt) | A focused report with reproducible issues. Game code stays untouched. |

For a saved assignment, choose **Download .txt** and put the file in your game project’s `docs/` folder. Open **How to use** in the builder to copy the matching goal. For example, if your client supports `/goal`, submit this line on its own with the game project open.

```text
/goal Build and verify the full local port described in docs/request.txt in this project. Respect its scope and verify the requested outcome.
```

You can also ask the agent to read the saved file and work through it as a checklist.

## What the prompts cover

- **Research and reuse.** Search alternate titles and existing ports, including Nostalgia Realm’s GitHub and GitLab projects. Check compatible tools, script readers and controls before writing replacements. [Reference projects](REFERENCES.md)
- **Reusable work.** Every port keeps its general code, notes and tests apart from the game itself, so the next port starts further along. One small file with the game’s own steps serves all checks. [Rule](prompts/reuse.md)
- **Less waiting for tests.** One browser during development, then one full round on the release build. After a fix, only the affected checks run again. Mac versions can be built on Linux. [Rule](prompts/testing.md)
- **Forks, credit and licenses.** A port that builds on someone's project becomes a fork of it, names the authors clearly and ships the license text in the web version and every download. A project that states no license is reused with credit. [Research](prompts/research.md) · [Handoff](prompts/handoff.md)
- **Original game behavior.** Use games and material you own or have permission to work with. Inventory supplied editions, recover the original program first, and prefer build-time translation to WebAssembly for native x86. Verify real gameplay early.
- **Every screen compared.** Photograph the original first, then compare each menu, dialog, list and ending with the port, including a completed save. A [small script](SCREENS.md) fails when a screen is wrong or left out. It also compares what those screens do, such as speech, prizes, shop locks and the first save. You can use it for any port.
- **Prizes stay, players have a name.** Win every stage in order, in every language, and check that nothing disappears and no ceremony promises too much. In games that need a name, a new player types one, also when the original left that to its installer.
- **Added content that doesn't fit.** An official update can add a car or level that the original tables have no room for, which crashes the game much later. The agent compares the number of cars, characters and levels with every table they use and checks the memory behind it. [Rule](prompts/tables.md)
- **Player experience.** Include language switching, touch controls, skippable dialogue, printing when supported, controller vibration from the original or a console counterpart, and responsive graphics settings for 3D games.
- **Full controller support.** Every keyboard and mouse action gets a controller equivalent, even when the original had no controller support. In point-and-click games the right stick moves the cursor and A clicks. Plug in a controller and play. Rumble is added only when a version of the game has it.
- **A cursor for your finger.** In point-and-click games a finger works as a touchpad with a visible cursor, on by default on touch devices. Slide to move, tap to click, hold still and then slide to drag. A setting lets players tap the objects themselves.
- **Silent testing.** You can keep using your computer while the agent works. Games, browsers, Wine and emulators play into an output without speakers, and the agent checks the sound from recordings. Your volume and sound settings stay as they are.
- **Unlocked frame rates.** Remove artificial FPS limits in 2D and 3D wherever possible. Replay the same timed inputs at different frame rates to catch changes in game speed, physics and movement.
- **No flicker between steps.** Extra pictures at high frame rates can mix up identical objects, so mushrooms or trees flicker while every screenshot looks right. The agent links objects by identity or place and checks the pictures between the game's steps in each level, in the pause menu and at moving water. [Rule](prompts/flicker.md)
- **Language selection.** For multilingual games, build the chooser into a scene using the game’s own artwork. [Laura’s Happy Adventures](https://github.com/NostalgiaRealm/Lauras-Happy-Adventures/blob/v1.1.2/evidence/checks/v1.1.2/editions/en-GB/chooser.jpg) puts the language names on a chalkboard. A racing game might use roadside signs. It appears on every start, so a link or a saved choice can’t hide it.
- **On-screen controls.** A saved **Show skip button** setting lets players hide the button and keep skipping with E, Square or a tap. F9 hides every overlay added by the port, including mute, settings and FPS. Press F9 again to restore the overlays allowed by the player’s settings and the current scene.
- **Hidden content.** Developer tools, unused levels and other unreleased things found in the original are documented and offered from a separate section in the settings cogwheel. Normal play stays the regular game.
- **Loading speed.** Use gzip where it helps startup or scene changes. Check compressed and uncompressed responses, measure the effect on slower devices and keep seeking in archives and video working.
- **Busy web servers.** Some hosts refuse downloads for a while or cut them short. The game waits and tries again by itself, and the agent tests that with a local server that does both. [Rule](prompts/web.md)
- **Website caching.** Check that missing assets and unsatisfiable ranges return 404 and 416 with `Cache-Control: no-store`. Verify gzip bodies, successful transfers and Nginx error handler inheritance on staging and after each authorized deployment.
- **Evidence.** Finish one representative activity, save and relaunch, briefly check other reachable content, measure memory and processor time per picture, and document differences. Record what you could actually verify.
- **Reproducible builds.** Document a clean checkout, self-hosting and offline desktop builds where selected. Exercise returning players, open tabs and Windows startup under Wine.
- **Small fixes.** If you have already checked a small fix and ask the agent to release it, the prompt tells it to package and publish directly using that result. [Release rule](prompts/release.md)

The builder includes the instructions and fictional examples. Supply your own game files and tools. Each project's feasibility depends on its formats, available evidence and the agent's environment.

## Use or adapt the builder

Open [docs/index.html](docs/index.html) from a downloaded checkout in a browser. It works as a standalone file. You can also serve that file on a static host.

The [prompt sections](prompts/) are plain Markdown. [The composer](src/compose.mjs) selects the sections for each task. To maintain your own copy, edit those files and run the following from the repository root with Node.js 22 or later. No package installation is required.

```sh
node tools/build.mjs
node tools/build.mjs --check
```

The first command regenerates the standalone page and examples. The second checks that the committed outputs match their sources. See the [maintainer guide](AGENTS.md) for the file map and checks.
