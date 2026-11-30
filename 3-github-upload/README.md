# JalTwin

JalTwin is the software part of our IEEE EPICS project, a low-cost water filtration system for rural communities.

The filter is a gravity system built in stages: test the source, settle and strain, biosand filter, chlorine disinfection, an optional fluoride or arsenic cartridge, and covered storage. JalTwin is a digital twin of that filter. It simulates the readings an operator would see, raises alerts when the filter starts to clog, keeps water test records, and makes a QR "Water Passport" that anyone in the village can scan.

In this phase there is no hardware, so every live reading in the app is simulated and labelled as simulated. Connecting real sensors (ESP32) is our future scope.

## Files

- `index.html` is the JalTwin app (dashboard, live monitoring, alerts, water testing, village impact, Water Passport, settings).
- `presentation.html` is our scroll presentation that explains every stage of the filter with a 3D model.

Both are single files with no build step. They work offline; only the fonts and the map need internet.

## Run it

Open `index.html` in any modern browser, or visit the GitHub Pages link for this repository.

In the app, go to **Settings** and paste the GitHub Pages link into the public link field, then save. After that the Water Passport QR code opens the live page on any phone.
