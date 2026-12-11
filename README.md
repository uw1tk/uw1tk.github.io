# Ümit Karakuş — Engineering Portfolio

Bilingual (TR / EN) hardware-engineering portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview
```

## Deploy (GitHub Pages)

1. Push to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes `dist/` automatically.

`vite.config.js` uses `base: './'`, so the build works from both a user site (`<user>.github.io`) and a project site.

## Content

All content lives in [`src/data/portfolioData.js`](src/data/portfolioData.js) (TR + EN).
Interface-only labels live in [`src/data/uiStrings.js`](src/data/uiStrings.js).

### Before publishing

- Put the CV at `public/Umit_KARAKUS_CV_TR.pdf` (served as `./Umit_KARAKUS_CV_TR.pdf`).
- Replace the `TODO_` placeholders in `meta` and `repoUrl` fields. Until then they render as dashed,
  disabled "link pending" buttons instead of broken links.

## Structure

```
src/
  components/
    background/   PcbBackground (circuit grid + cursor x-ray), SignalBus (scroll-driven bus + vias)
    layout/       Navbar, Footer
    sections/     Hero, SpecCard, Experience, Projects, ProjectModal, Certifications, Skills, Education
    ui/           SectionHeader, SmartLink, Reveal, Toast
  context/        LanguageContext (TR default, persisted in localStorage)
  hooks/          useSectionProgress (section positions + active section)
  styles/         index.css (Tailwind), pcb-theme.css, animations.css
```
