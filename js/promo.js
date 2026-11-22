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
  availabilityConfirmed: false,
  image: '',
  badge: 'LIMITED CAMPAIGN',
  kicker: 'MOST ANTICIPATED GAME',
  title: ['GRAND THEFT AUTO', 'VI'],
  release: 'OUT 19 NOV 2026 · PS5',
  headline: {
    confirmed: 'PLAY GTA 6 AT LVL GAMING CAFÉ',
    unconfirmed: 'GTA VI IS ALMOST HERE'
  },
  sub: {
    confirmed: 'Lock in a console and be among the first to play.',
    unconfirmed: 'Ask us about GTA VI sessions. We will announce availability here and on Instagram.'
  },
  cta: { label: 'BOOK A SLOT', href: 'booking.html' }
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
    img.src = c.image; img.hidden = false; el.classList.add('has-image');
  }
  el.dataset.campaign = c.id;
  el.hidden = false;
})();
