/* Unità 04.2 — Confronto tra potenze e sviluppi delle funzioni elementari */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — I cinque sviluppi fondamentali per t → 0
     ------------------------------------------------------------- */
  function initHeroDevs() {
    var chips = document.getElementById('dev-hero-chips');
    var svgEl = document.getElementById('hero-svg');
    var verdictEl = document.getElementById('hero-verdict');
    var alphaCtrl = document.getElementById('alpha-ctrl');
    var alphaSlider = document.getElementById('alpha-slider');
    var alphaVal = document.getElementById('alpha-val');
    var alphaPresets = document.getElementById('alpha-presets');
    if (!chips || !svgEl || !verdictEl) return;

    var curFn = 'sin';
    var alpha = 0.5;

    function getSpec() {
      if (curFn === 'sin') {
        return {
          name: 'sin t', approxName: 't',
          tMin: -1.4, tMax: 1.4, yMin: -1.5, yMax: 1.5,
          f: function (t) { return Math.sin(t); },
          p: function (t) { return t; },
          pt: [0, 0],
          tex: '\\sin t = t + o(t)',
          note: 'Tangente in $(0,0)$; resto $o(t)$.'
        };
      }
      if (curFn === 'exp') {
        return {
          name: 'eᵗ', approxName: '1 + t',
          tMin: -1.1, tMax: 1.1, yMin: -0.2, yMax: 3.1,
          f: function (t) { return Math.exp(t); },
          p: function (t) { return 1 + t; },
          pt: [0, 1],
          tex: 'e^t = 1 + t + o(t)',
          note: 'Tangente in $(0,1)$; non omettere il termine costante $1$.'
        };
      }
      if (curFn === 'log') {
        return {
          name: 'log(1+t)', approxName: 't',
          tMin: -0.75, tMax: 1.35, yMin: -1.5, yMax: 1.4,
          f: function (t) { return Math.log(1 + t); },
          p: function (t) { return t; },
          pt: [0, 0],
          tex: '\\log(1+t) = t + o(t)',
          note: 'Definita per $t &gt; -1$; tangente in $(0,0)$.'
        };
      }
      if (curFn === 'cos') {
        return {
          name: 'cos t', approxName: '1 − t²/2',
          tMin: -1.6, tMax: 1.6, yMin: -0.3, yMax: 1.25,
          f: function (t) { return Math.cos(t); },
          p: function (t) { return 1 - (t * t) / 2; },
          pt: [0, 1],
          tex: '\\cos t = 1 - \\tfrac{t^2}{2} + o(t^2)',
          note: 'Parabola osculatrice in $(0,1)$; resto $o(t^2)$.'
        };
      }
      // pow
      var aTex = fmtIt(alpha, 1).replace(',0', '').replace(',', '{,}');
      var fMin = Math.min(0.2, Math.pow(1.65, alpha), Math.pow(0.45, alpha)) - 0.2;
      var fMax = Math.max(1.8, Math.pow(1.65, alpha), Math.pow(0.45, alpha)) + 0.3;
      if (fMax > 4.5) fMax = 4.5;
      if (fMin < -1.0) fMin = -1.0;
      return {
        name: '(1+t)^(' + fmtIt(alpha, 1).replace(',0', '') + ')',
        approxName: '1 + (' + fmtIt(alpha, 1).replace(',0', '') + ')t',
        tMin: -0.55, tMax: 0.75, yMin: fMin, yMax: fMax,
        f: function (t) { return Math.pow(1 + t, alpha); },
        p: function (t) { return 1 + alpha * t; },
        pt: [0, 1],
        tex: '(1+t)^{' + aTex + '} = 1 + (' + aTex + ')t + o(t)',
        note: 'Retta tangente in $(0,1)$ per $\\alpha = ' + aTex + '$ costante ($1+t &gt; 0$).'
      };
    }

    function draw() {
      var s = getSpec();
      var W = 880, H = 258;
      var padL = 62, padR = 48, padT = 38, padB = 34;
      var xM = function (t) { return padL + ((t - s.tMin) / (s.tMax - s.tMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';

      // Top legend row clear of all curves
      var legY = 17;
      g += '<line x1="' + padL + '" y1="' + legY + '" x2="' + (padL + 24) + '" y2="' + legY + '" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 30) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--accent)">f(t) = ' + s.name + '</text>';
      g += '<line x1="' + (padL + 210) + '" y1="' + legY + '" x2="' + (padL + 234) + '" y2="' + legY + '" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 240) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--ok)">P(t) = ' + s.approxName + '</text>';

      // Axes
      var yZero = Math.max(s.yMin, Math.min(s.yMax, 0));
      g += '<line x1="' + padL + '" y1="' + yM(yZero).toFixed(1) + '" x2="' + (W - padR + 6) + '" y2="' + yM(yZero).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var pf = [], pp = [];
      for (var i = 0; i <= 120; i++) {
        var t = s.tMin + ((s.tMax - s.tMin) * i) / 120;
        var yf = s.f(t);
        var yp = s.p(t);
        if (yf >= s.yMin - 0.15 && yf <= s.yMax + 0.15) pf.push(xM(t).toFixed(1) + ',' + yM(yf).toFixed(1));
        if (yp >= s.yMin - 0.15 && yp <= s.yMax + 0.15) pp.push(xM(t).toFixed(1) + ',' + yM(yp).toFixed(1));
      }
      g += '<polyline points="' + pp.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<polyline points="' + pf.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Tangency point
      g += '<circle cx="' + xM(s.pt[0]).toFixed(1) + '" cy="' + yM(s.pt[1]).toFixed(1) + '" r="4.8" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
      g += '<text class="mono-t halo" x="' + (xM(s.pt[0]) + 10).toFixed(1) + '" y="' + (yM(s.pt[1]) + 16).toFixed(1) + '" font-size="10" style="fill:var(--text)">(' + s.pt[0] + ', ' + s.pt[1] + ')</text>';

      // X ticks
      g += '<text class="mono-t muted-t" x="' + xM(s.tMin).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.tMin, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600">0</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.tMax).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.tMax, 2) + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>$' + s.tex + '$</span><span style="color:var(--text-dim);font-size:0.84rem;">' + s.note + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fn]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      curFn = b.getAttribute('data-fn');
      if (alphaCtrl) alphaCtrl.classList.toggle('is-hidden', curFn !== 'pow');
      draw();
    });

    if (alphaSlider) {
      alphaSlider.addEventListener('input', function () {
        alpha = parseFloat(alphaSlider.value);
        if (alphaVal) alphaVal.textContent = fmtIt(alpha, 1).replace(',0', '');
        if (alphaPresets) alphaPresets.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.remove('is-active'); });
        draw();
      });
    }
    if (alphaPresets) {
      alphaPresets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a]');
        if (!b) return;
        alphaPresets.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        alpha = parseFloat(b.getAttribute('data-a'));
        if (alphaSlider) alphaSlider.value = String(alpha);
        if (alphaVal) alphaVal.textContent = fmtIt(alpha, 1).replace(',0', '');
        draw();
      });
    }

    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Confronto x^2 vs x per x → 0^+ e x → +∞
     ------------------------------------------------------------- */
  function initPowCompare() {
    var chips = document.getElementById('pow-chips');
    var svgEl = document.getElementById('pow-svg');
    var verdictEl = document.getElementById('pow-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var W = 880, H = 236;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xMax = mode === 'zero' ? 1.0 : 10.0;
      var yMax = mode === 'zero' ? 1.05 : 105.0;
      var xM = function (x) { return padL + (x / xMax) * (W - padL - padR); };
      var yM = function (y) { return H - padB - (y / yMax) * (H - padT - padB); };

      var g = '';
      var legY = 16;
      g += '<line x1="' + padL + '" y1="' + legY + '" x2="' + (padL + 24) + '" y2="' + legY + '" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 30) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--accent)">y = x²' + (mode === 'zero' ? ' (più piccola vicino a 0)' : ' (domina all\'infinito)') + '</text>';
      g += '<line x1="' + (padL + 290) + '" y1="' + legY + '" x2="' + (padL + 314) + '" y2="' + legY + '" stroke="var(--ok)" stroke-width="2.4" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 320) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--ok)">y = x' + (mode === 'zero' ? ' (domina vicino a 0)' : ' (trascurabile all\'infinito)') + '</text>';

      g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR + 8) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var p1 = [], p2 = [];
      for (var i = 0; i <= 100; i++) {
        var x = (xMax * i) / 100;
        p1.push(xM(x).toFixed(1) + ',' + yM(x).toFixed(1));
        p2.push(xM(x).toFixed(1) + ',' + yM(x * x).toFixed(1));
      }
      g += '<polyline points="' + p1.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.4" stroke-dasharray="6 3"/>';
      g += '<polyline points="' + p2.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Crossing marker at x = 1
      if (mode === 'zero') {
        g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
        g += '<text class="mono-t halo" x="' + (xM(1) - 8).toFixed(1) + '" y="' + (yM(1) - 8).toFixed(1) + '" text-anchor="end" font-size="10" style="fill:var(--text)">(1, 1)</text>';
        g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + xM(0.5).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0,5</text>';
        g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">1</text>';
        verdictEl.innerHTML = '<span>Per $x \\to 0^+$: $x^2 / x = x \\to 0$ (esponente $2 &gt; 1$).</span><span class="chip ok">x² = o(x)</span>';
      } else {
        g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>';
        g += '<text class="mono-t halo" x="' + (xM(1) + 6).toFixed(1) + '" y="' + (yM(1) - 10).toFixed(1) + '" font-size="9.5" style="fill:var(--text)">(1,1)</text>';
        g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + xM(5).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">5</text>';
        g += '<text class="mono-t muted-t" x="' + xM(10).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">10</text>';
        verdictEl.innerHTML = '<span>Per $x \\to +\\infty$: $x / x^2 = 1/x \\to 0$ (esponente $1 &lt; 2$).</span><span class="chip accent">x = o(x²)</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mode]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-mode'));
    });
    draw('zero');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Asse degli esponenti per o(x^α) + o(x^β)
     ------------------------------------------------------------- */
  function initSumAxis() {
    var chips = document.getElementById('sum-chips');
    var svgEl = document.getElementById('sum-svg');
    var sa = document.getElementById('s-alpha');
    var sb = document.getElementById('s-beta');
    var saVal = document.getElementById('s-alpha-val');
    var sbVal = document.getElementById('s-beta-val');
    var verdictEl = document.getElementById('sum-verdict');
    if (!chips || !svgEl || !sa || !sb || !verdictEl) return;

    var mode = 'zero';

    function fmtExp(n) {
      if (n === 0) return '1';
      if (n === 1) return 'x';
      return 'x^{' + n + '}';
    }

    function draw() {
      var a = parseInt(sa.value, 10);
      var b = parseInt(sb.value, 10);
      if (saVal) saVal.textContent = String(a).replace('-', '−');
      if (sbVal) sbVal.textContent = String(b).replace('-', '−');

      var win = mode === 'zero' ? Math.min(a, b) : Math.max(a, b);
      var W = 880, H = 148;
      var padL = 62, padR = 62, yLine = 84;
      var eMin = -3, eMax = 5;
      var xM = function (e) { return padL + ((e - eMin) / (eMax - eMin)) * (W - padL - padR); };

      var g = '';
      g += '<line x1="' + (padL - 18) + '" y1="' + yLine + '" x2="' + (W - padR + 22) + '" y2="' + yLine + '" stroke="var(--border-bright)" stroke-width="2" marker-end="url(#ah-main)"/>';
      for (var e = eMin; e <= eMax; e++) {
        g += '<line x1="' + xM(e).toFixed(1) + '" y1="' + (yLine - 7) + '" x2="' + xM(e).toFixed(1) + '" y2="' + (yLine + 7) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g += '<text class="mono-t muted-t" x="' + xM(e).toFixed(1) + '" y="' + (yLine + 26) + '" text-anchor="middle" font-size="11">' + String(e).replace('-', '−') + '</text>';
      }

      if (a !== b) {
        var x1 = Math.min(xM(a), xM(b));
        var x2 = Math.max(xM(a), xM(b));
        g += '<line x1="' + x1.toFixed(1) + '" y1="' + yLine + '" x2="' + x2.toFixed(1) + '" y2="' + yLine + '" stroke="var(--accent)" stroke-width="4" opacity="0.45"/>';
      }

      var winCol = mode === 'zero' ? 'var(--ok)' : 'var(--accent)';
      // Draw α and β markers (stack text vertically if equal)
      if (a === b) {
        g += '<circle cx="' + xM(a).toFixed(1) + '" cy="' + yLine + '" r="9" fill="' + winCol + '" stroke="var(--surface)" stroke-width="2"/>';
        g += '<text class="mono-t halo" x="' + xM(a).toFixed(1) + '" y="' + (yLine - 22) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + winCol + '">α = β = ' + String(a).replace('-', '−') + ' (domina)</text>';
      } else {
        var aWin = (a === win);
        g += '<circle cx="' + xM(a).toFixed(1) + '" cy="' + yLine + '" r="' + (aWin ? 9 : 6.5) + '" fill="' + (aWin ? winCol : 'var(--text-dim)') + '" stroke="var(--surface)" stroke-width="2"/>';
        g += '<text class="mono-t halo" x="' + xM(a).toFixed(1) + '" y="' + (yLine - (aWin ? 24 : 18)) + '" text-anchor="middle" font-size="11" font-weight="' + (aWin ? '700' : '500') + '" style="fill:' + (aWin ? winCol : 'var(--text-dim)') + '">α=' + String(a).replace('-', '−') + (aWin ? ' ★' : '') + '</text>';

        var bWin = (b === win);
        g += '<circle cx="' + xM(b).toFixed(1) + '" cy="' + yLine + '" r="' + (bWin ? 9 : 6.5) + '" fill="' + (bWin ? winCol : 'var(--text-dim)') + '" stroke="var(--surface)" stroke-width="2"/>';
        g += '<text class="mono-t halo" x="' + xM(b).toFixed(1) + '" y="' + (yLine - (bWin ? 24 : 18)) + '" text-anchor="middle" font-size="11" font-weight="' + (bWin ? '700' : '500') + '" style="fill:' + (bWin ? winCol : 'var(--text-dim)') + '">β=' + String(b).replace('-', '−') + (bWin ? ' ★' : '') + '</text>';
      }

      g += '<text class="mono-t" x="' + padL + '" y="22" font-size="10.5" font-weight="700" style="fill:' + winCol + '">' + (mode === 'zero' ? 'x → 0⁺ : scegli l\'esponente PIÙ PICCOLO (a sinistra)' : 'x → +∞ : scegli l\'esponente PIÙ GRANDE (a destra)') + '</text>';
      g += '<text class="mono-t muted-t" x="' + (W - padR) + '" y="' + (yLine + 44) + '" text-anchor="end" font-size="10">esponente sull\'asse reale</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>$o(' + fmtExp(a) + ') + o(' + fmtExp(b) + ') = o(' + fmtExp(win) + ')$</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lim]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      mode = b.getAttribute('data-lim');
      draw();
    });
    sa.addEventListener('input', draw);
    sb.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 4 — cos t vs y = 1 vs 1 - t^2/2
     ------------------------------------------------------------- */
  function initCosPlot() {
    var chips = document.getElementById('cos-chips');
    var svgEl = document.getElementById('cos-svg');
    var verdictEl = document.getElementById('cos-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(span) {
      var W = 880, H = 232;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var yMin = Math.min(Math.cos(span), 1 - (span * span) / 2) - 0.1;
      var yMax = 1.14;
      var xM = function (t) { return padL + ((t + span) / (2 * span)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      var legY = 16;
      g += '<line x1="' + padL + '" y1="' + legY + '" x2="' + (padL + 22) + '" y2="' + legY + '" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--accent)">cos t</text>';
      g += '<line x1="' + (padL + 100) + '" y1="' + legY + '" x2="' + (padL + 122) + '" y2="' + legY + '" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 128) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--ok)">1 − t²/2  (errore o(t²))</text>';
      g += '<line x1="' + (padL + 315) + '" y1="' + legY + '" x2="' + (padL + 337) + '" y2="' + legY + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="3 3"/>';
      g += '<text class="mono-t" x="' + (padL + 343) + '" y="' + (legY + 4) + '" font-size="11" style="fill:var(--risk)">y = 1 (insufficiente per 1/t²)</text>';

      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + yM(1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="3 3"/>';

      var pc = [], pp = [];
      for (var i = 0; i <= 120; i++) {
        var t = -span + (2 * span * i) / 120;
        pc.push(xM(t).toFixed(1) + ',' + yM(Math.cos(t)).toFixed(1));
        pp.push(xM(t).toFixed(1) + ',' + yM(1 - (t * t) / 2).toFixed(1));
      }
      g += '<polyline points="' + pp.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<polyline points="' + pc.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>';

      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10">1</text>';
      g += '<text class="mono-t muted-t" x="' + xM(-span).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">−' + fmtIt(span, 1) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600">0</text>';
      g += '<text class="mono-t muted-t" x="' + xM(span).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">+' + fmtIt(span, 1) + '</text>';

      svgEl.innerHTML = g;
      var err = Math.abs(Math.cos(span) - (1 - (span * span) / 2));
      verdictEl.innerHTML = '<span>A $t = ' + fmtIt(span, 1).replace(',', '{,}') + '$: scarto da $1-\\frac{t^2}{2}$ pari a $' + fmtIt(err, 4).replace(',', '{,}') + '$.</span><span class="chip ok">err / t² ≈ ' + fmtIt(err / (span * span), 4) + ' → 0</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cspan]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-cspan')));
    });
    draw(1.6);
  }

  /* -------------------------------------------------------------
     Fig. 5 — Explorer delle 4 sostituzioni t = u(x) → 0
     ------------------------------------------------------------- */
  function initSubExplorer() {
    var chips = document.getElementById('sub-chips');
    var body = document.getElementById('sub-body');
    if (!chips || !body) return;

    var data = {
      mult: {
        title: 'Argomento multiplo: $t = 3x \\to 0$',
        tag: 'x → 0',
        formula: '\\sin(3x) = 3x + o(3x) = 3x + o(x)',
        detail: 'Per la proprietà $k\\,o(g) = o(g)$ ($k = 3$ costante), $o(3x)$ coincide con $o(x)$. Quindi: $\\lim_{x\\to 0}\\dfrac{\\sin(3x)}{x} = \\lim_{x\\to 0}(3 + o(1)) = 3$.'
      },
      quad: {
        title: 'Argomento quadratico: $t = x^2 \\to 0$',
        tag: 'x → 0',
        formula: '\\begin{gathered} \\log(1+x^2) = x^2 + o(x^2), \\qquad e^{x^2} = 1 + x^2 + o(x^2) \\\\[4pt] \\cos(x^2) = 1 - \\tfrac{x^4}{2} + o(x^4) \\end{gathered}',
        detail: 'Attenzione al coseno: il termine quadratico dello sviluppo è $t^2$. Sostituendo $t = x^2$ si ottiene $t^2 = (x^2)^2 = x^4$ e resto $o(x^4)$!'
      },
      inf: {
        title: 'Limite a infinito: $t = 1/x \\to 0^+$',
        tag: 'x → +∞',
        formula: '\\lim_{x\\to +\\infty} x\\left(e^{1/x} - 1\\right) = \\lim_{x\\to +\\infty} x\\left(\\frac{1}{x} + o\\!\\left(\\frac{1}{x}\\right)\\right) = \\lim_{x\\to +\\infty}(1 + o(1)) = 1',
        detail: 'Non si sviluppa rispetto a $x \\to +\\infty$, ma rispetto all\'argomento $t = 1/x \\to 0^+$: $e^{1/x} = 1 + \\frac{1}{x} + o(\\frac{1}{x})$.'
      },
      neg: {
        title: 'Argomento negativo: $t = -x \\to 0$',
        tag: 'x → 0',
        formula: '(1 - x)^\\alpha = 1 - \\alpha x + o(-x) = 1 - \\alpha x + o(x)',
        detail: 'Il segno del termine lineare si inverte, mentre $o(-x) = o(x)$ perché $-1$ è una costante reale non nulla.'
      }
    };

    function show(k) {
      var d = data[k];
      if (!d) return;
      body.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:var(--s-3);">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--s-2);">' +
            '<h3 style="font-family:var(--font-serif);font-size:1.06rem;">' + d.title + '</h3>' +
            '<span class="chip accent">' + d.tag + '</span>' +
          '</div>' +
          '<div class="formula-box">$$' + d.formula + '$$</div>' +
          '<p style="font-size:0.9rem;line-height:1.52;color:var(--text-dim);">' + d.detail + '</p>' +
        '</div>';
      renderMath(body);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      show(b.getAttribute('data-s'));
    });
    show('mult');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Per x → 0⁺, quale relazione di o-piccolo è corretta?',
        opts: ['x = o(x²)', 'x² = o(x)', '1/x² = o(1/x)'],
        answer: 1,
        why: 'Per x → 0⁺ vale xᵅ = o(xᵝ) ⇔ α > β: qui 2 > 1, quindi x²/x = x → 0.'
      },
      {
        q: 'Quanto vale la somma o(x²) + o(x⁵) per x → +∞?',
        opts: ['o(x²)', 'o(x⁵)', 'o(x⁷)'],
        answer: 1,
        why: 'Per x → +∞ nella somma di o-piccolo di potenze si conserva il MASSIMO degli esponenti: max(2, 5) = 5.'
      },
      {
        q: 'Quanto vale o(x⁻³) + o(x⁻¹) per x → +∞?',
        opts: ['o(x⁻³)', 'o(x⁻¹)', 'o(1)'],
        answer: 1,
        why: 'Anche con esponenti negativi si confronta il valore numerico: max(−3, −1) = −1.'
      },
      {
        q: 'Qual è lo sviluppo corretto di cos t per t → 0?',
        opts: ['1 + t²/2 + o(t²)', '1 − t²/2 + o(t²)', '1 − t + o(t)'],
        answer: 1,
        why: 'Dalla formula di bisezione (1 − cos t)/t² → 1/2, per cui cos t = 1 − t²/2 + o(t²).'
      },
      {
        q: 'Sostituendo t = x² in cos t = 1 − t²/2 + o(t²), che cosa si ottiene per x → 0?',
        opts: ['cos(x²) = 1 − x²/2 + o(x²)', 'cos(x²) = 1 − x⁴/2 + o(x⁴)', 'cos(x²) = 1 − x⁴/2 + o(x²)'],
        answer: 1,
        why: 'Con t = x² si ha t² = (x²)² = x⁴ sia nel termine principale sia dentro l\'o-piccolo.'
      },
      {
        q: 'Perché lo sviluppo sin t = t + o(t) non basta a calcolare lim (t→0) (sin t − t) / t³?',
        opts: ['Perché il seno non si può sviluppare in t = 0.', 'Perché produce o(t)/t³ = o(1)/t², che resta indeterminato.', 'Perché dà sempre 1.'],
        answer: 1,
        why: 'Sapere che il numeratore è o(t) non dice come si comporta diviso per t³: servirebbe un ordine superiore.'
      }
    ]);
  }

  initHeroDevs();
  initPowCompare();
  initSumAxis();
  initCosPlot();
  initSubExplorer();
  initQuiz();
})();
