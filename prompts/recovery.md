## Recover the original program before porting it

Work on copies of the supplied game files. Preserve the originals and index their paths, versions and hashes. Decompile the game’s own program into `original-game-decompiled/` before implementing the host or starting recompilation. Cover every distinct executable, game module, authored script, bytecode file and scene that drives play. Side programs that play no part in the game, such as launchers, setup tools, installers and supporting libraries, can be decompiled in the background or later, as long as they are done before the port is finished. A launcher counts as part of the game when the port needs its menus, settings, name entry or start-up logic. Map entry points, callbacks, imports, addresses, script offsets and resource IDs to the inputs. Label reconstructed code and unresolved behavior explicitly.

Trace the main loop, waits, timers, vertical sync and frame counters. Document which code limits rendering, how often the simulation advances and which actions depend on drawing a frame.

If the port is built on a matching decompilation, compile that source instead of translating the program, and check the functions that do not match against the original. Otherwise, for native x86, use the A2 Racer 4 approach. Pin a compatible compiler revision and translate reachable functions in bulk to WebAssembly during the build. Include indirect calls, callbacks and virtual methods. Adapt the loader, memory layout, calling conventions and host interfaces to the actual executable format. Produce an address map and report unsupported instructions, missing imports and unresolved calls. Fix gaps and rerun the failing path.

Run the compiled code live. Preserve the game’s own script runtime and authored data. Reserve CPU emulation for reference comparisons. Early in development, trace real input through original logic to a visible or audible result. Check distinct frames and game time under CPU slowdown.

Archive useful game-specific tools with their source, dependencies, tested sample command and expected output. Keep shared utilities in one place and record their versions.
