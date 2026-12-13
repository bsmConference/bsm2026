# Conference Portal — 40th BSM Annual International Conference 2026

Mobile pages behind the conference QR code.

- `index.html` — the portal (schedule, abstract book, membership form, BSM website, BJM). Set `ABSTRACT_BOOK_URL` at the bottom to activate the abstract-book tile.
- `schedule.html` — live schedule: what is on right now (Bangladesh time), what's next, full Day 1 / Day 2 programme with search.

- **Edit the schedule:** `schedule.js` (one entry per session; rooms as published by BSM).
- **Preview a time:** add `?t=2026-12-19T11:52` to the URL.
- Hosted with GitHub Pages; pushing to `main` updates the live page within a minute or two. The QR code never needs reprinting.
