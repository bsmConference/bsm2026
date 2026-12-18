# Conference Portal — 40th BSM Annual International Conference 2026

Mobile pages behind the conference QR code.

- `index.html` — the portal (schedule, membership, abstract book, upcoming events, expert panel, BSM website, BSM journal, socials).
- `abstract-book.pdf` — the abstract book (compressed copy of the final eBook).
- `abstracts.js` — every abstract as data, used by the schedule's **Abstract** buttons, the poster browser and search. Rebuild it from a new PDF with
  `python3 tools/build_abstracts.py <abstract-book.pdf> abstracts.js` (needs `pdftotext`). Link straight to one abstract with `schedule.html#abs=PIB-PF01`.
- `events.html` — upcoming events.
- `schedule.html` — live schedule: what is on right now (Bangladesh time), what's next, full Day 1 / Day 2 programme with search.

- **Edit the schedule:** `schedule.js` (one entry per session; rooms as published by BSM).
- **Preview a time:** add `?t=2026-12-19T11:52` to the URL.
- Hosted with GitHub Pages; pushing to `main` updates the live page within a minute or two. The QR code never needs reprinting.
