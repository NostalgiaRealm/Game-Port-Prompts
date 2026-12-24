## Put hidden and unreleased content behind the settings cogwheel

The finished port should feel like the regular game. If the original also contains developer tools or things that were never released, players who want to explore them should be able to, without anyone else running into them.

While recovering the program, look for developer and debug menus, level or map selectors, test rooms, unused levels, areas, characters, scenes, music and speech, and code that runs only in non-final builds. Check build flags, skipped menu entries, unreferenced scripts and assets, and scene lists against the levels a player can reach. Compare editions and patches.

Record each find in `docs/hidden-content.md` with its file or code address, how the original hides it, what it does, whether it works and how to open it. Separate confirmed facts from assumptions. Include what cannot be opened, with the reason.

Make everything the game can still show or run available from a separate, localized “Developer tools and unreleased content” section in the settings cogwheel, off by default. Add the cogwheel if the game has none. Prefer switching on the game’s own code over rebuilding a screen. Material without any code left to show it only needs documenting. Do not invent missing parts, and label unfinished content.

Until a player opens that section, show no extra menu entries, hints or key combinations and change no progress. Use a temporary save or block saving while it is active. Offer a way back to the regular game. Load data used only by this content when it is opened. Support mouse, touch and controller, and let F9 hide the section with the other overlays. Cheats, secrets and bonus levels that players of the released game could reach keep working as they did.

Check normal play and all menus with a fresh profile and confirm nothing hidden appears. Open each item once, return, and confirm after a relaunch that the normal save and settings are unchanged. If the original has no hidden content, say what was searched.
