# Melvin S Moses — Portfolio

A personal portfolio site for Melvin S Moses (SQL Developer / Data Engineer / Database Developer), built with React, Vite, and GSAP.

The design theme is a "SQL query console" — the hero types out a live query, sections read like schema tables, a migration log, and a database record set, all styled after a dark code-editor / DB tool aesthetic.

## Tech stack

- React 19 + Vite
- GSAP (hero reveal animation)
- Plain CSS with design tokens (no framework) — see `src/styles/global.css`

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Editing your content

All resume content lives in one place: `src/data.js`. Update your summary, skills, experience, projects, education, certifications, achievements, and languages there — the components pull from this file automatically.

## Deploying

The `dist/` folder from `npm run build` is a static site — you can deploy it for free on:

- **Vercel** — `npx vercel` (auto-detects Vite)
- **Netlify** — drag-and-drop the `dist/` folder at app.netlify.com/drop
- **GitHub Pages** — push `dist/` to a `gh-pages` branch, or use the `gh-pages` npm package

## Notes

- Update the `href` links in `src/data.js` and `src/components/Contact.jsx` if your email/phone/LinkedIn/GitHub change.
- Colors, fonts, and spacing are all defined as CSS variables at the top of `src/styles/global.css` if you want to retheme.

## Recent Activity

<!--START_SECTION:activity-->
1. 🎉 Merged PR [#1](https://github.com/melvinrider010/CrowdSense/pull/1) in [melvinrider010/CrowdSense](https://github.com/melvinrider010/CrowdSense)
<!--END_SECTION:activity-->

