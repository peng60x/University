/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.5 Funzione logaritmica, equazioni e disequazioni
 */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 3;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Simmetria tra inverse: y = e^x e y = log(x)
     ------------------------------------------------------------- */
  function initInverseHero() {
    var slider = document.getElementById('inv-x');
    var valEl = document.getElementById('inv-x-val');
    var presets = document.getElementById('inv-presets');
    var svgEl = document.getElementById('inv-svg');
    var verdictEl = document.getElementById('inv-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    function draw() {
      var x0 = parseFloat(slider.value);
      var y0 = Math.exp(x0);
      valEl.textContent = fmtIt(x0, 1);

      var lo = -2.6, hi = 4.4;
      var xM = function (v) { return 210 + ((v - lo) / (hi - lo)) * 460; };
      var yM = function (v) { return 242 - ((v - lo) / (hi - lo)) * 222; };

      var g = '';
      // Bisector y = x
      g += '<line x1="' + xM(-2.5) + '" y1="' + yM(-2.5) + '" x2="' + xM(4.2) + '" y2="' + yM(4.2) + '" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>';
      g += '<text class="mono-t muted-t halo" x="' + (xM(4.1) + 6) + '" y="' + (yM(4.1) + 4) + '" font-size="10">y = x</text>';

      // Axes
      g += '<line x1="' + xM(lo) + '" y1="' + yM(0) + '" x2="' + xM(hi) + '" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="' + yM(lo) + '" x2="' + xM(0) + '" y2="' + yM(hi) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';

      // y = e^x
      var pExp = [];
      for (var i = 0; i <= 100; i++) {
        var xe = -2.5 + (3.95 * i) / 100;
        var ye = Math.exp(xe);
        if (ye <= hi) pExp.push(xM(xe).toFixed(1) + ',' + yM(ye).toFixed(1));
      }
      g += '<polyline points="' + pExp.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t accent-t halo" x="' + (xM(1.1) - 10) + '" y="' + (yM(3.4) - 4) + '" text-anchor="end" font-size="11" font-weight="600">y = eˣ</text>';

      // y = log(x)
      var pLog = [];
      for (var j = 0; j <= 100; j++) {
        var xl = 0.08 + (4.15 * j) / 100;
        var yl = Math.log(xl);
        if (yl >= lo) pLog.push(xM(xl).toFixed(1) + ',' + yM(yl).toFixed(1));
      }
      g += '<polyline points="' + pLog.join(' ') + '" fill="none" stroke="var(--warn)" stroke-width="2.6"/>';
      g += '<text class="mono-t warn-t halo" x="' + xM(3.75) + '" y="' + (yM(1.32) - 10) + '" text-anchor="middle" font-size="11" font-weight="600">y = log x</text>';

      // Mirror segment connecting (x0, y0) and (y0, x0)
      g += '<line x1="' + xM(x0) + '" y1="' + yM(y0) + '" x2="' + xM(y0) + '" y2="' + yM(x0) + '" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + xM(x0) + '" cy="' + yM(y0) + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + xM(y0) + '" cy="' + yM(x0) + '" r="6" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';

      g += '<text class="mono-t accent-t halo" x="' + (xM(x0) - 10) + '" y="' + (yM(y0) - 4) + '" text-anchor="end" font-size="10.5" font-weight="600">(' + fmtIt(x0, 1) + ', ' + fmtIt(y0, 2) + ')</text>';
      var logLblX = x0 === 0 ? xM(y0) : xM(y0) + 10;
      var logLblY = x0 === 0 ? yM(x0) + 18 : (x0 >= 0.5 ? yM(x0) + 16 : yM(x0) + 4);
      var logAnchor = x0 === 0 ? 'middle' : 'start';
      g += '<text class="mono-t warn-t halo" x="' + logLblX + '" y="' + logLblY + '" text-anchor="' + logAnchor + '" font-size="10.5" font-weight="600">(' + fmtIt(y0, 2) + ', ' + fmtIt(x0, 1) + ')</text>';
      svgEl.innerHTML = g;

      var fmtTex = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
      verdictEl.innerHTML = '<span>$\\exp(' + fmtTex(x0, 1) + ') \\approx ' + fmtTex(y0, 3) + '$ &nbsp;⟺&nbsp; $\\log(' + fmtTex(y0, 3) + ') \\approx ' + fmtTex(x0, 1) + '$</span><span class="chip ok">Inverse simmetriche</span>';
      renderMath(verdictEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-ix')) - x0) < 1e-6);
        });
      }
    }

    slider.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ix]');
        if (!b) return;
        slider.value = b.getAttribute('data-ix');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Segno di y = log(x)
     ------------------------------------------------------------- */
  function initLogPlot() {
    var svgEl = document.getElementById('log-svg');
    if (!svgEl) return;
    var xMin = -0.5, xMax = 5.0, yMin = -2.8, yMax = 1.9;
    var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
    var yM = function (v) { return 184 - ((v - yMin) / (yMax - yMin)) * 162; };

    var g = '';
    g += '<rect x="' + xM(0) + '" y="' + yM(0) + '" width="' + (xM(1) - xM(0)) + '" height="' + (186 - yM(0)) + '" fill="var(--risk-dim)" opacity="0.55"/>';
    g += '<rect x="' + xM(1) + '" y="22" width="' + (xM(5) - xM(1)) + '" height="' + (yM(0) - 22) + '" fill="var(--ok-dim)" opacity="0.55"/>';
    g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="192" stroke="var(--risk)" stroke-width="1.6" stroke-dasharray="5 3"/>';
    g += '<text class="mono-t risk-t halo" x="' + (xM(0) + 14) + '" y="176" font-size="10.5" font-weight="600">asintoto x = 0</text>';
    g += '<text class="mono-t risk-t halo" x="' + xM(0.5) + '" y="' + (yM(0) - 10) + '" text-anchor="middle" font-size="10" font-weight="600">log x &lt; 0</text>';
    g += '<text class="mono-t ok-t halo" x="' + xM(3.0) + '" y="' + (yM(0) - 10) + '" text-anchor="middle" font-size="10.5" font-weight="600">log x &gt; 0 per x &gt; 1</text>';

    var pts = [];
    for (var i = 0; i <= 140; i++) {
      var xv = 0.065 + (4.8 * i) / 140;
      var yv = Math.log(xv);
      if (yv >= yMin) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8"/>';
    g += '<circle cx="' + xM(1) + '" cy="' + yM(0) + '" r="6" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<text class="mono-t warn-t halo" x="' + xM(1) + '" y="' + (yM(0) + 20) + '" text-anchor="middle" font-size="10.5" font-weight="600">(1, 0)</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Esercizio 1: 2^x = 5
     ------------------------------------------------------------- */
  function initEx1() {
    var svgEl = document.getElementById('ex1-svg');
    if (!svgEl) return;
    var rootX = Math.log(5) / Math.log(2);
    var xMin = -1.6, xMax = 3.3, yMin = -0.6, yMax = 8.4;
    var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
    var yM = function (v) { return 184 - ((v - yMin) / (yMax - yMin)) * 162; };

    var g = '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="192" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="48" y1="' + yM(5) + '" x2="832" y2="' + yM(5) + '" stroke="var(--warn)" stroke-width="1.7" stroke-dasharray="6 4"/>';
    g += '<text class="mono-t warn-t halo" x="826" y="' + (yM(5) - 6) + '" text-anchor="end" font-size="11" font-weight="600">y = 5</text>';

    var pts = [];
    for (var i = 0; i <= 110; i++) {
      var xv = -1.5 + (4.55 * i) / 110;
      var yv = Math.pow(2, xv);
      if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';
    g += '<text class="mono-t accent-t halo" x="' + (xM(2.6) - 10) + '" y="' + yM(7.1) + '" text-anchor="end" font-size="11" font-weight="600">y = 2ˣ</text>';

    g += '<line x1="' + xM(rootX) + '" y1="' + yM(0) + '" x2="' + xM(rootX) + '" y2="' + yM(5) + '" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 2"/>';
    g += '<circle cx="' + xM(rootX) + '" cy="' + yM(5) + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<text class="mono-t ok-t halo" x="' + xM(rootX) + '" y="' + (yM(0) + 16) + '" text-anchor="middle" font-size="11" font-weight="600">x = log5 / log2 ≈ 2,322</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Esercizio 2: 3 rette per log(x^2-1) <= 0
     ------------------------------------------------------------- */
  function initEx2() {
    var svgEl = document.getElementById('ex2-svg');
    if (!svgEl) return;
    var r = Math.SQRT2;
    var xM = function (v) { return 110 + ((v + 2) / 4) * 660; };
    var yDom = 44, yDis = 96, yInt = 148;

    var g = '';
    // Vertical guide lines at -sqrt2, -1, 1, sqrt2
    [-r, -1, 1, r].forEach(function (v) {
      g += '<line x1="' + xM(v) + '" y1="24" x2="' + xM(v) + '" y2="162" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="4 3"/>';
    });

    // Axes
    [[yDom, 'Dominio'], [yDis, 'Disequaz.'], [yInt, 'Intersez.']].forEach(function (row) {
      g += '<line x1="94" y1="' + row[0] + '" x2="788" y2="' + row[0] + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<text class="mono-t dim-t" x="84" y="' + (row[0] + 4) + '" text-anchor="end" font-size="11" font-weight="600">' + row[1] + '</text>';
    });

    // Row 1: Domain (-inf, -1) U (1, +inf)
    g += '<line x1="100" y1="' + yDom + '" x2="' + xM(-1) + '" y2="' + yDom + '" stroke="var(--accent)" stroke-width="5"/>';
    g += '<line x1="' + xM(1) + '" y1="' + yDom + '" x2="780" y2="' + yDom + '" stroke="var(--accent)" stroke-width="5"/>';
    g += '<path d="M 108 ' + (yDom - 6) + ' L 98 ' + yDom + ' L 108 ' + (yDom + 6) + ' M 772 ' + (yDom - 6) + ' L 782 ' + yDom + ' L 772 ' + (yDom + 6) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
    g += '<circle cx="' + xM(-1) + '" cy="' + yDom + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>';
    g += '<circle cx="' + xM(1) + '" cy="' + yDom + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>';

    // Row 2: Inequality [-sqrt2, sqrt2]
    g += '<line x1="' + xM(-r) + '" y1="' + yDis + '" x2="' + xM(r) + '" y2="' + yDis + '" stroke="var(--warn)" stroke-width="5"/>';
    g += '<circle cx="' + xM(-r) + '" cy="' + yDis + '" r="5.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<circle cx="' + xM(r) + '" cy="' + yDis + '" r="5.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';

    // Row 3: Intersection [-sqrt2, -1) U (1, sqrt2]
    g += '<line x1="' + xM(-r) + '" y1="' + yInt + '" x2="' + xM(-1) + '" y2="' + yInt + '" stroke="var(--ok)" stroke-width="5.5"/>';
    g += '<line x1="' + xM(1) + '" y1="' + yInt + '" x2="' + xM(r) + '" y2="' + yInt + '" stroke="var(--ok)" stroke-width="5.5"/>';
    g += '<circle cx="' + xM(-r) + '" cy="' + yInt + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<circle cx="' + xM(r) + '" cy="' + yInt + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<circle cx="' + xM(-1) + '" cy="' + yInt + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
    g += '<circle cx="' + xM(1) + '" cy="' + yInt + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';

    // Bottom ticks
    [[-r, '−√2'], [-1, '−1'], [1, '1'], [r, '√2']].forEach(function (tk) {
      g += '<text class="mono-t ok-t halo" x="' + xM(tk[0]) + '" y="176" text-anchor="middle" font-size="11" font-weight="600">' + tk[1] + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 5 — Esercizi 3, 4 e 5 interattivi
     ------------------------------------------------------------- */
  function initEx345() {
    var chips = document.getElementById('ex345-chips');
    var stepsEl = document.getElementById('ex345-steps');
    var svgEl = document.getElementById('ex345-svg');
    var verdictEl = document.getElementById('ex345-verdict');
    if (!chips || !stepsEl || !svgEl || !verdictEl) return;

    function drawEx3() {
      var ra = (5 - Math.sqrt(21)) / 2;
      var rb = (5 + Math.sqrt(21)) / 2;
      var xMin = -0.6, xMax = 5.8, yMin = -5.6, yMax = 4.6;
      var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
      var yM = function (v) { return 182 - ((v - yMin) / (yMax - yMin)) * 160; };
      var g = '<rect x="' + xM(rb) + '" y="22" width="' + (xM(xMax) - xM(rb)) + '" height="160" fill="var(--ok-dim)" opacity="0.58"/>';
      g += '<rect x="64" y="22" width="' + (xM(4) - 64) + '" height="160" fill="var(--surface-sunk)" opacity="0.68"/>';
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(4) + '" y1="18" x2="' + xM(4) + '" y2="188" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="4 3"/>';
      g += '<text class="mono-t risk-t halo" x="' + (xM(4) + 8) + '" y="34" text-anchor="start" font-size="10">dominio x &gt; 4 →</text>';

      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var xv = -0.4 + (5.9 * i) / 100;
        var yv = xv * xv - 5 * xv + 1;
        if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<circle cx="' + xM(ra) + '" cy="' + yM(0) + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
      g += '<circle cx="' + xM(rb) + '" cy="' + yM(0) + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<text class="mono-t risk-t halo" x="' + (xM(ra) + 8) + '" y="' + (yM(0) - 12) + '" text-anchor="start" font-size="10">x₁≈0,21 (scart.)</text>';
      g += '<text class="mono-t ok-t halo" x="' + (xM(rb) + 6) + '" y="' + (yM(0) + 18) + '" text-anchor="start" font-size="10.5" font-weight="600">x₂≈4,79</text>';

      g += '<line x1="' + xM(rb) + '" y1="200" x2="816" y2="200" stroke="var(--ok)" stroke-width="5"/>';
      g += '<circle cx="' + xM(rb) + '" cy="200" r="5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<path d="M 808 194 L 820 200 L 808 206" fill="none" stroke="var(--ok)" stroke-width="2"/>';
      svgEl.innerHTML = g;
    }

    function drawEx4() {
      var a = Math.exp(1), b = Math.exp(3);
      var xM = function (v) { return 70 + (v / 22.5) * 740; };
      var y = 112;
      var g = '<rect x="' + xM(a) + '" y="46" width="' + (xM(b) - xM(a)) + '" height="112" fill="var(--ok-dim)" opacity="0.58"/>';
      g += '<line x1="56" y1="' + y + '" x2="824" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
      g += '<line x1="' + xM(0) + '" y1="46" x2="' + xM(0) + '" y2="158" stroke="var(--risk)" stroke-width="1.4" stroke-dasharray="4 3"/>';
      g += '<text class="mono-t risk-t" x="' + xM(0) + '" y="176" text-anchor="middle" font-size="10.5">0 (x &gt; 0)</text>';
      g += '<line x1="' + xM(a) + '" y1="' + y + '" x2="' + xM(b) + '" y2="' + y + '" stroke="var(--ok)" stroke-width="6"/>';
      g += '<circle cx="' + xM(a) + '" cy="' + y + '" r="6.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.4"/>';
      g += '<circle cx="' + xM(b) + '" cy="' + y + '" r="6.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.4"/>';
      g += '<text class="mono-t ok-t" x="' + xM(a) + '" y="' + (y - 16) + '" text-anchor="middle" font-size="11.5" font-weight="600">e ≈ 2,72</text>';
      g += '<text class="mono-t ok-t" x="' + xM(b) + '" y="' + (y - 16) + '" text-anchor="middle" font-size="11.5" font-weight="600">e³ ≈ 20,09</text>';
      g += '<text class="mono-t accent-t" x="' + ((xM(a) + xM(b)) / 2) + '" y="' + (y + 32) + '" text-anchor="middle" font-size="11.5" font-weight="600">1 &lt; log x &lt; 3 ⟺ e &lt; x &lt; e³</text>';
      svgEl.innerHTML = g;
    }

    function drawEx5() {
      var r2 = Math.log(9);
      var xMin = -1.6, xMax = 2.8, yMin = -0.6, yMax = 10.6;
      var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
      var yM = function (v) { return 182 - ((v - yMin) / (yMax - yMin)) * 160; };
      var g = '<rect x="64" y="' + yM(9) + '" width="752" height="' + (yM(1) - yM(9)) + '" fill="var(--ok-dim)" opacity="0.45"/>';
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="188" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="48" y1="' + yM(1) + '" x2="832" y2="' + yM(1) + '" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="5 3"/>';
      g += '<line x1="48" y1="' + yM(9) + '" x2="832" y2="' + yM(9) + '" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t warn-t halo" x="826" y="' + (yM(1) - 5) + '" text-anchor="end" font-size="10">y = 1</text>';
      g += '<text class="mono-t warn-t halo" x="826" y="' + (yM(9) - 5) + '" text-anchor="end" font-size="10">y = 9</text>';

      var pts = [];
      for (var i = 0; i <= 110; i++) {
        var xv = -1.5 + (3.85 * i) / 110;
        var yv = Math.exp(xv);
        if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';
      g += '<circle cx="' + xM(0) + '" cy="' + yM(1) + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(r2) + '" cy="' + yM(9) + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';

      g += '<line x1="' + xM(0) + '" y1="200" x2="' + xM(r2) + '" y2="200" stroke="var(--ok)" stroke-width="5"/>';
      g += '<circle cx="' + xM(0) + '" cy="200" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(r2) + '" cy="200" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t ok-t halo" x="' + xM(0) + '" y="214" text-anchor="middle" font-size="10" font-weight="600">0</text>';
      g += '<text class="mono-t ok-t halo" x="' + xM(r2) + '" y="214" text-anchor="middle" font-size="10" font-weight="600">2 log 3 ≈ 2,20</text>';
      svgEl.innerHTML = g;
    }

    var EX = [
      {
        steps: [
          { k: 'Dominio', txt: '$x-4 &gt; 0,\\ x-1 &gt; 0,\\ x &gt; 0 \\implies x &gt; 4$' },
          { k: 'Proprietà', txt: '$\\log\\!\\left(\\frac{x(x-4)}{x-1}\\right) &gt; 0 \\implies \\frac{x(x-4)}{x-1} &gt; 1 \\implies \\frac{x^2-5x+1}{x-1} &gt; 0$' },
          { k: 'Risoluzione', txt: 'Poiché $x &gt; 4 \\implies x-1 &gt; 0$: $x^2 - 5x + 1 &gt; 0$, radici $\\frac{5 \\pm \\sqrt{21}}{2}$' },
          { k: 'Soluzione', txt: 'Intersezione con $x &gt; 4$: $S = \\left(\\frac{5+\\sqrt{21}}{2}, +\\infty\\right)$', ok: true }
        ],
        verdict: '<span>$\\log(x-4)-\\log(x-1)+\\log x &gt; 0$</span><span class="chip ok">S = ((5+√21)/2, +∞)</span>',
        draw: drawEx3
      },
      {
        steps: [
          { k: 'Dominio', txt: '$x &gt; 0$' },
          { k: 'Sostituzione', txt: '$t = \\log x \\implies t^2 - 4t + 3 &lt; 0 \\iff (t-1)(t-3) &lt; 0 \\iff 1 &lt; t &lt; 3$' },
          { k: 'Ritorno a x', txt: '$1 &lt; \\log x &lt; 3 \\iff e^1 &lt; e^{\\log x} &lt; e^3$' },
          { k: 'Soluzione', txt: '$S = (e, e^3)$ (compatibile con $x &gt; 0$)', ok: true }
        ],
        verdict: '<span>$(\\log x)^2 - 4\\log x + 3 &lt; 0$</span><span class="chip ok">S = (e, e³)</span>',
        draw: drawEx4
      },
      {
        steps: [
          { k: 'Sostituzione', txt: '$t = e^x$ (con $t &gt; 0$) $\\implies t^2 - 10t + 9 \\le 0 \\iff (t-1)(t-9) \\le 0$' },
          { k: 'In t', txt: '$1 \\le t \\le 9$ (entrambi positivi, quindi $t &gt; 0$ soddisfatta)' },
          { k: 'Ritorno a x', txt: '$1 \\le e^x \\le 9 \\iff \\log 1 \\le x \\le \\log 9 = 2\\log 3$' },
          { k: 'Soluzione', txt: '$S = [0, 2\\log 3]$ (estremi inclusi)', ok: true }
        ],
        verdict: '<span>$e^{2x} - 10e^x + 9 \\le 0$</span><span class="chip ok">S = [0, 2 log 3]</span>',
        draw: drawEx5
      }
    ];

    function render(idx) {
      var e = EX[idx];
      stepsEl.innerHTML = e.steps.map(function (s) {
        return '<div class="step-item-v' + (s.ok ? ' is-ok' : '') + '"><span class="st-k">' + s.k + '</span><span>' + s.txt + '</span></div>';
      }).join('');
      renderMath(stepsEl);
      e.draw();
      verdictEl.innerHTML = e.verdict;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-e]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      render(parseInt(b.getAttribute('data-e'), 10));
    });
    render(0);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Per quali valori di x è definita l\'identità e^(log x) = x?',
        opts: ['Per ogni x ∈ ℝ.', 'Solo per x > 0.', 'Per x ≥ 0.'],
        answer: 1,
        why: 'Il logaritmo naturale è definito soltanto per argomenti strettamente positivi.'
      },
      {
        q: 'Quale proprietà NON è in generale valida?',
        opts: ['log(ab) = log a + log b', 'log(a + b) = log a + log b', 'log(aᵇ) = b log a'],
        answer: 1,
        why: 'Il logaritmo trasforma prodotti in somme, NON somme in somme!'
      },
      {
        q: 'La disequazione log A ≤ 0 (con A > 0) è equivalente a:',
        opts: ['0 < A ≤ 1', 'A ≤ 0', 'A ≥ 1'],
        answer: 0,
        why: 'Poiché log 1 = 0 e log è strettamente crescente, serve 0 < A ≤ 1.'
      },
      {
        q: 'Qual è la soluzione esatta di 2ˣ = 5?',
        opts: ['x = 5/2', 'x = log(5) / log(2)', 'x = log(2) / log(5)'],
        answer: 1,
        why: 'Applicando log: x log 2 = log 5 ⇒ x = log 5 / log 2 ≈ 2,322.'
      },
      {
        q: 'Perché in log(x² − 1) ≤ 0 i punti −1 e 1 sono esclusi dalla soluzione [−√2, −1) ∪ (1, √2]?',
        opts: ['Perché annullano l\'argomento x² − 1 del logaritmo.', 'Perché sono numeri dispari.', 'Perché il logaritmo è decrescente.'],
        answer: 0,
        why: 'Il dominio richiede x² − 1 > 0, dunque x ≠ ±1.'
      },
      {
        q: 'Nella disequazione (log x)² − 4 log x + 3 < 0, (log x)² è uguale a 2 log x?',
        opts: ['Sì.', 'No: 2 log x = log(x²), mentre (log x)² è il quadrato dell\'intero logaritmo.', 'Solo per x > 1.'],
        answer: 1,
        why: 'Per questo occorre sostituire t = log x ottenendo t² − 4t + 3 < 0.'
      }
    ]);
  }

  initInverseHero();
  initLogPlot();
  initEx1();
  initEx2();
  initEx345();
  initQuiz();
})();
