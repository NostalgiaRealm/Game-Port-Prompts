# Compare a port’s screens with the original

[screens.mjs](tools/screens.mjs) compares pictures of a port with pictures of the original game. It also fails when the list leaves out something ports often get wrong, such as the ending, a completed save or a long list scrolled down.

It exists because a finished port passed its tests while three things were broken. A finished player got an empty page instead of the diploma, although the save was correct. A scrollbar stood in the wrong place. The original’s pause menu had been replaced by a plain question. Nobody had compared the pictures. Run on that build, the check reports the diploma, score, list and settings pages, and asks about the pause menu.

## Use it

It is one file for Node.js 22.2 or later. Copy it into the port’s `tools/` folder.

```sh
node tools/screens.mjs init docs/screens.json
node tools/screens.mjs check docs/screens.json --out work/screens
```

`init` writes a list to fill in. `check` prints one line per screen and exits with code 1 when anything is missing or different. `--out` writes the original, the port and the differing pixels next to each other for each problem. Run it in the port’s own checks and again on the release build.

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
| `cases` | For each required case, a list of screen ids or `{ "none": "reason" }`. |

The required cases are in the [prompt section](prompts/screens.md) and at the top of the script.

## Take good pictures

- Use the game’s own resolution without scaling, and the same player name, group and scores on both sides.
- Park the pointer in the same place, or outside the picture. Wait until animations stop.
- Hide everything the port adds. Turn off smoothing if the original has none.
- Use a prepared save for the ending. Take its values from the recovered code. Confirm separately that winning stores them.
- Random questions or opponents will differ. Fix the random seed or ignore just that area.

## What it does not prove

Matching pictures say nothing about sound, timing, controls or whether the list is complete. Compare the list with the forms and dialogs in the recovered code. A deliberate difference and a screen verified from code only still need to be mentioned to the player or owner.

The pictures come from the original game. Publish them only where you may publish the game’s artwork.

## Change the script

```sh
node --test tools/screens.test.mjs
```

The tests use drawn sample pictures. One of them checks that the prompt names every required case.
