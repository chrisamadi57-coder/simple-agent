# Chris Amadi — Portfolio

A single-page portfolio showcasing every software product built so far.
Design inspired by the "Brave developer portfolio" Dribbble shot: dark
terminal aesthetic, pink accent, centered column layout.

## Products featured

| # | Project | Stack | Live |
|---|---------|-------|------|
| 01 | [Saturo Digital Eye](https://github.com/chrisamadi57-coder/saturo-digital-eye) | TypeScript, React, Vite, Tailwind | [sixeyes-omega.vercel.app](https://sixeyes-omega.vercel.app) |
| 02 | [Atelier Eyewear](https://github.com/chrisamadi57-coder/eyewear-try-on) | Next.js, TypeScript | [eyewear-try-on.vercel.app](https://eyewear-try-on.vercel.app) |
| 03 | [Housing.ai](https://github.com/chrisamadi57-coder/housing.ai) | Python, full-stack | — |
| 04 | [Simple Agent](https://github.com/chrisamadi57-coder/simple-agent) | Python, OpenAI SDK | — |
| 05 | [Chess Game](https://github.com/chrisamadi57-coder/chess-game) | Python, JavaScript | [chess-game…vercel.app](https://chess-game-chrisamadi57-coder.vercel.app) |

## Run locally

No build step — plain HTML/CSS/JS:

```bash
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

- **Vercel / Netlify / GitHub Pages:** point the project root at this
  `portfolio/` folder (no build command needed).
- The star counts and "last updated" dates on each card are fetched live
  from the GitHub API in the browser, with static fallbacks baked into the
  HTML — so the page works even if the API is rate-limited.

## Customise

- **Contact links:** the "Hire me" buttons point to
  `https://github.com/chrisamadi57-coder` — swap in an email or booking
  link in `index.html` when ready.
- **Avatar:** loaded from the GitHub profile avatar
  (`avatars.githubusercontent.com/u/314267852`).
- **New project?** Copy a `<article class="card">` block, set `data-repo`
  to the repo name, and the live stats will pick it up automatically.
