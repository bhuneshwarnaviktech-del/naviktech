// Shortens long pages: tabs, expandable blocks and "show more" lists.
// Everything stays in the HTML; without JavaScript the full page is shown.
(function () {
  function one(s) { return document.querySelector(s); }
  function all(s) { return [].slice.call(document.querySelectorAll(s)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n;
  }

  function tabs(panels, labels, name, before) {
    if (!panels.length || panels.some(function (p) { return !p; })) return;
    var wrap = el('div', 'cp-tabs'), list = el('div', 'cp-tablist'), buttons = [], current = 0;
    list.setAttribute('role', 'tablist');
    before = before || panels[0];
    before.parentNode.insertBefore(wrap, before);
    wrap.appendChild(list);
    function show(i) {
      current = i;
      panels.forEach(function (p, j) {
        if (j !== i) [].forEach.call(p.querySelectorAll('video'), function (v) { v.pause(); });
      });
      panels.forEach(function (p, j) {
        p.hidden = j !== i;
        buttons[j].setAttribute('aria-selected', j === i ? 'true' : 'false');
        buttons[j].tabIndex = j === i ? 0 : -1;
      });
      var b = buttons[i];
      list.scrollLeft = b.offsetLeft - list.offsetLeft - 16;
    }
    panels.forEach(function (p, i) {
      if (!p.id) p.id = 'cp-' + name + '-' + (i + 1);
      var b = el('button', '', labels[i]);
      b.type = 'button'; b.id = p.id + '-tab';
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p.id);
      b.addEventListener('click', function () { show(i); });
      buttons.push(b); list.appendChild(b);
      p.classList.add('cp-panel'); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
      p.cpShow = function () { show(i); };
      wrap.appendChild(p);
    });
    list.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      show((current + step + panels.length) % panels.length);
      buttons[current].focus();
    });
    show(0);
  }

  // title: a string, or an existing heading that moves into the summary
  function fold(nodes, title) {
    nodes = nodes.filter(Boolean);
    if (!nodes.length || !title) return;
    var d = el('details', 'cp-fold'), s = el('summary');
    var first = typeof title === 'string' ? nodes[0] : title;
    first.parentNode.insertBefore(d, first);
    if (typeof title === 'string') s.textContent = title; else s.appendChild(title);
    d.appendChild(s);
    nodes.forEach(function (n) { d.appendChild(n); });
  }

  function showMore(items, keep) {
    if (items.length <= keep) return;
    var rest = items.slice(keep), b = el('button', 'cp-morebtn', 'Show all ' + items.length + ' questions');
    function open() { rest.forEach(function (n) { n.classList.remove('cp-more'); }); b.remove(); }
    rest.forEach(function (n) { n.classList.add('cp-more'); n.cpShow = open; });
    b.type = 'button'; b.addEventListener('click', open);
    items[0].parentNode.appendChild(b);
  }

  function swipeHint(row) {
    if (row) row.parentNode.insertBefore(el('p', 'cp-hint', 'Swipe to see more →'), row.nextSibling);
  }

  var path = location.pathname;
  if (one('#solutions') && one('#process')) {
    document.body.classList.add('cp-home');
    // Products come first; the other showcase sections share one set of tabs.
    var video = one('#video'), products = one('#products'), first = video || one('#services');
    if (first && products) first.parentNode.insertBefore(products, first);
    var panels = [one('#services'), video, one('#solutions'), one('#about'), one('#process')];
    var labels = ['Services', 'Video', 'AI solutions', 'Why NavikTech', 'How we work'];
    if (!video) { panels.splice(1, 1); labels.splice(1, 1); } // video section is hidden in index.html
    tabs(panels, labels, 'explore', first);
    var faq = one('#faq'), answers = one('#faq .home-faq'), title = one('#faq h2');
    if (answers && title) {
      fold([answers], title);
      faq.cpShow = function () { title.closest('details').open = true; };
    }
    swipeHint(one('.svc-grid'));
    swipeHint(one('.prod-grid'));
  } else if (/vidhora/.test(path)) {
    document.body.classList.add('cp-vidhora');
    var spot = one('main .spot');
    tabs([one('#features'), one('#how'), one('#difference'), spot && spot.closest('section'), one('#firms')],
      ['Features', 'How it works', 'Why Vidhora', 'Documents & reminders', 'Law firms'], 'product', one('#difference'));
    var quote = one('main .quote');
    if (quote) quote.closest('section').classList.add('cp-hide');
    swipeHint(one('#features .cards'));
    swipeHint(one('#how .flow'));
    swipeHint(one('#pricing .pgrid'));
    fold([one('#pricing .calc')], 'Price calculator');
    fold([one('#pricing .addons')], 'Add-ons');
    var h = one('#pricing .cmph');
    if (h) {
      var table = h.nextElementSibling, note = table && table.nextElementSibling;
      fold([table, note], h);
    }
    showMore(all('#faq .faq details'), 5);
  } else if (/saudika/.test(path)) {
    document.body.classList.add('cp-saudika');
    var rows = all('main section.f');
    tabs(rows, rows.map(function (r) { return r.querySelector('h2').textContent; }), 'screen');
    swipeHint(one('#plans'));
    all('main .more > h2').forEach(function (h2) { fold([h2.nextElementSibling], h2); });
  }

  // Links to something inside a closed tab or block open it first.
  function reveal(node) {
    for (var n = node; n && n !== document.body; n = n.parentElement) {
      if (n.cpShow) n.cpShow();
      if (n.tagName === 'DETAILS') n.open = true;
    }
  }
  function target(hash) { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || a.pathname !== location.pathname) return;
    var t = target(a.hash); if (t) reveal(t);
  }, true);
  function fromAddress(how) {
    var t = target(location.hash);
    if (t) { reveal(t); t.scrollIntoView({ behavior: how === 'instant' ? 'instant' : 'auto' }); }
  }
  window.addEventListener('hashchange', function () { fromAddress(); });
  if (location.hash) {
    fromAddress('instant');
    // Jump again once images have loaded, replacing the browser's own scroll to the old position.
    window.addEventListener('load', function () { setTimeout(function () { fromAddress('instant'); }, 60); });
  }
})();
