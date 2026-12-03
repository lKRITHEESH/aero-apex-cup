# The Apex Cup Grand Prix
Tournament site for the Aero Games Organisation racing event (RaceRoom, Sepang International Circuit).

## Deploy
1. New public GitHub repo `aero-apex-cup`. Upload index.html, style.css, app.js, config.js, poster.jpg, README.md to the root.
2. Settings -> Pages -> Deploy from a branch -> main -> / (root). Live at `https://lkritheesh.github.io/aero-apex-cup/`.

## Data (Google Sheet, shared "Anyone with the link: Viewer")
Tabs: `Settings`, `Drivers` (optional), `Results`. Paste the sheet ID into `config.js`.
- Results: `race | track | date | position | driver | time`. One row per driver per race. Position = 1, 2, 3... or DNF / DNS.
- Settings (key | value): `eventDate`, `time`, `circuit`, `winner`, `runnerUp`, `third`.
- Points table is `POINTS` in `config.js` (default 25-18-15-12-10-8-6-4-2-1).

## Hub
Set this tournament's `url` in the hub's `data.js` to the live address.
