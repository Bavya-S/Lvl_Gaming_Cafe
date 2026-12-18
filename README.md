# LVL Gaming Café — Official Website

Multi-page static-first website for **LVL Gaming Café** (Madambakkam / Selaiyur, Chennai), built with semantic HTML5, modular CSS, vanilla ES6 JavaScript, and a compressed Express static server. Zero frontend bundler step, zero third-party UI bloat, mobile-first layout, and an electric blue (`#3d8bff`) + neon red (`#ff2d4d`) dark theme (`#05070d`).

---

## 1. Quick Start & Commands

### Prerequisites
- **Node.js** `v18+` (for Express server, HTTP gzip compression, and syntax checks)
- **ImageMagick** (`convert`) if regenerating compressed WebP thumbnails or game covers

### Run Locally (Node / Express on Port 3000)
```bash
npm install
npm run dev      # starts Express server with gzip compression & caching headers on port 3000
```

### NPM Scripts
| Script | Command | Purpose |
|---|---|---|
| `npm run dev` | `node server.js` | Starts the Express static server on `process.env.PORT \|\| 3000` (supports `--port <num>`) |
| `npm start` | `node server.js` | Production start command |
| `npm run build` | `node --check server.js` | Verifies Node server entry point syntax |
| `npm run lint` | `node --check server.js js/*.js` | Checks JavaScript syntax across `server.js` and every script in `js/` |

### Deployment Notes
- **Node hosting (Recommended)**: Run `npm start`. `server.js` serves `public/` first and then the project root with clean extensionless HTML fallback, gzip compression, ETags, and asset `Cache-Control` headers.
- **Static hosting (GitHub Pages, Netlify, Vercel, Cloudflare Pages)**: Upload the repository directly. All navigation links and primary assets use relative paths (`assets/...`, `css/...`, `js/...`) matching exact Linux casing. Note: files in `public/assets/...` are exposed at `/assets/...` by Express; for pure static hosts without `server.js`, mirror `public/assets/` into `assets/`.

---

## 2. Project Structure

```text
.
├── server.js                 # Express server: gzip compression, nosniff header, route-aware Cache-Control, clean HTML URLs
├── package.json              # Express + compression dependencies and build/lint scripts
├── metadata.json             # App name and description metadata
├── index.html                # Home landing page
├── rooms.html                # Console rooms, hourly pricing tables, and interactive rate calculator
├── games.html                # Top 10 poster rail + searchable/filterable 69-title game catalog
├── food.html                 # In-house veg, non-veg, combo packs, and beverage menu with real food photography
├── about.html                # Brand story, highlights, swipe/autoplay photo-video gallery, contact & map
├── booking.html              # WhatsApp slot booking form, Indian mobile validation, and Google Maps directions
├── css/
│   ├── style.css             # Global tokens, navbar, mobile drawer, bottom dock, WhatsApp float, Top 10 rail, footer
│   ├── hero.css              # 3-zone arena hero (GTA VI left, copy/CTAs/pedestal center, Spider-Man & Kratos right)
│   ├── promo.css             # Campaign banners: #promo (GTA VI copy right on desktop) & #promoSim (Driving Sim copy left)
│   ├── home.css              # Console showcase, real café space gallery + lightbox, food combos, reviews, map, quick book
│   ├── games.css             # Game library toolbar, collapsible filters, responsive 16:9 card grid, #gameModal dialog
│   ├── rooms.css             # Console rooms layout, rate calculator card, and pricing tier cards
│   ├── food.css              # Veg/Non-Veg toggles, photo-backed menu rows, combo badges, and SVG beverage cards
│   ├── about.css             # About narrative, highlights grid, swipe/autoplay photo-video carousel, contact cards & map
│   └── booking.css           # Booking form, phone callout, validation/status states, and directions card
├── js/
│   ├── script.js             # Nav active states, focus-trapped drawer, dock scroll behavior, reveal observer, smooth anchors
│   ├── consoles.js           # Central LVL_CONSOLES pricing/specs data, Home Console Showcase, and Rooms Rate Calculator
│   ├── games.js              # 69-game catalog, shared initMostPlayedRail() Top 10 rail, filter/search/sort & Game Modal
│   ├── home.js               # Hero motes, pointer/scroll parallax, click-to-load YouTube facades, review arrows & lightbox
│   ├── promo.js              # Multi-campaign banner controller (GTA VI Ultimate Edition & Driving Simulation Coming Soon)
│   ├── food.js               # Mutual-exclusive Veg / Non-Veg menu filtering toggles
│   ├── about.js              # Touch swipe + autoplay gallery slider with MP4 playback pause/resume
│   ├── booking.js            # Phone validation, query param prefill (?console, ?players, ?game, ?inquiry), WhatsApp link builder
│   └── rooms.js              # Placeholder entry kept for lint script compatibility (logic in script.js & consoles.js)
├── public/assets/aistudio/   # Original uploaded campaign/hero artwork served by Express at /assets/aistudio/...
└── assets/
    ├── fonts/                # Self-hosted WOFF2 fonts (Orbitron, Rajdhani, Share Tech Mono, LVL Rupee ₹)
    ├── hero/                 # Optimized hero character cutouts (GTA 6.webp, kratos.webp, spidey.webp)
    ├── img/                  # Brand logos (logo-72/144/288.webp), favicons, app icons, and real room photos (.webp)
    ├── promo/                # Compressed campaign WebP banners (gta6-poster.webp, driving-sim.webp)
    ├── food/                 # Compressed 240x240 WebP studio food photos (peri-fries, loaded-fries, crispy-momos, chicken-platter, veg-platter, chicken-noodles)
    └── games/
        ├── <Title>.jpg|png   # Fallback cover assets
        ├── web/              # Responsive 16:9 card WebPs (-480.webp, -640.webp, -1280.webp)
        └── poster/           # Curated 2:3 Top 10 poster WebPs (-360.webp, -540.webp)
```

---

## 3. Page-by-Page Architecture

### `index.html` — Home Landing Page
1. **3-Zone Arena Hero (`css/hero.css`)**:
   - **Left**: GTA VI protagonists (`assets/hero/GTA 6.webp`) with entrance slide/scale fade and ambient red/blue glow.
   - **Center**: Headline (`LEVEL UP. LOCK IN.`), primary `BOOK SLOT` CTA, secondary `VIEW GAME LIBRARY` CTA, and 4-stat pedestal (`4 Consoles`, `65+ Games`, `1-4+ Players`, `120 FPS Gameplay`).
   - **Right**: Spider-Man (`assets/hero/spidey.webp`) + Kratos (`assets/hero/kratos.webp`). On mobile (`<1024px`), characters align seamlessly side-by-side above the heading with zero center gap.
2. **Promotional Campaigns (`#promo`, `#promoSim` in `css/promo.css` & `js/promo.js`)**:
   - **Banner 1 (`#promo`)**: **GTA 6 Ultimate Edition** (`assets/promo/gta6-poster.webp`) — on desktop (`>=768px`), poster artwork sits on the **left** while the badge, headline, description, and `PLAY GTA 6 · BOOK SLOT` CTA are aligned on the **right** over a dark gradient fade.
   - **Banner 2 (`#promoSim`)**: **Driving Simulation — Coming Soon** (`assets/promo/driving-sim.webp`) — copy aligned on the **left**, racing cockpit rig framed on the **right**, linking to `booking.html?inquiry=driving-sim`.
3. **Most Played Games (`#most-played`)**: Netflix-style numbered `2:3` poster rail (`#1`–`#10`) via `initMostPlayedRail('homeMostPlayedGrid')`. Clicking any poster opens `#gameModal`.
4. **Choose Your Battlefield (`#consoles`)**: Interactive Console Showcase (`#consoleShowcase`) to toggle `PS4`, `PS5 55"`, `PS5 65"`, `PS5 Pro` and `1P–4P` player counts, plus 4 pricing overview cards.
5. **Real LVL Café Spaces (`#gallery`)**: 5 real lounge photos opening an accessible lightbox (`#galleryLightbox`).
6. **Food & Gaming Combos (`#food-preview`)**: Featured combos (*Squad Veggie Pack ₹249*, *Gamer Fuel Heavy Pack ₹299*) plus 4 preview cards with real WebP food photography.
7. **Features & Why LVL (`#features`, `.why-lvl`)**: Highlight strip and 4 feature cards.
8. **Gameplay & Reels + Verified Reviews (`.media-intel-section`, `#reviews`)**: Click-to-load YouTube Shorts facades and horizontal Google Reviews rail with prev/next scroll buttons.
9. **Location (`#location`) & Quick Booking (`#book`)**: Embedded Google Map and WhatsApp request form.

### `rooms.html` — Consoles, Pricing & Rate Calculator
- Detailed room cards (`#ps4`, `#ps5-55`, `#ps5-65`, `#ps5-pro`) with specs, per-player hourly rates, popular titles, and direct booking links.
- **Interactive Hourly Rate Calculator (`#roomsRateCalculator`)**: Placed below the console list to calculate rates by console, player count (`1–4`), and accompanying guests (`₹50/hr` each, exempting parents accompanying children), updating `BOOK THIS SETUP` dynamically.

### `games.html` — Top 10 & Searchable Game Catalog (69 Titles)
- **Top 10 Most Played Rail (`#gamesMostPlayedGrid`)**: Synced identically with `index.html` (`HOME_TOP`).
- **Search, Filter & Sort Toolbar**: Instant rAF-batched search across titles/studios/genres/keywords, multi-facet filters (Console, Genre, Players), active filter chips, sort dropdown (`A–Z`, `Z–A`, `Highest rated`, `Newest`, `Classics`), and `#gameModal` trailer/synopsis dialog.

### `food.html` — In-House Menu & Real Food Photography
- Categorized into **Veg Bites**, **Non-Veg Delights**, **Combo Deals** (`#group-combos`), and **Beverages**.
- Mutual-exclusive Veg/Non-Veg filter switches (`js/food.js`).
- Every food card uses real studio WebP thumbnails from `assets/food/` (`96×96` container, `240×240` asset, lazy-decoded), and Beverages use crisp color-matched SVG soda can icons (`Sprite`, `Fanta`, `Pepsi`).

### `about.html` & `booking.html`
- `about.html`: Brand story, highlights, touch-swipe + autoplay photo/video carousel (`js/about.js`), contact bar, and Google Map.
- `booking.html`: Pre-fillable WhatsApp reservation form (`?console`, `?players`, `?game`, `?inquiry`) with 10-digit Indian phone validation and popup-blocker-safe redirect.

---

## 4. Console Fleet & Hourly Pricing (`js/consoles.js`)

| Setup | Display | 1 Player | 2 Players | 3 Players | 4 Players | Highlight Titles |
|---|---|---:|---:|---:|---:|---|
| **PS4** | 55" 4K TV | ₹120/hr | ₹190/hr | ₹260/hr | ₹340/hr | WWE 2K25, FC 25, Cricket 24, MK 11, A Way Out |
| **PS5 (55")** | 55" 4K Neo QLED TV | ₹140/hr | ₹230/hr | ₹320/hr | ₹420/hr | GTA 5, FC 25, Spider-Man: MM, Rocket League, It Takes Two |
| **PS5 (65")** | 65" 4K QLED TV | ₹160/hr | ₹270/hr | ₹380/hr | ₹500/hr | **GTA 6 Ultimate Edition**, WWE 2K26, COD: MW3, Cricket 26, MotoGP 26, AC Black Flag |
| **PS5 Pro** | 65" 4K QLED TV | ₹180/hr | ₹310/hr | ₹440/hr | ₹580/hr | **GTA 6 Ultimate Edition**, Gran Turismo 7, Tekken 8, Astro Bot, F1 25, WWE 2K25 |

- **Accompanying Persons Policy**: **Rs. 50 per person per hour** for accompanying guests; **parents accompanying children are exempt**.

---

## 5. Promotional Campaigns (`js/promo.js`)

Edit `CAMPAIGNS` at the top of `js/promo.js`:
- `enabled`: master on/off boolean
- `start` / `end`: `"YYYY-MM-DD"` local date bounds (auto-hides outside window)
- `availabilityConfirmed`: `true` for live releases (`GTA 6 Ultimate Edition`), `false` for upcoming announcements (`Driving Simulation`)
- `image`: relative path (`assets/promo/gta6-poster.webp`, `assets/promo/driving-sim.webp`); empty string `""` shows the built-in vector skyline
- Preview any date via URL query: `index.html?promo_date=2026-12-17`

---

## 6. Performance & Internet Loading Optimizations

1. **HTTP Gzip Compression & Browser Caching (`server.js`)**:
   - Enabled `compression` middleware across HTML, CSS, JS, JSON, and SVG responses.
   - Configured ETag validation, `X-Content-Type-Options: nosniff`, and route-aware `Cache-Control`:
     - `assets/` & `public/assets/`: `public, max-age=604800, stale-while-revalidate=86400` (7-day cache)
     - `css/` & `js/`: `public, max-age=3600, stale-while-revalidate=86400` (1-hour cache)
     - `.html`: `public, max-age=0, must-revalidate`
2. **Compressed Responsive WebP Pipeline**:
   - **Promo banners (`assets/promo/`)**: `gta6-poster.webp` (`101 KB`) & `driving-sim.webp` (`64 KB`) — reduced from `1.15 MB` combined originals.
   - **Food thumbnails (`assets/food/`)**: `240×240` WebPs (`10–20 KB` each, `92 KB` total for all 6 menu visuals).
   - **Game grid covers (`assets/games/web/`)**: `-480.webp` (`~16–36 KB` on cards via `srcset`), `-640.webp`, and `-1280.webp` (modal hero) instead of multi-megabyte raw JPGs.
3. **Critical Rendering Path & Font Loading**:
   - Preload tags trimmed to the 3 primary font weights (`Orbitron 900`, `Rajdhani 500`, `Share Tech Mono 400`) + hero character WebPs (`fetchpriority="high"`).
   - All inline `@font-face` rules use `font-display: swap` to eliminate invisible text (FOIT) on slower connections.
   - `dns-prefetch` hints added for Google Maps and YouTube embeds only on pages that use them.
   - Explicit `width` / `height` attributes and `loading="lazy" decoding="async"` applied across below-the-fold promo, food, gallery, and game images.
   - Unused `js/rooms.js` script request removed from `rooms.html`.
4. **Click-to-Load Heavy Media & Runtime Efficiency**:
   - YouTube reels and trailers do not load heavy iframe bundles until tapped.
   - Single delegated event listeners on `#gamesGrid`, rAF-batched search, `IntersectionObserver` rail hydration, and `prefers-reduced-motion: reduce` support across animations.
