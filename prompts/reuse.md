## Leave reusable work for the next port

Write this port so that the next one can use its general parts. Look first at what my earlier ports and the reference projects already offer, and start from the newest working version of each part.

- **Keep general code apart from game code.** A part that another game could need gets its own file. Think of a loader, a decoder, a layer for a Windows library, touch controls, saves or downloads. It contains no names, addresses, paths or texts from this game. The game passes those in. Start the file with a few lines saying what it does, what it needs and where it came from.
- **Build one test kit.** Put the general checks in `tools/kit/`: a local web server, starting the browsers, refused and shortened downloads, a website update, Android, Wine and the desktop packages. Put this game's own steps in one small file, such as how to start, play, save and recognize progress. The same steps then serve every check, and a new port only writes that one file. If an earlier port has such a kit, copy it and improve it.
- **Write down what was learned.** Keep `docs/reuse.md`. For each reusable part, say what it solves, which files it needs, how to use it in another game and how to check it. Add facts about the engine and file formats, causes of difficult bugs and approaches that failed.
- **Keep it small.** Separate a part while you write it, or when a second game needs it. Do not build a framework for games that do not exist yet, and do not rewrite working code only to make it general.

Each port keeps its own copy of what it uses, so that its source builds on its own. Keep the credits and licenses with every copied part. In the final report, list the parts the next port can use and any improvement that belongs in an earlier port's copy. Leave the other projects unchanged.

Two ports show what this saves. [Kloontje](https://github.com/NostalgiaRealm/Kloontjes-Ce-De-Rom/tree/main/source/host) and [Action Man](https://github.com/NostalgiaRealm/Action-Man-Jungle-Storm/tree/main/source/host) use nearly the same layer for Windows programs, although one is a Director game and the other an action game.
