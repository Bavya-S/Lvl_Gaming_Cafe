/* =========================================================
   LVL Consoles — Single Source of Truth + Interactive Showcase
   Used by index.html and rooms.html to keep specs & rates 100% consistent.
   ========================================================= */
(function () {
  'use strict';

  const CONSOLES = [
    {
      id: 'ps4',
      badge: 'PS4',
      name: 'PlayStation 4',
      shortName: 'PS4 · 55"',
      tv: '55" 4K TV',
      fps: '60 FPS · 4K HDR',
      bookingValue: 'PS4 – 55" 4K TV',
      tag: 'Casual & Budget Gaming',
      accentClass: 'ps4-accent',
      headline: 'The Best Budget Gaming Setup',
      desc: 'Smooth, distraction-free PlayStation 4 gaming paired with a 55-inch 4K TV inside a private sound-controlled room.',
      image: 'assets/img/ps4.webp',
      imageAlt: 'LVL Gaming Café PlayStation 4 private room setup',
      rates: { 1: 120, 2: 190, 3: 260, 4: 340 },
      popular: ['WWE 2K25', 'FC 25', 'Cricket 24', 'Mortal Kombat 11', 'A Way Out', 'Resident Evil Village']
    },
    {
      id: 'ps5-55',
      badge: 'PS5 · 55"',
      name: 'PlayStation 5 (55")',
      shortName: 'PS5 · 55"',
      tv: '55" 4K Neo QLED TV',
      fps: 'Up to 120 FPS · 4K',
      bookingValue: 'PS5 – 55" 4K Neo QLED',
      tag: 'Most Popular',
      accentClass: 'ps5-55-accent',
      headline: 'Next-Gen Visual Experience',
      desc: 'Crisp next-gen PlayStation 5 performance and ultra-responsive 120 FPS gameplay on a 55-inch 4K Neo QLED display.',
      image: 'assets/img/cafe-pic1.webp',
      imageAlt: 'LVL Gaming Café PlayStation 5 55-inch Neo QLED room',
      rates: { 1: 140, 2: 230, 3: 320, 4: 420 },
      popular: ['GTA 5', 'FC 25', 'Spider-Man Miles Morales', 'Rocket League', 'It Takes Two', 'Fortnite']
    },
    {
      id: 'ps5-65',
      badge: 'PS5 · 65"',
      name: 'PlayStation 5 (65")',
      shortName: 'PS5 · 65"',
      tv: '65" 4K QLED TV',
      fps: 'Up to 120 FPS · 4K',
      bookingValue: 'PS5 – 65" 4K QLED',
      tag: 'Best for Multiplayer',
      accentClass: 'ps5-65-accent',
      headline: 'Immersive Big Screen Private Gaming',
      desc: 'Built for couch co-op and squad nights — a powerful PlayStation 5 paired with a massive 65-inch 4K QLED display.',
      image: 'assets/img/ps-5-65.webp',
      imageAlt: 'LVL Gaming Café PlayStation 5 65-inch QLED private room',
      rates: { 1: 160, 2: 270, 3: 380, 4: 500 },
      popular: ['GTA 6 Ultimate Edition', 'WWE 2K26', 'Call of Duty: MW3', 'Cricket 26', 'God of War Ragnarök', 'Ghost of Tsushima']
    },
    {
      id: 'ps5-pro',
      badge: 'PS5 PRO',
      name: 'PlayStation 5 Pro',
      shortName: 'PS5 Pro · 65"',
      tv: '65" 4K QLED TV',
      fps: 'Up to 120 FPS · Ray Tracing',
      bookingValue: 'PS5 Pro – 65" 4K QLED',
      tag: 'Best for Squad',
      accentClass: 'pspro-accent',
      headline: 'The Ultimate Pro Gaming Arena',
      desc: 'Flagship PlayStation 5 Pro power, advanced ray tracing, and peak frame rates on a 65-inch 4K QLED screen.',
      image: 'assets/img/ps5-pro.webp',
      imageAlt: 'LVL Gaming Café PlayStation 5 Pro 65-inch private room',
      rates: { 1: 180, 2: 310, 3: 440, 4: 580 },
      popular: ['GTA 6 Ultimate Edition', 'Gran Turismo 7', 'Tekken 8', 'Astro Bot', 'F1 25', 'WWE 2K25']
    }
  ];

  window.LVL_CONSOLES = CONSOLES;

  /* ---------- Interactive Showcase on index.html ---------- */
  function initHomeShowcase() {
    const root = document.getElementById('consoleShowcase');
    if (!root) return;

    let activeId = 'ps5-55';
    let players = 2;

    const tabs = [...root.querySelectorAll('[data-console-tab]')];
    const playerBtns = [...root.querySelectorAll('[data-player-count]')];
    const imgEl = root.querySelector('[data-sc="image"]');
    const tagEl = root.querySelector('[data-sc="tag"]');
    const badgeEl = root.querySelector('[data-sc="badge"]');
    const nameEl = root.querySelector('[data-sc="name"]');
    const specEl = root.querySelector('[data-sc="spec"]');
    const descEl = root.querySelector('[data-sc="desc"]');
    const rateEl = root.querySelector('[data-sc="rate"]');
    const rateLabelEl = root.querySelector('[data-sc="rateLabel"]');
    const tiersEl = root.querySelector('[data-sc="tiers"]');
    const gamesEl = root.querySelector('[data-sc="games"]');
    const bookBtn = root.querySelector('[data-sc="book"]');
    const gamesLink = root.querySelector('[data-sc="gamesLink"]');

    function render() {
      const c = CONSOLES.find(x => x.id === activeId) || CONSOLES[0];
      tabs.forEach(t => {
        const on = t.dataset.consoleTab === c.id;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      playerBtns.forEach(b => {
        const on = Number(b.dataset.playerCount) === players;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      if (imgEl) {
        imgEl.src = c.image;
        imgEl.alt = c.imageAlt;
      }
      if (tagEl) tagEl.textContent = c.tag;
      if (badgeEl) badgeEl.textContent = c.badge;
      if (nameEl) nameEl.textContent = c.name;
      if (specEl) specEl.textContent = `${c.tv} · ${c.fps}`;
      if (descEl) descEl.textContent = c.desc;
      if (rateEl) rateEl.textContent = `₹${c.rates[players]}/hr`;
      if (rateLabelEl) rateLabelEl.textContent = `${players} ${players === 1 ? 'Player' : 'Players'} · Private Room`;

      if (tiersEl) {
        tiersEl.innerHTML = [1, 2, 3, 4].map(n => {
          const active = n === players ? ' is-selected' : '';
          return `<div class="sc-tier${active}"><span>${n} ${n === 1 ? 'Player' : 'Players'}</span><strong>₹${c.rates[n]}/hr</strong></div>`;
        }).join('');
      }

      if (gamesEl) {
        gamesEl.innerHTML = c.popular.map(g => `<a class="sc-game-link" href="games.html?console=${encodeURIComponent(c.id)}">${g}</a>`).join('');
      }

      if (bookBtn) {
        bookBtn.href = `booking.html?console=${encodeURIComponent(c.id)}&players=${players}`;
      }
      if (gamesLink) {
        gamesLink.href = `games.html?console=${encodeURIComponent(c.id)}`;
      }
    }

    const pulseSwap = () => {
      root.classList.remove('is-switching');
      void root.offsetWidth;
      root.classList.add('is-switching');
    };

    tabs.forEach(t => t.addEventListener('click', () => { activeId = t.dataset.consoleTab; render(); pulseSwap(); }));
    playerBtns.forEach(b => b.addEventListener('click', () => { players = Number(b.dataset.playerCount) || 1; render(); }));

    // Also allow clicking any fleet overview card button to preview it or jump directly
    document.querySelectorAll('[data-select-console]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.selectConsole;
        render();
        root.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    render();
  }

  /* ---------- Interactive Rate Calculator on rooms.html ---------- */
  function initRoomsCalculator() {
    const calc = document.getElementById('roomsRateCalculator');
    if (!calc) return;

    let selectedId = 'ps5-55';
    let players = 2;
    let extra = 0;
    let parentExempt = false;

    const consoleBtns = [...calc.querySelectorAll('[data-calc-console]')];
    const playerBtns = [...calc.querySelectorAll('[data-calc-players]')];
    const extraInput = calc.querySelector('#calcExtraGuests');
    const exemptCheck = calc.querySelector('#calcParentExempt');
    const totalEl = calc.querySelector('#calcTotalRate');
    const breakdownEl = calc.querySelector('#calcBreakdown');
    const bookLink = calc.querySelector('#calcBookLink');

    function update() {
      const c = CONSOLES.find(x => x.id === selectedId) || CONSOLES[0];
      const base = c.rates[players];
      const extraCost = parentExempt ? 0 : extra * 50;
      const total = base + extraCost;

      consoleBtns.forEach(b => {
        const on = b.dataset.calcConsole === c.id;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      playerBtns.forEach(b => {
        const on = Number(b.dataset.calcPlayers) === players;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      if (totalEl) totalEl.textContent = `₹${total}/hr`;
      if (breakdownEl) {
        const guestText = extra > 0
          ? (parentExempt ? ` + ${extra} accompanying (parent exempt: ₹0)` : ` + ${extra} accompanying (₹${extraCost})`)
          : '';
        breakdownEl.textContent = `${c.name} (${c.tv}) · ${players} ${players === 1 ? 'Player' : 'Players'} (₹${base})${guestText}`;
      }
      if (bookLink) {
        bookLink.href = `booking.html?console=${encodeURIComponent(c.id)}&players=${players}`;
      }
    }

    consoleBtns.forEach(b => b.addEventListener('click', () => { selectedId = b.dataset.calcConsole; update(); }));
    playerBtns.forEach(b => b.addEventListener('click', () => { players = Number(b.dataset.calcPlayers) || 1; update(); }));
    extraInput?.addEventListener('input', () => {
      extra = Math.max(0, Math.min(6, Number(extraInput.value) || 0));
      update();
    });
    exemptCheck?.addEventListener('change', () => {
      parentExempt = exemptCheck.checked;
      update();
    });

    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHomeShowcase();
    initRoomsCalculator();
  });
})();
