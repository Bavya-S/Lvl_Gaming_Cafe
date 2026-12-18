# LVL Gaming Café — Official Website

Static-first multi-page website for **LVL Gaming Café** (Madambakkam / Selaiyur, Chennai), built with semantic HTML5, modular CSS, vanilla ES6 JavaScript, and a lightweight Express static server. Zero frontend build step, zero third-party UI frameworks, mobile-first layout, and an electric blue (`#3d8bff`) + neon red (`#ff2d4d`) dark theme (`#05070d`).

---

## 1. Quick Start & Commands

### Prerequisites
- **Node.js** `v18+` (for Express server & syntax checks) or Python 3 (for static-only local preview)
- **ImageMagick** (`convert`) if regenerating logo or game WebP artwork

### Run Locally (Node / Express on Port 3000)
```bash
npm install
npm run dev      # starts Express static server at http://0.0.0.0:3000
```

### Other NPM Scripts
| Script | Command | Purpose |
|---|---|---|
| `npm run dev` | `node server.js` | Starts the Express static server on `process.env.PORT \|\| 3000` |
| `npm start` | `node server.js` | Production start command |
| `npm run build` | `node --check server.js` | Verifies Node server entry point syntax |
| `npm run lint` | `node --check server.js js/*.js` | Checks JavaScript syntax across `server.js` and every script in `js/` |

### Run Without Node (Pure Static HTTP)
```bash
python3 -m http.server 8000
# Open http://localhost:8000 (always serve over http://, not file://)
```

### Deployment
- **Node hosting**: Run `npm start` (serves `public/` first, then project root with clean extensionless HTML fallback).
- **Static hosting (GitHub Pages, Netlify, Vercel, Cloudflare Pages, cPanel)**: Upload the repository files directly. All internal links and asset paths are relative (`assets/...`, `css/...`, `js/...`), and casing matches Linux filesystems. (Note: assets under `public/assets/...` are served at `/assets/...` by Express; if deploying purely without `server.js`, mirror `public/assets/` into `assets/`).

---

## 2. Project Structure

```text
.
├── server.js                 # Express server serving public/ and root static files on port 3000
├── package.json              # Node dependencies (express) and dev/start/build/lint scripts
├── metadata.json             # App name & description metadata
├── index.html                # Home landing page
├── rooms.html                # Console setups, hourly rate calculator, and room pricing tables
├── games.html                # Top 10 poster rail + searchable/filterable 65+ game catalog
├── food.html                 # In-house veg, non-veg, combo packs, and beverage menu
├── about.html                # About LVL, highlights, photo/video gallery, contact & map
├── booking.html              # WhatsApp slot request form + phone/maps details
├── css/
│   ├── style.css             # Global tokens, reset, navbar, drawer, mobile dock, WhatsApp float, shared Top 10 rail, footer, scroll reveal
│   ├── hero.css              # 3-zone hero layout (GTA VI left, copy/CTAs/pedestal center, Spider-Man & Kratos right) + arena rings & parallax
│   ├── promo.css             # GTA VI temporary campaign banner (desktop split gradient + mobile stacked poster)
│   ├── home.css              # Home sections: console showcase, gallery + lightbox, food combos, features, why LVL, reels, reviews, map, quick book
│   ├── games.css             # Game library toolbar, collapsible filters, responsive card grid, and shared #gameModal dialog
│   ├── rooms.css             # Console rooms layout, rate calculator card, and pricing table cards
│   ├── food.css              # Veg/Non-Veg toggle switches, Swiggy-style food cards, and beverage cards
│   ├── about.css             # About narrative, highlights grid, swipe/autoplay photo-video carousel, contact cards & map
│   └── booking.css           # Booking card, phone banner, WhatsApp form states, and directions card
├── js/
│   ├── script.js             # Shared nav/drawer focus trap, keyboard dock hiding, scroll reveals, WhatsApp float, smooth anchors
│   ├── consoles.js           # Single source of truth for LVL_CONSOLES, Home Console Showcase, and Rooms Rate Calculator
│   ├── games.js              # 65+ game catalog, shared initMostPlayedRail() Top 10 rail, filter/search/sort engine & Game Modal
│   ├── home.js               # Hero ambient motes, pointer/scroll/tilt parallax, YouTube click-to-load facades, review arrows & gallery lightbox
│   ├── promo.js              # Configurable multi-campaign banner controller (GTA VI Ultimate Edition & Driving Simulation Coming Soon)
│   ├── food.js               # Mutual-exclusive Veg / Non-Veg menu toggles
│   ├── about.js              # Swipe + autoplay gallery slider with video playback handling
│   ├── booking.js            # Indian mobile validation, URL query prefill (?console, ?players, ?game), WhatsApp deep-link builder
│   └── rooms.js              # Rooms page entry placeholder (logic delegated to script.js & consoles.js)
├── public/assets/aistudio/   # High-res uploaded hero/promo/logo source imagery served at /assets/aistudio/...
└── assets/
    ├── fonts/                # Self-hosted WOFF2 fonts (Orbitron, Rajdhani, Share Tech Mono, LVL Rupee ₹)
    ├── hero/                 # Optimized hero character WebP cutouts (GTA 6.webp, kratos.webp, spidey.webp, etc.)
    ├── img/                  # Brand logos (logo-72/144/288.webp), favicons, app icons, and real café room photos (.webp)
    └── games/
        ├── <Title>.jpg|png   # Original game cover fallbacks
        ├── web/              # Responsive 16:9 card WebPs (-480.webp, -640.webp, -1280.webp)
        └── poster/           # Curated 2:3 Top 10 poster WebPs (-360.webp, -540.webp)
```

---

## 3. Page-by-Page Architecture

### `index.html` — Home Landing Page
1. **3-Zone Arena Hero (`css/hero.css`)**:
   - **Left**: GTA VI character artwork (`assets/hero/GTA 6.webp`) with entrance animation and red/blue ambient aura.
   - **Center**: Display headline (`LEVEL UP. LOCK IN.`), primary `BOOK SLOT` CTA with subtle sheen pulse, secondary `VIEW GAME LIBRARY` link, and animated 4-stat pedestal (`4 Consoles`, `65+ Games`, `1-4+ Players`, `120 FPS Gameplay`) seated above glowing cyber-arena floor rings.
   - **Right**: Spider-Man (`assets/hero/spidey.webp`) + fiery Blades-of-Chaos Kratos (`assets/hero/kratos.webp`) layered composition. On `<1024px`, characters interlock seamlessly above the headline without center gaps.
2. **Campaign Banners (`#promo`, `#promoSim`)**: Managed by `js/promo.js` featuring the **GTA VI Ultimate Edition** promo (`/assets/aistudio/GTA6_poster_090c2fad.webp`) with left-aligned desktop copy, followed immediately by the **Driving Simulation — Coming Soon** cockpit promotion (`/src/assets/images/driving_simulation_promo_1797603225703.jpg`).
3. **Most Played Games (`#most-played`)**: Netflix-style horizontal numbered `2:3` poster rail (`#1`–`#10`) powered by `initMostPlayedRail('homeMostPlayedGrid')`. Clicking or pressing Enter on any poster opens the full `#gameModal` trailer/details dialog.
4. **Choose Your Battlefield (`#consoles`)**: Interactive console/player switcher (`#consoleShowcase`) with smooth swap transitions plus 4 summary cards (`PS4`, `PS5 55"`, `PS5 65"`, `PS5 Pro`) and accompanying-person fee notice.
5. **Real LVL Café Spaces (`#gallery`)**: 5-photo showcase of the actual Madambakkam rooms with an accessible keyboard/mouse photo lightbox (`#galleryLightbox`).
6. **Food & Gaming Combos (`#food-preview`)**: Two featured combo deals (*Squad Veggie Pack ₹249*, *Gamer Fuel Heavy Pack ₹299*) plus snack preview cards linking to `food.html`.
7. **Features & Why LVL (`#features`, `.why-lvl`)**: Highlight strip (`Private Gaming Rooms`, `4K QLED Displays`, `120 FPS Gameplay`, `In-house Food`) and 4-card breakdown.
8. **Gameplay & Reels + Verified Reviews (`.media-intel-section`, `#reviews`)**: Click-to-load YouTube Shorts facades (`js/home.js` prevents loading ~1 MB iframes until tapped) and horizontal Google Reviews rail with prev/next buttons.
9. **Location (`#location`) & Quick Booking (`#book`)**: Embedded Google Map + WhatsApp form powered by `js/booking.js`.

### `rooms.html` — Consoles, Pricing & Rate Calculator
- **Console Setup Cards (`#ps4`, `#ps5-55`, `#ps5-65`, `#ps5-pro`)**: Full specs, per-player hourly tables, popular titles (including **GTA 6 Ultimate Edition** on `PS5 · 65"` and `PS5 Pro`, **WWE 2K26**, **Gran Turismo 7**, **Tekken 8**, **Astro Bot**), and filtered game library links.
- **Interactive Hourly Rate Calculator (`#roomsRateCalculator`)**: Placed below the console list so players can compare rooms first and then pick console (`PS4 · 55"`, `PS5 · 55"`, `PS5 · 65"`, `PS5 Pro`), active players (`1–4`), accompanying guest count (`₹50/hr` each), and an optional *Parent accompanying child (exempt)* checkbox. Dynamically computes total hourly rate and pre-fills the `BOOK THIS SETUP` link.

### `games.html` — Top 10 & Full Game Library
- **Shared Top 10 Netflix Poster Rail (`#gamesMostPlayedGrid`)**: Uses the exact same curated `HOME_TOP` order and large `2:3` poster styling as `index.html`.
- **Search, Filter & Sort Toolbar**:
  - Live search across title, developer studio, genre, and synopsis (`requestAnimationFrame`-batched).
  - Multi-facet filtering by **Console** (`PS4`, `PS5 55"`, `PS5 65"`, `PS5 PRO`), **Genre** (`Adventure`, `Roleplay`, `Racing`, `Sports`, `Fighting`), and **Players** (`Solo`, `2 Players`, `Multiplayer`).
  - Active filter chips with one-tap removal and `Reset All Filters` empty state.
  - Sorting (`A to Z`, `Z to A`, `Highest rated`, `Newest`, `Classics`).
- **Interactive Game Details Modal (`#gameModal`)**: Displays game rating, age rating, playtime, release year, synopsis, supported LVL console setups, developer credit, toggleable **YouTube trailer embed**, and a direct pre-filled `Book Session Now` link (`booking.html?game=...&console=...`).

### `food.html` — In-House Menu & Combos
- Organized into **Veg Bites**, **Non-Veg Delights**, **Combo Deals** (`#group-combos`), and **Beverages**.
- Features mutual-exclusive **Veg Bites** / **Non-Veg** toggles in `js/food.js` that show/hide individual items, combo packs, and category sections accordingly.

### `about.html` — Brand Story & Lounge Media
- Narrative overview and 4 key café highlight tiles.
- Interactive photo + MP4 video carousel (`#lvlAboutGallery` in `js/about.js`) with swipe detection, `PREV` / `NEXT` controls, live slide counter (`1 / 6`), and auto-advance pause on user interaction.
- Direct contact cards (Address, Phone, Instagram) and embedded Google Map.

### `booking.html` — Slot Reservation via WhatsApp
- Validates Indian 10-digit mobile numbers (normalizes `+91`, `91`, `0` prefixes, spaces, dashes) in `js/booking.js`.
- Reads optional URL query parameters (`?console=ps5-65&players=2&game=GTA%206&inquiry=tournament`) to pre-select console room and attach player/game details into the pre-filled WhatsApp message to `+91 99622 70902`.
- Includes popup-blocker fallback (`window.location.href = url`) and explicit honesty notice that slots are confirmed only when the café replies.

---

## 4. Console Lineup & Hourly Pricing (`js/consoles.js`)

Pricing and specs are defined centrally in `window.LVL_CONSOLES` (`js/consoles.js`) and mirrored cleanly in `index.html` and `rooms.html`:

| Setup | Display | 1 Player | 2 Players | 3 Players | 4 Players | Highlight Titles |
|---|---|---:|---:|---:|---:|---|
| **PS4** | 55" 4K TV | ₹120/hr | ₹190/hr | ₹260/hr | ₹340/hr | WWE 2K25, FC 25, Cricket 24, MK 11, A Way Out |
| **PS5 (55")** | 55" 4K Neo QLED TV | ₹140/hr | ₹230/hr | ₹320/hr | ₹420/hr | GTA 5, FC 25, Spider-Man: MM, Rocket League, It Takes Two |
| **PS5 (65")** | 65" 4K QLED TV | ₹160/hr | ₹270/hr | ₹380/hr | ₹500/hr | **GTA 6 Ultimate Edition**, WWE 2K26, COD: MW3, Cricket 26, MotoGP 26, AC Black Flag |
| **PS5 Pro** | 65" 4K QLED TV | ₹180/hr | ₹310/hr | ₹440/hr | ₹580/hr | **GTA 6 Ultimate Edition**, Gran Turismo 7, Tekken 8, Astro Bot, F1 25, WWE 2K25 |

- **Accompanying Persons Policy**: **Rs. 50 per person per hour** is charged for accompanying persons, **except for parents accompanying their children**.

---

## 5. Game Catalog & Asset Workflow (`js/games.js`)

### `GAMES` Object Schema
Each title in the `GAMES` array in `js/games.js` uses:
```js
{
  name: "GTA 6",
  type: "Roleplay",          // Adventure | Roleplay | Racing | Sports | Fighting
  players: "1",              // "1", "2", or "1-2" / "1-4"
  ps4: false,
  "ps5-55": false,
  "ps5-65": true,
  "ps5-pro": true,
  image: "assets/games/GTA 6.jpg",
  rating: "5.0",
  dev: "Rockstar Games",
  year: "2026",
  playtime: "50h+",
  trailer: "QdBZY2fkU-0",    // YouTube video ID
  popular: true,
  age: "M",
  story: "..."
}
```

### Adding a New Game
1. Add the game object to `GAMES` in `js/games.js`.
2. Place fallback art at `assets/games/<Original Name>.jpg` and generate responsive WebP variants matching `webSlug(name)` in `assets/games/web/` (`<slug>-480.webp`, `<slug>-640.webp`, `<slug>-1280.webp`):
   ```bash
   convert "assets/games/My Game.jpg" -resize 480x270 -quality 82 assets/games/web/my-game-480.webp
   convert "assets/games/My Game.jpg" -resize 640x360 -quality 82 assets/games/web/my-game-640.webp
   convert "assets/games/My Game.jpg" -resize 1280x720 -quality 85 assets/games/web/my-game-1280.webp
   ```
3. To update the Top 10 Most Played Netflix rail (synced automatically across `index.html` and `games.html`), edit `HOME_TOP` and `HOME_POSTERS` in `js/games.js` and supply `assets/games/poster/<slug>-360.webp` and `<slug>-540.webp` (`2:3` aspect ratio).

---

## 6. Promotional Campaign Banners (`js/promo.js`)

Edit the `CAMPAIGNS` array at the top of `js/promo.js`:

| Field | Behavior |
|---|---|
| `enabled` | `true` / `false` master toggle per campaign |
| `start`, `end` | `"YYYY-MM-DD"` local date bounds; auto-hides outside window |
| `availabilityConfirmed` | `true` for live releases (`GTA 6 Ultimate Edition`), `false` for upcoming announcements (`Driving Simulation`) |
| `image` | Path to promotional artwork; set `""` to show the built-in vector sunset skyline |
| `badge`, `kicker`, `title`, `release`, `headline`, `sub`, `cta` | Editable copy and target booking URL |

- **Preview any date** without editing `CONFIG`: append `?promo_date=2026-12-17` (visible) or `?promo_date=2027-02-01` (expired/hidden) to `index.html`.

---

## 7. Brand Identity, Fonts & Optimizations

### Brand Logo & Icons
- Source crest (`1000040207_8b20dda0.jpg`) is cropped square around the blue/red neon wolf shield and compiled into:
  - `assets/img/logo-72.webp`, `logo-144.webp`, `logo-288.webp` (`1x / 2x / 3x` responsive srcset for `<nav>` and `<footer>`)
  - `assets/img/favicon-64.png`, `assets/img/apple-touch-icon.png`, `assets/img/icon-512.png`

### Palette Tokens (`css/style.css`)
- `--blue`: `#3d8bff` (electric blue primary accent)
- `--blue-deep`: `#1b4fd8`
- `--midnight`: `#0a1226` (card & panel surface)
- `--red`: `#ff2d4d` (neon red primary CTA accent)
- `--crimson`: `#c8102e`
- `--bg-dark`: `#05070d` (obsidian canvas)

### Performance & Code Architecture Optimizations
- **Single Shared Poster Rail**: `.mp*` Netflix-style Top 10 CSS lives once in `css/style.css`, and `initMostPlayedRail()` in `js/games.js` powers both `index.html` and `games.html` with `IntersectionObserver` image hydration.
- **Event Delegation & rAF Search**: `#gamesGrid` uses a single click/keyboard delegate listener instead of per-card closure bindings on re-renders, and search input is `requestAnimationFrame`-batched.
- **Pruned Dead CSS**: Unused legacy filter/carousel blocks were removed from `css/games.css` and duplicated ring keyframes removed from `css/about.css`.
- **Self-Hosted Subset Fonts**: Critical `Orbitron`, `Rajdhani`, `Share Tech Mono`, and custom `LVL Rupee` (`U+20B9` `₹`) `.woff2` files are preloaded locally with zero external Google Fonts requests.
- **Click-to-Load Media & Accessibility**: Hero parallax pauses offscreen, YouTube reels load only on tap, modals manage focus trapping + `Escape` + mobile hardware back (`popstate`), and `prefers-reduced-motion: reduce` disables all motion cleanly.
