/* Unità 04.1 — Limite fondamentale del seno e o-piccolo di Landau */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Costruzione geometrica sulla circonferenza unitaria
     ------------------------------------------------------------- */
  function initUnitCircle() {
    var slider = document.getElementById('ang-slider');
    var sliderVal = document.getElementById('ang-slider-val');
    var presets = document.getElementById('geom-presets');
    var svgEl = document.getElementById('unit-svg');
    var ohpEl = document.getElementById('area-ohp');
    var oupEl = document.getElementById('area-oup');
    var ouqEl = document.getElementById('area-ouq');
    var sqzEl = document.getElementById('ang-squeeze');
    if (!slider || !svgEl) return;

    function draw(x) {
      var c = Math.cos(x);
      var s = Math.sin(x);
      var t = Math.tan(x);
      var deg = (x * 180) / Math.PI;

      if (sliderVal) sliderVal.textContent = fmtIt(x, 2);

      var aOHP = 0.5 * s * c;
      var aOUP = 0.5 * x;
      var aOUQ = 0.5 * t;
      if (ohpEl) ohpEl.textContent = fmtIt(aOHP, 4);
      if (oupEl) oupEl.textContent = fmtIt(aOUP, 4);
      if (ouqEl) ouqEl.textContent = fmtIt(aOUQ, 4);
      if (sqzEl) {
        sqzEl.textContent = fmtIt(c, 3) + ' ≤ ' + fmtIt(s / x, 4) + ' ≤ ' + fmtIt(1 / c, 3) + '  (' + Math.round(deg) + '°)';
      }

      // Coordinate transform: fit u in [-0.15, 1.45], v in [-0.14, 1.15] (clamp Q visual if tall)
      var W = 880, H = 310;
      var ox = 155, oy = 262;
      var scale = 212;
      var px = function (u) { return ox + u * scale; };
      var py = function (v) { return oy - v * scale; };

      var Pu = c, Pv = s;
      var Qu = 1, Qv = t;
      var QvClamped = Math.min(Qv, 1.16);
      var clipped = Qv > 1.16;

      var g = '';

      // Subtle guide grid
      g += '<line x1="' + px(-0.18).toFixed(1) + '" y1="' + py(0).toFixed(1) + '" x2="' + px(1.52).toFixed(1) + '" y2="' + py(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3" marker-end="url(#ah-main)"/>';
      g += '<line x1="' + px(0).toFixed(1) + '" y1="' + py(-0.15).toFixed(1) + '" x2="' + px(0).toFixed(1) + '" y2="' + py(1.16).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3" marker-end="url(#ah-main)"/>';
      g += '<text class="mono-t" x="' + px(1.56).toFixed(1) + '" y="' + (py(0) + 4).toFixed(1) + '" font-size="11.5" style="fill:var(--text-dim)">u</text>';
      g += '<text class="mono-t" x="' + (px(0) - 4).toFixed(1) + '" y="' + (py(1.16) - 8).toFixed(1) + '" text-anchor="middle" font-size="11.5" style="fill:var(--text-dim)">v</text>';

      // Shaded regions (largest to smallest): OUQ (orange), sector OUP (blue), OHP (green)
      g += '<polygon points="' + px(0).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(1).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Qu).toFixed(1) + ',' + py(QvClamped).toFixed(1) + '" fill="var(--warn)" opacity="0.16"/>';

      g += '<path d="M ' + px(0).toFixed(1) + ' ' + py(0).toFixed(1) + ' L ' + px(1).toFixed(1) + ' ' + py(0).toFixed(1) + ' A ' + scale + ' ' + scale + ' 0 0 0 ' + px(Pu).toFixed(1) + ' ' + py(Pv).toFixed(1) + ' Z" fill="var(--accent)" opacity="0.20"/>';

      g += '<polygon points="' + px(0).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Pu).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Pu).toFixed(1) + ',' + py(Pv).toFixed(1) + '" fill="var(--ok)" opacity="0.28"/>';

      // Quarter unit circle arc
      g += '<path d="M ' + px(1).toFixed(1) + ' ' + py(0).toFixed(1) + ' A ' + scale + ' ' + scale + ' 0 0 0 ' + px(0).toFixed(1) + ' ' + py(1).toFixed(1) + '" fill="none" stroke="var(--text-dim)" stroke-width="1.3"/>';

      // Dashed vertical tangent line at u = 1
      g += '<line x1="' + px(1).toFixed(1) + '" y1="' + py(-0.06).toFixed(1) + '" x2="' + px(1).toFixed(1) + '" y2="' + py(1.13).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="4 4"/>';

      // Borders of triangles & arc UP
      g += '<polyline points="' + px(0).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Qu).toFixed(1) + ',' + py(QvClamped).toFixed(1) + ' ' + px(1).toFixed(1) + ',' + py(0).toFixed(1) + '" fill="none" stroke="var(--warn)" stroke-width="2"/>';
      g += '<polyline points="' + px(0).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Pu).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Pu).toFixed(1) + ',' + py(Pv).toFixed(1) + '" fill="none" stroke="var(--ok)" stroke-width="2"/>';
      g += '<path d="M ' + px(1).toFixed(1) + ' ' + py(0).toFixed(1) + ' A ' + scale + ' ' + scale + ' 0 0 0 ' + px(Pu).toFixed(1) + ' ' + py(Pv).toFixed(1) + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Right angle marks at H and U
      var ra = 0.04;
      g += '<polyline points="' + px(Pu - ra).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(Pu - ra).toFixed(1) + ',' + py(ra).toFixed(1) + ' ' + px(Pu).toFixed(1) + ',' + py(ra).toFixed(1) + '" fill="none" stroke="var(--ok)" stroke-width="1.1"/>';
      g += '<polyline points="' + px(1 - ra).toFixed(1) + ',' + py(0).toFixed(1) + ' ' + px(1 - ra).toFixed(1) + ',' + py(ra).toFixed(1) + ' ' + px(1).toFixed(1) + ',' + py(ra).toFixed(1) + '" fill="none" stroke="var(--warn)" stroke-width="1.1"/>';

      // Angle arc x
      var ar = 0.22;
      g += '<path d="M ' + px(ar).toFixed(1) + ' ' + py(0).toFixed(1) + ' A ' + (ar * scale).toFixed(1) + ' ' + (ar * scale).toFixed(1) + ' 0 0 0 ' + px(ar * c).toFixed(1) + ' ' + py(ar * s).toFixed(1) + '" fill="none" stroke="var(--text)" stroke-width="1.2"/>';
      var midA = x / 2;
      g += '<text class="mono-t halo" x="' + px(0.30 * Math.cos(midA)).toFixed(1) + '" y="' + (py(0.30 * Math.sin(midA)) + 4).toFixed(1) + '" font-size="11.5" font-weight="600" style="fill:var(--text)">x</text>';

      // Points O, U, P, H, Q (nudge H left and U right when angle is small)
      var closeHU = c > 0.88;
      var pts = [
        [0, 0, 'O', -14, 16, 'end'],
        [Pu, 0, 'H', closeHU ? -8 : 0, 19, closeHU ? 'end' : 'middle'],
        [1, 0, 'U', closeHU ? 8 : 12, 16, 'start'],
        [Pu, Pv, 'P', -10, -10, 'end'],
        [Qu, QvClamped, clipped ? 'Q (fuori scala)' : 'Q', 12, 4, 'start']
      ];
      pts.forEach(function (pt) {
        g += '<circle cx="' + px(pt[0]).toFixed(1) + '" cy="' + py(pt[1]).toFixed(1) + '" r="3.8" fill="var(--text)" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t halo" x="' + (px(pt[0]) + pt[3]).toFixed(1) + '" y="' + (py(pt[1]) + pt[4]).toFixed(1) + '" text-anchor="' + pt[5] + '" font-size="11.5" font-weight="700" style="fill:var(--text)">' + pt[2] + '</text>';
      });

      // Right-hand side legend & live inequality panel inside SVG
      var lx = 540;
      g += '<rect x="' + lx + '" y="24" width="318" height="252" rx="10" fill="var(--surface-2)" stroke="var(--border)" stroke-width="1.2"/>';
      g += '<text class="mono-t" x="' + (lx + 18) + '" y="48" font-size="10.5" font-weight="700" style="fill:var(--text-dim)">INCLUSIONE DELLE TRE FIGURE</text>';

      g += '<rect x="' + (lx + 18) + '" y="64" width="14" height="14" rx="3" fill="var(--ok)" opacity="0.5" stroke="var(--ok)" stroke-width="1.3"/>';
      g += '<text x="' + (lx + 40) + '" y="75" font-size="12" font-weight="600" style="fill:var(--text)">Triangolo OHP</text>';
      g += '<text class="mono-t" x="' + (lx + 40) + '" y="92" font-size="10.5" style="fill:var(--text-dim)">OH = cos x,  HP = sin x</text>';

      g += '<rect x="' + (lx + 18) + '" y="108" width="14" height="14" rx="3" fill="var(--accent)" opacity="0.35" stroke="var(--accent)" stroke-width="1.3"/>';
      g += '<text x="' + (lx + 40) + '" y="119" font-size="12" font-weight="600" style="fill:var(--text)">Settore circolare OUP</text>';
      g += '<text class="mono-t" x="' + (lx + 40) + '" y="136" font-size="10.5" style="fill:var(--text-dim)">arco UP = x (radianti)</text>';

      g += '<rect x="' + (lx + 18) + '" y="152" width="14" height="14" rx="3" fill="var(--warn)" opacity="0.35" stroke="var(--warn)" stroke-width="1.3"/>';
      g += '<text x="' + (lx + 40) + '" y="163" font-size="12" font-weight="600" style="fill:var(--text)">Triangolo OUQ</text>';
      g += '<text class="mono-t" x="' + (lx + 40) + '" y="180" font-size="10.5" style="fill:var(--text-dim)">OU = 1,  UQ = tan x</text>';

      g += '<line x1="' + (lx + 18) + '" y1="196" x2="' + (lx + 300) + '" y2="196" stroke="var(--border)" stroke-width="1"/>';
      g += '<text class="mono-t" x="' + (lx + 18) + '" y="218" font-size="10.5" font-weight="700" style="fill:var(--accent)">RAPPORTO INTRAPPOLATO</text>';
      g += '<text class="mono-t" x="' + (lx + 18) + '" y="238" font-size="11.5" style="fill:var(--text)">cos x  ≤  sin x / x  ≤  1 / cos x</text>';
      g += '<text class="mono-t" x="' + (lx + 18) + '" y="259" font-size="12" font-weight="700" style="fill:var(--ok)">' + fmtIt(c, 3) + '  ≤  ' + fmtIt(s / x, 4) + '  ≤  ' + fmtIt(1 / c, 3) + '</text>';

      svgEl.innerHTML = g;
    }

    slider.addEventListener('input', function () {
      if (presets) presets.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.remove('is-active'); });
      draw(parseFloat(slider.value));
    });

    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ang]');
        if (!b) return;
        presets.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        var v = parseFloat(b.getAttribute('data-ang'));
        slider.value = v.toFixed(2);
        draw(v);
      });
    }

    draw(0.61);
  }

  /* -------------------------------------------------------------
     Fig. 2 — Teorema del confronto bilaterale vicino a 0
     ------------------------------------------------------------- */
  function initSqueezePlot() {
    var chips = document.getElementById('sqz-chips');
    var svgEl = document.getElementById('sqz-svg');
    var verdictEl = document.getElementById('sqz-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(span) {
      var W = 880, H = 245;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var yMin = 0.45;
      var yMax = Math.max(1.16, 1 / Math.cos(span) + 0.08);
      if (span <= 0.52) yMin = 0.84;
      if (span <= 0.22) { yMin = 0.965; yMax = 1.035; }

      var xM = function (x) { return padL + ((x + span) / (2 * span)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';

      // Top legend row clear of curves
      var legY = 16;
      g += '<line x1="' + padL + '" y1="' + legY + '" x2="' + (padL + 22) + '" y2="' + legY + '" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="' + (legY + 4) + '" font-size="11" style="fill:var(--warn)">1 / cos x</text>';
      g += '<line x1="' + (padL + 115) + '" y1="' + legY + '" x2="' + (padL + 137) + '" y2="' + legY + '" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 143) + '" y="' + (legY + 4) + '" font-size="11" font-weight="600" style="fill:var(--accent)">sin x / x (x ≠ 0)</text>';
      g += '<line x1="' + (padL + 285) + '" y1="' + legY + '" x2="' + (padL + 307) + '" y2="' + legY + '" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 313) + '" y="' + (legY + 4) + '" font-size="11" style="fill:var(--ok)">cos x</text>';

      // Shaded squeeze envelope
      var upper = [], lower = [], sincL = [], sincR = [];
      var steps = 120;
      for (var i = 0; i <= steps; i++) {
        var x = -span + (2 * span * i) / steps;
        upper.push(xM(x).toFixed(1) + ',' + yM(1 / Math.cos(x)).toFixed(1));
        lower.unshift(xM(x).toFixed(1) + ',' + yM(Math.cos(x)).toFixed(1));
        if (Math.abs(x) > span * 0.015) {
          var sv = Math.sin(x) / x;
          if (x < 0) sincL.push(xM(x).toFixed(1) + ',' + yM(sv).toFixed(1));
          else sincR.push(xM(x).toFixed(1) + ',' + yM(sv).toFixed(1));
        }
      }
      g += '<polygon points="' + upper.concat(lower).join(' ') + '" fill="var(--accent)" opacity="0.10"/>';

      // Axes & y = 1 line
      g += '<line x1="' + padL + '" y1="' + yM(1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3 3"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Curves
      var upperLine = upper.join(' ');
      var lowerLine = lower.slice().reverse().join(' ');
      g += '<polyline points="' + upperLine + '" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<polyline points="' + lowerLine + '" fill="none" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<polyline points="' + sincL.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<polyline points="' + sincR.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Hollow hole at (0, 1)
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';

      // Tick labels
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5">1</text>';
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(yMin) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">' + fmtIt(yMin, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(yMax) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">' + fmtIt(yMax, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(-span).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">−' + fmtIt(span, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600">0</text>';
      g += '<text class="mono-t muted-t" x="' + xM(span).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">+' + fmtIt(span, 2) + '</text>';

      svgEl.innerHTML = g;

      var c = Math.cos(span);
      var gap = (1 / c) - c;
      verdictEl.innerHTML = '<span>Agli estremi $x = \\pm ' + fmtIt(span, 2).replace(',', '{,}') + '$: $\\cos x \\approx ' + fmtIt(c, 4).replace(',', '{,}') + '$, $1/\\cos x \\approx ' + fmtIt(1 / c, 4).replace(',', '{,}') + '$.</span><span class="chip ok">ampiezza banda ≈ ' + fmtIt(gap, 4) + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-span]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-span')));
    });
    draw(1.05);
  }

  /* -------------------------------------------------------------
     Fig. 3 — sin x vs x ed errore relativo q(x)
     ------------------------------------------------------------- */
  function initDevPlot() {
    var chips = document.getElementById('dev-chips');
    var svgEl = document.getElementById('dev-svg');
    var verdictEl = document.getElementById('dev-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(z) {
      var W = 880, H = 245;
      // Split into two side-by-side panels inside SVG
      var padT = 36, padB = 34;

      // Left panel: sin x and y = x
      var l0 = 56, l1 = 415;
      var xL = function (x) { return l0 + ((x + z) / (2 * z)) * (l1 - l0); };
      var yL = function (y) { return H - padB - ((y + z) / (2 * z)) * (H - padT - padB); };

      // Right panel: relative error |q(x)| = |sin x/x - 1|
      var r0 = 496, r1 = 842;
      var qMax = Math.max(0.01, 1 - Math.sin(z) / z) * 1.18;
      var xR = function (x) { return r0 + ((x + z) / (2 * z)) * (r1 - r0); };
      var yR = function (q) { return H - padB - (q / qMax) * (H - padT - padB); };

      var g = '';

      // Panel titles
      g += '<text class="mono-t" x="' + l0 + '" y="18" font-size="11" font-weight="700" style="fill:var(--text-dim)">A · sin x  e  retta y = x</text>';
      g += '<text class="mono-t" x="' + r0 + '" y="18" font-size="11" font-weight="700" style="fill:var(--risk)">B · Errore relativo |q(x)| = |sin x/x − 1|</text>';

      // Left axes
      g += '<line x1="' + l0 + '" y1="' + yL(0).toFixed(1) + '" x2="' + l1 + '" y2="' + yL(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      g += '<line x1="' + xL(0).toFixed(1) + '" y1="' + padT + '" x2="' + xL(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      // Right axes
      g += '<line x1="' + r0 + '" y1="' + (H - padB) + '" x2="' + r1 + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      g += '<line x1="' + xR(0).toFixed(1) + '" y1="' + padT + '" x2="' + xR(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      var ptsSin = [], ptsLine = [], ptsQ = [];
      for (var i = 0; i <= 100; i++) {
        var x = -z + (2 * z * i) / 100;
        ptsSin.push(xL(x).toFixed(1) + ',' + yL(Math.sin(x)).toFixed(1));
        ptsLine.push(xL(x).toFixed(1) + ',' + yL(x).toFixed(1));
        var q = Math.abs(x) < 1e-6 ? 0 : Math.abs(Math.sin(x) / x - 1);
        ptsQ.push(xR(x).toFixed(1) + ',' + yR(q).toFixed(1));
      }
      g += '<polyline points="' + ptsLine.join(' ') + '" fill="none" stroke="var(--text-dim)" stroke-width="1.8" stroke-dasharray="5 3"/>';
      g += '<polyline points="' + ptsSin.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<polyline points="' + ptsQ.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.5"/>';
      g += '<circle cx="' + xR(0).toFixed(1) + '" cy="' + yR(0).toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';

      // Clean legend in Panel A upper-left clear of the diagonals
      g += '<line x1="' + (l0 + 8) + '" y1="' + (padT + 10) + '" x2="' + (l0 + 28) + '" y2="' + (padT + 10) + '" stroke="var(--text-dim)" stroke-width="1.8" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (l0 + 34) + '" y="' + (padT + 14) + '" font-size="10.5" style="fill:var(--text-dim)">y = x</text>';
      g += '<line x1="' + (l0 + 8) + '" y1="' + (padT + 27) + '" x2="' + (l0 + 28) + '" y2="' + (padT + 27) + '" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (l0 + 34) + '" y="' + (padT + 31) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">sin x</text>';
      g += '<text class="mono-t muted-t" x="' + l0 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">−' + fmtIt(z, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xL(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
      g += '<text class="mono-t muted-t" x="' + l1 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">+' + fmtIt(z, 2) + '</text>';

      // Labels right
      g += '<text class="mono-t muted-t" x="' + (r0 - 6) + '" y="' + (yR(qMax * 0.85) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">' + fmtIt(qMax * 0.85, 3) + '</text>';
      g += '<text class="mono-t muted-t" x="' + (r0 - 6) + '" y="' + (H - padB + 4) + '" text-anchor="end" font-size="9.5">0</text>';
      g += '<text class="mono-t muted-t" x="' + r0 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">−' + fmtIt(z, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xR(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
      g += '<text class="mono-t muted-t" x="' + r1 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">+' + fmtIt(z, 2) + '</text>';

      svgEl.innerHTML = g;

      var qEdge = Math.abs(Math.sin(z) / z - 1);
      var absEdge = Math.abs(Math.sin(z) - z);
      verdictEl.innerHTML = '<span>A $x = ' + fmtIt(z, 2).replace(',', '{,}') + '$: $|\\sin x - x| \\approx ' + fmtIt(absEdge, 4).replace(',', '{,}') + '$.</span><span class="chip risk">|q(' + fmtIt(z, 2) + ')| ≈ ' + fmtIt(qEdge, 4) + ' → 0</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-z]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-z')));
    });
    draw(1.40);
  }

  /* -------------------------------------------------------------
     Fig. 4 — Classi o(g(x)): x² e x³ in o(x) (x→0) vs x in o(x²) (x→+∞)
     ------------------------------------------------------------- */
  function initClassPlot() {
    var chips = document.getElementById('cls-chips');
    var svgEl = document.getElementById('cls-svg');
    var verdictEl = document.getElementById('cls-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var W = 880, H = 242;
      var padL = 62, padR = 60, padT = 36, padB = 34;
      var g = '';

      if (mode === 'zero') {
        var xMax = 1.05, yMax = 1.12;
        var xM = function (x) { return padL + (x / xMax) * (W - padL - padR); };
        var yM = function (y) { return H - padB - (y / yMax) * (H - padT - padB); };

        // Top legend
        g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" style="fill:var(--text-dim)">g(x) = x</text>';
        g += '<line x1="' + (padL + 120) + '" y1="16" x2="' + (padL + 142) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<text class="mono-t" x="' + (padL + 148) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">r₁(x) = x² ∈ o(x)</text>';
        g += '<line x1="' + (padL + 295) + '" y1="16" x2="' + (padL + 317) + '" y2="16" stroke="var(--ok)" stroke-width="2.6"/>';
        g += '<text class="mono-t" x="' + (padL + 323) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">r₂(x) = x³ ∈ o(x)</text>';

        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR + 8) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var p1 = [], p2 = [], p3 = [];
        for (var i = 0; i <= 100; i++) {
          var x = (xMax * i) / 100;
          p1.push(xM(x).toFixed(1) + ',' + yM(x).toFixed(1));
          p2.push(xM(x).toFixed(1) + ',' + yM(x * x).toFixed(1));
          p3.push(xM(x).toFixed(1) + ',' + yM(x * x * x).toFixed(1));
        }
        g += '<polyline points="' + p1.join(' ') + '" fill="none" stroke="var(--text-dim)" stroke-width="1.8" stroke-dasharray="5 3"/>';
        g += '<polyline points="' + p2.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<polyline points="' + p3.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';

        // Highlight gap at x = 0.65: place label cleanly in open space below x^3 with leader line
        var xg = 0.65;
        var yMid = (xg * xg + xg * xg * xg) / 2;
        g += '<line x1="' + xM(xg).toFixed(1) + '" y1="' + yM(xg * xg).toFixed(1) + '" x2="' + xM(xg).toFixed(1) + '" y2="' + yM(xg * xg * xg).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.2"/>';
        g += '<line x1="' + (xM(xg) + 3).toFixed(1) + '" y1="' + yM(yMid).toFixed(1) + '" x2="' + xM(0.75).toFixed(1) + '" y2="' + yM(0.14).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="3 2"/>';
        g += '<circle cx="' + xM(xg).toFixed(1) + '" cy="' + yM(xg * xg).toFixed(1) + '" r="3.6" fill="var(--accent)"/>';
        g += '<circle cx="' + xM(xg).toFixed(1) + '" cy="' + yM(xg * xg * xg).toFixed(1) + '" r="3.6" fill="var(--ok)"/>';
        g += '<text class="mono-t halo" x="' + (xM(0.76) + 2).toFixed(1) + '" y="' + (yM(0.14) + 4).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">x² − x³ ≠ 0</text>';

        g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + xM(0.5).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0,5</text>';
        g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">1</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10">1</text>';

        verdictEl.innerHTML = '<span>Per $x \\to 0$: $x^2/x = x \\to 0$ e $x^3/x = x^2 \\to 0$. Stessa classe $o(x)$, funzioni distinte.</span><span class="chip risk">x² ≠ x³</span>';
      } else {
        var xMaxI = 10, yMaxI = 105;
        var xMI = function (x) { return padL + (x / xMaxI) * (W - padL - padR); };
        var yMI = function (y) { return H - padB - (y / yMaxI) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" style="fill:var(--text-dim)">g(x) = x² → +∞</text>';
        g += '<line x1="' + (padL + 150) + '" y1="16" x2="' + (padL + 172) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<text class="mono-t" x="' + (padL + 178) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = x → +∞  (ma x ∈ o(x²)!)</text>';

        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR + 8) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var pg = [], pf = [];
        for (var j = 0; j <= 100; j++) {
          var xi = (xMaxI * j) / 100;
          pg.push(xMI(xi).toFixed(1) + ',' + yMI(xi * xi).toFixed(1));
          pf.push(xMI(xi).toFixed(1) + ',' + yMI(xi).toFixed(1));
        }
        g += '<polyline points="' + pg.join(' ') + '" fill="none" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="5 3"/>';
        g += '<polyline points="' + pf.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<text class="mono-t halo" x="' + (xMI(8.2) - 8).toFixed(1) + '" y="' + (yMI(8.2 * 8.2) - 10).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--text-dim)">x²</text>';
        g += '<text class="mono-t halo" x="' + (xMI(9.4)).toFixed(1) + '" y="' + (yMI(9.4) - 10).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--accent)">x  (q = 1/x → 0)</text>';

        g += '<text class="mono-t muted-t" x="' + xMI(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + xMI(5).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">5</text>';
        g += '<text class="mono-t muted-t" x="' + xMI(10).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">10</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yMI(100) + 4).toFixed(1) + '" text-anchor="end" font-size="10">100</text>';

        verdictEl.innerHTML = '<span>Per $x \\to +\\infty$: $x = x^2 \\cdot \\frac{1}{x}$ e $\\frac{1}{x} \\to 0$. Entrambe divergono, ma $x$ è trascurabile rispetto a $x^2$.</span><span class="chip ok">x = o(x²)</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cls]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-cls'));
    });
    draw('zero');
  }

  /* -------------------------------------------------------------
     Fig. 5 — Explorer delle 5 proprietà dell'o-piccolo
     ------------------------------------------------------------- */
  function initPropsExplorer() {
    var chips = document.getElementById('prop-chips');
    var body = document.getElementById('prop-body');
    if (!chips || !body) return;

    var data = {
      '1': {
        title: 'Proprietà (i): o-piccolo di 1',
        tag: 'Equivalenza',
        formula: 'f(x) = o(1) \\iff \\lim_{x \\to x_0} f(x) = 0',
        proof: 'Per definizione $f(x) = o(1)$ significa $f(x) = 1 \\cdot q(x)$ con $q(x) \\to 0$. Poiché $f(x) = q(x)$, la condizione coincide esattamente con l\'avere limite zero.',
        example: 'Esempi: $x = o(1)$ e $x^2 = o(1)$ per $x \\to 0$; $\\dfrac{1}{x} = o(1)$ per $x \\to +\\infty$. Nota: $o(1)$ non è necessariamente uguale a $0$, ma <em>tende</em> a $0$.'
      },
      '2': {
        title: 'Proprietà (ii): estrazione del termine di riferimento',
        tag: 'Raccoglimento',
        formula: 'o(g(x)) = g(x)\\,o(1)',
        proof: 'Ogni resto $r(x) = o(g(x))$ si scrive come $r(x) = g(x)q(x)$ con $q(x) \\to 0$. Poiché $q(x) = o(1)$ per la proprietà (i), segue $r(x) = g(x)\\,o(1)$.',
        example: 'Esempio ($x \\to 0$): $3x^2 + o(x^2) = 3x^2 + x^2 o(1) = x^2(3 + o(1))$. Dividendo per $x^2$ ($x \\ne 0$): $\\lim_{x \\to 0} \\dfrac{3x^2 + o(x^2)}{x^2} = \\lim_{x \\to 0} (3 + o(1)) = 3$.'
      },
      '3': {
        title: 'Proprietà (iii): somma di resti dello stesso tipo',
        tag: 'Algebra dei limiti',
        formula: 'o(g(x)) + o(g(x)) = o(g(x))',
        proof: 'Siano $r_1 = gq_1$ e $r_2 = gq_2$ con $q_1 \\to 0$ e $q_2 \\to 0$. Allora $r_1 + r_2 = g(q_1 + q_2)$, e per l\'algebra dei limiti $q_1 + q_2 \\to 0 + 0 = 0$.',
        example: 'Esempio ($x \\to 0$): $x^2 + x^3 = o(x) + o(x) = o(x)$, poiché $x^2 + x^3 = x(x + x^2)$ e $x + x^2 \\to 0$.'
      },
      '4': {
        title: 'Proprietà (iv): moltiplicazione per una funzione',
        tag: 'Nuovo riferimento',
        formula: 'f(x)\\,o(g(x)) = o(f(x)g(x))',
        proof: 'Se $r(x) = g(x)q(x)$ con $q(x) \\to 0$, moltiplicando per $f(x)$ otteniamo $f(x)r(x) = (f(x)g(x))\\,q(x)$. Lo stesso fattore $q(x)$ continua a tendere a $0$.',
        example: 'Esempio ($x \\to 0$): $x\\,o(x^2) = o(x^3)$. Non serve che $f$ abbia limite finito: basta che il prodotto sia definito vicino a $x_0$.'
      },
      '5': {
        title: 'Proprietà (v): moltiplicazione per una costante',
        tag: 'k ∈ ℝ fissata',
        formula: 'k\\,o(g(x)) = o(g(x)) \\qquad (k \\in \\mathbb{R})',
        proof: 'Da $r(x) = g(x)q(x)$ segue $kr(x) = g(x)(kq(x))$. Poiché $k$ è costante, $\\lim_{x \\to x_0} kq(x) = k \\cdot 0 = 0$.',
        example: 'Esempi ($x \\to 0$): $5o(x) = o(x)$, $-2o(x^2) = o(x^2)$. Anche $k = 0$ è ammesso (funzione nulla). Attenzione: non vale per un fattore variabile divergente!'
      }
    };

    function show(id) {
      var d = data[id];
      if (!d) return;
      body.innerHTML =
        '<div class="prop-panel" style="border:0;padding:0;background:transparent;">' +
          '<div class="prop-meta"><h3>' + d.title + '</h3><span class="chip accent">' + d.tag + '</span></div>' +
          '<div class="formula-box">$$' + d.formula + '$$</div>' +
          '<p style="font-size:0.9rem;line-height:1.52;"><strong>Dimostrazione:</strong> ' + d.proof + '</p>' +
          '<p style="font-size:0.88rem;line-height:1.5;color:var(--text-dim);">' + d.example + '</p>' +
        '</div>';
      renderMath(body);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      show(b.getAttribute('data-p'));
    });
    show('1');
  }

  /* -------------------------------------------------------------
     Fig. 6 — Cinque quozienti tra resti in o(x) per x → 0
     ------------------------------------------------------------- */
  function initTrapPlot() {
    var chips = document.getElementById('trap-chips');
    var svgEl = document.getElementById('trap-svg');
    var verdictEl = document.getElementById('trap-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var cases = [
      { label: 'x³ / x² = x', fn: function (x) { return x; }, yMin: -1.1, yMax: 1.1, col: 'var(--ok)', chip: 'ok', lim: 'lim = 0', note: '$r_1 = x^3,\\ r_2 = x^2 \\in o(x)$. Quoziente $x \\to 0$.' },
      { label: 'x² / x² = 1', fn: function () { return 1; }, yMin: -0.2, yMax: 2.2, col: 'var(--accent)', chip: 'accent', lim: 'lim = 1', note: '$r_1 = x^2,\\ r_2 = x^2 \\in o(x)$. Solo in questo caso dà $1$ (foro in $x=0$).' },
      { label: '2x² / x² = 2', fn: function () { return 2; }, yMin: -0.2, yMax: 3.0, col: 'var(--accent)', chip: 'accent', lim: 'lim = 2', note: '$r_1 = 2x^2,\\ r_2 = x^2 \\in o(x)$. Quoziente costante $2$ per $x \\ne 0$.' },
      { label: 'x² / x⁴ = 1/x²', fn: function (x) { return 1 / (x * x); }, yMin: 0, yMax: 14, col: 'var(--risk)', chip: 'risk', lim: 'lim = +∞', note: '$r_1 = x^2,\\ r_2 = x^4 \\in o(x)$. Diverge positivamente verso $0$.' },
      { label: 'x² / x³ = 1/x', fn: function (x) { return 1 / x; }, yMin: -10, yMax: 10, col: 'var(--risk)', chip: 'risk', lim: 'Non esiste', note: '$r_1 = x^2,\\ r_2 = x^3 \\in o(x)$. Limite sx $-\\infty$, dx $+\\infty$.' }
    ];

    function draw(idx) {
      var c = cases[idx];
      var W = 880, H = 232;
      var padL = 62, padR = 44, padT = 26, padB = 34;
      var span = 1.0;
      var xM = function (x) { return padL + ((x + span) / (2 * span)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - c.yMin) / (c.yMax - c.yMin)) * (H - padT - padB); };

      var g = '';
      var y0 = Math.max(c.yMin, Math.min(c.yMax, 0));
      g += '<line x1="' + padL + '" y1="' + yM(y0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(y0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="4 4"/>';

      var ptsL = [], ptsR = [];
      for (var i = 0; i <= 140; i++) {
        var x = -span + (2 * span * i) / 140;
        if (Math.abs(x) < 0.03) continue;
        var y = c.fn(x);
        if (y < c.yMin || y > c.yMax) continue;
        if (x < 0) ptsL.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        else ptsR.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + ptsL.join(' ') + '" fill="none" stroke="' + c.col + '" stroke-width="2.6"/>';
      g += '<polyline points="' + ptsR.join(' ') + '" fill="none" stroke="' + c.col + '" stroke-width="2.6"/>';

      // Hollow hole at x = 0 for finite-limit cases
      if (idx <= 2) {
        var yLim = idx;
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(yLim).toFixed(1) + '" r="5" fill="var(--surface)" stroke="' + c.col + '" stroke-width="2.3"/>';
      }

      g += '<text class="mono-t halo" x="' + (padL + 12) + '" y="' + (padT + 14) + '" font-size="11.5" font-weight="700" style="fill:' + c.col + '">' + c.label + ' (x ≠ 0)</text>';
      g += '<text class="mono-t muted-t" x="' + xM(-1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">−1</text>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
      g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">+1</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + c.note + '</span><span class="chip ' + c.chip + '">' + c.lim + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-t'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode, niente LaTeX)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale condizione è indispensabile perché valga lim (x→0) (sin x) / x = 1?',
        opts: ['L\'angolo x deve essere espresso in gradi.', 'L\'angolo x deve essere espresso in radianti.', 'Bisogna sostituire x = 0 nel rapporto.'],
        answer: 1,
        why: 'Nella dimostrazione l\'area del settore circolare è x/2 solo quando x è misurato in radianti.'
      },
      {
        q: 'Per 0 < x < π/2, quale catena di disuguaglianze dimostra lim (x→0⁺) (sin x) / x = 1?',
        opts: ['sin x ≤ x ≤ cos x', 'cos x ≤ (sin x) / x ≤ 1 / cos x', '1 / cos x ≤ (sin x) / x ≤ cos x'],
        answer: 1,
        why: 'Da (sin x cos x)/2 ≤ x/2 ≤ (tan x)/2, moltiplicando per 2/sin x > 0 e passando ai reciproci si ottiene cos x ≤ (sin x)/x ≤ 1/cos x.'
      },
      {
        q: 'Che cosa esprime esattamente la scrittura sin x = x + o(x) per x → 0?',
        opts: ['Che sin x è uguale a x per ogni numero reale x.', 'Che esiste q(x) → 0 tale che sin x = x + x·q(x), cioè (sin x − x)/x → 0.', 'Che sin x e x tendono entrambe a 1.'],
        answer: 1,
        why: 'Con q(x) = (sin x)/x − 1, il limite fondamentale assicura q(x) → 0, quindi l\'errore è trascurabile rispetto a x.'
      },
      {
        q: 'Quale affermazione è corretta per x → +∞?',
        opts: ['x non può essere o(x²) perché x diverge a +∞.', 'x = o(x²) perché x = x² · (1/x) e 1/x → 0.', 'x² = o(x) perché x² cresce più velocemente di x.'],
        answer: 1,
        why: 'La relazione f = o(g) non richiede che f tenda a zero, ma che il fattore q(x) = f(x)/g(x) tenda a zero.'
      },
      {
        q: 'Se r₁(x) = o(x) e r₂(x) = o(x) per x → 0, quanto vale la differenza r₁(x) − r₂(x)?',
        opts: ['Necessariamente 0.', 'Necessariamente 1.', 'È ancora un o(x), non necessariamente 0.'],
        answer: 2,
        why: 'Due simboli o(x) possono indicare funzioni diverse: ad esempio x² − x³ = x²(1 − x) ≠ 0, pur essendo ancora o(x).'
      },
      {
        q: 'Quale affermazione sul quoziente o(g(x)) / o(g(x)) è corretta?',
        opts: ['Si semplifica sempre e dà 1.', 'Dà sempre 0.', 'È una forma indeterminata 0/0 e può tendere a 0, a un numero non nullo, a ∞ o non esistere.'],
        answer: 2,
        why: 'Semplificando g(x) resta q₁(x)/q₂(x), cioè 0/0: ad esempio x³/x² → 0, 2x²/x² → 2, x²/x⁴ → +∞ e x²/x³ non ha limite bilaterale.'
      }
    ]);
  }

  initUnitCircle();
  initSqueezePlot();
  initDevPlot();
  initClassPlot();
  initPropsExplorer();
  initTrapPlot();
  initQuiz();
})();
