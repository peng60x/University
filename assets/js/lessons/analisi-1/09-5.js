/* Unità 09.5 — Studio di funzioni esponenziali */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function gf(x) { return x * Math.exp(1 / (2 * x * (x - 1))); }
  function hf(x) { return x === 0 ? 0 : x * Math.exp(-1 / x); }

  /* -------------------------------------------------------------
     Fig. 1 — Grafici interattivi: g, zoom g su (0,1), h
     ------------------------------------------------------------- */
  function initExpHero() {
    var chips = document.getElementById('exp-chips');
    var svgEl = document.getElementById('exp-svg');
    var verdictEl = document.getElementById('exp-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xMin, xMax, yMin, yMax;
      if (mode === 'g') { xMin = -3.4; xMax = 4.2; yMin = -3.6; yMax = 4.5; }
      else if (mode === 'zoom') { xMin = -0.06; xMax = 1.06; yMin = -0.012; yMax = 0.098; }
      else { xMin = -3.6; xMax = 4.0; yMin = -4.2; yMax = 3.6; }

      var padL = 50, padR = 26, padT = 30, padB = 34;
      var W = 880 - padL - padR, H = 264 - padT - padB;
      function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
      function sy(y) {
        var yc = Math.max(yMin, Math.min(yMax, y));
        return padT + ((yMax - yc) / (yMax - yMin)) * H;
      }
      function plot(fn, a, b, n, color, dash, width) {
        var pts = [];
        for (var i = 0; i <= n; i++) {
          var x = a + ((b - a) * i) / n;
          var y = fn(x);
          if (!isFinite(y) || y < yMin - 0.1 || y > yMax + 0.1) continue;
          pts.push(sx(x).toFixed(1) + ',' + sy(y).toFixed(1));
        }
        if (pts.length < 2) return '';
        return '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 2.4) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linejoin="round"/>';
      }

      var s = '';
      s += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var note = '';
      if (mode === 'g') {
        [0, 1].forEach(function (xv) {
          s += '<line x1="' + sx(xv).toFixed(1) + '" y1="' + padT + '" x2="' + sx(xv).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 3"/>';
          s += '<text class="mono-t" x="' + sx(xv).toFixed(1) + '" y="' + (padT - 8) + '" text-anchor="middle" font-size="9" style="fill:var(--risk)">x=' + xv + '</text>';
        });
        s += plot(function (x) { return x; }, -3.4, 4.2, 20, 'var(--text-dim)', '5 4', 1.4);
        s += plot(gf, -3.4, -0.14, 150, 'var(--ok)', '', 2.4);
        s += plot(gf, 0.01, 0.99, 90, 'var(--accent)', '', 2.4);
        s += plot(gf, 1.15, 4.2, 160, 'var(--accent)', '', 2.4);
        // Hollow points (0,0) and (1,0)
        s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
        s += '<circle cx="' + sx(1).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
        // Extrema A, B, C
        [
          { x: -0.451606, lbl: 'A max', dx: -8, dy: -8, anc: 'end', col: 'var(--ok)' },
          { x: 0.596968, lbl: 'B max', dx: 0, dy: -12, anc: 'middle', col: 'var(--accent)' },
          { x: 1.854638, lbl: 'C min', dx: 8, dy: 14, anc: 'start', col: 'var(--accent)' }
        ].forEach(function (pt) {
          var py = gf(pt.x);
          s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + sy(py).toFixed(1) + '" r="3.9" fill="' + pt.col + '" stroke="var(--surface)" stroke-width="1.3"/>';
          s += '<text class="mono-t halo" x="' + (sx(pt.x) + pt.dx).toFixed(1) + '" y="' + (sy(py) + pt.dy).toFixed(1) + '" text-anchor="' + pt.anc + '" font-size="9.2" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
        });
        s += '<text class="mono-t muted-t" x="' + sx(3.5).toFixed(1) + '" y="' + (sy(3.5) + 18).toFixed(1) + '" font-size="9">y = x</text>';
        [-3, -2, -1, 2, 3, 4].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 20) + '" text-anchor="middle" font-size="9.2">' + t + '</text>'; });
        [-3, -2, -1, 1, 2, 3, 4].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + t + '</text>'; });
        note = '<span>$D_g=\\mathbb{R}\\setminus\\{0,1\\}$ · AV $x=0,1$ · AObl $y=x$ · $A,B$ max, $C$ min.</span><span class="chip ok">3 rami</span>';
      } else if (mode === 'zoom') {
        s += plot(gf, 0.015, 0.985, 220, 'var(--accent)', '', 2.6);
        s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
        s += '<circle cx="' + sx(1).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
        [
          { x: 0.339332, lbl: 'R flesso (0.34)', dx: -8, dy: -10, anc: 'end', col: 'var(--risk)' },
          { x: 0.596968, lbl: 'B max (0.60, 0.075)', dx: 0, dy: -12, anc: 'middle', col: 'var(--ok)' },
          { x: 0.816146, lbl: 'S flesso (0.82)', dx: 8, dy: -8, anc: 'start', col: 'var(--risk)' }
        ].forEach(function (pt) {
          var py = gf(pt.x);
          s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + sy(py).toFixed(1) + '" r="4.2" fill="' + pt.col + '" stroke="var(--surface)" stroke-width="1.3"/>';
          s += '<text class="mono-t halo" x="' + (sx(pt.x) + pt.dx).toFixed(1) + '" y="' + (sy(py) + pt.dy).toFixed(1) + '" text-anchor="' + pt.anc + '" font-size="9.2" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
        });
        [0, 0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 20) + '" text-anchor="middle" font-size="9.2">' + t.toFixed(1) + '</text>'; });
        [0, 0.03, 0.06, 0.09].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + t.toFixed(2) + '</text>'; });
        note = '<span>Ramo centrale $(0,1)$: convesso $\\to$ flesso $R$ $\\to$ concavo (max $B$) $\\to$ flesso $S$ $\\to$ convesso.</span><span class="chip accent">2 flessi</span>';
      } else {
        s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="4 3"/>';
        s += '<text class="mono-t" x="' + (sx(0) + 6).toFixed(1) + '" y="' + (padT - 8) + '" font-size="9" style="fill:var(--risk)">AV x=0 (sx)</text>';
        s += plot(function (x) { return x - 1; }, -3.2, 4.0, 20, 'var(--text-dim)', '5 4', 1.4);
        s += plot(hf, -3.6, -0.25, 160, 'var(--ok)', '', 2.4);
        s += plot(hf, 0.02, 4.0, 160, 'var(--accent)', '', 2.5);
        // Solid origin (0,0)
        s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
        s += '<text class="mono-t halo" x="' + (sx(0) + 9).toFixed(1) + '" y="' + (sy(0) + 14).toFixed(1) + '" font-size="9" font-weight="700" style="fill:var(--accent)">(0,0) incluso</text>';
        // Local max M = (-1, -e)
        s += '<circle cx="' + sx(-1).toFixed(1) + '" cy="' + sy(-Math.E).toFixed(1) + '" r="4.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.3"/>';
        s += '<text class="mono-t halo" x="' + sx(-1).toFixed(1) + '" y="' + (sy(-Math.E) + 16).toFixed(1) + '" text-anchor="middle" font-size="9.4" font-weight="700" style="fill:var(--ok)">M=(−1, −e)</text>';
        s += '<text class="mono-t muted-t" x="' + sx(3.1).toFixed(1) + '" y="' + (sy(2.1) + 18).toFixed(1) + '" font-size="9">y = x − 1</text>';
        [-3, -2, -1, 1, 2, 3, 4].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 20) + '" text-anchor="middle" font-size="9.2">' + t + '</text>'; });
        [-4, -2, 2].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + t + '</text>'; });
        note = '<span>$D_h=\\mathbb{R}$ · AV $x=0$ (da sx) · AObl $y=x-1$ · max $M=(-1,-e)$ · nessun flesso.</span><span class="chip ok">origine inclusa</span>';
      }

      svgEl.innerHTML = s;
      verdictEl.innerHTML = note;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-m]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-m'));
    });
    draw('g');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Polinomio cubico ausiliario p(x) = 2x³ - 4x² + 1
     ------------------------------------------------------------- */
  function initCubicSvg() {
    var svgEl = document.getElementById('cubic-svg');
    if (!svgEl) return;
    function pf(x) { return 2 * x * x * x - 4 * x * x + 1; }
    var xMin = -0.85, xMax = 2.25, yMin = -2.0, yMax = 1.65;
    var padL = 50, padR = 26, padT = 22, padB = 30;
    var W = 880 - padL - padR, H = 180 - padT - padB;
    function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
    function sy(y) { return padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * H; }
    var s = '';
    s += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--border)" stroke-width="1.1" stroke-dasharray="3 3"/>';
    // Vertical line x = 1 (excluded in g)
    s += '<line x1="' + sx(1).toFixed(1) + '" y1="' + padT + '" x2="' + sx(1).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 3"/>';
    s += '<text class="mono-t" x="' + (sx(1) + 4).toFixed(1) + '" y="' + (padT + 12) + '" font-size="8.9" style="fill:var(--risk)">x=1 (∉ D_g)</text>';

    var pts = [];
    for (var i = 0; i <= 200; i++) {
      var x = xMin + ((xMax - xMin) * i) / 200;
      pts.push(sx(x).toFixed(1) + ',' + sy(pf(x)).toFixed(1));
    }
    s += '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>';
    // Roots alpha, beta, gamma
    [
      { x: -0.451606, lbl: 'α≈−0.45', dy: -11 },
      { x: 0.596968, lbl: 'β≈0.60', dy: -11 },
      { x: 1.854638, lbl: 'γ≈1.85', dy: -11 }
    ].forEach(function (o) {
      s += '<circle cx="' + sx(o.x).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.3"/>';
      s += '<text class="mono-t halo" x="' + sx(o.x).toFixed(1) + '" y="' + (sy(0) + o.dy).toFixed(1) + '" text-anchor="middle" font-size="9.2" font-weight="700" style="fill:var(--ok)">' + o.lbl + '</text>';
    });
    // Extrema of p
    s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(1).toFixed(1) + '" r="3.6" fill="var(--accent)"/>';
    s += '<text class="mono-t halo" x="' + (sx(0) - 6).toFixed(1) + '" y="' + (sy(1) - 7).toFixed(1) + '" text-anchor="end" font-size="8.8">p(0)=1</text>';
    s += '<circle cx="' + sx(4 / 3).toFixed(1) + '" cy="' + sy(-37 / 27).toFixed(1) + '" r="3.6" fill="var(--accent)"/>';
    s += '<text class="mono-t halo" x="' + sx(4 / 3).toFixed(1) + '" y="' + (sy(-37 / 27) + 15).toFixed(1) + '" text-anchor="middle" font-size="8.8">p(4/3)=−37/27</text>';
    [-0.5, 0, 0.5, 1, 1.5, 2].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 18) + '" text-anchor="middle" font-size="9">' + t + '</text>'; });
    [-1, 0, 1].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + t + '</text>'; });
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Scarti dall'asintoto obliquo: g(x)-x e h(x)-(x-1)
     ------------------------------------------------------------- */
  function initAsymSvg() {
    var svgEl = document.getElementById('h-asym-svg');
    if (!svgEl) return;
    var xMin = -6, xMax = 6, yMin = -0.65, yMax = 0.65;
    var padL = 50, padR = 26, padT = 28, padB = 28;
    var W = 880 - padL - padR, H = 162 - padT - padB;
    function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
    function sy(y) { return padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * H; }
    function dg(x) { return gf(x) - x; }
    function dh(x) { return hf(x) - (x - 1); }

    var s = '';
    s += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';
    // Legend above
    s += '<line x1="60" y1="14" x2="86" y2="14" stroke="var(--accent)" stroke-width="2.4"/>';
    s += '<text class="mono-t" x="92" y="18" font-size="9.8">g(x) − x → 0  (asint. y = x)</text>';
    s += '<line x1="305" y1="14" x2="331" y2="14" stroke="var(--ok)" stroke-width="2.4"/>';
    s += '<text class="mono-t" x="337" y="18" font-size="9.8">h(x) − (x − 1) → 0  (asint. y = x − 1)</text>';

    function seg(fn, a, b, n, col) {
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var x = a + ((b - a) * i) / n;
        var y = fn(x);
        if (!isFinite(y) || Math.abs(y) > yMax + 0.05) continue;
        pts.push(sx(x).toFixed(1) + ',' + sy(y).toFixed(1));
      }
      return pts.length > 1 ? '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="' + col + '" stroke-width="2.3" stroke-linejoin="round"/>' : '';
    }
    s += seg(dg, -6, -0.6, 90, 'var(--accent)');
    s += seg(dg, 1.55, 6, 90, 'var(--accent)');
    s += seg(dh, -6, -0.8, 90, 'var(--ok)');
    s += seg(dh, 0.45, 6, 90, 'var(--ok)');

    s += '<text class="mono-t muted-t" x="' + sx(-4.5).toFixed(1) + '" y="' + (sy(-0.35) + 12).toFixed(1) + '" font-size="9">sotto l’asintoto (&lt;0)</text>';
    s += '<text class="mono-t muted-t" x="' + sx(3.4).toFixed(1) + '" y="' + (sy(0.35) - 4).toFixed(1) + '" font-size="9">sopra l’asintoto (&gt;0)</text>';
    [-6, -4, -2, 0, 2, 4, 6].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 17) + '" text-anchor="middle" font-size="9">' + t + '</text>'; });
    [-0.5, 0, 0.5].forEach(function (t) { s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(t) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + t + '</text>'; });
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Rette reali a confronto: g vs h
     ------------------------------------------------------------- */
  function initCompareSvg() {
    var svgEl = document.getElementById('sign-compare-svg');
    if (!svgEl) return;
    function sx(x) { return 120 + ((x + 2.2) / 5.2) * 725; }
    var s = '';
    // Row 1: g(x)
    var y1 = 44;
    s += '<text class="mono-t" x="20" y="' + (y1 + 4) + '" font-size="10.5" font-weight="700" style="fill:var(--accent)">g(x)</text>';
    s += '<line x1="115" y1="' + y1 + '" x2="855" y2="' + y1 + '" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>';
    s += '<rect x="' + sx(-2.1).toFixed(1) + '" y="' + (y1 - 14) + '" width="' + (sx(0) - sx(-2.1)).toFixed(1) + '" height="28" rx="4" fill="var(--ok)" fill-opacity="0.12"/>';
    s += '<rect x="' + sx(0).toFixed(1) + '" y="' + (y1 - 14) + '" width="' + (sx(1) - sx(0)).toFixed(1) + '" height="28" rx="4" fill="var(--accent)" fill-opacity="0.12"/>';
    s += '<rect x="' + sx(1).toFixed(1) + '" y="' + (y1 - 14) + '" width="' + (845 - sx(1)).toFixed(1) + '" height="28" rx="4" fill="var(--accent)" fill-opacity="0.12"/>';
    [0, 1].forEach(function (xv) {
      s += '<circle cx="' + sx(xv).toFixed(1) + '" cy="' + y1 + '" r="4.8" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.1"/>';
      s += '<text class="mono-t" x="' + sx(xv).toFixed(1) + '" y="' + (y1 + 26) + '" text-anchor="middle" font-size="8.8" style="fill:var(--risk)">' + xv + ' (buco)</text>';
    });
    [
      { x: -0.452, lbl: 'α max', col: 'var(--ok)' },
      { x: 0.597, lbl: 'β max', col: 'var(--accent)' },
      { x: 1.855, lbl: 'γ min', col: 'var(--accent)' }
    ].forEach(function (pt) {
      s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + y1 + '" r="3.8" fill="' + pt.col + '"/>';
      s += '<text class="mono-t" x="' + sx(pt.x).toFixed(1) + '" y="' + (y1 - 20) + '" text-anchor="middle" font-size="8.7" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
    });
    // Flussi R, S tiny markers
    [0.339, 0.816].forEach(function (xv) {
      s += '<rect x="' + (sx(xv) - 2.5).toFixed(1) + '" y="' + (y1 - 2.5) + '" width="5" height="5" fill="var(--risk)"/>';
    });

    // Row 2: h(x)
    var y2 = 108;
    s += '<text class="mono-t" x="20" y="' + (y2 + 4) + '" font-size="10.5" font-weight="700" style="fill:var(--ok)">h(x)</text>';
    s += '<line x1="115" y1="' + y2 + '" x2="855" y2="' + y2 + '" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>';
    s += '<rect x="' + sx(-2.1).toFixed(1) + '" y="' + (y2 - 14) + '" width="' + (sx(0) - sx(-2.1)).toFixed(1) + '" height="28" rx="4" fill="var(--ok)" fill-opacity="0.12"/>';
    s += '<rect x="' + sx(0).toFixed(1) + '" y="' + (y2 - 14) + '" width="' + (845 - sx(0)).toFixed(1) + '" height="28" rx="4" fill="var(--accent)" fill-opacity="0.12"/>';
    s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + y2 + '" r="4.8" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
    s += '<text class="mono-t" x="' + sx(0).toFixed(1) + '" y="' + (y2 + 26) + '" text-anchor="middle" font-size="8.8" style="fill:var(--accent)">0 (pieno, disc.)</text>';
    s += '<circle cx="' + sx(-1).toFixed(1) + '" cy="' + y2 + '" r="4.1" fill="var(--ok)"/>';
    s += '<text class="mono-t" x="' + sx(-1).toFixed(1) + '" y="' + (y2 - 20) + '" text-anchor="middle" font-size="8.8" font-weight="700" style="fill:var(--ok)">−1 (max −e)</text>';
    s += '<text class="mono-t muted-t" x="' + sx(1.5).toFixed(1) + '" y="' + (y2 + 26) + '" text-anchor="middle" font-size="8.9">sempre crescente e convessa (y &gt; x − 1)</text>';
    s += '<text class="mono-t muted-t" x="' + sx(-1.6).toFixed(1) + '" y="' + (y2 + 26) + '" text-anchor="middle" font-size="8.5">concava</text>';
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;

    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il dominio e il segno di g(x) = x · e^(1 / (2x(x − 1)))?',
        opts: [
          'Solo x > 1, perché l’esponente deve essere positivo.',
          'ℝ \\ {0, 1}; negativa per x < 0 e positiva su (0, 1) ∪ (1, +∞).',
          'ℝ, sempre positiva perché contiene un esponenziale.',
          'ℝ \\ {0, 1}, sempre positiva.'
        ],
        answer: 1,
        why: 'e^t esiste per ogni t ∈ ℝ ed è sempre > 0: si escludono solo gli zeri del denominatore (0 e 1) e il segno coincide con quello di x.'
      },
      {
        q: 'Quanto valgono i limiti sinistro e destro in x = 0 per g(x) e per h(x)?',
        opts: [
          'Entrambi 0.',
          'Entrambi −∞ da sinistra e 0 da destra.',
          '+∞ da sinistra e 0 da destra.',
          '−∞ da sinistra e +∞ da destra.'
        ],
        answer: 1,
        why: 'Per x → 0⁻, x < 0 ed e^u diverge (con t = −1/x → +∞), dando −∞; per x → 0⁺ si ha 0 · 0 = 0.'
      },
      {
        q: 'Quali sono gli asintoti obliqui bilateri di g(x) e h(x) per x → ±∞?',
        opts: [
          'y = x per entrambe.',
          'y = x per g(x) e y = x − 1 per h(x).',
          'y = x − 1 per g(x) e y = x per h(x).',
          'Nessun asintoto obliquo perché e^u → 1.'
        ],
        answer: 1,
        why: 'Con Taylor xe^u = x + xu + o(xu): per g si ha xu = 1/(2(x−1)) → 0 (q = 0); per h si ha xu = −1 (q = −1).'
      },
      {
        q: 'Perché in g(x) si introduce il polinomio ausiliario p(x) = 2x³ − 4x² + 1?',
        opts: [
          'Perché i suoi estremi x = 0 e x = 4/3 coincidono con gli estremi di g.',
          'Per dimostrare esistenza, unicità e posizione delle 3 radici α < 0 < β < 1 < γ < 2 che determinano il segno di p(x)/x.',
          'Per sostituire il numeratore di g(x).',
          'Per calcolare direttamente l’asintoto obliquo.'
        ],
        answer: 1,
        why: 'g′ ha lo stesso segno di p(x)/x: lo studio di p′ = 2x(3x−4) e dei valori p(0)=1, p(1)=−1, p(4/3)=−37/27, p(2)=1 isola esattamente tre radici.'
      },
      {
        q: 'Per h(x) = x · e^(−1/x) (x ≠ 0), h(0) = 0, cosa si può affermare in x = 0?',
        opts: [
          'È un punto di flesso perché h″ cambia segno da − a +.',
          'È un punto di minimo locale su tutto ℝ.',
          'È una discontinuità di 2ª specie (non derivabile, continua solo da destra), quindi NON è un flesso.',
          'h è continua e derivabile con h′(0) = 0.'
        ],
        answer: 2,
        why: 'Da sinistra h → −∞, quindi il limite bilatero non esiste: zero non è un flesso né un estremo locale su ℝ (pur essendo h′₊(0) = 0).'
      },
      {
        q: 'Qual è l’estremo locale di h(x) e quale la sua immagine su tutto ℝ?',
        opts: [
          'Max locale in (−1, −e); Im(h) = (−∞, −e] ∪ [0, +∞).',
          'Min locale in (−1, −e); Im(h) = [−e, +∞).',
          'Max globale in (−1, −e); Im(h) = (−∞, −e].',
          'Nessun estremo locale; Im(h) = ℝ.'
        ],
        answer: 0,
        why: 'h′ = e^(−1/x)(x+1)/x si annulla in −1 passando da + a − (max locale −e); il ramo destro copre [0, +∞).'
      }
    ]);
  }

  function boot() {
    initExpHero();
    initCubicSvg();
    initAsymSvg();
    initCompareSvg();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
