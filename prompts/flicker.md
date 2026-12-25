## Check the pictures between the game's steps

A port that draws more often than the original game updates has to invent the pictures in between. It moves each object from its previous place to its new one, so it must know which object is which. Matching them by drawing order fails when the game sorts by distance. Two identical mushrooms then swap places for one picture and appear to flicker. Screenshots of whole steps look perfect, and speed and timing tests pass too.

If the port interpolates drawing in any way, build it to these rules:

- Link each object to its previous step by an identity from the game, such as its address or ID. If only the drawing calls are available, find the camera movement first, then match equal drawings by the nearest expected place. Never use drawing order or list position alone.
- Compare everything that decides where a drawing lands, including viewport, projection and render target. Effect passes such as glow and shadows can look alike and still differ there.
- Match meshes the game rebuilds every step, such as butterflies, particles and shadows, by looks and place. Keep the old mesh until the last in-between picture is drawn.
- Match lights, colors and texture movement along with the position.
- Treat a whole turn of a repeating texture as no movement. Games reset scrolling water from the end of its texture to the start, or add whole turns that nobody can see, and a blended picture slides through all of it. Remove whole turns first (two for a mirrored texture), and do not blend other sudden jumps, such as the next picture of an animation.
- Let an object without a counterpart move along with the scene. Do not slide it in from another object's place. Draw camera cuts, teleports and scene changes without blending.

Add an automatic check, for example `tools/test/flicker.mjs`. Hold the simulation and draw each step at its start, halfway and at its end while the player walks or drives past repeated objects. Compare the halfway picture with both ends in small blocks, allowing for movement. Report blocks where something appears that neither end shows nearby, and blocks where light or color flares up. Name the step and save its three pictures. Turn the camera during the route and include effects, transparent objects and small moving creatures.

Run at least 300 steps in every level or scene that loads cheaply, and a longer route in the first level in each tested browser. Include the pause menu and other menus drawn over the game, and stand still at water and other moving textures long enough for them to restart several times. Compare a restart with the steps right next to it, because the camera may be moving too. Open the pictures of the worst steps yourself. A glint or an object close to the camera can be real, so explain what you accept instead of raising the limit until the check passes. Prove that the check works by running it with drawing-order matching or an older faulty build. It must fail there. Repeat it after every change to rendering and on the release build.

A port that draws only whole steps does not need this check. Record that in `docs/functional-parity.md`. When testing without permission to edit, record play at 60 FPS or higher and look at the separate frames.

One GameCube port passed its screen, timing and browser checks and was released with this fault. The player saw flickering mushrooms in the first level. A check like this marked 117 of 786 steps on one short walk, and also exposed a flaring glow and shaking butterflies. After matching by place it passed in all 22 levels, and the few marks left were real glints and close objects. The check still skipped the pause menu and the water. The player then found a planet racing about in the pause menu and water that jumped every few seconds, both caused by whole texture turns.
