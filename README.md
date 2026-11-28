# SIFF 2026 Film Planner — redesign

- 3-pane UI: date/movie list, movie details + screening sessions, personal timeline.
- Screening-level scheduling (not individual short-film-level scheduling).
- Duplicate screening prevention and time-overlap warning.
- Local browser storage.
- IFFDAY references: none.

## Data integrity
`data/festival.json` contains only records verified from the official SIFF pages during this build. It is deliberately marked `partial_verified`; it is NOT the complete SIFF 2026 catalog or all 190 screenings. No fabricated seat counts are shown. The screenshot's poster images and seat counts are not copied because they were illustrative, not verified SIFF/CGV data.

Official sources used:
- https://siff.kr/program/
- https://siff.kr/screening/timetable/
- https://siff.kr/screen-section/short-competition/

## Publish
Upload the contents of this folder to the root of the existing GitHub repository, replacing the old `index.html`, `styles.css`, `app.js`, and `data/festival.json`. Keep `data/festival.json` in the `data` folder. GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root).
