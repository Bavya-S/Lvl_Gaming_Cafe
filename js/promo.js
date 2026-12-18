/* =========================================================================
   PROMOTIONS  —  edit the CAMPAIGNS array below.

   • enabled:  true / false           master switch per campaign
   • start/end: "YYYY-MM-DD"          shown from the start date until the END of the end date
                                      (café local date); after that the banner hides automatically
   • availabilityConfirmed:           false → "coming soon" wording
                                      true  → "OUT NOW / PLAY AT LVL" wording
   • image: path to promotional artwork (e.g. "/assets/aistudio/...").
            Leave "" to use the built-in vector skyline.

   Test without waiting:  index.html?promo_date=2027-03-01   (pretend today is that date)
   ========================================================================= */
const CAMPAIGNS = [
  {
    id: 'gta6',
    targetId: 'promo',
    enabled: true,
    start: '2026-11-01',
    end: '2027-01-31',
    availabilityConfirmed: true,
    image: '/assets/aistudio/GTA6_poster_090c2fad.webp',
    imageAlt: 'Grand Theft Auto VI Ultimate Edition Lucia and Jason Vice City campaign artwork',
    badge: 'OUT NOW · ULTIMATE EDITION',
    kicker: 'ULTIMATE EDITION · NOW IN PRIVATE ROOMS',
    title: ['GRAND THEFT AUTO', 'VI'],
    release: 'ULTIMATE EDITION · 4K HDR ON PS5 65" & PS5 PRO',
    headline: {
      confirmed: 'PLAY GTA 6 ULTIMATE EDITION AT LVL',
      unconfirmed: 'GTA VI ULTIMATE EDITION COMING TO PS5'
    },
    sub: {
      confirmed: 'Grand Theft Auto VI Ultimate Edition is already out — drop into Vice City & Leonida with bonus edition content on our 65" 4K QLED PS5 & PS5 Pro setups.',
      unconfirmed: 'Get ready for Leonida on our 4K QLED PS5 & PS5 Pro setups. Follow us on Instagram for launch updates.'
    },
    cta: {
      label: 'PLAY GTA 6 · BOOK SLOT',
      href: 'booking.html?console=ps5-pro&game=GTA%206%20Ultimate%20Edition'
    }
  },
  {
    id: 'driving-sim',
    targetId: 'promoSim',
    enabled: true,
    start: '2026-11-01',
    end: '2027-06-30',
    availabilityConfirmed: false,
    image: '/src/assets/images/driving_simulation_promo_1797603225703.jpg',
    imageAlt: 'Full-cockpit racing driving simulator rig with force-feedback wheel, pedals, and wide circuit display coming soon to LVL Gaming Café',
    badge: 'COMING SOON TO LVL',
    kicker: 'PRO SIM RACING COCKPIT',
    title: ['DRIVING', 'SIMULATION'],
    release: 'FORCE-FEEDBACK RIG · ARRIVING SOON',
    headline: {
      confirmed: 'HIT THE TRACK AT LVL',
      unconfirmed: 'FEEL EVERY APEX. OWN EVERY TURN.'
    },
    sub: {
      confirmed: 'Step into the full force-feedback driving cockpit at LVL Gaming Café with precision pedals and ultra-wide circuit vision.',
      unconfirmed: 'A dedicated cockpit racing rig with force-feedback wheel, sport bucket seat, and responsive metal pedals is pulling into LVL soon — built for pure lap-time adrenaline.'
    },
    cta: {
      label: 'GET LAUNCH UPDATES',
      href: 'booking.html?inquiry=driving-sim'
    }
  }
];

(function () {
  'use strict';
  const q = new URLSearchParams(location.search).get('promo_date');
  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const today = /^\d{4}-\d{2}-\d{2}$/.test(q || '')
    ? q
    : `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  CAMPAIGNS.forEach(c => {
    const el = document.getElementById(c.targetId);
    if (!el || !c.enabled) return;
    if (today < c.start || today > c.end) return;

    const k = c.availabilityConfirmed ? 'confirmed' : 'unconfirmed';
    const set = (key, text) => {
      const n = el.querySelector(`[data-promo="${key}"]`);
      if (n) n.textContent = text || '';
    };

    set('badge', c.badge);
    set('kicker', c.kicker);
    set('title0', c.title[0]);
    set('title1', c.title[1]);
    set('release', c.release);
    set('headline', c.headline[k]);
    set('sub', c.sub[k]);

    const cta = el.querySelector('[data-promo="cta"]');
    if (cta) {
      cta.textContent = (c.id === 'driving-sim' ? '🏎️ ' : '⚡ ') + c.cta.label;
      cta.href = c.cta.href;
    }

    if (c.image) {
      const img = el.querySelector('.promo-img');
      if (img) {
        img.src = c.image;
        img.alt = c.imageAlt || '';
        img.hidden = false;
        el.classList.add('has-image');
      }
    }

    el.dataset.campaign = c.id;
    el.hidden = false;
  });
})();
