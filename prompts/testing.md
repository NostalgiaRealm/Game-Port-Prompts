## Verify real play and memory use

Run the project's existing checks for loading, archive reads, rendering, sound, input, saves and settings. Exercise the normal launcher as soon as the game runs and repeat the checks on the final build. Use disposable profiles to protect real saves.

Play one representative level or activity to completion from a fresh start using real controls. Include a loss and retry where supported. Check pause, settings, resume, fullscreen and resize. Earn progress, save, exit and relaunch. Confirm that progress and settings survive. Briefly enter other easily reached levels, rooms and editions to check visuals, audio and input. Reserve exhaustive runs for an explicit request. This limit applies to playing levels. The screen comparison still covers every menu, dialog, result and ending.

Replay a short route from the same state with identical timed inputs at the original rate, 60 FPS and 120 FPS or higher where available. Include a dropped frame, uneven frame times and pause/resume. Compare distance, turning or jumps, collisions, controls, timers and audio sync at equal elapsed play time. Measure presentation FPS and frame times separately from simulation ticks. Check for distinct frames in motion. Record real and simulated rates separately and explain any remaining limit. If the port draws between simulation steps, run the flicker check on the same route. For builds, fix regressions and replay the failing sequence with rendering unlocked on the final targets.

Measure peak live allocations during the heaviest transition. Compare the peak with heap and allocator limits. Repeat the same activity several times in one session, measuring live bytes and media caches at the same idle point. Check that freed space gets reused. Report remaining headroom, growth and any uncertainty about reaching the ending.

Record the build, commands, route, inputs, expected and actual results, evidence and retests in `docs/functional-parity.md`. Distinguish completed playthroughs, brief checks and untested configurations. Keep any crash, hang, softlock or progression blocker open until its failing path passes.
