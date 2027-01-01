/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.2 Monotonia, limitatezza, funzioni pari e dispari
 */
(function () {
  'use strict';

  var esc = function (s) {
    return window.LezioniUI ? window.LezioniUI.esc(s) : String(s);
  };

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 2;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  function fmtTex(num, d) {
    return fmtIt(num, d).replace('−', '-').replace(',', '{,}');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Quattro tipi di monotonia
     ------------------------------------------------------------- */
  function initMonoCards() {
    var wrap = document.getElementById('mono-cards');
    if (!wrap) return;
    var xM = function (x) { return 20 + ((x + 1.9) / 3.8) * 160; };
    var yM = function (y) { return 102 - ((y + 1.7) / 3.5) * 86; };
    var axes = '<line x1="16" y1="' + yM(0) + '" x2="184" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1"/>' +
      '<line x1="' + xM(0) + '" y1="14" x2="' + xM(0) + '" y2="106" stroke="var(--border-bright)" stroke-width="1"/>';

    function cubicPts(sign) {
      var pts = [];
      for (var i = 0; i <= 40; i++) {
        var x = -1.16 + (2.32 * i) / 40;
        var y = sign * x * x * x;
        pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      return pts.join(' ');
    }

    var cards = [
      {
        title: 'Non decrescente', cond: '$f(x_1) \\le f(x_2)$', chip: 'piatti sì', cls: '',
        path: '<polyline points="' + xM(-1.7) + ',' + yM(-1.4) + ' ' + xM(-0.6) + ',' + yM(0.1) + ' ' + xM(0.7) + ',' + yM(0.1) + ' ' + xM(1.7) + ',' + yM(1.4) + '" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>'
      },
      {
        title: 'Strett. crescente', cond: '$f(x_1) &lt; f(x_2)$', chip: 'iniettiva', cls: 'ok',
        path: '<polyline points="' + cubicPts(1) + '" fill="none" stroke="var(--ok)" stroke-width="2.6" stroke-linejoin="round"/>'
      },
      {
        title: 'Non crescente', cond: '$f(x_1) \\ge f(x_2)$', chip: 'piatti sì', cls: '',
        path: '<polyline points="' + xM(-1.7) + ',' + yM(1.4) + ' ' + xM(-0.6) + ',' + yM(-0.1) + ' ' + xM(0.7) + ',' + yM(-0.1) + ' ' + xM(1.7) + ',' + yM(-1.4) + '" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>'
      },
      {
        title: 'Strett. decrescente', cond: '$f(x_1) &gt; f(x_2)$', chip: 'iniettiva', cls: 'ok',
        path: '<line x1="' + xM(-1.5) + '" y1="' + yM(1.5) + '" x2="' + xM(1.5) + '" y2="' + yM(-1.5) + '" stroke="var(--ok)" stroke-width="2.6"/>'
      }
    ];

    wrap.innerHTML = cards.map(function (c) {
      return '<div class="mono-card">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:4px;"><strong>' + esc(c.title) + '</strong><span class="chip ' + c.cls + '">' + esc(c.chip) + '</span></div>' +
        '<svg viewBox="0 0 200 116" aria-hidden="true">' + axes + c.path + '</svg>' +
        '<div class="m-cond">' + c.cond + '</div></div>';
    }).join('');
    renderMath(wrap);
  }

  /* -------------------------------------------------------------
     Fig. 2 — Monotonia di f(x) = x^2 per intervallo
     ------------------------------------------------------------- */
  function initSquareMonotonia() {
    var wrap = document.getElementById('sq-domain');
    var svgEl = document.getElementById('sq-svg');
    var verdictEl = document.getElementById('sq-verdict');
    if (!wrap || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xM = function (x) { return 80 + ((x + 3.2) / 6.4) * 720; };
      var yM = function (y) { return 182 - ((y + 0.6) / 10.2) * 160; };
      var g = '<line x1="64" y1="' + yM(0) + '" x2="816" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="188" stroke="var(--border-bright)" stroke-width="1.3"/>';

      var ptsL = [], ptsR = [];
      for (var i = 0; i <= 40; i++) {
        var xl = -3 + (3 * i) / 40;
        var xr = (3 * i) / 40;
        ptsL.push(xM(xl).toFixed(1) + ',' + yM(xl * xl).toFixed(1));
        ptsR.push(xM(xr).toFixed(1) + ',' + yM(xr * xr).toFixed(1));
      }

      var colL = mode === 'pos' ? 'var(--border-bright)' : (mode === 'neg' ? 'var(--warn)' : 'var(--accent)');
      var colR = mode === 'neg' ? 'var(--border-bright)' : (mode === 'pos' ? 'var(--ok)' : 'var(--accent)');
      var opL = mode === 'pos' ? '0.35' : '1';
      var opR = mode === 'neg' ? '0.35' : '1';

      g += '<polyline points="' + ptsL.join(' ') + '" fill="none" stroke="' + colL + '" stroke-width="3" opacity="' + opL + '"/>';
      g += '<polyline points="' + ptsR.join(' ') + '" fill="none" stroke="' + colR + '" stroke-width="3" opacity="' + opR + '"/>';

      [-3, -2, -1, 0, 1, 2, 3].forEach(function (t) {
        var active = mode === 'all' || (mode === 'neg' && t <= 0) || (mode === 'pos' && t >= 0);
        g += '<circle cx="' + xM(t) + '" cy="' + yM(t * t) + '" r="4.5" fill="' + (active ? (t < 0 ? colL : colR) : 'var(--border-bright)') + '" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t muted-t" x="' + xM(t) + '" y="' + (yM(0) + 16) + '" text-anchor="middle" font-size="10">' + String(t).replace('-', '−') + '</text>';
      });

      if (mode !== 'pos') {
        g += '<text class="mono-t halo" x="' + xM(-2) + '" y="' + yM(6.8) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:' + colL + '">↘ decrescente</text>';
      }
      if (mode !== 'neg') {
        g += '<text class="mono-t halo" x="' + xM(2) + '" y="' + yM(6.8) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:' + colR + '">↗ crescente</text>';
      }
      svgEl.innerHTML = g;

      if (mode === 'all') {
        verdictEl.innerHTML = '<span>Su tutto $\\mathbb{R}$, $f(x) = x^2$ scende e poi sale.</span><span class="chip risk">Non monotona</span>';
      } else if (mode === 'neg') {
        verdictEl.innerHTML = '<span>Su $(-\\infty, 0]$ vale $x_1 &lt; x_2 \\Rightarrow x_1^2 &gt; x_2^2$.</span><span class="chip warn">Strett. decrescente (iniettiva)</span>';
      } else {
        verdictEl.innerHTML = '<span>Su $[0, +\\infty)$ vale $x_1 &lt; x_2 \\Rightarrow x_1^2 &lt; x_2^2$.</span><span class="chip ok">Strett. crescente (iniettiva)</span>';
      }
      renderMath(verdictEl);
    }

    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sd]');
      if (!b) return;
      wrap.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-sd'));
    });
    draw('all');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Fascia [-M, M] su sin(x)
     ------------------------------------------------------------- */
  function initSinBand() {
    var slider = document.getElementById('sin-m');
    var valEl = document.getElementById('sin-m-val');
    var presets = document.getElementById('sin-presets');
    var svgEl = document.getElementById('sin-svg');
    var verdictEl = document.getElementById('sin-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    function draw() {
      var M = parseFloat(slider.value);
      valEl.textContent = fmtIt(M, 1);
      var ok = M >= 1 - 1e-6;

      var xM = function (x) { return 48 + ((x + 6.4) / 12.8) * 784; };
      var yM = function (y) { return 174 - ((y + 1.8) / 3.6) * 150; };

      var g = '<rect x="48" y="' + yM(M) + '" width="784" height="' + (yM(-M) - yM(M)) + '" fill="' + (ok ? 'var(--ok-dim)' : 'var(--risk-dim)') + '" opacity="0.65"/>';
      g += '<line x1="44" y1="' + yM(M) + '" x2="836" y2="' + yM(M) + '" stroke="' + (ok ? 'var(--ok)' : 'var(--risk)') + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
      g += '<line x1="44" y1="' + yM(-M) + '" x2="836" y2="' + yM(-M) + '" stroke="' + (ok ? 'var(--ok)' : 'var(--risk)') + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
      g += '<text class="mono-t halo" x="832" y="' + (yM(M) - 5) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:' + (ok ? 'var(--ok)' : 'var(--risk)') + '">y = ' + fmtIt(M, 1) + '</text>';
      g += '<text class="mono-t halo" x="832" y="' + (yM(-M) + 13) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:' + (ok ? 'var(--ok)' : 'var(--risk)') + '">y = −' + fmtIt(M, 1) + '</text>';

      g += '<line x1="44" y1="' + yM(0) + '" x2="836" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="182" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var pts = [];
      for (var i = 0; i <= 160; i++) {
        var xv = -6.283 + (12.566 * i) / 160;
        pts.push(xM(xv).toFixed(1) + ',' + yM(Math.sin(xv)).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>';

      if (!ok) {
        [-4.712, 1.571].forEach(function (xp) {
          g += '<circle cx="' + xM(xp) + '" cy="' + yM(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
        });
        [-1.571, 4.712].forEach(function (xp) {
          g += '<circle cx="' + xM(xp) + '" cy="' + yM(-1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
        });
      }
      svgEl.innerHTML = g;

      verdictEl.innerHTML = ok
        ? '<span>Per ogni $x \\in \\mathbb{R}$, $|\\sin x| \\le 1 \\le ' + fmtTex(M, 1) + '$: la curva resta interamente nella fascia.</span><span class="chip ok">Fascia valida</span>'
        : '<span>Con $M = ' + fmtTex(M, 1) + ' &lt; 1$, i picchi $\\pm 1$ escono fuori dalla fascia!</span><span class="chip risk">M troppo piccolo</span>';
      renderMath(verdictEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-m')) - M) < 1e-6);
        });
      }
    }

    slider.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m]');
        if (!b) return;
        slider.value = b.getAttribute('data-m');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 4 — 1/(1-x^2) su (-1, 1)
     ------------------------------------------------------------- */
  function initPoleLab() {
    var chips = document.getElementById('pole-chips');
    var svgEl = document.getElementById('pole-svg');
    var verdictEl = document.getElementById('pole-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var curX = 0.9;
    function draw() {
      var xM = function (x) { return 80 + ((x + 1.4) / 2.8) * 720; };
      var yM = function (y) { return 182 - ((y + 0.4) / 6.6) * 164; };

      var g = '<rect x="' + xM(-1) + '" y="16" width="' + (xM(1) - xM(-1)) + '" height="168" fill="var(--accent-dim)" opacity="0.45"/>';
      g += '<line x1="' + xM(-1) + '" y1="14" x2="' + xM(-1) + '" y2="188" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="5 3"/>';
      g += '<line x1="' + xM(1) + '" y1="14" x2="' + xM(1) + '" y2="188" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t risk-t" x="' + (xM(-1) - 8) + '" y="30" text-anchor="end" font-size="10.5" font-weight="600">x = −1</text>';
      g += '<text class="mono-t risk-t" x="' + (xM(1) + 8) + '" y="30" text-anchor="start" font-size="10.5" font-weight="600">x = +1</text>';

      g += '<line x1="64" y1="' + yM(0) + '" x2="816" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0) + '" y1="14" x2="' + xM(0) + '" y2="188" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var xv = -0.91 + (1.82 * i) / 120;
        var yv = 1 / (1 - xv * xv);
        if (yv <= 6.2) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';

      var val = 1 / (1 - curX * curX);
      var clampedY = Math.min(5.9, val);
      g += '<circle cx="' + xM(curX) + '" cy="' + yM(clampedY) + '" r="6" fill="' + (val > 6 ? 'var(--risk)' : 'var(--ok)') + '" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t halo" x="' + (xM(curX) + (curX > 0.7 ? -10 : 0)) + '" y="' + (yM(clampedY) - 10) + '" text-anchor="' + (curX > 0.7 ? 'end' : 'middle') + '" font-size="11" font-weight="600" style="fill:' + (val > 6 ? 'var(--risk)' : 'var(--ok)') + '">g(' + fmtIt(curX, 3) + ') = ' + fmtIt(val, 3) + (val > 6 ? ' ↑ (fuori scala)' : '') + '</text>';
      svgEl.innerHTML = g;

      verdictEl.innerHTML = '<span>Per $x = ' + fmtTex(curX, 3) + ' \\in (-1, 1)$ si ottiene $g(x) = ' + fmtTex(val, 3) + '$.</span><span class="chip risk">Illimitata superiormente</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-px]');
      if (!b) return;
      curX = parseFloat(b.getAttribute('data-px'));
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw();
    });
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 5 — Pari vs dispari vs né/né
     ------------------------------------------------------------- */
  function initParityLab() {
    var fnWrap = document.getElementById('par-fn');
    var xEl = document.getElementById('par-x');
    var xVal = document.getElementById('par-x-val');
    var svgEl = document.getElementById('par-svg');
    var verdictEl = document.getElementById('par-verdict');
    if (!fnWrap || !xEl || !svgEl || !verdictEl) return;

    var mode = 'even';
    var FNS = {
      even: { label: 'f(x) = x²', fn: function (x) { return x * x; }, chip: 'Pari (asse y)', cls: 'ok' },
      odd: { label: 'f(x) = x³', fn: function (x) { return x * x * x; }, chip: 'Dispari (origine)', cls: 'accent' },
      none: { label: 'f(x) = x + 1', fn: function (x) { return x + 1; }, chip: 'Né pari né dispari', cls: 'warn' }
    };

    function draw() {
      var spec = FNS[mode];
      var x = parseFloat(xEl.value);
      xVal.textContent = fmtIt(x, 1);

      var xM = function (v) { return 80 + ((v + 2) / 4) * 720; };
      var yM = function (v) { return 194 - ((v + 3) / 6) * 168; };

      var g = '<line x1="64" y1="' + yM(0) + '" x2="816" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="202" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var xv = -1.9 + (3.8 * i) / 100;
        var yv = spec.fn(xv);
        if (yv >= -3 && yv <= 3) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';

      var yp = spec.fn(x), ym = spec.fn(-x);
      var col = mode === 'even' ? 'var(--ok)' : (mode === 'odd' ? 'var(--accent)' : 'var(--warn)');
      g += '<line x1="' + xM(-x) + '" y1="' + yM(ym) + '" x2="' + xM(x) + '" y2="' + yM(yp) + '" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="5 3"/>';
      g += '<circle cx="' + xM(x) + '" cy="' + yM(yp) + '" r="6.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.6"/>';
      g += '<circle cx="' + xM(-x) + '" cy="' + yM(ym) + '" r="6.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.6"/>';

      var dyR = Math.abs(yp) < 0.2 ? -14 : (mode === 'even' ? 20 : 4);
      var dyL = Math.abs(ym) < 0.2 ? -14 : (mode === 'even' ? 20 : 4);
      g += '<text class="mono-t ok-t halo" x="' + (xM(x) + 12) + '" y="' + (yM(yp) + dyR) + '" font-size="11" font-weight="600">(x, ' + fmtIt(yp, 2) + ')</text>';
      g += '<text class="mono-t warn-t halo" x="' + (xM(-x) - 12) + '" y="' + (yM(ym) + dyL) + '" text-anchor="end" font-size="11" font-weight="600">(−x, ' + fmtIt(ym, 2) + ')</text>';
      svgEl.innerHTML = g;

      var rel = mode === 'even' ? '$f(-x) = f(x)$' : (mode === 'odd' ? '$f(-x) = -f(x)$' : '$f(-x) \\ne f(x)$ e $f(-x) \\ne -f(x)$');
      verdictEl.innerHTML = '<span>' + spec.label + ': $f(' + fmtTex(x, 1) + ') = ' + fmtTex(yp, 2) + '$, $f(-' + fmtTex(x, 1) + ') = ' + fmtTex(ym, 2) + '$ · ' + rel + '</span><span class="chip ' + spec.cls + '">' + spec.chip + '</span>';
      renderMath(verdictEl);
    }

    fnWrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pf]');
      if (!b) return;
      mode = b.getAttribute('data-pf');
      fnWrap.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw();
    });
    xEl.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 6 — Analizzatore parità polinomi
     ------------------------------------------------------------- */
  function initPolyLab() {
    var chips = document.getElementById('poly-chips');
    var termsEl = document.getElementById('poly-terms');
    var verdictEl = document.getElementById('poly-verdict');
    if (!chips || !termsEl || !verdictEl) return;

    var POLYS = [
      {
        terms: [{ t: '$3x^4$', deg: 4, even: true }, { t: '$-2x^2$', deg: 2, even: true }, { t: '$+5$', deg: 0, even: true }],
        out: '$f(-x) = 3x^4 - 2x^2 + 5 = f(x)$', chip: 'Pari (solo gradi pari)', cls: 'ok'
      },
      {
        terms: [{ t: '$2x^5$', deg: 5, even: false }, { t: '$-3x^3$', deg: 3, even: false }, { t: '$+x$', deg: 1, even: false }],
        out: '$g(-x) = -2x^5 + 3x^3 - x = -g(x)$', chip: 'Dispari (solo gradi dispari)', cls: 'warn'
      },
      {
        terms: [{ t: '$x^3$', deg: 3, even: false }, { t: '$+2x^2$', deg: 2, even: true }],
        out: '$h(-x) = -x^3 + 2x^2$ (diverso da $h(x)$ e da $-h(x)$)', chip: 'Né pari né dispari', cls: 'risk'
      },
      {
        terms: [{ t: '$0$', deg: '—', even: true, both: true }],
        out: '$f(-x) = 0 = f(x) = -f(x)$', chip: 'Sia pari sia dispari', cls: 'accent'
      }
    ];

    function draw(idx) {
      var p = POLYS[idx];
      termsEl.innerHTML = p.terms.map(function (tm) {
        var cls = tm.both ? 'is-even' : (tm.even ? 'is-even' : 'is-odd');
        var lbl = tm.both ? 'identicamente nullo' : (tm.even ? 'grado ' + tm.deg + ' · pari (=)' : 'grado ' + tm.deg + ' · dispari (−)');
        return '<div class="p-term ' + cls + '"><span style="font-size:1.12rem;">' + tm.t + '</span><small>' + lbl + '</small></div>';
      }).join('');
      renderMath(termsEl);
      verdictEl.innerHTML = '<span>' + p.out + '</span><span class="chip ' + p.cls + '">' + p.chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pl]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-pl'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale tipo di monotonia garantisce sempre l\'iniettività della funzione?',
        opts: ['Non decrescente.', 'Strettamente crescente o strettamente decrescente.', 'Qualsiasi funzione limitata.'],
        answer: 1,
        why: 'La monotonia stretta vieta i tratti costanti, quindi due x distinte non possono mai dare la stessa y.'
      },
      {
        q: 'Come si comporta f(x) = x² su tutto ℝ?',
        opts: ['È strettamente crescente su tutto ℝ.', 'Non è monotona su ℝ (decrescente su (−∞,0], crescente su [0,+∞)).', 'È limitata superiormente.'],
        answer: 1,
        why: 'Poiché prima scende e poi risale, non soddisfa né la crescita né la decrescita globale.'
      },
      {
        q: 'Un dominio limitato garantisce che la funzione sia limitata?',
        opts: ['Sì, sempre.', 'No: ad esempio g(x) = 1/(1−x²) su (−1,1) ha dominio limitato ma immagine illimitata superiormente.', 'Solo se la funzione è pari.'],
        answer: 1,
        why: 'La limitatezza riguarda l\'immagine f(A), non il dominio A.'
      },
      {
        q: 'Se una funzione dispari è definita in x = 0, quanto vale f(0)?',
        opts: ['1', '0', 'Può valere qualsiasi numero reale.'],
        answer: 1,
        why: 'Da f(−0) = −f(0) segue f(0) = −f(0), cioè 2f(0) = 0 e quindi f(0) = 0.'
      },
      {
        q: 'Quale simmetria caratterizza il grafico di una funzione pari?',
        opts: ['Simmetria rispetto all\'asse y.', 'Simmetria rispetto all\'asse x.', 'Simmetria rispetto all\'origine.'],
        answer: 0,
        why: 'Poiché f(−x) = f(x), i punti (x, f(x)) e (−x, f(x)) sono specchiati rispetto all\'asse y.'
      },
      {
        q: 'Com\'è il polinomio f(x) = 3x⁴ − 2x² + 5?',
        opts: ['Dispari.', 'Pari (anche la costante 5 ha grado 0, che è pari).', 'Né pari né dispari.'],
        answer: 1,
        why: 'Tutti i termini non nulli hanno grado pari (4, 2, 0), quindi f(−x) = f(x).'
      }
    ]);
  }

  initMonoCards();
  initSquareMonotonia();
  initSinBand();
  initPoleLab();
  initParityLab();
  initPolyLab();
  initQuiz();
})();
