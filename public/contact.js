// Contact icon and "Get in touch" pop-up, shared by every page.
// It sits above the WhatsApp button, which is a plain link in each page.
(function () {
  // Enquiries are sent through Formspree. If sending fails, the visitor is offered WhatsApp.
  var FORM_ENDPOINT = 'https://formspree.io/f/xaeogqbl';
  var WHATSAPP = '918987612158';
  var EMAIL = 'mail@naviktech.co.in';
  var NEEDS = ['Vidhora demo (for Advocates)', 'Saudika demo (for Distributors)', 'Custom software / services', 'Other'];

  var whatsapp = document.getElementById('wa-float');
  if (!whatsapp || !window.HTMLDialogElement) return;

  var path = location.pathname;
  var accent = /vidhora/.test(path) ? ['#157A5A', '#0f4f3b'] : /saudika/.test(path) ? ['#c2410c', '#101c46'] : ['#0f1f4b', '#1e5fb5'];
  var pageNeed = /vidhora/.test(path) ? NEEDS[0] : /saudika/.test(path) ? NEEDS[1] : '';

  var css = [
    '.ct-fab{position:fixed;right:16px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:150;display:flex;align-items:center;justify-content:center;width:56px;height:56px;margin:0;padding:0;border:0;border-radius:50%;background:var(--ct);color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}',
    '.ct-fab:hover{filter:brightness(1.15)}',
    '.ct-fab:focus-visible{outline:3px solid #1e5fb5;outline-offset:3px}',
    '@media (max-width:760px){body footer{padding-bottom:156px!important}}',
    '@media print{.ct-fab{display:none}}',
    '.ct{--ct-line:#d3dbe6;width:min(860px,calc(100vw - 24px));max-width:none;margin:auto;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);padding:0;border:0;border-radius:18px;background:#fff;color:#1c2540;overflow:auto;box-shadow:0 24px 70px rgba(0,0,0,.35);font:400 15px/1.5 "DM Sans",Inter,system-ui,sans-serif;text-align:left}',
    '.ct::backdrop{background:rgba(8,14,34,.62)}',
    'html.ct-open{overflow:hidden}',
    '.ct *{box-sizing:border-box}',
    '.ct-grid{display:grid;grid-template-columns:5fr 6fr}',
    '.ct-side{margin:14px 0 14px 14px;border-radius:12px;background:linear-gradient(150deg,var(--ct),var(--ct2));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:32px 24px;text-align:center}',
    '.ct-side svg{width:100%;max-width:260px;height:auto}',
    '.ct-side p{margin:0;padding:0;color:#fff;max-width:none}',
    '.ct-side .ct-big{font-size:32px;font-weight:700;line-height:1.2}',
    '.ct-side .ct-sub{font-size:16px;margin-top:8px;opacity:.9}',
    '.ct-main{padding:40px 40px 28px}',
    '.ct h2{margin:0 0 20px;padding:0;font-size:24px;line-height:1.3;color:#0f1f4b;text-align:left;font-family:inherit;letter-spacing:0}',
    '.ct form{display:grid;gap:12px;margin:0}',
    '.ct input,.ct select{width:100%;height:50px;margin:0;padding:0 14px;font-family:inherit;font-size:16px;color:#1c2540;background:#fff;border:1.5px solid var(--ct-line);border-radius:8px}',
    '.ct select:invalid{color:#6b7590}',
    '.ct input:focus,.ct select:focus,.ct a:focus-visible,.ct button:focus-visible{outline:3px solid rgba(30,95,181,.5);outline-offset:1px}',
    '.ct .ct-hp{position:absolute;left:-9999px}',
    '.ct .ct-send{height:52px;border:0;border-radius:8px;background:var(--ct);color:#fff;font-family:inherit;font-size:17px;font-weight:600;cursor:pointer}',
    '.ct .ct-send:disabled{opacity:.6;cursor:wait}',
    '.ct p{margin:0;padding:0;max-width:none}',
    '.ct .ct-status{margin-top:10px;font-weight:600;text-align:center}',
    '.ct .ct-status:empty{display:none}',
    '.ct .ct-note{margin-top:8px;font-size:13px;color:#5a6585;text-align:center}',
    '.ct .ct-note a{color:inherit;text-decoration:underline}',
    '.ct-or{display:flex;align-items:center;gap:12px;margin:18px 0;color:#5a6585}',
    '.ct-or::before,.ct-or::after{content:"";flex:1;height:1px;background:var(--ct-line)}',
    '.ct-or span{width:36px;height:36px;border:1px solid var(--ct-line);border-radius:50%;display:grid;place-items:center;font-size:14px}',
    '.ct-alt{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.ct .ct-alt a{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border:1.5px solid;border-radius:8px;font-weight:600;font-size:15px;text-decoration:none}',
    '.ct .ct-alt .ct-wa{color:#157A5A}',
    '.ct .ct-alt .ct-mail{color:#1e5fb5}',
    '.ct .ct-x{position:absolute;top:10px;right:12px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#6b7280;font:400 30px/1 system-ui,sans-serif;cursor:pointer}',
    '.ct .ct-x:hover{background:#eef1f6;color:#111}',
    '@media (max-width:720px){.ct-grid{grid-template-columns:1fr}.ct-side{margin:0;border-radius:0;padding:18px 52px;gap:0}.ct-side svg{display:none}.ct-side .ct-big{font-size:21px}.ct-side .ct-sub{font-size:14px;margin-top:2px}.ct-main{padding:18px 18px 20px}.ct h2{font-size:20px;margin-bottom:12px}.ct input,.ct select{height:46px}.ct-or{margin:12px 0}.ct .ct-x{color:#fff;top:8px;right:8px}.ct .ct-x:hover{background:rgba(255,255,255,.18);color:#fff}}'
  ].join('');

  var chatIcon = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" stroke-width="2.6"/></svg>';
  // Original artwork: a light bulb between two speech bubbles.
  var art = '<svg viewBox="0 0 260 190" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="130" cy="88" r="70" fill="#fff" fill-opacity=".08" stroke="none"/>' +
    '<path d="M130 42a34 34 0 0 0-20 61.5c4 3 6 7 6 11.500h28c0-4.500 2-8.500 6-11.500A34 34 0 0 0 130 42z" fill="#f6b84b" stroke="#f6b84b"/>' +
    '<path d="M118 126h24M121 136h18M122 88l8 9 8-9M130 97v18" />' +
    '<path d="M130 14v12M78 36l9 9M182 36l-9 9M62 88h14M184 88h14"/>' +
    '<path d="M14 128h62v34H40l-14 12v-12H14z" fill="#fff" fill-opacity=".14"/><path d="M28 145h.01M45 145h.01M62 145h.01" stroke-width="6"/>' +
    '<path d="M246 118h-58v32h34l13 12v-12h11z" fill="#fff" fill-opacity=".14"/><path d="M202 130h30M202 139h20"/></svg>';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var dlg = document.createElement('dialog');
  dlg.className = 'ct';
  dlg.setAttribute('aria-labelledby', 'ct-title');
  dlg.innerHTML =
    '<div class="ct-grid">' +
      '<div class="ct-side">' + art + '<div><p class="ct-big">Your Navik in tech</p><p class="ct-sub">From first idea to working software, we help you steer.</p></div></div>' +
      '<div class="ct-main">' +
        '<h2 id="ct-title" tabindex="-1">Get in touch</h2>' +
        '<form id="lead-form" method="post" action="' + FORM_ENDPOINT + '">' +
          '<input id="lf-name" name="name" type="text" placeholder="Name *" aria-label="Full Name" autocomplete="name" maxlength="80" required>' +
          '<input id="lf-phone" name="phone" type="tel" inputmode="tel" placeholder="Phone number *" aria-label="Phone Number" autocomplete="tel" maxlength="18" pattern="\\+?[0-9][0-9 \\-]{8,16}[0-9]" title="Enter at least 10 digits" required>' +
          '<input id="lf-email" name="email" type="email" placeholder="Email (optional)" aria-label="Email (optional)" autocomplete="email" maxlength="120">' +
          '<select id="lf-need" name="need" aria-label="What do you need?" required><option value="" selected disabled>What do you need? *</option></select>' +
          '<input class="ct-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<button type="submit" id="lf-send" class="ct-send">Request call back</button>' +
        '</form>' +
        '<p class="ct-status" id="lf-status" role="status" aria-live="polite"></p>' +
        '<p class="ct-note">We respond within 24 hours.</p>' +
        '<p class="ct-note">By sending this form you agree to our <a href="/legal/privacy.html">Privacy Policy</a>.</p>' +
        '<div class="ct-or"><span>or</span></div>' +
        '<div class="ct-alt">' +
          '<a class="ct-wa" target="_blank" rel="noopener">' + 'WhatsApp</a>' +
          '<a class="ct-mail" href="mailto:' + EMAIL + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg>Email</a>' +
        '</div>' +
        '<p class="ct-note">Call <a href="tel:+918987612158">+91 89876 12158</a> · Mon–Sat, 9am–7pm IST</p>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="ct-x" aria-label="Close">×</button>';
  dlg.style.setProperty('--ct', accent[0]);
  dlg.style.setProperty('--ct2', accent[1]);
  document.body.appendChild(dlg);

  var form = dlg.querySelector('form'), btn = dlg.querySelector('.ct-send'), box = dlg.querySelector('.ct-status');
  var need = form.elements.need;
  NEEDS.forEach(function (n) { need.appendChild(new Option(n, n)); });
  var waButton = dlg.querySelector('.ct-wa'), logo = whatsapp.querySelector('svg');
  waButton.href = whatsapp.href;
  if (logo) {
    var small = logo.cloneNode(true);
    small.setAttribute('width', '20'); small.setAttribute('height', '20');
    waButton.insertBefore(small, waButton.firstChild);
  }

  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'ct-fab';
  fab.innerHTML = chatIcon;
  fab.title = 'Contact us';
  fab.setAttribute('aria-label', 'Contact us');
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.style.setProperty('--ct', accent[0]);
  whatsapp.parentNode.insertBefore(fab, whatsapp);
  fab.addEventListener('click', function () { open(''); });

  function open(choice) {
    if (!btn.disabled) { box.textContent = ''; }
    if (choice || (pageNeed && !need.value)) need.value = choice || pageNeed;
    if (dlg.open) return;
    dlg.showModal();
    document.documentElement.classList.add('ct-open');
    dlg.scrollTop = 0;
    // On phones, do not raise the keyboard until the visitor taps a field.
    (window.matchMedia('(pointer: fine)').matches ? form.elements.name : dlg.querySelector('h2')).focus();
  }
  dlg.addEventListener('close', function () { document.documentElement.classList.remove('ct-open'); });
  dlg.querySelector('.ct-x').addEventListener('click', function () { dlg.close(); });
  // A click on the dimmed background closes the pop-up.
  var pressed = null;
  dlg.addEventListener('mousedown', function (e) { pressed = e.target; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg && pressed === dlg) dlg.close(); });

  function isContact(hash) { return hash === '#contact' || hash === '#enquiry'; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || dlg.contains(a)) return;
    var demo = a.hasAttribute('data-demo');
    if (!demo && !(isContact(a.hash) && a.pathname === location.pathname)) return;
    e.preventDefault();
    open(demo ? pageNeed : a.closest('#services, .foot-col') ? NEEDS[2] : '');
  });
  // Links from other pages, such as /#contact, open the pop-up on arrival.
  function fromAddress() { if (isContact(location.hash)) open(''); }
  window.addEventListener('hashchange', fromAddress);
  fromAddress();

  function val(n) { return form.elements[n].value.trim(); }
  function waUrl() {
    var lines = ['Hi NavikTech, I have an enquiry.', 'Name: ' + val('name'), 'Phone: ' + val('phone')];
    if (val('email')) lines.push('Email: ' + val('email'));
    lines.push('Need: ' + val('need'));
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
  }
  function say(text, url) {
    box.textContent = text;
    if (url) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.style.textDecoration = 'underline'; a.textContent = 'Open WhatsApp';
      box.appendChild(document.createTextNode(' ')); box.appendChild(a);
    }
    box.scrollIntoView({ block: 'nearest' });
  }
  form.elements.name.addEventListener('input', function () {
    this.setCustomValidity(this.value && !this.value.trim() ? 'Enter your name' : '');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (val('_gotcha')) return;
    var url = waUrl();
    btn.disabled = true; say('Sending…');
    fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Thank you. Your enquiry has been sent.'); })
      .catch(function () { say('Could not send the form. Please send it on WhatsApp instead.', url); })
      .then(function () { btn.disabled = false; });
  });
})();
