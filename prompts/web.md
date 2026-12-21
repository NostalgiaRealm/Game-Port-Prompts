## Verify the browser build on an independent host

From a clean checkout, verify one complete static export on a separate origin. Document root and subdirectory hosting, HTTPS, MIME types, byte ranges, caching and required isolation headers. Check that all game files load from that deployment. Test fresh play, sound and save restoration in Chrome and Firefox and through Playwright in Chromium, Firefox and WebKit.

In Android Chrome on a virtual device, throttle CPU and network together. Measure cold and warm time to playable input, request count, bytes and decoding cost. Compare compression settings. Separately target sustained 30 FPS in active play at 800×360 CSS pixels, DPR 2, 8× CPU slowdown and native 1× scale. Check the 1600×720 buffer, frame times, visuals, audio and game speed.

Stage an upgrade from the previous release at the same HTTPS origin and paths. Simulate a first upgrade locally. Keep real disk caching. Compare a clean launch, a returning profile and an old tab with workers left running. Enter new areas, read partially cached media, save and reopen. Check validators, requested ranges, 206 lengths, full 200 responses and transferred bytes for mixed versions or unnecessary downloads.

Use a local server to trigger 429 and 503. Check shared download pauses, Retry-After, bounded retries, progress retention and recovery. Reject error pages as game data.
