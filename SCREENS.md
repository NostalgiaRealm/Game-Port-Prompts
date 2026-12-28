# Compare a port’s screens with the original

[screens.mjs](tools/screens.mjs) compares pictures of a port with pictures of the original game, and recorded values of what those screens do. It also fails when the list leaves out something ports often get wrong, such as the ending, a completed save or a long list scrolled down.

It exists because a finished port passed its tests while three things were broken. A finished player got an empty page instead of the diploma, although the save was correct. A scrollbar stood in the wrong place. The original’s pause menu had been replaced by a plain question. Nobody had compared the pictures. Run on that build, the check reports the diploma, score, list and settings pages, and asks about the pause menu.

Another port looked right and still had faults in what its menus did. None of the spoken lines played. Cars that are for sale from the start were locked, because the port stored a new player with the wrong values. Opening Help on a prize screen gave the prize again. A player found the first two after release. That is why the list also asks for `behavior`.

A third port took a boat away again after the next win, but only in some languages, and its ceremony promised boats that did not exist. It also gave every new player the same name, because the original asked for it in its installer. The cases `every-win` and `player-name` cover this. A game that needs no name answers `player-name` with `none`. See the [Grachten Racer check](https://github.com/NostalgiaRealm/Grachten-Racer/blob/v1.0.3/tools/check-unlocks.mjs), which wins every championship in each game and language.

## Use it

It is one file for Node.js 22.2 or later. Copy it into the port’s `tools/` folder.

```sh
node tools/screens.mjs init docs/screens.json
node tools/screens.mjs check docs/screens.json --out work/screens
```

`init` writes a list to fill in. `check` prints one line per screen and behavior and exits with code 1 when anything is missing or different. `--out` writes the original, the port and the differing pixels next to each other for each problem. Run it in the port’s own checks and again on the release build.

## Fill in the list

| Field | Meaning |
| --- | --- |
| `reference`, `port` | Which original and which build were captured, on what system. |
| `gamma` | Correction for a reference with brighter output. A Voodoo3 in 86Box needed 1.3. Otherwise use 1. |
| `screens[].id`, `source`, `how` | A name, the original function or script that draws it, and the steps to reach it. |
| `screens[].reference`, `port` | Pictures of the same size, as PNG or PPM, relative to the list. |
| `screens[].ignore` | Areas that move by themselves, as `{ "box": [x, y, width, height], "why": "..." }`. At most a quarter of the picture. |
| `screens[].difference` | Why the port deliberately looks different. The check reports it and continues. |
| `screens[].evidence` | For a screen the original cannot be brought to: the code, artwork and coordinates it was verified against. |
| `replaced` | Each original drawing or menu function rewritten by hand, the port’s file and its compared screens. Use `[]` if everything runs translated. |
| `behavior[].id`, `source`, `how` | A name, the original function that does it, and the steps and values recorded. |
| `behavior[].reference`, `port` | JSON files with the values from the original and from the port, relative to the list. |
| `behavior[].evidence` | When the original could not be run for it: the code the values were read from. |
| `behavior[].difference` | Why the port deliberately does something else. |
| `cases` | For each required case, a list of screen or behavior ids, or `{ "none": "reason" }`. |

The required cases are in the [prompt section](prompts/screens.md) and at the top of the script.

## Take good pictures

- Use the game’s own resolution without scaling, and the same player name, group and scores on both sides.
- Park the pointer in the same place, or outside the picture. Wait until animations stop.
- Hide everything the port adds. Turn off smoothing if the original has none.
- Use a prepared save for the ending. Take its values from the recovered code. Confirm separately that winning stores them.
- Random questions or opponents will differ. Fix the random seed or ignore just that area.

## Record what a screen does

Use the same steps and names on both sides. The first difference is printed with both values. For a prize that should be given once, the original’s file could be:

```json
{ "won": { "cars": 2, "money": 500 }, "after Help and back": { "cars": 2, "money": 500 } }
```

- Read stored values from the save file each side writes. Leave out dates and random values.
- For sounds, list the file names in the order they start. A recording of the original compared with its sound files shows which one played.
- Let the port’s own test write its file on every run, so the values belong to the build being checked.
- Keep the original’s file as recorded. Never copy it from the port.
- Read the values as well as comparing them. A fault in the original matches when the port has it too. Fix it in the port and explain it under `difference`.

## Update an older list

Lists made before `behavior`, `every-win` or `player-name` existed report them as missing with the new script. Add them when you next change that port’s menus, or keep the copy of the script the port already has.

## What it does not prove

Matching pictures and values say nothing about timing, controls or whether the list is complete. Compare the list with the forms, dialogs and event handlers in the recovered code. A deliberate difference and a screen verified from code only still need to be mentioned to the player or owner.

The pictures come from the original game. Publish them only where you may publish the game’s artwork.

## Change the script

```sh
node --test tools/screens.test.mjs
```

The tests use drawn sample pictures and invented values. One of them checks that the prompt names every required case.
