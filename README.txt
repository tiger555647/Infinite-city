INFINITE SKYLINE - FREE FLIGHT (Winlator Electron 22.3.27 project)

This is a source project, not a prebuilt Windows EXE. It targets Electron 22.3.27 exactly.

CONTROLS
WASD: fly forward/back/left/right
Mouse: look around (click game view to capture; Esc releases)
Space / Ctrl: rise / descend
Shift: boost
Gamepad: left stick movement, right stick look, LT/RT descend/rise

FEATURES IN THIS PROTOTYPE
- Offline local HTML/WebGL renderer; no network assets or services
- Procedural high-rise city with varied building proportions, broad avenues, rooftop structures and atmospheric distance fog
- Free-flight camera
- No NPCs
- Gamepad input through browser Gamepad API

BUILDING THE WINDOWS PORTABLE EXE
1. Install Node.js/npm in the build environment.
2. Extract this folder.
3. Run: npm install
4. Run: npm run dist:win
5. The portable EXE is created in the dist folder.

The package pins electron to 22.3.27. Electron 22 is end-of-support; it is used here because the requested Winlator target depends on that version. Test the produced EXE with your Winlator configuration. WebGL/GPU compatibility varies by Winlator graphics driver and settings.

LIMITATIONS
This is an early procedural prototype, not a finished commercial-scale city. It uses generated geometric facades rather than scanned photogrammetry assets. The initial city footprint is finite; expanding the world with streamed procedural districts is a next development step. A successful build and Winlator test have not yet been performed here.
