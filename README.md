# Classica — Classical Music Recording Recommendations

A modern, elegant website for discovering and comparing classical music recordings. Explore composers and works, then compare different recorded versions (orchestra, conductor, soloist, recording year) to find the performances most worth hearing.

**Live preview:** https://cch961.github.io/classical-music-rec/

---

## Features

- **Version comparison table** — the core feature. Compare multiple recordings of the same work, sort them, and expand each row to read review notes and awards.
- **Composer browsing** — 12 composers from Bach to Shostakovich, filterable by period.
- **Work exploration** — 30+ works organized by category (symphony, concerto, sonata, etc.).
- **Curated recommendations** — four collections: Essential Recordings, Best for Beginners, Historically Informed, and Hidden Gems.
- **Instant search** — autocomplete search across composers and works.
- **Responsive design** — smooth experience from mobile to desktop.
- **Modern design** — dark, elegant theme with glassmorphism cards and fluid animations.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Dev server and bundler |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [React Router](https://reactrouter.com/) | Routing |
| [Lucide](https://lucide.dev/) | Icons |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Production build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

---

## Project Structure

```
src/
├── main.tsx                    # React entry point
├── App.tsx                     # Route definitions
├── index.css                   # Global styles and Tailwind
├── types/
│   └── index.ts                # TypeScript type definitions
├── data/
│   ├── composers.ts            # Composer data
│   ├── works.ts                # Work data
│   └── recordings.ts           # Recording data
├── components/                 # Reusable UI components
│   ├── Layout.tsx              # Navbar and footer
│   ├── ComposerCard.tsx        # Composer card
│   ├── WorkCard.tsx            # Work card
│   ├── RecordingRow.tsx        # Expandable recording row
│   ├── VersionComparisonTable.tsx  # Version comparison table
│   └── ...
└── pages/                      # Pages
    ├── HomePage.tsx
    ├── ComposersPage.tsx
    ├── ComposerDetailPage.tsx
    ├── WorkDetailPage.tsx
    └── RecommendationsPage.tsx
```

---

## Data Model

Data is stored in static TypeScript files and linked by `id`:

```
Composer --1:N--> Work --1:N--> Recording
```

| Type | Key fields |
|------|------------|
| `Composer` | id, name, period, born, died |
| `Work` | id, title, composerId, category, movements |
| `Recording` | id, workId, orchestra, conductor, year, recommendationLevel |

To add new content, simply edit the corresponding file under `src/data/`.

---

## Deployment

This project deploys to GitHub Pages automatically via GitHub Actions.

```bash
git add -A
git commit -m "Update content"
git push
```

After pushing, GitHub builds and deploys the site in about 30–60 seconds.

Deployment configuration: `.github/workflows/deploy.yml`

---

## License

Copyright (c) 2026 cch961. All rights reserved.

The source code in this repository is provided for viewing purposes only. It may not be copied, modified, distributed, or used to create derivative works without the explicit permission of the copyright holder.

---

## Acknowledgements

- Composer portraits from [Wikimedia Commons](https://commons.wikimedia.org/)
- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Inter](https://fonts.google.com/specimen/Inter)
