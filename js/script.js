/* =========================================================
   LVL core script – shared by every page.
   Every block is null-safe, so a page can omit any element.
   ========================================================= */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isPhone = window.matchMedia('(max-width: 900px)');

  /* ---------- 3. Navigation: header state, drawer, history, focus trap ---------- */
  (function nav() {
    const bar = document.getElementById('mainNav');
    const btn = document.getElementById('hamburger');
    const drawer = document.getElementById('mobileNav');
    const scrim = document.getElementById('navScrim');
    const closeBtn = document.getElementById('drawerClose');
    if (bar) {
      let ticking = false;
      const upd = () => { bar.classList.toggle('scrolled', window.scrollY > 8); ticking = false; };
      window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
      upd();
    }
    if (!btn || !drawer) return;
    let open = false, pushed = false, lastFocus = null;
    const focusables = () => [...drawer.querySelectorAll('a[href],button:not([disabled])')];

    function setOpen(v, fromPop) {
      if (v === open) return;
      open = v;
      btn.setAttribute('aria-expanded', String(v));
      btn.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
      drawer.classList.toggle('open', v);
      scrim && scrim.classList.toggle('open', v);
      document.body.classList.toggle('menu-open', v);
      if (v) {
        drawer.removeAttribute('inert'); lastFocus = document.activeElement;
        history.pushState({ lvlMenu: 1 }, ''); pushed = true;            // phone Back button closes the menu
        setTimeout(() => (closeBtn || drawer).focus(), 60);
      } else {
        drawer.setAttribute('inert', '');
        if (pushed && !fromPop) { pushed = false; history.back(); } else pushed = false;
        lastFocus && lastFocus.focus && lastFocus.focus();
      }
    }
    window.toggleMobileNav = () => setOpen(!open);          // kept for backwards compatibility
    btn.addEventListener('click', () => setOpen(!open));
    closeBtn && closeBtn.addEventListener('click', () => setOpen(false));
    scrim && scrim.addEventListener('click', () => setOpen(false));
    // menu closes after selecting an item (same-page anchors included)
    drawer.addEventListener('click', e => { if (e.target.closest('a[href]')) { pushed = false; setOpen(false, true); } });
    window.addEventListener('popstate', () => { if (open) setOpen(false, true); });
    document.addEventListener('keydown', e => {
      if (!open) return;
      if (e.key === 'Escape') return setOpen(false);
      if (e.key === 'Tab') {
        const f = focusables(); if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    // leaving phone layout (rotate / resize) closes the drawer
    window.matchMedia('(min-width: 901px)').addEventListener?.('change', m => { if (m.matches && open) setOpen(false); });
  })();

  /* ---------- 4. Hide the bottom dock while the on-screen keyboard is up ---------- */
  document.addEventListener('focusin', e => { if (e.target.matches('input,textarea,select')) document.body.classList.add('kb-open'); });
  document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input,textarea,select')) document.body.classList.remove('kb-open'); }, 80));

  /* ---------- 5. Link hardening (safety net for any dynamically added external link) ---------- */
  document.querySelectorAll('a[target="_blank"]').forEach(a => { if (!/noopener/.test(a.rel)) a.rel = (a.rel + ' noopener noreferrer').trim(); });

  /* ---------- 6. In-page anchors: smooth scroll + move focus for keyboard/AT users ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1); const t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
  });
})();
