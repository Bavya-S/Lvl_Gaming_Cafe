// ===================== WHATSAPP BOOKING (booking page + home quick-book) =====================
(function () {
  'use strict';
  const WA_NUMBER = '919962270902';

  // Returns the 10-digit Indian mobile, or null. Accepts +91 / 91 / 0 prefixes, spaces and dashes.
  function normalisePhone(raw) {
    let d = String(raw).replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : null;
  }
  const CONSOLE_MAP = {
    'ps4': 'PS4 – 55" 4K TV',
    'ps5-55': 'PS5 – 55" 4K Neo QLED',
    'ps5-65': 'PS5 – 65" 4K QLED',
    'ps5-pro': 'PS5 Pro – 65" 4K QLED'
  };

  const params = new URLSearchParams(window.location.search);
  const preConsole = CONSOLE_MAP[params.get('console')] || params.get('console') || '';
  const prePlayers = params.get('players') || '';
  const preGame = params.get('game') || '';
  const preInquiry = params.get('inquiry') || '';

  // Same message wording as before; every part is URL-encoded so & # + and emoji survive.
  window.buildBookingUrl = function (v) {
    const extraLines = [];
    if (prePlayers) extraLines.push(`Players: ${prePlayers}`);
    if (preGame) extraLines.push(`Game Interest: ${preGame}`);
    if (preInquiry === 'tournament') extraLines.push('Inquiry Type: Group Session / Custom Tournament');
    else if (preInquiry === 'driving-sim') extraLines.push('Inquiry Type: Driving Simulation Launch Updates / Early Access');
    const extraBlock = extraLines.length ? '\n' + extraLines.join('\n') : '';
    const msg = `Hello LVL Gaming Café! I'd like to book a slot.\n\nName: ${v.name || '(not provided)'}\nPhone: ${v.phone}\nConsole: ${v.console_ || 'Not specified'}\nPreferred Time: ${v.time || 'Flexible'}${extraBlock}\n\nPlease confirm availability. Thank you!`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  document.querySelectorAll('form[data-booking-form]').forEach(form => {
    const f = n => form.elements[n];
    const err = form.querySelector('.form-error');
    const ok = form.querySelector('.form-status');
    const phoneEl = f('phone');
    const consoleEl = f('console');
    const timeEl = f('time');

    if (consoleEl && preConsole) {
      const match = [...consoleEl.options].find(o => o.value === preConsole);
      if (match) consoleEl.value = preConsole;
    }
    if (timeEl && preInquiry === 'tournament' && !timeEl.value) {
      timeEl.placeholder = 'e.g., Saturday 6 PM · Group / Tournament';
    } else if (timeEl && preInquiry === 'driving-sim' && !timeEl.value) {
      timeEl.placeholder = 'e.g., Notify me when Driving Simulation opens';
    }

    const fail = msg => { ok.hidden = true; err.textContent = msg; err.hidden = false; phoneEl.setAttribute('aria-invalid', 'true'); phoneEl.focus(); };
    const clear = () => { err.hidden = true; phoneEl.removeAttribute('aria-invalid'); };

    form.addEventListener('submit', e => {
      e.preventDefault();
      const raw = phoneEl.value.trim();
      if (!raw) return fail('Please enter your phone number.');
      const num = normalisePhone(raw);
      if (!num) return fail('Enter a valid 10-digit mobile number (for example 98765 43210).');
      clear();
      const url = window.buildBookingUrl({ name: f('name').value.trim(), phone: '+91 ' + num.slice(0, 5) + ' ' + num.slice(5), console_: f('console').value, time: f('time').value.trim() });
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      // honest feedback: we opened WhatsApp, we have not booked anything
      ok.textContent = 'WhatsApp opened with your request. Send the message to complete it. Your slot is confirmed only when the café replies.';
      ok.hidden = false;
    });
    phoneEl.addEventListener('input', clear);
  });
})();
