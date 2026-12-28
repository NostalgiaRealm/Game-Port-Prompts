## Check 3D rendering and in-game settings

Fill the viewport from ultrawide displays to portrait phones. On resize, fullscreen changes and rotation in either direction, update render targets, camera projection, culling, HUD layout and input coordinates together. Preserve proportions and progress. Check coverage and alignment during play, with settings open and after resuming.

Prevent flickering surfaces and shimmering textures.

- If the original uses a fixed 16-bit Z-buffer, raise it to at least 24 bits in every buffer, including MSAA, scaled, mirror and shadow buffers. In WebGL 2 request `DEPTH_COMPONENT24` and check `DEPTH_BITS` of the browser's own buffer. Draw the same pictures with 16 bits, the port's own depth and 32 bits. The port's own should match 32 bits.
- Turn on 16× anisotropic filtering with mipmaps by default for the 3D world. Use the smaller of 16 and the device's maximum. Without support, fall back to normal filtering without an error. Leave it off in WebKit, the engine of Safari and most iPhone and iPad browsers, which can report 16× and then need seconds for one picture. Test that fallback, and compare the frame rate in every browser with the build before the change. Leave HUD, text, menus, video and deliberately unfiltered pixel art alone.

Group the port’s added controls in one localized in-game cogwheel menu.

- Offer Auto/native and preset rendering resolutions. Auto uses the viewport’s CSS size times the device pixel ratio once. For presets, derive width from the chosen height and current aspect ratio.
- Scale both scene dimensions from 0.25× to 5× in 0.25× steps, defaulting to 1×. Downsample above native. Keep text, HUD and hit areas independent of scene scale.
- Offer independent MSAA Off, 2×, 4× and 8×. Show actual resolution, scale and sample count. Explain unsupported combinations and preserve the last working setup on allocation failure.
- Include “Show FPS counter”, off by default. Display the measured frame rate clear of controls when enabled and overlays are visible. Keep settings reachable by touch and controller.

Apply and remember choices immediately. Test 0.25×, 0.75×, 1×, 2× and 5×, every supported MSAA level, hardware limits and relaunch. Check that the counter updates while visible, disappears with F9 and returns only if enabled.
