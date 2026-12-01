# JalTwin: Project Handover

- **Project:** Low-Cost Water Filtration System for Rural Communities, with the software **JalTwin**
- **Team:** Group 2 (IEEE EPICS / IIE showcase). Project lead and repo owner: **Divyansh**
- **Status:** Phase 1 (software) complete. Showcase on **Wednesday 2 December 2026**.
- **This document:** everything a new teammate, faculty member or AI assistant needs to understand, run, change and continue the project.

---

## 1. The project in one minute

Many Indian villages now have a tap, but the water is often unsafe, and village filters stop working because nobody cleans them, tests are skipped, and people stop trusting the water.

Our answer has two parts:

1. **A low-cost, six-stage gravity filter.** It needs no electricity and no pump. We test the source water first and add only the stages that village needs.
2. **JalTwin**, a "digital twin" web app that keeps the filter working. It watches the filter, warns the operator before it clogs, keeps every water test, plans a filter for any place in India from real government data, works out the cost, and shows the results to villagers through a QR "Water Passport".

**Phase 1 is software only.** There is no sensor hardware yet, so live readings come from a built-in simulator and are clearly labelled as simulated. Connecting real sensors (ESP32) is Phase 2.

---

## 2. Links and accounts

| What | Where |
|---|---|
| Live app (Vercel) | https://jaltwin-water-nexora.vercel.app/ |
| Live presentation (Vercel) | https://jaltwin-water-nexora.vercel.app/presentation.html |
| Live app (GitHub Pages copy) | https://codebydivyansh-tech.github.io/jaltwin-water/ |
| GitHub repository (public) | `CodeByDivyansh-tech/jaltwin-water`, branch `main` |
| Vercel project | `jaltwin-water-nexora` in the **NEXORA** team. It redeploys by itself about a minute after every commit to `main`. |
| Google Maps key | A Google Cloud "Maps Demo Key" (free, no card, daily limits). It goes in `index.html` line 8 (see section 9). |

The repository is **public**. Anything uploaded there (including PDFs) can be read by anyone. Keep speaking scripts out of it.

---

## 3. What is in the package / repo

```
JalTwin-final/
├── index.html            ← the JalTwin app (one self-contained file)
├── presentation.html     ← the scroll presentation (one self-contained file)
├── HANDOVER.md           ← this document
├── README.md             ← short public description of the repo
├── .nojekyll             ← tells GitHub Pages to serve files as they are
├── docs/
│   ├── JalTwin-App-Guide.pdf              ← every page of the app, with screenshots
│   ├── JalTwin-Water-Passport-Guide.pdf   ← how to scan the QR and read the report
│   └── jaltwin-filter-diagram.pdf         ← labelled diagram of the whole filter (chart paper)
└── source-code/
    ├── build.py          ← joins the source files into the two HTML files
    └── src/              ← all source code (see section 8)
```

The team's speaking-parts PDF (one page per speaker) is shared privately and is **not** in the repo.

The live site only uses `index.html` and `presentation.html` at the top level. Old folders from earlier uploads (`1-app`, `2-presentation`, `3-github-upload`, `4-source-code`) hold outdated copies and can be deleted.

---

## 4. The physical filter (six stages)

| Stage | Name | What it does | Key fact |
|---|---|---|---|
| 0 | Test the source | Test the raw water first; results decide which stages are needed | H2S germ strip about ₹10–20 |
| 1 | Settle + strain | Mud sinks, a cloth strains it; crushed Moringa seed helps very muddy water settle | Moringa cuts cloudiness by up to 89% (studies) |
| 2 | Biosand filter | Slow flow through fine sand; a living layer on top traps and eats bacteria | 98–99% bacteria removal in lab studies, about 80% in field studies; the layer takes about 30 days to grow |
| 3 | Chlorine | Measured dose, 30 minutes contact; kills what gets past the sand, especially viruses | Keep 0.2–0.5 mg/L left in the water |
| 4 | Fluoride / arsenic cartridge (optional) | Only if tests show them: activated alumina (fluoride), iron-based media (arsenic) | Limits: fluoride 1.5 mg/L, arsenic 0.01 mg/L |
| 5 | Covered storage + tap | Stops re-contamination; the tank's fill rate tells the app when the sand is clogging | Tank-level sensor in Phase 2 |

**The filter cannot remove** salt (high TDS), nitrate, uranium or lead. The app says this openly and suggests another source or a community RO plant where tests show them.

**Cleaning the biosand filter:** "swirl and dump". Stir the top water and scoop it out when the flow becomes slow.

---

## 5. The app, page by page

All pages are reached from the left menu. The address uses hash routes such as `#/overview`.

| Page (route) | What it does | Data |
|---|---|---|
| Landing (`#/welcome`) | Intro page with the headline "Clean water you can check." | — |
| Overview (`#/overview`) | 3D filter model, station status, tank, open alerts, key readings | Simulated readings |
| Live Monitoring (`#/monitor`) | Charts of turbidity in/out, TDS, tank level, fill rate | Simulated |
| Smart Alerts (`#/alerts`) | Alerts with cause, step-by-step fix and "mark as done" | From simulated readings |
| Water Testing (`#/testing`) | Add and compare test records (inlet vs outlet) against IS 10500 | Demo sample records + anything you enter |
| Water Map (`#/watermap`) | Click any place in India: closest failed government wells, district/state picture, which filter stages and tests that place needs, "Village plan" button | **Real** (CGWB 2025) |
| Village plan (`#/plan`) | One printable page: problems nearby, filter set-up, tests, cost, operator checklist, QR | Real map data + real prices |
| Cost Calculator (`#/cost`) | Setup cost, monthly cost, cost per family, comparison with RO cans; every price editable | Approximate real prices (some marked "estimate") |
| Village Impact (`#/impact`) | What the impact dashboard will look like | **Sample data**, with a yellow banner saying so |
| Water Passport (`#/passport`) | Makes the QR sticker for the filter; shows a phone preview | — |
| Public passport (`#/p/ST-001`) | What a villager sees after scanning: last germ test, lab results, sensors, care dates; English / हिंदी / ಕನ್ನಡ; "Report a problem" | Demo records (with a demo banner) |
| Settings (`#/settings`) | Station details, water source, alert limits, public link, Google Maps key | — |

**Top bar:** "Simulate issue" (filter clogging, very muddy inflow, low tank, sensor offline, implausible reading), light/dark theme, Simulation / Live hardware switch, alerts bell.

**Alert rules** (the logic is real; only the inputs are simulated). An alert fires only after the condition holds for **3 readings in a row**; a new reading comes every 1.5 seconds.

| Alert | Severity | Rule (default) |
|---|---|---|
| Filter needs cleaning soon | warning | Tank fill rate below **60%** of the starting rate |
| Treated water is cloudy | critical | Outlet turbidity above **5 NTU** |
| Storage tank level low | info | Tank below **20%** |
| Turbidity sensor not responding | warning | No reading from the sensor |
| Implausible sensor reading | warning | Outlet cloudier than inlet |

---

## 6. The presentation

`presentation.html` is a scrolling, animated presentation with a 3D model of the filter.

**Controls:** ↓ / ↑ arrow keys or scroll to move · **M** = sound on/off · **F** = full screen · theme button (top right) · dots on the right jump to a section.

**Sections (11):** Intro → 00 The problem → 01 Test → 02 Settle → 03 Biosand → 04 Disinfect (the fluoride cartridge appears) → 05 Store (live readings, "Simulate" buttons) → 06 The software → 07 The cost → 08 What comes next → 09 Future goals → Thank you.

**Animation and sound:** the title and "Thank you" fill with water; heading letters rise in; numbers count up and get underlined; cards tilt; clicks make a ripple; a water tube on the right fills as the talk goes on; a soft water background with a whoosh between sections (sound is off until M is pressed). Everything switches off if the computer has "reduce motion" on.

The "Open the live app" buttons go to https://jaltwin-water-nexora.vercel.app/.

**Speaking order (about 8 minutes):**

| Speaker | Part |
|---|---|
| **Divyansh** | Intro and basic points; runs the laptop throughout |
| **Ishant** | The problem |
| **Nani Gopal** | All six filter stages; pours muddy water into the physical model |
| **Rajiv** | Live app demo: Water Map → Anekal → Village plan → Simulate clogging → QR scan |
| **Sulochana** | Cost and what comes next |
| **Keerthi** | Future goals and the thank-you |

---

## 7. Real data vs demo data (read this before any Q&A)

| Real | Demo / simulated (always labelled) |
|---|---|
| Water Map: 2,954 failed wells, 3,873 readings (CGWB 2025) | Sensor readings: turbidity, TDS, tank, fill rate, litres (**SIMULATED** tag) |
| Problem facts (NITI Aayog, CGWB) | Alerts (caused by simulated readings or "Simulate issue") |
| Safe limits (IS 10500) | Water test and maintenance records (**DEMO SAMPLE** tag) |
| Filter performance figures (published studies) | "Pilot Station 01, Demo village" |
| Prices (approximate online prices, Nov 2026) | Village Impact figures (banner: "SAMPLE DATA… not project results") |
| Alert logic, cost model, village plan logic | Water Passport records on phones (demo banner) |

**The answer to "is this real?"** (calm, not apologetic):

> "The data is real: 2,954 government wells from CGWB 2025, the IS 10500 limits and real prices. The readings are simulated, and that's deliberate. Phase 1 is software, and you can't get readings from a filter that isn't installed yet, so we built and tested the whole system with a simulator, which is how a digital twin works. Every simulated value is labelled. In Phase 2 the ESP32 sends real readings in the same format."

Never describe simulated readings as real.

---

## 8. Key numbers and sources

| Number | Meaning | Source |
|---|---|---|
| ~2,00,000 | Deaths a year in India linked to unsafe water | NITI Aayog |
| 28.3% | Groundwater samples failing at least one drinking-water limit | CGWB Annual Ground Water Quality Report 2025 |
| 2,954 | Failed wells shown on our Water Map | CGWB 2025, Annexures I–IX (wells sampled pre-monsoon 2024) |
| 55.6 ppb | Uranium in a Gollahalli well, about 22 km from campus (limit 30) | CGWB 2025 |
| 98–99% | Bacteria removed by biosand (lab); about 80% in field studies | Published studies |
| up to 89% | Cloudiness removed with Moringa seed | Published studies |
| 70–80% | Water wasted by RO | Common RO figures |
| ₹15,220 | Setup for 20 families (500 L/day, 3 filter lines) | Cost Calculator defaults |
| ₹76 / family / month | Running cost **including** operator pay (about ₹26 without) | Cost Calculator |
| ₹375 / family / month | Same family buying RO cans at ₹10 per 20 L | Cost Calculator |
| IS 10500 limits | Turbidity 1 (max 5) NTU · TDS 500 (max 2000) mg/L · fluoride 1.0 (max 1.5) mg/L · arsenic 0.01 mg/L · pH 6.5–8.5 | Bureau of Indian Standards |

---

## 9. How to update the live site

1. Change the code in `source-code/src/` (section 10).
2. Rebuild: open a terminal in `source-code/` and run `python3 build.py`. It writes `dist/index.html` and `dist/presentation.html`. Only Python 3 is needed; there is no npm.
3. **Put the Google Maps key back.** The build always writes an empty key. Open `dist/index.html`, find line 8:
   ```html
   <meta name="jaltwin-google-maps-key" content="">
   ```
   Paste the full key between the quotes and save.
4. Upload `index.html` and/or `presentation.html` to the **top level** of the repo (GitHub → Add file → Upload files → Commit changes).
5. Wait about a minute for Vercel, then hard-refresh the site with **Ctrl + Shift + R**.

**The Google Maps key.** The key is visible to anyone who views the page source, so in Google Cloud it must stay restricted to the site addresses (`https://jaltwin-water-nexora.vercel.app/*` and `https://codebydivyansh-tech.github.io/*`) and to Maps JavaScript API + Geocoding API. If the key is missing, wrong or blocked, the app falls back to the free OpenStreetMap map by itself and shows the reason under the map. The app ignores anything on line 8 that doesn't look like a real key (`AIza…`).

**The QR code.** In the app, **Settings → Public link** should be the live address (the app usually detects it on the live site). Then **Water Passport → Download PNG**, print it about 6–8 cm wide, and test-scan the printout.

---

## 10. How the code works

**Build.** `build.py` joins the source files into one `<script>` and one `<style>` inside each HTML file, so each page is a single file that works offline (only fonts, map pictures and place search need internet).

- `index.html` = `style.css` + `qr.js, core.js, gl3d.js, lab.js, landing.js, deck.js, wmdata.js, watermap.js, extras.js, motion.js, pages.js`
- `presentation.html` = `scroll.css` + `core.js, gl3d.js, lab.js, scrolldeck.js`

| File | Role |
|---|---|
| `core.js` | App name, IS 10500 limits, water sources, scenarios, saved state `S`, simulator `tick()`, alert rules `RULES` and `evaluate()`, helpers (`$`, `$$`, `esc`, `countTo`, `spark`, `toast`), theme |
| `gl3d.js` | Small WebGL engine for the 3D filter model |
| `lab.js` | The 3D filter model itself (stages, water flow, cartridge) |
| `pages.js` | App shell, left menu, every page, the `render()` router, live updates |
| `extras.js` | Cost Calculator, Village plan, Water Passport translations (English, Hindi, Kannada) |
| `watermap.js` | Water Map: Google Maps engine, free OpenStreetMap engine, search, nearest wells, district/state summaries, info panel |
| `wmdata.js` | Generated data: parameters `WM_P`, districts `WM_DIST`, wells `WM_WELLS` (`[lat, lon, districtIndex, location, [[paramIndex, value], …]]`) |
| `motion.js` | App animations: page transitions, title letters, sliding menu highlight, rolling numbers, alert shake, Passport tick/cross |
| `landing.js` | Landing page |
| `deck.js` | Older in-app slide deck (kept; the main presentation is `presentation.html`) |
| `qr.js` | QR code generator (no internet needed) |
| `style.css` | All app styles, light and dark themes |
| `scrolldeck.js` + `scroll.css` | The scroll presentation, its animations and sound (Web Audio, no audio files) |

**State and storage.** Everything is saved in the browser's `localStorage`. Clearing site data resets the app to the demo state.

| Key | Holds |
|---|---|
| `jaltwin-v1` | Station, settings, alert limits (`fillPct 60, turbOut 5, tankLow 20, persist 3`), alerts, maintenance records, tests |
| `jt-mode` | Theme (light / dark) |
| `jt-lang` | Water Passport language |
| `jt-sound` | Presentation sound on/off |

**Reading format.** The simulator makes one reading every 1.5 seconds in this shape, and Phase 2 hardware should send the same:

```js
{ t: 1764570000000,   // time (ms)
  turbIn: 36.2,       // inlet turbidity, NTU (null if the sensor is offline)
  turbOut: 2.1,       // outlet turbidity, NTU (null if offline)
  tds: 262,           // mg/L
  temp: 26.4,         // °C
  tank: 78,           // storage tank level, %
  fill: 0.42,         // tank fill rate, L/min
  litres: 4580,       // litres delivered so far
  src: 'sim' }        // 'sim' now; real data would use another value
```

Each reading is pushed into `R.readings`, then `evaluate(r)` checks the alert rules and `emit()` updates the screen. The "Live hardware" switch already exists (`R.mode = 'live'`) and shows "No hardware connected". Connecting the ESP32 means building this object from the device data and sending it down the same `evaluate` / `emit` path.

---

## 11. Before every presentation: quick checklist

- [ ] Live app opens; **Cost Calculator** is in the menu.
- [ ] Water Map label says **Google** and coloured dots show. "Free map" only means the key didn't work; the app still works.
- [ ] Simulate issue → Filter clogging → alert appears within a few seconds; Stop returns to normal.
- [ ] Water Passport QR scans on a phone; हिंदी and ಕನ್ನಡ buttons work.
- [ ] Presentation: **M** plays sound, **F** goes full screen, ↓ moves through all 11 sections, "Thank you" animates.
- [ ] Backup copies of `index.html` and `presentation.html` on the laptop and a pen drive; screenshots on a phone in case Wi-Fi fails.

---

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| Map says "Free map" / no Google | Check line 8 of `index.html` has the full real key (not an example). In Google Cloud check Maps JavaScript API is on and the site address is allowed. Hard-refresh. |
| Site still shows the old version | Wait 1–2 minutes for Vercel, then Ctrl + Shift + R. Check the commit reached `main`. |
| QR opens the wrong page or nothing | Settings → Public link must be the live address; download the QR again after changing it. |
| Phones show sample records | Expected in Phase 1: records are saved in the operator's browser. A shared database is Phase 2. |
| No sound in the presentation | Press **M** (browsers block sound until a key press or click). Check laptop volume. |
| Full screen doesn't start | The browser may block it; press **F11** instead. |
| Fonts look plain | No internet for Google Fonts. Everything still works. |
| App looks "stuck" in a scenario | Press **Stop** next to "Simulating…" in the top bar, or reload the page. |

---

## 13. What comes next

- **Phase 2: hardware.** ESP32 with tank-level, turbidity and TDS sensors; a shared online database so every phone sees the same records; SMS alerts for the operator.
- **Phase 3: pilot.** One real filter at a school or anganwadi, with monthly lab tests before and after the filter.

**Future goals:**

1. Solar sensor kit, so the system needs no grid electricity.
2. Predict cleaning days early from the fill-rate trend.
3. SMS / WhatsApp alerts in Kannada and Hindi, on any phone.
4. Panchayat dashboard for many filters.
5. QR on refill cans, linked to that day's water test.
6. Training kit for local operators (school staff, self-help groups).

**Technical to-dos:** device data intake for Live hardware mode; online database and operator login; replace demo records with real field tests; a native-speaker check of the Hindi and Kannada text; send "Report a problem" to the operator.

---

## 14. Known limitations

- All live readings are simulated (Phase 1).
- Data is stored per browser; two devices don't share records yet.
- "Report a problem" only shows a thank-you message.
- Hindi and Kannada translations still need a check by a native speaker.
- Prices are approximate online prices; some items are marked "estimate".
- The Google Maps Demo Key has daily limits; the free map is the automatic fallback.
- Download buttons don't work inside the Claude artifact preview; they work on the live site.

---

## 15. Notes for an AI assistant (e.g. Claude) taking over

- **Start here:** read this file, then `source-code/src/core.js` (state, simulator, rules) and `pages.js` (`render()` and the pages).
- **To change anything:** edit `source-code/src/`, run `python3 build.py`, and test `dist/index.html` and `dist/presentation.html` in a browser (both themes, and the Passport in all three languages). There is no package manager; keep it plain JavaScript.
- **Honesty rule:** never present simulated or sample values as real. Keep the **SIMULATED** / **DEMO SAMPLE** tags and the sample-data banners.
- **Data rule:** the Water Map data comes only from CGWB 2025 Annexures I–IX. Don't invent wells or values. Limits come from IS 10500.
- **Keys:** never put a Google key into the source files; the build leaves line 8 empty on purpose. The team pastes it into the built `index.html` themselves.
- **Accessibility:** new animations must respect "reduce motion", stay short, and never block a click.
- **Git:** commits are made by the team members under their own GitHub accounts. Don't add AI co-author or "generated with" lines to commits or pull requests.
- **Public repo:** don't upload private scripts or anything with personal details.
