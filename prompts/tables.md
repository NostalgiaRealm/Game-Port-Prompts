## Check content counts against fixed tables

Old games keep fixed-size tables in memory. An official update, add-on, unlock or edition can add a car, character or level that some tables have no room for. The game then overwrites whatever lies behind the table and fails later, somewhere unrelated. Recompiled code repeats this fault, and WebAssembly does not stop it because the address is still inside the game's memory.

List every ID a player or script can select, such as cars, characters, opponents, levels, items and save slots. Give the count in the base release and after all supplied updates, add-ons and unlocks. In the recovered code, follow each ID to every table it indexes. Include logs, statistics, debug reports, AI, sound, HUD, results and saves. Record the routine, address, row size, number of rows, what lies behind the table and any bounds check in `docs/table-limits.md`. List indexes you could not resolve. Any table with fewer rows than the highest ID plus one is a bug, even if nothing visibly fails. Where the game runs on scripts, check its arrays and the port's own fixed buffers the same way.

For each ID above the base count, run the game's own writing routine through its full range with rising values. Zeros or constants can hide the fault. Compare the memory behind the table before and after, then trigger the systems that use that memory. Calling the routines directly is enough. Briefly entering the added content does not count as this check.

When authorized to fix defects, bound the access or give the table room, for reads and writes, and preserve the intended behavior. Keep a check that fails on the old build and passes on the new one in every edition. Look for other uses of the same ID before closing the bug.

For an example, see the [A2 Racer 4 check](https://github.com/NostalgiaRealm/A2-Racer-4/blob/v1.3.4/tools/check-truck-log.mjs). A truck from an official update was one racer more than a log had room for. Its damage overwrote the police radio's sound lists, and the next chase ended the race. Short test drives with the truck had passed.
