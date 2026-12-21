## Verify real play and memory use

Run the project's existing checks for loading, archive reads, rendering, sound, input, saves and settings. Exercise the normal launcher as soon as the game runs and repeat the checks on the final build. Use disposable profiles to protect real saves.

Play one representative level or activity to completion from a fresh start using real controls. Include a loss and retry where supported. Check pause, settings, resume, fullscreen and resize. Earn progress, save, exit and relaunch. Confirm that progress and settings survive. Briefly enter other easily reached levels, rooms and editions to check visuals, audio and input. Reserve exhaustive runs for an explicit request.

Measure peak live allocations during the heaviest transition. Compare the peak with heap and allocator limits. Repeat the same activity several times in one session, measuring live bytes and media caches at the same idle point. Check that freed space gets reused. Report remaining headroom, growth and any uncertainty about reaching the ending.

Record the build, commands, route, inputs, expected and actual results, evidence and retests in `docs/functional-parity.md`. Distinguish completed playthroughs, brief checks and untested configurations. Keep any crash, hang, softlock or progression blocker open until its failing path passes.
