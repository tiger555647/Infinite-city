BUILD THE WINDOWS PORTABLE EXE ON GITHUB

This repository includes a GitHub Actions workflow at:
.github/workflows/build-windows.yml

1. Sign in to GitHub and create a new repository. A private repository is fine.
2. Extract the project ZIP on your device.
3. Upload the CONTENTS of the InfiniteSkyline-Winlator22 folder to the repository root. Make sure package.json, main.js, app/, and .github/ are at the root (do not upload an extra nested project folder).
4. Commit the uploaded files to the main branch.
5. Open the repository's Actions tab.
6. Select "Build Windows portable EXE" from the workflow list.
7. If it has not started automatically after the commit, press "Run workflow" and select main.
8. Open the completed run. Scroll to Artifacts and download:
   Infinite-Skyline-Windows-x64-Electron-22.3.27
9. Extract that artifact. It should contain the portable EXE. Keep the EXE with any companion files if the artifact includes them.

The workflow runs on a GitHub-hosted Windows runner, installs the dependencies, and runs:
   npm run dist:win

Electron is pinned in package.json to exactly 22.3.27. This creates a Windows x64 portable target using electron-builder.

NOTES
- The workflow needs GitHub Actions enabled for the repository.
- A first build may take several minutes.
- If the workflow fails, open the failed job and copy the first red error section; that is the useful diagnostic.
- This is an early 3D prototype, not yet the full detailed infinite city requested.
- Winlator compatibility is not guaranteed; test the generated EXE in your Winlator setup.
