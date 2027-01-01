## Verify offline Windows, Linux and macOS packages

Check that a clean checkout can produce personal builds for each desktop platform. Document tools, dependency versions, build commands, architectures, signing status and output paths. Keep personal builds independent of private signing keys and release services. Verify each package against the same game revision. Record filenames and SHA-256 checksums.

The macOS apps can be made on Linux, without waiting for a hosted Mac. Let electron-builder make the unpacked Apple silicon and Intel apps, sign them ad hoc with [rcodesign](https://github.com/indygreg/apple-platform-rs), read the signatures and sealed files back, and pack each app in a zip that keeps the links inside its frameworks. Apple silicon starts nothing without a signature. Explain that the apps are not notarized and how a player allows them on first start. Say plainly when they were not started on a real Mac.

Install or unpack each available package in a clean environment. Disconnect external networking and launch without the source tree, original media or previous settings. Check the first usable screen, input, sound, language switching, saves, exit and restart.

Where the offline loader supports gzip, compare startup and scene changes with the current packaging. Use it when loading improves without extra stalls or excessive CPU and memory use.

Test the actual Windows installer and portable package wherever offered, each in its own fresh Wine prefix. Wine links a new prefix’s Desktop, Documents and similar folders to the user’s real ones, so an installer’s shortcut lands on their desktop. Once `wineboot` has finished, and before installing, replace those links with normal folders, and set `winemenubuilder.exe=d` in `WINEDLLOVERRIDES`. Two cold launches and one saved-profile restart per package are enough. Add more only after a failure or a blank window. Capture timestamped desktop screenshots on an isolated display before any click, keypress, focus change or resize. Confirm that the player can see the expected screen. Record startup times, Wine version, logs and GPU failures. Distinguish warnings from stalls.

For blank windows, investigate first-frame presentation under Wine. Keep workarounds specific to the affected path and preserve sandboxing. After any fix, rebuild and repeat the launch and gameplay checks on the final files. Report Wine and native Windows results separately. Identify any platforms that still need a native launch test.
