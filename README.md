# Reel Match 🎬

A movie recommendation app with a velvet-cinema, marquee-lights aesthetic — built with React, Vite, and Framer Motion.

## Features

- **Marquee header** with blinking bulb-light animation and a gradient-gold title
- **Mood-based filtering** — pick a vibe (Thrilling, Whimsical, Dark & Spooky, etc.) and the grid re-flows with staggered spring animations
- **Surprise Me** — a signature film-leader countdown (3‑2‑1, like an old cinema projector leader) that reveals a random pick
- **Shared-element modal** — click a poster and it morphs smoothly into a detail view (Framer Motion `layoutId`)
- **Watchlist drawer** — slide-out panel to save/remove titles, with animated add/remove
- **Generated posters** — every poster is drawn in CSS/SVG per genre (no external images), so the whole thing runs with zero API keys and zero copyright concerns

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  data/movies.js          # movie dataset + genre color/glyph tokens
  components/
    Marquee.jsx            # header with animated bulb lights
    MoodPicker.jsx          # filter chips
    MovieGrid.jsx / MovieCard.jsx
    Poster.jsx               # generated gradient poster art
    MovieModal.jsx           # shared-element detail view
    WatchlistDrawer.jsx      # slide-out saved list
    SurpriseReel.jsx         # countdown + random pick
  App.jsx / App.css
  index.css                # design tokens (colors, type)
```

## Extending it

- Swap the mock dataset in `src/data/movies.js` for a real API (e.g. TMDB) — just keep the same shape (`title`, `year`, `genre`, `rating`, `runtime`, `moods`, `overview`) or adjust `Poster.jsx` to render real images instead of generated art.
- Add persistence for the watchlist with `localStorage` (swap the `useState` in `App.jsx` for a small custom hook).
- Add routing if you want a dedicated `/movie/:id` page instead of a modal.

Built with React 18, Vite 5, Framer Motion, and lucide-react icons.
