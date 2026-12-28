## Compare every screen with the original

A menu can open, accept clicks and save the right number while showing the wrong picture. Compare what the player sees. This covers screens, dialogs and pages, and is separate from the limited gameplay route below. Prepared saves may be used to reach a screen. No level needs to be played for it.

**Start with the reference.** Before writing any menu, HUD or dialog code, run the supplied original in a period-correct system, such as a virtual machine or emulator, or a compatibility layer when its drawing is reliable. Work on copies. List every form, dialog, tab, page and list from the recovered code and scripts, then photograph each at the original resolution. Include the menus inside gameplay modules and separate executables. Save the pictures and the steps that produced them.

**Keep one list.** Record the screens in `docs/screens.json` and check it with [screens.mjs](https://github.com/NostalgiaRealm/Game-Port-Prompts/blob/main/tools/screens.mjs), a single file without dependencies. The [guide](https://github.com/NostalgiaRealm/Game-Port-Prompts/blob/main/SCREENS.md) explains the format. If it is unavailable, write an equivalent check with the same rules. Answer every one of these cases with screens, or say why the game has none.

- `first-start` and `every-menu`: the empty first run and all menus, dialogs and tabs.
- `settings`, `in-game-menu` and `quit`: every page, including the original pause or Escape menu and each leave question.
- `failure`, `result`, `finished-game` and `reward`: losing, completing one activity, every menu with a completed save, and the ending, diploma, certificate or trophy as displayed.
- `full-list` and `longest-text`: lists with more rows than fit, at the top and the end after scrolling, and the longest allowed names, scores and messages.
- `control-states`: selected, pressed, hovered and disabled controls.

**Record what each screen does.** Pictures cannot show a missing voice, a locked shop or a prize given twice. Read what the original runs when a form is created, shown, closed and clicked. Then write down the resulting values in the original and the port, and list both files under `behavior` in the same list. The check compares them. Answer these cases too.

- `new-save`: everything stored for a new player, including money, owned items, locks and open levels. Create the player in the original and read its own save file. Never derive it from a screen or message.
- `player-name`: only in a game that needs a name, because the original asks for one or shows it to the player, as in high scores, a choice of players or a diploma. Answer `none` for other games and add no name screen. Where it is needed, every new player types one before the main menu, by keyboard, touch or controller. An empty name is refused, a reload asks again, and existing players keep theirs. Never start with a stand-in. Originals often took the name from their installer, launcher or registry, which a port does not have. In every game, look for other settings they got there and ask for them or offer them in the settings.
- `sounds`: each sound and spoken line that menus, results and rewards start or stop. Include files loaded by code at startup as well as those inside forms. Record the original's output to confirm them.
- `given-once`: each prize, unlock and payment, counted again after Help and back, reopening the screen and a restart. Note which original code runs once and which runs every time a screen is shown.
- `every-win`: what the player owns after winning each stage in order, then the first one again and a restart, in every edition and language. Use the original result or ceremony code with a prepared save. Nothing that was won may disappear, and the last win completes the set. A ceremony may promise only what the player gets. Editions can differ, so compare their prize lists.
- `shop-and-locks`: what can be bought or opened at the start, with too little and with enough. A locked message in the data does not prove that the original ever shows it.
- `old-save`: a save from each earlier release of the port. When a release stored wrong values, repair them on loading and keep the player's progress.
- `unused-files`: original sounds, speech, pictures and texts that the original loads and the port never does. Fix or explain each one.

A missing file or unknown sound name must report an error in test builds. Silence hides the fault. Matching values do not make a fault correct. If the original also repeats a prize, takes one away or blocks progress, fix the port and record it as a deliberate difference.

**Prefer the original drawing code.** Run the translated menu and drawing routines wherever possible. If host code replaces one, read the original routine for coordinates, order, alignment, spacing, clipping, transparency, button regions, fonts and state conditions. Add it to `replaced` in the list with a compared screen. Never substitute a plain dialog or invented layout for an original screen without recording it as a deliberate difference.

**Check the ending as a player.** Take the game's own completed state from the recovered code. Confirm the last win stores it, then open the reward from the normal menus, after a restart and with a save from an earlier build. A correct value in the save does not prove the reward appears.

Capture the port at the original resolution with its added overlays hidden and compare it with the original. Correct for known display effects such as gamma. Open the side-by-side images and look at them yourself. Drag, scroll and use every control once, and check that labels and click areas move with the picture. Repeat the comparison on the final build.

The port is unfinished while the check reports a problem. In the final report, name every deliberate difference, every screen verified from code only, and every behavior taken from code without a run.
