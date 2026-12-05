/*
  THE APEX CUP GRAND PRIX: DATA CONNECTION
  1. Make a new Google Sheet with three tabs named exactly: Settings, Drivers, Results
  2. Share it: Anyone with the link -> Viewer
  3. Paste the sheet ID below (the part between /d/ and /edit in its address)

  Settings (two columns, key | value): eventDate, time, circuit, winner, runnerUp, third
  Drivers  (optional): id | name | car | status
  Results  (one row per driver per race): race | track | date | position | driver | time
     position = 1, 2, 3 ... or DNF / DNS (no points)
*/
const SHEET_ID = "1gZ87xT0EUwZVKeu4dp6rUWdrOzOhDx6DoZ3bR1j5ZeU";
const SHEET_TABS = { settings: "Settings", drivers: "Drivers", results: "Results" };
const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];   // points for P1, P2, P3 ...
const HUB_URL = "https://lkritheesh.github.io/aero-sports-hub/";
const REFRESH_MS = 30000;
