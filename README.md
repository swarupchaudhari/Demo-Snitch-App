<<<<<<< HEAD
# Snitch — Confidential Reporting, Reimagined

A single-page concept site for an anonymous incident-reporting drop box, built with **React**, **Vite**, and **Tailwind CSS**. Fully componentized, no backend — a self-contained frontend demo.

**Live concept:** a case-file / dead-drop visual language — redacted text you click to reveal, a typewriter display face, a rubber-stamp micro-interaction, and a working (client-side only) report form.

## Tech stack

- React 18 (function components + hooks, no class components)
- Vite 5 (dev server + build)
- Tailwind CSS 3 (utility-first styling, custom theme tokens)
- Zero backend — the demo report form generates a case number in-browser and never sends data anywhere

## Project structure

```
snitch/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # Composes all page sections
│   ├── index.css              # Tailwind directives + custom styles
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── HowItWorks.jsx
│       ├── Evidence.jsx
│       ├── Trust.jsx
│       ├── FileForm.jsx
│       ├── Footer.jsx
│       ├── Redacted.jsx        # Click-to-reveal redaction bar
│       ├── CaseNumber.jsx      # Random case-number generator
│       └── StampButton.jsx     # "FILED" stamp micro-interaction
└── public/
```

## Getting started

```bash
# clone the repo
git clone https://github.com/<your-username>/snitch.git
cd snitch

# install dependencies
npm install

# start the dev server
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Building for production

```bash
npm run build     # outputs static files to /dist
npm run preview   # preview the production build locally
```

The `dist/` folder can be deployed to any static host — Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.

## Deploying to GitHub Pages (optional)

1. Add `"homepage": "https://<your-username>.github.io/snitch"` to `package.json`.
2. Install the Pages helper: `npm install --save-dev gh-pages`.
3. Add scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run `npm run deploy`.

## Design notes

- **Palette:** ink black (`#0B0E11`), manila tan (`#C9A66B`), paper off-white (`#EDE8DC`), stamp red (`#B3312C`), terminal green (`#5C8A63`).
- **Type:** *Special Elite* (typewriter display), *Inter* (body), *IBM Plex Mono* (data/labels).
- **Signature interaction:** redacted text blocks reveal on click/keyboard, and the primary CTA stamps "FILED" on click.
- Respects `prefers-reduced-motion` and includes visible focus states throughout.

## About this project

This is a demo/portfolio piece showcasing a componentized React + Tailwind single-page site with a distinctive visual identity, built end-to-end (design tokens → components → interactions) rather than a generic template.

---

### Suggested LinkedIn post copy

> 🕵️ Built **Snitch** — a concept site for an anonymous incident-reporting platform, designed around a "case file" visual language: redacted text, typewriter type, and a rubber-stamp interaction on submit.
>
> Stack: React + Vite + Tailwind CSS, fully componentized, zero backend.
>
> Repo: https://github.com/<your-username>/snitch
> Live demo: https://<your-deployed-link>
>
> #react #tailwindcss #frontend #webdesign #uidesign

## License

MIT — see [LICENSE](./LICENSE).
=======
# Demo-Snitch-App
>>>>>>> 305ac3d82f5eb5ae627191359be534e3cb7bf4ab
