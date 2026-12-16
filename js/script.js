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

  /* ---------- 7. Persistent unobtrusive WhatsApp & Hero-aware Floating Book ---------- */
  if (document.querySelector('.hero')) {
    document.body.classList.add('has-hero');
    let heroTick = false;
    const updHeroScroll = () => {
      document.body.classList.toggle('past-hero', window.scrollY > 320);
      heroTick = false;
    };
    window.addEventListener('scroll', () => {
      if (!heroTick) {
        heroTick = true;
        requestAnimationFrame(updHeroScroll);
      }
    }, { passive: true });
    updHeroScroll();
  }
  if (!document.getElementById('waFloat')) {
    const wa = document.createElement('a');
    wa.id = 'waFloat';
    wa.href = 'https://wa.me/919962270902?text=' + encodeURIComponent("Hello LVL Gaming Café! I'd like to book a gaming slot.");
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    wa.setAttribute('aria-label', 'Quick book on WhatsApp');
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.23h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.59.82 2.02.89 2.16.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.29.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z"/></svg><span>WHATSAPP</span>';
    document.body.appendChild(wa);
  }

  /* ---------- 8. Subtle scroll-triggered reveals (below-the-fold only) ---------- */
  (function initScrollReveal() {
    const els = [...document.querySelectorAll('.reveal')];
    if (!els.length || reduceMotion.matches || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || 800;
    els.forEach(el => {
      if (el.getBoundingClientRect().top <= vh * 0.94) el.classList.add('is-visible');
    });
    root.classList.add('js-reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    els.forEach(el => { if (!el.classList.contains('is-visible')) io.observe(el); });
  })();
})();
