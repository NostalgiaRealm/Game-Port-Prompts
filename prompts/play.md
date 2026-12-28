## Check how the game plays

Compare controls, timing, progression, saves and scene transitions against the supplied original. Keep fixed-aspect artwork and video proportional. Verify speech, music, effects and subtitles in the right scene and language. Check recordings from the silent output for missing cues, loops, overlap and drift after skipping, pausing and resuming.

In 2D and 3D, remove artificial frame-rate limits by default wherever possible. Render as fast as the device and display allow. Keep game speed, physics and movement independent of drawing. Use the original simulation step or equivalent elapsed-time logic and interpolate motion when needed. Apply each input edge and scripted event once. Handle slow frames without skipping collisions and resume without a jump. Preserve authored animation, audio and video timing.

Check for uneven motion too. A car or object can have the right speed and still stutter or lag behind the camera, often through a fault in the original that low frame rates used to hide. Look for each of these and fix it:

- A follow camera that moves a fixed rate times the picture's time toward its place, so its distance changes with every longer or shorter picture. Keep the distance equal at a steady speed.
- Uneven time steps. Take the step from the display's frame time and let every clock the game reads agree with it.
- Clocks kept as 32-bit floats, which get coarser the longer the game runs: about 0.5 ms after two hours and 2 ms after six. Use 64 bits, or subtract before rounding.
- Smallest or largest steps that change the game's speed on fast or slow displays, and amounts applied once per picture, such as smoothing, particles, wheels, lights and shaking.

Record an object's place in every picture at a steady speed, at 30, 60, 144 and 240 FPS and with uneven picture times. Measure the jump per picture, not only the speed. Repeat with the game's clock moved 2 and 6 hours forward. Make sure the check fails on the uncorrected build.

Check keyboard, pointer, controller and touch input. For the browser target, test Android Chrome in both orientations and rotate during play. Keep controls within reach and clear of the HUD, screen cutouts and each other. Check hit areas, simultaneous actions and release after a cancelled touch.

Investigate controller vibration in the original game and console releases of the same title. If any version supports rumble, implement it on capable controllers even when the PC original lacks it. Record the reference edition. Match verified events, timing, duration, strength and motor patterns where possible. Use the active player’s controller and respect their vibration setting. Stop effects on pause, focus loss, disconnect and exit. Preserve play on unsupported devices. Check a triggering event, a quiet action and reconnecting with a real controller when available. Distinguish physical feedback from simulated calls in the report.

On first viewing and replay, one press of E, Square (Xbox X, standard gamepad button 2) or one tap anywhere on the game surface should skip exactly one dialogue line, intro or cutscene. Consume the release and any synthetic click. End audio and subtitles cleanly, apply required events once and preserve player choices.

For games with skippable content, add a localized “Show skip button” toggle to the settings cogwheel. Default it on and remember the choice across launches. Display the button only when skipping is available. Turning it off hides the button and removes its hit area. Keep E, Square and one-tap skipping active.

In 2D and 3D, F9 hides every on-screen element added by the port, including the mute button, settings cogwheel and panel, skip button, FPS counter, touch controls, hints and notifications. Keep the original HUD, menus and subtitles visible as the game intends. Preserve audio, mute state, gameplay and saved preferences. A second press restores only the overlays enabled for the current scene and input mode. Ignore key repeat and consume the press and release. Keep any displaced game action accessible.

Test E with the skip button hidden by its setting, F9 and both together. Check Square and one tap too. Verify that hidden controls release focus and stop intercepting input. Change scenes while overlays are hidden, restore them with F9 and check saved choices after relaunch. Provide and test a way to restore overlays by touch and controller without a visible control or accidental skip.

If the game prints, check the browser or system print dialog, document layout, cancellation, retry and return to play.

Record every difference in `docs/functional-parity.md` with the edition, platform, reproduction steps, expected and observed behavior, impact and evidence. Include deliberate changes and inherited bugs. When authorized to fix defects, correct every one found, including crashes, deadlocks and softlocks. Preserve intended mechanics. Add a regression check, replay through the next milestone and verify save and reload where applicable. Keep unresolved issues open.
