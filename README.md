# mert-portfolio.web.app

Source of my personal site: plain HTML, CSS and JavaScript on Firebase Hosting.

- `public/` — the site. Interactive PCB / enclosure models use a vendored copy of three.js (MIT, `public/vendor/three`).
- `scripts/sync_repos.py` — pulls my public GitHub repositories into `public/assets/data/repos.json`; new repos show up on the portfolio page automatically. Repos already written up in `assets/js/data.js` are skipped; add the topic `no-portfolio` to hide one.
- `.github/workflows/sync-and-deploy.yml` — runs the sync every 6 hours and on push, then deploys.

Security: strict Content-Security-Policy (no inline scripts, no third-party scripts), no forms, no backend, no cookies; all dynamic content is inserted with `textContent`.
