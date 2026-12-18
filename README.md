# Nguyễn Vinh Khang — Portfolio

Personal portfolio of a software engineer, designed as a "system document":
numbered chapters, technical annotations and case studies written like engineering files.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · Lucide

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # content check + type check + production build → dist/
npm run preview    # serve dist/
```

## Editing content

All content lives in `src/data/` — components only render it.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, contact links, availability status, about text, education |
| `projects.ts` | Case studies (problem, solution, architecture, decisions, feature status) |
| `skills.ts` | Toolkit groups, and which projects each tool was used in |
| `experience.ts` | Professional timeline |
| `process.ts` | Engineering process steps |
| `lab.ts` | Interests and small experiments |

- **Availability:** set `availability` in `profile.ts` to `'open' | 'limited' | 'closed'`.
- **Resume:** put `resume.pdf` in `public/` and set `resumeUrl: './resume.pdf'`.
  While it is `null`, the button becomes "Request resume" (opens an email).
- **LinkedIn:** set `linkedin` to the profile URL; it is hidden while `null`.
- `npm run build` fails if placeholder text (`[YOUR NAME]`, `TODO`, `lorem ipsum`…) is left in `src/data/`.

## Structure

```
src/
├── components/
│   ├── layout/        Footer
│   ├── navigation/    SiteNav (sticky nav + mobile menu)
│   ├── projects/      CaseFileRow, CaseStudy, ArchitectureDiagram
│   ├── sections/      Hero, About, Work, Toolkit, Process, Lab, Experience, Contact
│   └── ui/            Reveal, SectionHeader, StatusTag, Button, BrandIcons
├── data/              all site content
├── hooks/             useClock, useHashRoute, useActiveSection, useFinePointer
└── styles/index.css   design tokens (@theme) + base styles
```

Case studies open at `#/work/<slug>` (hash routing works on any static host without rewrites).

## Deploy to GitHub Pages

The Vite `base` is relative (`./`), so the build works under any repository path.

**Option A — GitHub Actions** (`.github/workflows/deploy.yml`, runs on every push to `main`):
Settings → Pages → Source: **GitHub Actions**.

**Option B — `gh-pages` branch** (no Actions needed):

```bash
npm run build
npx gh-pages -d dist      # or push the dist/ folder to a gh-pages branch manually
```
Then Settings → Pages → Source: **Deploy from a branch** → `gh-pages` / root.

## Design notes

- Palette: Swiss minimalism — white `#FFFFFF`, black `#111111`, grays `#555555` / `#737373`; no colour accent.
- Type: Geist (display/body), Geist Mono only for code-like details. Self-hosted via Fontsource.
- Motion: transform/opacity only; everything is static under `prefers-reduced-motion`.
- Every project feature carries a status tag (shipped / in progress / paused). No metrics are shown that are not in the project's own records.
