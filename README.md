# Atlas Daily

A geography trainer: learn 5 countries a day on an interactive globe, then keep them fresh with spaced-repetition quizzes.

**Play it:** https://abhinayv10.github.io/atlas-daily/. It works offline and can be installed on a phone ("Add to Home screen").

- **Today**: review what's due, learn today's new countries, take a quick check, or play a timed Region blitz.
- **Flags** / **Capitals**: drill just flags or just capitals, including lookalike flags and "famous city, not the capital" rounds.
- **Explore**: browse all 197 countries, with memory hooks and pronunciation.
- **Stats**: activity heatmap, upcoming reviews, accuracy by question type, trickiest countries.
- **Settings**: daily goal, automatic backup (daily snapshots and GitHub Gist sync between devices), and backup files.

Question types: capital ↔ country, capital on the map, currency, language, highlighted country, find on the globe, flag ↔ country, country outline, neighbours, and facts. Answer options get harder (lookalikes, decoy cities, neighbours) once a country is familiar.

No build step. It's static HTML, CSS and JS. `js/data-*.js` hold the country data, `js/data-capitals.js` capital locations, memory hooks and lookalike lists, `js/globe.js` the canvas globe, `js/sync.js` backup and sync, `js/app.js` everything else. `sw.js` makes it work offline.

Credits: map data from Natural Earth via world-atlas, flags from flag-icons (MIT), fonts VT323 and IBM Plex Mono (OFL).
