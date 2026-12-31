/* Unità 03.4 — Limiti a meno infinito, limiti in un punto e successioni */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Comportamento per x -> -∞
     ------------------------------------------------------------- */
  function initMinfHero() {
    var chips = document.getElementById('minf-chips');
    var svgEl = document.getElementById('minf-svg');
    var verdictEl = document.getElementById('minf-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var W = 880, H = 232;
      var padL = 56, padR = 36, padT = 26, padB = 28;
      var g = '';

      if (mode === 'exp') {
        var xMin = -2.4, xMax = 2.4, yMin = -0.2, yMax = 5.4;
        var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var p2 = [], ph = [];
        for (var i = 0; i <= 120; i++) {
          var xv = xMin + ((xMax - xMin) * i) / 120;
          p2.push(xM(xv).toFixed(1) + ',' + yM(Math.pow(2, xv)).toFixed(1));
          ph.push(xM(xv).toFixed(1) + ',' + yM(Math.pow(0.5, xv)).toFixed(1));
        }
        g += '<line x1="' + padL + '" y1="' + yM(1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--ok)" stroke-width="2"/>';
        g += '<polyline points="' + p2.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        g += '<polyline points="' + ph.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="4.2" fill="var(--text)" stroke="var(--surface)" stroke-width="1.2"/>';

        g += '<text class="mono-t halo" x="' + (xM(0) + 10).toFixed(1) + '" y="' + (yM(1) - 8).toFixed(1) + '" font-size="10.5">(0, 1)</text>';
        g += '<text class="mono-t halo" x="' + xM(2.05).toFixed(1) + '" y="' + (yM(4.5) - 6).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--accent)">2ˣ (a &gt; 1 → 0 a −∞)</text>';
        g += '<text class="mono-t halo" x="' + xM(-2.05).toFixed(1) + '" y="' + (yM(4.5) - 6).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">(1/2)ˣ (0&lt;a&lt;1 → +∞ a −∞)</text>';
        g += '<text class="mono-t halo" x="' + xM(1.5).toFixed(1) + '" y="' + (yM(1) + 15).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">1ˣ = 1</text>';
        g += '<text class="mono-t muted-t" x="' + (padL + 6) + '" y="' + (yM(0) + 16).toFixed(1) + '" font-size="9.5">← x → −∞</text>';
        g += '<text class="mono-t muted-t" x="' + (W - padR - 6) + '" y="' + (yM(0) + 16).toFixed(1) + '" text-anchor="end" font-size="9.5">x → +∞ →</text>';
        verdictEl.innerHTML = '<span>Per $x \\to -\\infty$: $a^x \\to 0$ se $a &gt; 1$, $1$ se $a = 1$, $+\\infty$ se $0 &lt; a &lt; 1$.</span><span class="chip accent">Simmetria x = −t</span>';
      } else if (mode === 'pow') {
        var xMin2 = -2.6, xMax2 = 2.6, yMin2 = -9.5, yMax2 = 9.5;
        var xM2 = function (x) { return padL + ((x - xMin2) / (xMax2 - xMin2)) * (W - padL - padR); };
        var yM2 = function (y) { return H - padB - ((y - yMin2) / (yMax2 - yMin2)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM2(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var psq = [], pcu = [];
        for (var k = 0; k <= 120; k++) {
          var xv2 = xMin2 + ((xMax2 - xMin2) * k) / 120;
          if (xv2 * xv2 <= yMax2) psq.push(xM2(xv2).toFixed(1) + ',' + yM2(xv2 * xv2).toFixed(1));
          if (Math.abs(xv2 * xv2 * xv2) <= yMax2) pcu.push(xM2(xv2).toFixed(1) + ',' + yM2(xv2 * xv2 * xv2).toFixed(1));
        }
        g += '<polyline points="' + psq.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
        g += '<polyline points="' + pcu.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';

        g += '<text class="mono-t halo" x="' + xM2(-1.9).toFixed(1) + '" y="' + (yM2(7.0)).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--ok)">x² → +∞ (pari)</text>';
        g += '<text class="mono-t halo" x="' + xM2(-1.4).toFixed(1) + '" y="' + (yM2(-7.0)).toFixed(1) + '" text-anchor="start" font-size="10.5" font-weight="600" style="fill:var(--risk)">x³ → −∞ (dispari)</text>';
        g += '<text class="mono-t muted-t" x="' + (padL + 6) + '" y="' + (yM2(0) - 8).toFixed(1) + '" font-size="9.5">← x → −∞</text>';
        verdictEl.innerHTML = '<span>Per $x \\to -\\infty$: $x^m \\to +\\infty$ se $m$ pari, $x^m \\to -\\infty$ se $m$ dispari.</span><span class="chip ok">Parità di m</span>';
      } else {
        var xMin3 = -10, xMax3 = -1, yMin3 = -0.1, yMax3 = 1.6;
        var xM3 = function (x) { return padL + ((x - xMin3) / (xMax3 - xMin3)) * (W - padL - padR); };
        var yM3 = function (y) { return H - padB - ((y - yMin3) / (yMax3 - yMin3)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM3(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM3(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM3(-1).toFixed(1) + '" y1="' + padT + '" x2="' + xM3(-1).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="4 3"/>';

        var pr = [];
        for (var j = 0; j <= 120; j++) {
          var xv3 = xMin3 + ((xMax3 - xMin3) * j) / 120;
          var yv3 = Math.sqrt(xv3 * xv3 + 1) - Math.sqrt(xv3 * xv3 - 1);
          pr.push(xM3(xv3).toFixed(1) + ',' + yM3(yv3).toFixed(1));
        }
        g += '<polyline points="' + pr.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM3(-1).toFixed(1) + '" cy="' + yM3(Math.SQRT2).toFixed(1) + '" r="4.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.2"/>';

        g += '<text class="mono-t halo" x="' + (xM3(-1) - 10).toFixed(1) + '" y="' + (yM3(Math.SQRT2) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--accent)">x = −1: √2</text>';
        g += '<text class="mono-t halo" x="' + xM3(-7.0).toFixed(1) + '" y="' + (yM3(0.42)).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">2 / (√(x²+1) + √(x²−1)) → 0</text>';
        [-10, -8, -6, -4, -2, -1].forEach(function (tk) {
          g += '<text class="mono-t muted-t" x="' + xM3(tk).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
        });
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM3(0) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM3(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10">1</text>';
        verdictEl.innerHTML = '<span>Dopo la razionalizzazione, il denominatore cresce come $2|x| = -2x \\to +\\infty$.</span><span class="chip ok">lim = 0</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mf]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-mf'));
    });
    draw('exp');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Dominio A = (-∞, 1) U (1, 2) e punti di accumulazione
     ------------------------------------------------------------- */
  function initDomain() {
    var chips = document.getElementById('dom-chips');
    var svgEl = document.getElementById('dom-svg');
    var verdictEl = document.getElementById('dom-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var info = {
      '-inf': { x: 84, ok: true, msg: '<strong>Sì:</strong> $A = (-\\infty, 1) \\cup (1, 2)$ è non limitato inferiormente.', chip: 'ok', lbl: 'Ammesso' },
      '0': { x: 280, ok: true, msg: '<strong>Sì:</strong> ci sono punti di $A$ arbitrariamente vicini a $0$ da entrambi i lati.', chip: 'ok', lbl: 'Bilaterale' },
      '1': { x: 440, ok: true, msg: '<strong>Sì:</strong> $1 \\notin A$, ma è avvicinabile da sinistra e da destra.', chip: 'ok', lbl: 'Bilaterale (1 ∉ A)' },
      '2': { x: 600, ok: true, msg: '<strong>Sì (solo da sinistra):</strong> non ci sono punti di $A$ per $x &gt; 2$.', chip: 'accent', lbl: 'Solo x → 2⁻' },
      '27': { x: 786, ok: false, msg: '<strong>No:</strong> non esistono punti di $A$ vicini a $27$ (non è punto di accumulazione).', chip: 'risk', lbl: 'Non definibile' }
    };

    function draw(pt) {
      var st = info[pt];
      var g = '';
      // Base real axis
      g += '<line x1="48" y1="84" x2="836" y2="84" stroke="var(--border-bright)" stroke-width="1.5" marker-end="url(#ah-main)"/>';
      // Domain (-inf, 1) and (1, 2)
      g += '<line x1="60" y1="84" x2="434" y2="84" stroke="var(--accent)" stroke-width="5"/>';
      g += '<line x1="446" y1="84" x2="594" y2="84" stroke="var(--accent)" stroke-width="5"/>';
      g += '<text class="mono-t" x="240" y="64" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--accent)">(−∞, 1)</text>';
      g += '<text class="mono-t" x="520" y="64" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--accent)">(1, 2)</text>';
      g += '<text class="mono-t muted-t" x="724" y="64" text-anchor="middle" font-size="10">fuori da A</text>';

      // Open circles at 1 and 2
      g += '<circle cx="440" cy="84" r="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.4"/>';
      g += '<circle cx="600" cy="84" r="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.4"/>';

      // Ticks
      [[280, '0'], [440, '1'], [600, '2'], [786, '27']].forEach(function (pair) {
        g += '<line x1="' + pair[0] + '" y1="94" x2="' + pair[0] + '" y2="102" stroke="var(--text-dim)" stroke-width="1.2"/>';
        g += '<text class="mono-t muted-t" x="' + pair[0] + '" y="118" text-anchor="middle" font-size="10.5">' + pair[1] + '</text>';
      });
      g += '<text class="mono-t muted-t" x="692" y="118" text-anchor="middle" font-size="10">···</text>';
      g += '<text class="mono-t muted-t" x="84" y="118" text-anchor="middle" font-size="10.5">−∞</text>';

      // Selected highlight
      var col = st.ok ? (st.chip === 'accent' ? 'var(--accent)' : 'var(--ok)') : 'var(--risk)';
      g += '<circle cx="' + st.x + '" cy="84" r="14" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-dasharray="3 2"/>';
      g += '<text class="mono-t halo" x="' + st.x + '" y="36" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + col + '">' + (pt === '-inf' ? 'x → −∞' : 'x₀ = ' + pt) + '</text>';
      g += '<line x1="' + st.x + '" y1="42" x2="' + st.x + '" y2="66" stroke="' + col + '" stroke-width="1.4" stroke-dasharray="2 2"/>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + st.msg + '</span><span class="chip ' + st.chip + '">' + st.lbl + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pt]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-pt'));
    });
    draw('0');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Definizione epsilon-delta attorno a x0 = 2
     ------------------------------------------------------------- */
  function initEpsDelta() {
    var chips = document.getElementById('ed-chips');
    var slider = document.getElementById('ed-eps');
    var epsVal = document.getElementById('ed-eps-val');
    var svgEl = document.getElementById('epsdel-svg');
    var verdictEl = document.getElementById('ed-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var showIso = false;

    function draw() {
      var eps = parseFloat(slider.value);
      var delta = eps; // since f(x) = x
      epsVal.textContent = fmtIt(eps, 2);

      var W = 880, H = 248;
      var padL = 62, padR = 44, padT = 24, padB = 34;
      var xMin = 0, xMax = 4.2, yMin = 0, yMax = 4.0;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var x0 = 2, L = 2;
      var g = '';

      // Horizontal band [L-eps, L+eps]
      g += '<rect x="' + padL + '" y="' + yM(L + eps).toFixed(1) + '" width="' + (W - padL - padR) + '" height="' + (yM(L - eps) - yM(L + eps)).toFixed(1) + '" fill="var(--warn)" opacity="0.13"/>';
      // Vertical band [x0-delta, x0+delta]
      g += '<rect x="' + xM(x0 - delta).toFixed(1) + '" y="' + padT + '" width="' + (xM(x0 + delta) - xM(x0 - delta)).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.12"/>';

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 10) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + (padT - 4) + '" x2="' + padL + '" y2="' + (H - padB + 4) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Dashed guide lines
      g += '<line x1="' + padL + '" y1="' + yM(L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(L).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="4 4"/>';
      g += '<line x1="' + padL + '" y1="' + yM(L + eps).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(L + eps).toFixed(1) + '" stroke="var(--warn)" stroke-width="1.1" stroke-dasharray="3 3"/>';
      g += '<line x1="' + padL + '" y1="' + yM(L - eps).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(L - eps).toFixed(1) + '" stroke="var(--warn)" stroke-width="1.1" stroke-dasharray="3 3"/>';
      g += '<line x1="' + xM(x0 - delta).toFixed(1) + '" y1="' + padT + '" x2="' + xM(x0 - delta).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>';
      g += '<line x1="' + xM(x0 + delta).toFixed(1) + '" y1="' + padT + '" x2="' + xM(x0 + delta).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>';

      // Line f(x) = x
      g += '<line x1="' + xM(0.1).toFixed(1) + '" y1="' + yM(0.1).toFixed(1) + '" x2="' + xM(3.8).toFixed(1) + '" y2="' + yM(3.8).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.6"/>';
      // Hollow circle at (2, 2)
      g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + yM(2).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.4"/>';

      if (showIso) {
        g += '<line x1="' + xM(2).toFixed(1) + '" y1="' + yM(2.12).toFixed(1) + '" x2="' + xM(2).toFixed(1) + '" y2="' + (padT + 14) + '" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="2 2"/>';
        g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + (padT + 10) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t halo" x="' + (xM(2) + 12).toFixed(1) + '" y="' + (padT + 14) + '" font-size="10.5" font-weight="700" style="fill:var(--ok)">↑ f(2) = 31 (fuori scala, irrilevante)</text>';
      }

      // Labels
      g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yM(L) + 4).toFixed(1) + '" text-anchor="end" font-size="10">L=2</text>';
      g += '<text class="mono-t halo" x="' + (W - padR + 6) + '" y="' + (yM(L + eps) + 4).toFixed(1) + '" font-size="9.5" style="fill:var(--warn)">L+ε</text>';
      g += '<text class="mono-t halo" x="' + (W - padR + 6) + '" y="' + (yM(L - eps) + 4).toFixed(1) + '" font-size="9.5" style="fill:var(--warn)">L−ε</text>';

      g += '<text class="mono-t halo" x="' + xM(x0 - delta).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="end" font-size="9.5" style="fill:var(--accent)">x₀−δ</text>';
      g += '<text class="mono-t halo" x="' + xM(x0).toFixed(1) + '" y="' + (H - padB + 26) + '" text-anchor="middle" font-size="10" font-weight="600">x₀=2</text>';
      g += '<text class="mono-t halo" x="' + xM(x0 + delta).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="start" font-size="9.5" style="fill:var(--accent)">x₀+δ</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>Scegliendo $\\delta = \\varepsilon = ' + fmtIt(delta, 2) + '$: $0 &lt; |x - 2| \\le ' + fmtIt(delta, 2) + ' \\implies |f(x) - 2| \\le ' + fmtIt(eps, 2) + '$.</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hole]');
      if (!b) return;
      showIso = b.getAttribute('data-hole') === 'iso';
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw();
    });
    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 4 — Limite infinito in x0 = 2 (+- 1/(x-2)^2)
     ------------------------------------------------------------- */
  function initPinf() {
    var chips = document.getElementById('pi-chips');
    var slider = document.getElementById('pi-m');
    var mVal = document.getElementById('pi-m-val');
    var svgEl = document.getElementById('pinf-svg');
    var verdictEl = document.getElementById('pi-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var sign = 1;

    function draw() {
      var M = parseFloat(slider.value);
      var delta = 1 / Math.sqrt(M);
      mVal.textContent = fmtIt(M, 1);

      var W = 880, H = 232;
      var padL = 62, padR = 36, padT = 22, padB = 34;
      var xMin = 0, xMax = 4;
      var yMin = sign > 0 ? -0.4 : -10.5;
      var yMax = sign > 0 ? 10.5 : 0.4;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      // Shaded M region
      if (sign > 0) {
        g += '<rect x="' + padL + '" y="' + padT + '" width="' + (W - padL - padR) + '" height="' + (yM(M) - padT).toFixed(1) + '" fill="var(--warn)" opacity="0.12"/>';
      } else {
        g += '<rect x="' + padL + '" y="' + yM(-M).toFixed(1) + '" width="' + (W - padL - padR) + '" height="' + (H - padB - yM(-M)).toFixed(1) + '" fill="var(--warn)" opacity="0.12"/>';
      }
      // Vertical delta band
      g += '<rect x="' + xM(2 - delta).toFixed(1) + '" y="' + padT + '" width="' + (xM(2 + delta) - xM(2 - delta)).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.12"/>';

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(2).toFixed(1) + '" y1="' + padT + '" x2="' + xM(2).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="4 3"/>';
      g += '<line x1="' + padL + '" y1="' + yM(sign * M).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(sign * M).toFixed(1) + '" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="5 3"/>';

      // Two branches
      var pL = [], pR = [];
      for (var i = 0; i <= 90; i++) {
        var xl = 0.1 + (1.6 * i) / 90;
        var xr = 2.3 + (1.6 * i) / 90;
        var yl = sign / ((xl - 2) * (xl - 2));
        var yr = sign / ((xr - 2) * (xr - 2));
        if (Math.abs(yl) <= 10.4) pL.push(xM(xl).toFixed(1) + ',' + yM(yl).toFixed(1));
        if (Math.abs(yr) <= 10.4) pR.push(xM(xr).toFixed(1) + ',' + yM(yr).toFixed(1));
      }
      g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';
      g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';

      // Labels
      g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yM(sign * M) + 4).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="600" style="fill:var(--warn)">' + (sign > 0 ? 'M=' : '−M=') + fmtIt(sign * M, 1) + '</text>';
      g += '<text class="mono-t halo" x="' + xM(2 - delta).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="end" font-size="9.5" style="fill:var(--accent)">2−δ</text>';
      g += '<text class="mono-t halo" x="' + xM(2).toFixed(1) + '" y="' + (H - padB + 26) + '" text-anchor="middle" font-size="10" font-weight="600">x₀=2</text>';
      g += '<text class="mono-t halo" x="' + xM(2 + delta).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="start" font-size="9.5" style="fill:var(--accent)">2+δ</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>$\\delta = 1/\\sqrt{M} \\approx ' + fmtIt(delta, 3) + '$: per $0 &lt; |x - 2| \\le \\delta$ si ha $f(x) ' + (sign > 0 ? '\\ge ' : '\\le -') + fmtIt(M, 1) + '$.</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sg]');
      if (!b) return;
      sign = b.getAttribute('data-sg') === 'pos' ? 1 : -1;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw();
    });
    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 5 — Esempi classici in x0 = 0 (1/x e log x)
     ------------------------------------------------------------- */
  function initPtEx() {
    var chips = document.getElementById('ptex-chips');
    var svgEl = document.getElementById('ptex-svg');
    var verdictEl = document.getElementById('ptex-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(kind) {
      var W = 880, H = 232;
      var padL = 56, padR = 36, padT = 22, padB = 28;
      var g = '';

      if (kind === 'inv') {
        var xMin = -3.4, xMax = 3.4, yMin = -4.6, yMax = 4.6;
        var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var pL = [], pR = [];
        for (var i = 0; i <= 90; i++) {
          var xl = -3.2 + (2.98 * i) / 90;
          var xr = 0.22 + (2.98 * i) / 90;
          pL.push(xM(xl).toFixed(1) + ',' + yM(1 / xl).toFixed(1));
          pR.push(xM(xr).toFixed(1) + ',' + yM(1 / xr).toFixed(1));
        }
        g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';
        g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
        g += '<text class="mono-t halo" x="' + (xM(0) + 34).toFixed(1) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">x → 0⁺ : +∞</text>';
        g += '<text class="mono-t halo" x="' + (xM(0) - 14).toFixed(1) + '" y="' + (H - padB - 12) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--risk)">x → 0⁻ : −∞</text>';
        g += '<text class="mono-t halo" x="' + xM(2.0).toFixed(1) + '" y="' + (yM(0.5) - 12).toFixed(1) + '" font-size="10.5" style="fill:var(--ok)">y = 1/x</text>';
        verdictEl.innerHTML = '<span>I due limiti unilaterali differiscono ($-\\infty \\ne +\\infty$): il limite bilaterale non esiste.</span><span class="chip risk">Non esiste</span>';
      } else {
        var xMin2 = -0.3, xMax2 = 3.6, yMin2 = -4.2, yMax2 = 1.6;
        var xM2 = function (x) { return padL + ((x - xMin2) / (xMax2 - xMin2)) * (W - padL - padR); };
        var yM2 = function (y) { return H - padB - ((y - yMin2) / (yMax2 - yMin2)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM2(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.4" stroke-dasharray="4 3"/>';

        var pl = [];
        for (var j = 0; j <= 120; j++) {
          var xv2 = 0.015 + (3.48 * j) / 120;
          var yv2 = Math.log(xv2);
          if (yv2 >= yMin2) pl.push(xM2(xv2).toFixed(1) + ',' + yM2(yv2).toFixed(1));
        }
        g += '<polyline points="' + pl.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM2(1).toFixed(1) + '" cy="' + yM2(0).toFixed(1) + '" r="4.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t halo" x="' + (xM2(1) + 6).toFixed(1) + '" y="' + (yM2(0) + 18).toFixed(1) + '" text-anchor="start" font-size="10">(1, 0)</text>';
        g += '<text class="mono-t halo" x="' + xM2(0.45).toFixed(1) + '" y="' + (H - padB - 18) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">x → 0⁺ : log x → −∞</text>';
        g += '<text class="mono-t muted-t" x="' + (xM2(0) - 12).toFixed(1) + '" y="' + (padT + 14) + '" text-anchor="end" font-size="9.5">asintoto x=0</text>';
        verdictEl.innerHTML = '<span>Per ogni $M &gt; 0$, scegliendo $\\delta = e^{-M}$: $0 &lt; x \\le \\delta \\implies \\log x \\le -M$.</span><span class="chip ok">lim = −∞</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pe]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-pe'));
    });
    draw('inv');
  }

  /* -------------------------------------------------------------
     Fig. 6 — Successione geometrica a_n = k^n (7 casi)
     ------------------------------------------------------------- */
  function initGeom() {
    var chips = document.getElementById('geom-chips');
    var svgEl = document.getElementById('geom-svg');
    var verdictEl = document.getElementById('geom-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var vals = [];
      var maxAbs = 1.25;
      for (var n = 1; n <= 10; n++) {
        var v = Math.pow(k, n);
        vals.push(v);
        if (Math.abs(v) > maxAbs) maxAbs = Math.abs(v);
      }
      var W = 880, H = 220;
      var padL = 62, padR = 36, padT = 20, padB = 28;
      var xM = function (n) { return padL + ((n - 1) / 9) * (W - padL - padR); };
      var yM = function (v) { return (padT + H - padB) / 2 - (v / (maxAbs * 1.15)) * ((H - padT - padB) / 2); };

      var g = '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      vals.forEach(function (v, idx) {
        var n = idx + 1;
        var col = v > 0 ? 'var(--ok)' : (v < 0 ? 'var(--risk)' : 'var(--accent)');
        g += '<line x1="' + xM(n).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(n).toFixed(1) + '" y2="' + yM(v).toFixed(1) + '" stroke="' + col + '" stroke-width="1.8" opacity="0.6"/>';
        g += '<circle cx="' + xM(n).toFixed(1) + '" cy="' + yM(v).toFixed(1) + '" r="5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t muted-t" x="' + xM(n).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10">n=' + n + '</text>';
      });
      svgEl.innerHTML = g;

      var txt = '', chip = 'ok', lbl = '';
      if (k === 0) { txt = 'Costante nulla: $0^n = 0$ per ogni $n \\ge 1$.'; lbl = 'Infinitesima (0)'; }
      else if (k === 1) { txt = 'Costante $1^n = 1$: convergente ma non infinitesima.'; lbl = 'Convergente (1)'; chip = 'accent'; }
      else if (k === -1) { txt = 'Alterna $-1$ e $+1$ senza stabilizzarsi.'; lbl = 'Oscillante'; chip = 'warn'; }
      else if (k > 1) { txt = 'Base $k = ' + fmtIt(k, 2) + ' &gt; 1$: cresce senza limite.'; lbl = 'Pos. divergente (+∞)'; chip = 'risk'; }
      else if (k > 0) { txt = 'Base $0 &lt; k = ' + fmtIt(k, 1) + ' &lt; 1$: termini positivi verso $0$.'; lbl = 'Infinitesima (0)'; }
      else if (k > -1) { txt = 'Segni alterni, ma $|k^n| = ' + fmtIt(Math.abs(k), 1) + '^n \\to 0$ (carabinieri).'; lbl = 'Infinitesima (0)'; }
      else { txt = 'Segni alterni e $|k|^n = ' + fmtIt(Math.abs(k), 1) + '^n \\to +\\infty$.'; lbl = 'Oscillante (non limit.)'; chip = 'warn'; }

      verdictEl.innerHTML = '<span>' + txt + '</span><span class="chip ' + chip + '">' + lbl + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-k')));
    });
    draw(-0.5);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quanto vale lim (x→−∞) e^(−x)?',
        opts: ['0', '1', '+∞'],
        answer: 2,
        why: 'Ponendo x = −t con t → +∞, e^(−x) diventa e^t → +∞. Non confonderlo con e^x → 0.'
      },
      {
        q: 'Quanto vale lim (x→−∞) (x⁵ − 4x³) / (x⁴ + x²)?',
        opts: ['+∞', '−∞', '0'],
        answer: 1,
        why: 'Raccogliendo x⁵ e x⁴ si ottiene x · (1 − 4/x²)/(1 + 1/x²) → (−∞) · 1 = −∞.'
      },
      {
        q: 'Nel calcolo di lim (x→−∞) (√(x² + 1) − √(x² − 1)), perché bisogna ricordare che √(x²) = |x|?',
        opts: [
          'Perché per x < 0 vale |x| = −x > 0 (e non x < 0).',
          'Perché √(x²) è sempre negativa.',
          'Perché il dominio è solo x ≥ 1.'
        ],
        answer: 0,
        why: 'Una radice quadrata è sempre non negativa: per x → −∞ occorre sostituire √(x²) con |x| = −x → +∞.'
      },
      {
        q: 'Se f(x) = x per x ≠ 2 e f(2) = 31, quanto vale lim (x→2) f(x)?',
        opts: ['31', '2', 'Non esiste'],
        answer: 1,
        why: 'La definizione ε–δ usa 0 < |x − 2| ≤ δ, quindi il valore isolato f(2) = 31 non influenza il limite.'
      },
      {
        q: 'Cosa possiamo dire su lim (x→0) (1/x)?',
        opts: ['Vale +∞.', 'Vale 0.', 'Non esiste (i limiti laterali sono −∞ e +∞).'],
        answer: 2,
        why: 'Poiché lim (x→0⁻) 1/x = −∞ ≠ +∞ = lim (x→0⁺) 1/x, il limite bilaterale non esiste.'
      },
      {
        q: 'Come si classifica la successione aₙ = (−1/2)ⁿ per n ≥ 1?',
        opts: ['Oscillante perché alterna segno.', 'Infinitesima (convergente a 0).', 'Negativamente divergente.'],
        answer: 1,
        why: 'Il segno alterna, ma −(1/2)ⁿ ≤ (−1/2)ⁿ ≤ (1/2)ⁿ e per i carabinieri il limite è 0.'
      }
    ]);
  }

  initMinfHero();
  initDomain();
  initEpsDelta();
  initPinf();
  initPtEx();
  initGeom();
  initQuiz();
})();
