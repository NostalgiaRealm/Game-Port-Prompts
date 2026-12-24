## Prepare the handoff

Inspect the supplied files read-only. Identify the launcher, actual game modules, data, scripts, languages and patches. Separate verified findings from assumptions. Where a detail is unknown, give a concrete way to find it. If files are unavailable, base the preliminary report on public evidence and list what still needs the files.

Write a game-specific implementation prompt in your reply. Include the exact input and output locations, likely reusable code and tools, a test of their compatibility and the first technical risk to resolve. Plan a complete indexed decompilation before implementing the port. For native x86, prioritize build-time translation to WebAssembly, with translated game logic running live. Identify the original script runtime where applicable.

Cover playable builds, graphics, touch controls, language switching, input, audio, saves, memory headroom, performance and a focused test plan. Check the original and console counterparts for controller vibration. If any version supports it, include rumble and physical controller checks in the brief. Choose a representative level or activity, what to smoke-test and the actual evidence of success. Keep the work local until a release is separately authorized.

List every screen, dialog, menu page and ending found in the recovered or authored material, including the menus inside gameplay modules. Say how to run the original for reference pictures and which prepared saves reach a completed game, full lists and long names. Require those pictures before any menu code is written, and a pixel comparison of every screen with the [screen check](https://github.com/NostalgiaRealm/Game-Port-Prompts/blob/main/SCREENS.md). Name any drawing code the port is likely to replace by hand. It carries the highest risk.

For 2D and 3D, include a plan to identify the original simulation clock and remove artificial frame-rate limits by default wherever possible. Explain how to render at the highest rate the device and display allow while preserving game speed, physics and movement. Specify a short route to replay with the same timed inputs at the original rate, 60 FPS and 120 FPS or higher where available. Include frame drops, pause and resume. Require fixes and retests for regressions and evidence of any remaining limit.

For multiple languages, propose a playful chooser before play. In [Laura’s Happy Adventures](https://github.com/NostalgiaRealm/Lauras-Happy-Adventures/blob/v1.1.2/evidence/checks/v1.1.2/editions/en-GB/chooser.jpg), Laura presents a chalkboard with selectable language names. Identify a scene or object in this game’s own artwork and describe how players select each language by its own name. A generic dialog or drop-down alone fails this check. Include later switching and checks for focus, readability and touch targets on desktop and phones.

Include a gzip plan for startup and later loads. Identify code and whole-file assets likely to benefit, any archives or media that need original byte offsets, and how to compare transfer sizes, load times and decoding costs.

Include a hosting check on staging and after each separately authorized deployment. On Nginx, any local `error_page` overrides inheritance of all parent mappings. Plan to preserve both 404 and 416 handlers. Require one `Cache-Control: no-store`, no `Expires` and accurate encoding on both errors. Include the 416 range total and compare successful 200 and 206 responses with the expected bytes and cache policy, with identity and gzip accepted.

For 2D and 3D games, specify that F9 hides every on-screen element added by the port, including mute, settings, skip, FPS and touch controls. Preserve the original HUD and audio. A second press restores only currently applicable overlays allowed by the player’s settings. For skippable content, include a saved “Show skip button” toggle in the settings cogwheel, on by default. Require a check that E, Square and one tap still skip when the button is hidden by the setting, F9 or both.

Return the findings, a ready-to-paste brief, and a one-line goal for an implementation agent. End after delivering the plan. Leave the game and project files untouched.
