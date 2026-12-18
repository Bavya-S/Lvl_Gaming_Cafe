/* =========================================================================
   TEMPORARY PROMOTION  —  edit ONLY the CONFIG block below.

   • enabled:  true / false           master switch
   • start/end: "YYYY-MM-DD"          shown from the start date until the END of the end date
                                      (café local date); after that the banner disappears by itself
   • availabilityConfirmed:           false → "coming soon" wording (safe default)
                                      true  → "PLAY … AT LVL" wording. Only set true once the café
                                      really has the game, a PS5 and the release in hand.
   • image: optional path to LICENSED artwork (e.g. "assets/promo/gta6.webp").
            Leave "" to use the built-in original artwork.
   To run a different promotion, change the texts + dates (nothing GTA-specific is in the site code).

   Test without waiting:  index.html?promo_date=2027-03-01   (pretend today is that date)
   ========================================================================= */
const CONFIG = {
  enabled: true,
  id: 'gta6',
  start: '2026-11-01',
  end: '2027-01-31',
  availabilityConfirmed: true,
  image: '/assets/aistudio/GTA6_poster_090c2fad.webp',
  imageAlt: 'Grand Theft Auto VI Lucia and Jason Vice City campaign artwork',
  badge: 'OUT NOW · PLAY AT LVL',
  kicker: 'NOW IN PRIVATE ROOMS',
  title: ['GRAND THEFT AUTO', 'VI'],
  release: 'OUT NOW · 4K HDR ON PS5 65" & PS5 PRO',
  headline: {
    confirmed: 'PLAY GTA 6 NOW AT LVL',
    unconfirmed: 'GTA VI IS COMING TO PS5'
  },
  sub: {
    confirmed: 'GTA VI is already out — drop into Vice City & Leonida on our 65" 4K QLED PS5 & PS5 Pro setups. Lock in your session today.',
    unconfirmed: 'Get ready for Leonida on our 4K QLED PS5 & PS5 Pro setups. Follow us on Instagram for launch updates.'
  },
  cta: { label: 'PLAY GTA 6 · BOOK SLOT', href: 'booking.html?console=ps5-pro&game=GTA%206' }
};

(function () {
  'use strict';
  const el = document.getElementById('promo');
  if (!el || !CONFIG.enabled) return;

  // "today" as YYYY-MM-DD in the visitor's local clock (the café and its visitors share a timezone)
  const q = new URLSearchParams(location.search).get('promo_date');
  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const today = /^\d{4}-\d{2}-\d{2}$/.test(q || '') ? q : `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (today < CONFIG.start || today > CONFIG.end) return;      // not started yet, or expired → stays hidden

  const c = CONFIG, k = c.availabilityConfirmed ? 'confirmed' : 'unconfirmed';
  const set = (key, text) => { const n = el.querySelector(`[data-promo="${key}"]`); if (n) n.textContent = text || ''; };
  set('badge', c.badge); set('kicker', c.kicker);
  set('title0', c.title[0]); set('title1', c.title[1]);
  set('release', c.release); set('headline', c.headline[k]); set('sub', c.sub[k]);
  const cta = el.querySelector('[data-promo="cta"]');
  if (cta) { cta.textContent = '⚡ ' + c.cta.label; cta.href = c.cta.href; }
  if (c.image) {
    const img = el.querySelector('.promo-img');
    img.src = c.image;
    img.alt = c.imageAlt || '';
    img.hidden = false;
    el.classList.add('has-image');
  }
  el.dataset.campaign = c.id;
  el.hidden = false;
})();
