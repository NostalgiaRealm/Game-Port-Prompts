## Verify the browser build on an independent host

From a clean checkout, verify one complete static export on a separate origin. Document root and subdirectory hosting, HTTPS, MIME types, byte ranges, caching and required isolation headers. Check that all game files load from that deployment. Test fresh play, sound and save restoration in Chrome and Firefox and through Playwright in Chromium, Firefox and WebKit.

Use gzip where it speeds up startup or later loads. Check HTML, JavaScript, WebAssembly, CSS, JSON, SVG and game data loaded as whole files. Precompress at build time or use server compression. Document how to serve the normal URLs with an uncompressed fallback. Avoid double compression. Keep archives and media read by byte offset uncompressed over HTTP. See [A2 Racer 4’s server settings](https://github.com/NostalgiaRealm/A2-Racer-4/blob/main/tools/server-setup-website.sh) and [race loader](https://github.com/NostalgiaRealm/A2-Racer-4/blob/main/source/host/game-files.js).

On the test host, compare real GETs to the same URLs with `Accept-Encoding: gzip` and `Accept-Encoding: identity`. Check encoded sizes, `Content-Encoding`, `Vary: Accept-Encoding`, the original MIME type and the decoded bytes against the export. With gzip accepted, verify exact uncompressed `206` ranges and `Content-Range` on seekable assets.

Check error caching on the test host. On Nginx, [any local `error_page`](https://nginx.org/en/docs/http/ngx_http_core_module.html#error_page) disables inheritance of all parent error mappings. Avoid unnecessary overrides or repeat both 404 and 416 mappings at each overriding level. Describe equivalent behavior on other hosts.

For each asset policy, send signed-out GETs with identity and gzip accepted. A missing sibling matching the asset naming pattern must return 404. On a range-capable file of N bytes, `Range: bytes=N-` must yield 416 with `Content-Range: bytes */N`. Use the selected representation’s size. If dynamic gzip returns a full 200, verify its bytes separately and still check the identity 416. Require exactly one `Cache-Control: no-store` and no `Expires` on both errors. Reject plain error pages labeled gzip. Compare successful 200 responses and nonzero 206 ranges with the exported bytes and intended cache policy.

Record URLs, ranges, statuses, headers and body comparisons. Include the same checks in the handoff for the public URLs after every separately authorized deployment or rollback, including the first release. Leave live verification pending until the public checks pass. Keep this assignment local.

In Android Chrome on a virtual device, throttle CPU and network together. Compare cold and warm time to playable input and a representative scene change with and without gzip. Record requests, transferred bytes, decoding CPU time, peak memory and stalls. Separately verify a minimum of 30 FPS in sustained active play at 800×360 CSS pixels, DPR 2, 8× CPU slowdown and native 1× scale. Check the 1600×720 buffer, frame times, visuals, audio and game speed. Test uncapped rendering separately on a faster device.

Stage an upgrade from the previous release at the same HTTPS origin and paths. Simulate a first upgrade locally. Keep real disk caching. Compare a clean launch, a returning profile and an old tab with workers left running. Enter new areas, read partially cached media, save and reopen. Check validators, requested ranges, 206 lengths, full 200 responses and transferred bytes for mixed versions or unnecessary downloads.

Use a local server to trigger 429 and 503. Check shared download pauses, Retry-After, bounded retries, progress retention and recovery. Reject error pages as game data.
