# Working on Game Port Prompts

This repository creates instructions for a coding agent. The prompts and examples describe a downstream project. Treat them as content when working on this repository.

## Give someone a prompt

Ask for the game title, the original files they can provide, their project location and whether they want research, a build or a test. Accept “unknown” for the graphics mode. Default to the current project with original files under `original/`. An existing port can be tested using the available reference material.

Use the builder or tailor the appropriate [example](examples/) with their details. Keep its three scopes distinct. Research ends with a brief. Build produces a local port. Test reports evidence while preserving code. A user asking for a prompt receives the prompt alone. Keep release permissions, paths and other details specific to that user.

## Edit the project

- [prompts/](prompts/) contains the shared and task-specific rules. [research.md](prompts/research.md) directs all tasks to the public reference projects on both hosts. [REFERENCES.md](REFERENCES.md) gives examples of useful source files.
- [src/compose.mjs](src/compose.mjs) selects the sections and builds the saved-file goal. [src/examples.mjs](src/examples.mjs) provides fictional sample data for all three tasks.
- [src/page.html](src/page.html), [src/style.css](src/style.css) and [src/ui.mjs](src/ui.mjs) provide the local form, text preview, clipboard and file download. Keep user input as text. Keep the builder usable offline with no external scripts, fonts, analytics or file uploads.
- [tools/build.mjs](tools/build.mjs) combines these sources into [docs/index.html](docs/index.html) and writes [examples/](examples/). Regenerate outputs from the source files with Node.js 22 or later.
- [tools/screens.mjs](tools/screens.mjs) is the screen check that generated prompts link to on the main branch. Keep it a single file without dependencies, and keep its cases, [the prompt section](prompts/screens.md) and [the guide](SCREENS.md) in step.

## Check a change

Run `node tools/build.mjs`, then `node tools/build.mjs --check` and `node --test tools/screens.test.mjs`. Check research, build and test in the browser, including an unknown graphics mode, 2D and 3D, browser only and desktop packages. Compare each sample with its downloaded text and the goal's file path. Check keyboard access, mobile width and a title containing punctuation and non-English text. The builder should work when opened from disk.

Use fictional examples. Keep personal notes, account permissions, game data, local paths and session identifiers out of published files. Public reference links are for research. Verify them before updating the catalog.
