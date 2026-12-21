## Verify offline Windows, Linux and macOS packages

Check that a clean checkout can produce personal builds for each desktop platform. Document tools, dependency versions, build commands, architectures, signing status and output paths. Keep personal builds independent of private signing keys and release services. Verify each package against the same game revision. Record filenames and SHA-256 checksums.

Install or unpack each available package in a clean environment. Disconnect external networking and launch without the source tree, original media or previous settings. Check the first usable screen, input, sound, language switching, saves, exit and restart.

Where the offline loader supports gzip, compare startup and scene changes with the current packaging. Use it when loading improves without extra stalls or excessive CPU and memory use.

Test the actual Windows installer and portable package wherever offered, each in its own fresh Wine prefix. Repeat several cold launches and saved-profile restarts. Capture timestamped desktop screenshots on an isolated display before any click, keypress, focus change or resize. Confirm that the player can see the expected screen. Record startup times, Wine version, logs and GPU failures. Distinguish warnings from stalls.

For blank windows, investigate first-frame presentation under Wine. Keep workarounds specific to the affected path and preserve sandboxing. After any fix, rebuild and repeat the launch and gameplay checks on the final files. Report Wine and native Windows results separately. Identify any platforms that still need a native launch test.
