## Make the whole game playable with a controller

Apply this to 2D and 3D, including games that never supported a controller. A player who connects a controller should be able to play at once, without setup or extra software. This section covers input. Add rumble only when the vibration check finds it in a version of the game.

List every keyboard and mouse action in the original, including menus, dialogs, pause, saving and exit. Give each one a controller equivalent. If the original or a console version has a controller layout, start from it and fill the gaps. Feed the controls into the game’s normal input path so its own rules and timing apply.

- **Pointer games.** The right stick moves the game’s own cursor. A (PlayStation Cross) is the left mouse button, including hold, drag and double-click. B (Circle) is the right mouse button where the game uses one, otherwise back or cancel. Scale cursor speed with stick deflection, use a dead zone, keep movement independent of the frame rate and stop at the edges of the play area. Offer a cursor speed setting.
- **Direct control games.** Use the left stick and D-pad for movement or steering, the right stick for the camera or aiming where present, and the buttons and triggers for actions. Use analog values where the game can accept them. If a scene switches to a pointer, let the right stick move the cursor there.
- **Menus and typing.** Make the language chooser, original menus, port settings, notices and quit prompts work with the controller and show clear focus. Provide an on-screen keyboard wherever the game asks for text.
- **Connecting and switching.** Detect controllers connected before launch or during play. Browsers reveal a controller only after its first button press. Support the standard mapping for Xbox, PlayStation and similar controllers, with a tested fallback or a clear message for others. Let players switch to keyboard, mouse or touch at any moment.
- **Releasing input.** Release every held key, mouse button and direction on disconnect, focus loss, pause and scene changes. Pause where possible if the controller in use disconnects.

Square (Xbox X) skips while something can be skipped and may have another action at other times. Show the controller layout in the settings or help and list it in the README.

Compare the finished mapping with the list of original controls. Then use only the controller to launch the game, choose a language, enter a name if asked, play a representative part, pause, change a setting, save, exit and relaunch. In pointer scenes include a small target, a drag and the screen edges. Connect and disconnect during play and while holding a button. Report simulated controllers separately from real hardware.
