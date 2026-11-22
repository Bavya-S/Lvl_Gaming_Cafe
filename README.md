# LVL Gaming Café — website

Static, multi-page site (no framework, no build step). Mobile-first. Blue + red identity on black.

## Run locally
    python3 -m http.server 8000        # then open http://localhost:8000
Serve over http (not file://). 

## Deploy
Upload the folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, cPanel).
Paths are case-sensitive on Linux hosts — all paths in this version have been verified.
If you publish under a sub-path (e.g. username.github.io/repo/) everything still works: all links are relative.

## The temporary promotion (GTA VI)  →  `js/promo.js`
Only the `CONFIG` block at the top needs editing:
| field | meaning |
|---|---|
| `enabled` | `true` / `false` master switch |
| `start`, `end` | `"YYYY-MM-DD"` — shown from the start date to the END of the end date, then disappears automatically |
| `availabilityConfirmed` | `false` = "coming soon" wording (default). Set `true` ONLY when the café really has the game + console → switches to "PLAY GTA 6 AT LVL GAMING CAFÉ" |
| `badge`, `kicker`, `title`, `release`, `headline`, `sub`, `cta` | all wording is editable |
| `image` | optional path to LICENSED artwork; leave `""` to use the built-in original artwork |
Preview any date without waiting: `index.html?promo_date=2027-02-01`.
To promote a different game, change the texts and dates — nothing GTA-specific is in the site code.

## Structure
    index.html rooms.html games.html food.html about.html booking.html
    css/  style.css (tokens, nav, drawer, dock, buttons, footer)   hero.css   promo.css   home.css
          games.css   food.css   booking.css   rooms.css   about.css
    js/   script.js  (menu drawer, dock, anchors)      home.js  (hero parallax, videos)
          games.js   (game list, filters, modal, home poster rail)   promo.js   booking.js
    assets/  hero/ (cast cut-outs)  img/ (logo, icons, photos)  fonts/  games/web/ + games/poster/  tools/

## Colours (css/style.css `:root`)
`--blue` electric blue · `--midnight` panels · `--red` neon red · `--crimson` · `--bg-dark` black. The legacy names
`--neon-blue` / `--neon-purple` still exist and point at blue / crimson, so every page follows the new palette.

## Adding a game
1. Add an entry to `GAMES` in `js/games.js` (keep `image: "assets/games/<Original Name>.jpg"`).
2. Run `python3 tools/optimize_images.py "assets/games/<Original Name>.jpg"` on your original artwork
   (add `--poster 0.5` if it should appear on the home page rail, then add its name to `HOME_TOP` / `HOME_POSTERS`).
