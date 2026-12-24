## Compare every screen with the original

A menu can open, accept clicks and save the right number while showing the wrong picture. Compare what the player sees. This covers screens, dialogs and pages, and is separate from the limited gameplay route below. Prepared saves may be used to reach a screen. No level needs to be played for it.

**Start with the reference.** Before writing any menu, HUD or dialog code, run the supplied original in a period-correct system, such as a virtual machine or emulator, or a compatibility layer when its drawing is reliable. Work on copies. List every form, dialog, tab, page and list from the recovered code and scripts, then photograph each at the original resolution. Include the menus inside gameplay modules and separate executables. Save the pictures and the steps that produced them.

**Keep one list.** Record the screens in `docs/screens.json` and check it with [screens.mjs](https://github.com/NostalgiaRealm/Game-Port-Prompts/blob/main/tools/screens.mjs), a single file without dependencies. The [guide](https://github.com/NostalgiaRealm/Game-Port-Prompts/blob/main/SCREENS.md) explains the format. If it is unavailable, write an equivalent check with the same rules. Answer every one of these cases with screens, or say why the game has none.

- `first-start` and `every-menu`: the empty first run and all menus, dialogs and tabs.
- `settings`, `in-game-menu` and `quit`: every page, including the original pause or Escape menu and each leave question.
- `failure`, `result`, `finished-game` and `reward`: losing, completing one activity, every menu with a completed save, and the ending, diploma, certificate or trophy as displayed.
- `full-list` and `longest-text`: lists with more rows than fit, at the top and the end after scrolling, and the longest allowed names, scores and messages.
- `control-states`: selected, pressed, hovered and disabled controls.

**Prefer the original drawing code.** Run the translated menu and drawing routines wherever possible. If host code replaces one, read the original routine for coordinates, order, alignment, spacing, clipping, fonts and state conditions. Add it to `replaced` in the list with a compared screen. Never substitute a plain dialog or invented layout for an original screen without recording it as a deliberate difference.

**Check the ending as a player.** Take the game's own completed state from the recovered code. Confirm the last win stores it, then open the reward from the normal menus, after a restart and with a save from an earlier build. A correct value in the save does not prove the reward appears.

Capture the port at the original resolution with its added overlays hidden and compare it with the original. Correct for known display effects such as gamma. Open the side-by-side images and look at them yourself. Drag, scroll and use every control once, and check that labels and click areas move with the picture. Repeat the comparison on the final build.

The port is unfinished while the check reports a problem. In the final report, name every deliberate difference and every screen verified from code only.
