# JalTwin – final version

Software for our IEEE EPICS project "Low-Cost Water Filtration System for Rural Communities".

## What is inside

| Folder | What it is |
|---|---|
| 1-app | The JalTwin app. Double-click `jaltwin-app.html` to open it in Chrome. |
| 2-presentation | The scroll presentation (intro, 5 filter stages with the 3D model, thank-you). Double-click to open. |
| 3-github-upload | The files to push to GitHub: `index.html` (app), `presentation.html`, `README.md`, `.nojekyll`. |
| 4-source-code | The source split into files (`src/`) and `build.py`, which joins them into the two HTML files. |

## Using the presentation

- Scroll, or press the Down arrow / Space / Page Down to go to the next section. Up arrow goes back.
- The dots on the right jump to any section.
- "White theme / Black theme" switches the colours. "Full screen" works in a normal browser (or press F11).
- In section 05, "Simulate filter clogging" raises a live alert; "Clean the filter" clears it.

## Pushing to GitHub (Mac Terminal)

```bash
cd path/to/JalTwin-complete/3-github-upload
git init -b main
git config user.name "YOUR-USERNAME"
git config user.email "YOUR-USERNAME@users.noreply.github.com"
git add .
git commit -m "Add JalTwin app and presentation"
git remote add origin https://YOUR-USERNAME@github.com/YOUR-USERNAME/jaltwin.git
git push -u origin main
```

Use a personal access token (GitHub → Settings → Developer settings → Tokens (classic), tick "repo") when Terminal asks for a password. Then turn on Settings → Pages → Deploy from a branch → main → / (root). Paste the Pages link into the app's Settings so the Water Passport QR works on phones.

## Rebuilding from source

```bash
cd 4-source-code
python3 build.py
```

This writes `dist/index.html` (app) and `dist/presentation.html` (presentation).

## Notes

- Phase 1 has no hardware. Every live reading is simulated and labelled as simulated. ESP32 sensors are future scope.
- Both HTML files work offline. Only the fonts and the map need internet.
