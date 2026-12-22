/* Grovix Ventures — site behaviour. No dependencies. */
(function () {
  'use strict';
  var CONTACT_EMAIL = 'ebooks.grovix@gmail.com'; // enquiries are delivered here (same inbox as the previous site)
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---------- nav ---------- */
  var nav = $('.nav');
  var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 12); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var menuBtn = $('.menu-btn');
  var setMenu = function (open) {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  $$('.mobile-menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- reveal on scroll ---------- */
  var rv = $$('.rv, .rv-line, .principle');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------- signature visual: strata assembling into a form ---------- */
  function strata(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var small = window.innerWidth < 900;
    var N = small ? 26 : 40, P = 44, TAU = Math.PI * 2;
    var unit = [];
    for (var j = 0; j < P; j++) {             // squircle outline (superellipse, n = 4)
      var a = (j / P) * TAU, c = Math.cos(a), s = Math.sin(a);
      unit.push([Math.sign(c) * Math.sqrt(Math.abs(c)), Math.sign(s) * Math.sqrt(Math.abs(s))]);
    }
    var w = 0, h = 0, dpr = 1, px = 0, py = 0, tx = 0, ty = 0, running = false, visible = true, t0 = performance.now(), raf = 0;
    function size() {
      var r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var ease = function (x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return 1 - Math.pow(1 - x, 4); };
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      var S = Math.min(w * 0.33, h * 0.36), H = S * 2.25;
      var cx = w * 0.54, cy = h * 0.5;
      var tilt = 0.5 + py * 0.12, ct = Math.cos(tilt), st = Math.sin(tilt);
      var roll = -0.2 + px * 0.05, cr = Math.cos(roll), sr = Math.sin(roll);
      var twist = 1.7 + 0.9 * Math.sin(t * 0.19) + px * 0.5;
      var D = S * 7;
      var scan = ((t * 0.16) % 1.35) - 0.15;
      var spine = [];
      for (var i = 0; i < N; i++) {
        var u = i / (N - 1);
        var e = ease((t - (N - 1 - i) * 0.03 - 0.1) / 1.5);         // assembly: plates settle from above, top last
        if (e <= 0) continue;
        var prof = 0.42 + 0.58 * Math.pow(Math.sin(Math.PI * (0.08 + u * 0.84)), 0.7) * (0.84 + 0.16 * Math.sin(u * 7 - t * 0.55));
        var sc = S * prof * (0.55 + 0.45 * e);
        var phi = t * 0.1 + u * twist + (1 - e) * 1.4;
        var cp = Math.cos(phi), sp = Math.sin(phi);
        var y3 = (0.5 - u) * H - (1 - e) * S * 0.9;
        var pts = [], inner = [];
        for (var k = 0; k < P; k++) {
          var ux = unit[k][0], uz = unit[k][1];
          for (var pass = 0; pass < 2; pass++) {
            var m = pass ? 0.6 : 1;
            var x = (ux * cp - uz * sp) * sc * m, z = (ux * sp + uz * cp) * sc * m;
            var y = y3 * ct - z * st, zz = y3 * st + z * ct;
            var f = D / (D + zz);
            var X = x * f, Y = y * f;
            (pass ? inner : pts).push(cx + X * cr - Y * sr, cy + X * sr + Y * cr);
          }
        }
        var lum = 0.5 + 0.5 * Math.cos(phi * 2 + 0.7);
        var near = Math.max(0, 1 - Math.abs(u - scan) * 9);
        ctx.beginPath();
        ctx.moveTo(pts[0], pts[1]); for (k = 2; k < pts.length; k += 2) ctx.lineTo(pts[k], pts[k + 1]); ctx.closePath();
        ctx.moveTo(inner[0], inner[1]); for (k = 2; k < inner.length; k += 2) ctx.lineTo(inner[k], inner[k + 1]); ctx.closePath();
        var g = Math.round(14 + lum * 16);
        ctx.fillStyle = 'rgba(' + g + ',' + (g + 1) + ',' + (g + 6) + ',' + (0.9 * e) + ')';
        ctx.fill('evenodd');
        if (near > 0.02) {
          ctx.shadowColor = 'rgba(128,102,255,' + near + ')'; ctx.shadowBlur = 22;
          ctx.strokeStyle = 'rgba(' + Math.round(245 - 80 * near) + ',' + Math.round(245 - 120 * near) + ',255,' + (0.35 + 0.65 * near) * e + ')';
          ctx.lineWidth = 1 + near * 0.8;
        } else {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(245,245,247,' + (0.1 + 0.22 * lum + 0.12 * u) * e + ')';
          ctx.lineWidth = 1;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
        var ci = Math.round(P / 8) * 2;                                   // one corner of each plate, joined into a spine
        spine.push(pts[ci], pts[ci + 1], e, near);
      }
      if (spine.length > 8) {
        ctx.beginPath(); ctx.moveTo(spine[0], spine[1]);
        for (i = 4; i < spine.length; i += 4) ctx.lineTo(spine[i], spine[i + 1]);
        ctx.strokeStyle = 'rgba(128,102,255,.5)'; ctx.lineWidth = 1; ctx.stroke();
        for (i = 0; i < spine.length; i += 4) {
          ctx.beginPath(); ctx.arc(spine[i], spine[i + 1], 1.4 + spine[i + 3] * 2.2, 0, TAU);
          ctx.fillStyle = spine[i + 3] > 0.05 ? 'rgba(255,255,255,' + spine[i + 2] + ')' : 'rgba(169,155,255,' + 0.85 * spine[i + 2] + ')';
          ctx.fill();
        }
      }
    }
    function frame(now) {
      if (!running) return;
      draw((now - t0) / 1000);
      raf = requestAnimationFrame(frame);
    }
    function start() { if (running || reduce || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size();
    canvas.classList.add('is-on');
    if (reduce) { draw(9); } else {
      window.addEventListener('pointermove', function (e) { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1; }, { passive: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(canvas);
      document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      start();
    }
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { size(); if (reduce) draw(9); }, 120); });
  }
  var hc = $('[data-strata]'); if (hc) strata(hc);

  /* ---------- Cinemity screen explorer ---------- */
  $$('[data-explorer]').forEach(function (root) {
    var tabs = $$('[role=tab]', root), figs = $$('figure', root), bar = $('[data-shot-name]', root), tl = $('.tabs', root);
    var i = 0, timer = 0, auto = !reduce, DUR = 7000;
    function show(n, user) {
      i = (n + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      figs.forEach(function (f, k) { f.classList.toggle('on', k === i); });
      if (bar) bar.textContent = tabs[i].dataset.name;
      if (user) { auto = false; tl.classList.add('paused'); clearTimeout(timer); }
      else if (auto) { clearTimeout(timer); timer = setTimeout(function () { show(i + 1); }, DUR); }
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k, true); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(i + (e.key === 'ArrowRight' ? 1 : -1), true); tabs[i].focus(); }
      });
    });
    tl.style.setProperty('--dur', DUR + 'ms');
    if (!auto) tl.classList.add('paused');
    if ('IntersectionObserver' in window && auto) {
      new IntersectionObserver(function (es) { if (!auto) return; if (es[0].isIntersecting) show(i); else clearTimeout(timer); }, { threshold: 0.35 }).observe(root);
    } else show(0, !auto);
  });

  /* ---------- workflow diagram ---------- */
  $$('[data-flow]').forEach(function (root) {
    var steps = $$('.flow-step', root), panes = $$('.flow-pane', root), track = $('.flow-track', root);
    var i = 0, timer = 0, auto = !reduce;
    function go(n, user) {
      i = (n + steps.length) % steps.length;
      steps.forEach(function (s, k) { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); s.setAttribute('aria-selected', String(k === i)); s.tabIndex = k === i ? 0 : -1; });
      panes.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      track.style.setProperty('--p', String(i / (steps.length - 1)));
      if (user) { auto = false; clearTimeout(timer); if (steps[i].scrollIntoView && track.scrollWidth > track.clientWidth) track.scrollTo({ left: steps[i].offsetLeft - 40, behavior: 'smooth' }); }
      else if (auto) { clearTimeout(timer); timer = setTimeout(function () { go(i + 1); }, 4800); }
    }
    steps.forEach(function (s, k) {
      s.addEventListener('click', function () { go(k, true); });
      s.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(i + (e.key === 'ArrowRight' ? 1 : -1), true); steps[i].focus(); }
      });
    });
    go(0, !auto);
    if ('IntersectionObserver' in window && auto) {
      new IntersectionObserver(function (es) { if (!auto) return; if (es[0].isIntersecting) go(i); else clearTimeout(timer); }, { threshold: 0.4 }).observe(root);
    }
  });

  /* ---------- contact form ---------- */
  var form = $('#contactForm');
  if (form) {
    var note = $('#formNote'), btn = $('#submitBtn'), sel = form.elements.interest;
    var want = new URLSearchParams(location.search).get('interest');
    function pick(v) {
      if (!v) return;
      $$('option', sel).forEach(function (o) { if (o.dataset.key === v) sel.value = o.value; });
      $$('.routes a').forEach(function (a) { a.classList.toggle('on', a.dataset.interest === v); });
    }
    pick(want);
    $$('.routes a[data-interest]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (a.getAttribute('href').charAt(0) !== '#') return;
        e.preventDefault(); pick(a.dataset.interest); form.elements.name.focus({ preventScroll: true });
        form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements._honey.value) return;
      var ok = true;
      $$('[required]', form).forEach(function (f) {
        var good = f.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim()) : f.value.trim().length > 1;
        f.classList.toggle('invalid', !good); f.setAttribute('aria-invalid', String(!good)); if (!good) ok = false;
      });
      if (!ok) { note.textContent = 'Please complete the highlighted fields.'; note.className = 'form-note err'; return; }
      var d = new FormData(form);
      var payload = {
        name: d.get('name'), email: d.get('email'), company: d.get('company') || '-', enquiry: d.get('interest'), message: d.get('message'),
        page: location.href, _subject: 'Grovix enquiry: ' + d.get('interest') + ' - ' + d.get('name'), _replyto: d.get('email'), _template: 'table', _captcha: 'false'
      };
      btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
      fetch('https://formsubmit.co/ajax/' + CONTACT_EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(); }); })
        .then(function () {
          form.reset(); btn.firstChild.textContent = 'Sent ';
          note.textContent = 'Thank you. Your enquiry has reached us and we will reply by email.'; note.className = 'form-note ok';
        })
        .catch(function () {
          btn.disabled = false; btn.firstChild.textContent = 'Send enquiry ';
          var body = 'Name: ' + payload.name + '\nCompany: ' + payload.company + '\nEnquiry: ' + payload.enquiry + '\n\n' + payload.message;
          note.innerHTML = 'We could not send this from the page. <a href="mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(payload._subject) + '&body=' + encodeURIComponent(body) + '">Send it by email instead</a>.';
          note.className = 'form-note err';
        });
    });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
