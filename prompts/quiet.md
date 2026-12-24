## Keep test sound away from the person at the computer

I keep using this computer normally while you work. Nothing you start may be heard, including the original game, the port, browsers, Wine, emulators, virtual machines, desktop packages, videos, media players, speech and notification sounds. Do not mute the computer, change its volume or default output, or touch the sound of other programs. Play something through the speakers only when I ask to hear it.

Before the first run of anything that can make sound, send its output to an audio device or server that has no speakers, and start every test through it. Child processes should inherit this. Give the programs a working silent output instead of disabling their audio, since that can hide bugs and change timing.

- **Linux with PipeWire or PulseAudio.** Start a private server with its own runtime, configuration and state folders, stock settings and only a null sink. Without a separate state folder it can overwrite my saved default output, and my own configuration may add real speakers. Point the tests to it with `PULSE_SERVER` and `PIPEWIRE_RUNTIME_DIR`, and point `ALSA_CONFIG_PATH` to a file whose default device is null. Check that the variables survive container and host wrappers.
- **Windows and macOS.** Use a virtual output for the test programs only, or a virtual machine or separate user session whose sound is not connected to this computer. If that needs new software, ask first.
- **Browsers.** Playwright mutes headless Chromium by default. Headless Firefox, headless WebKit and browser windows need the silent output. Use a separate test browser. Do not run a game with sound in my own browser or in an assistant’s browser pane.
- **Emulators and virtual machines.** Turn off their host sound output or route it to the silent device. Use their audio dump when you need the original’s sound for comparison.

While each kind of program first runs, check the system’s list of audio streams. It must have none on a real output. Confirm too that losing the silent output leaves the program silent instead of falling back to the speakers. If you cannot keep a program silent, leave it closed, continue other work and report the gap.

Still test the sound. Record the silent output or read samples inside the game. Check that speech, music and effects are present at the right time, and look for clipping, gaps, missing loops, overlap and drift. Compare with a recording of the original where possible. Say in the report that this was measured and not listened to. Player builds keep their normal sound on, and a build muted for a test does not count as the audio check.

Put this rule and the exact silent test commands in the project’s agent guide and pass it to every subagent.
