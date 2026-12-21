## Check 3D rendering and in-game settings

Fill the viewport from ultrawide displays to portrait phones. On resize, fullscreen changes and rotation in either direction, update render targets, camera projection, culling, HUD layout and input coordinates together. Preserve proportions and progress. Check coverage and alignment during play, with settings open and after resuming.

Group the port’s added controls in one localized in-game cogwheel menu.

- Offer Auto/native and preset rendering resolutions. Auto uses the viewport’s CSS size times the device pixel ratio once. For presets, derive width from the chosen height and current aspect ratio.
- Scale both scene dimensions from 0.25× to 5× in 0.25× steps, defaulting to 1×. Downsample above native. Keep text, HUD and hit areas independent of scene scale.
- Offer independent MSAA Off, 2×, 4× and 8×. Show actual resolution, scale and sample count. Explain unsupported combinations and preserve the last working setup on allocation failure.
- Include “Show FPS counter”, off by default. Display the measured frame rate clear of controls. F9 hides or restores only the cogwheel once per press. Ignore key repeat and prevent stray input. Keep settings reachable by touch and controller.

Apply and remember choices immediately. Test 0.25×, 0.75×, 1×, 2× and 5×, every supported MSAA level, hardware limits and relaunch. Check that the enabled counter updates even with the cogwheel hidden and that hidden controls release their hit areas.
