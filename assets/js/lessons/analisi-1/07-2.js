/* Unità 07.2 — Criteri di convessità e concavità, estremi e studio della funzione gaussiana */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Gaussiana standard interattiva
     ------------------------------------------------------------- */
  function initGaussHero() {
    var chips = document.getElementById('gauss-chips');
    var svgEl = document.getElementById('gauss-svg');
    var verdictEl = document.getElementById('gauss-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var invSqrt2Pi = 1 / Math.sqrt(2 * Math.PI);
    var gFn = function (x) { return invSqrt2Pi * Math.exp(-0.5 * x * x); };
    var k = gFn(1);

    function draw(mode) {
      var W = 880, H = 250;
      var padL = 56, padR = 56, padT = 36, padB = 38;
      var xMin = -3.4, xMax = 3.4, yMin = -0.02, yMax = 0.45;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(yMin, Math.min(yMax, y));
        return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">g(x)</text>';
      if (mode === 'all') {
        g += '<line x1="' + (padL + 92) + '" y1="16" x2="' + (padL + 114) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (padL + 120) + '" y="20" font-size="11" style="fill:var(--risk)">tangenti nei flessi (±1)</text>';
      } else if (mode === 'conc') {
        g += '<rect x="' + (padL + 92) + '" y="10" width="14" height="12" rx="2" fill="var(--ok)" opacity="0.22"/>';
        g += '<text class="mono-t" x="' + (padL + 112) + '" y="20" font-size="11" style="fill:var(--ok)">convessa (|x| &gt; 1)</text>';
        g += '<rect x="' + (padL + 250) + '" y="10" width="14" height="12" rx="2" fill="var(--risk)" opacity="0.22"/>';
        g += '<text class="mono-t" x="' + (padL + 270) + '" y="20" font-size="11" style="fill:var(--risk)">concava (−1 &lt; x &lt; 1)</text>';
      } else {
        g += '<rect x="' + (padL + 92) + '" y="10" width="14" height="12" rx="2" fill="var(--accent)" opacity="0.2"/>';
        g += '<text class="mono-t" x="' + (padL + 112) + '" y="20" font-size="11" style="fill:var(--accent)">area sinistra = 1/2</text>';
        g += '<rect x="' + (padL + 266) + '" y="10" width="14" height="12" rx="2" fill="var(--ok)" opacity="0.22"/>';
        g += '<text class="mono-t" x="' + (padL + 286) + '" y="20" font-size="11" style="fill:var(--ok)">area destra = 1/2</text>';
      }

      // Shaded regions
      if (mode === 'conc') {
        g += '<rect x="' + xM(xMin).toFixed(1) + '" y="' + padT + '" width="' + (xM(-1) - xM(xMin)).toFixed(1) + '" height="' + (yM(0) - padT).toFixed(1) + '" fill="var(--ok)" opacity="0.09"/>';
        g += '<rect x="' + xM(-1).toFixed(1) + '" y="' + padT + '" width="' + (xM(1) - xM(-1)).toFixed(1) + '" height="' + (yM(0) - padT).toFixed(1) + '" fill="var(--risk)" opacity="0.09"/>';
        g += '<rect x="' + xM(1).toFixed(1) + '" y="' + padT + '" width="' + (xM(xMax) - xM(1)).toFixed(1) + '" height="' + (yM(0) - padT).toFixed(1) + '" fill="var(--ok)" opacity="0.09"/>';
      } else if (mode === 'area') {
        var leftPts = [xM(xMin).toFixed(1) + ',' + yM(0).toFixed(1)];
        var rightPts = [xM(0).toFixed(1) + ',' + yM(0).toFixed(1)];
        for (var i = 0; i <= 60; i++) {
          var xl = xMin + (3.4 * i) / 60;
          leftPts.push(xM(xl).toFixed(1) + ',' + yM(gFn(xl)).toFixed(1));
          var xr = (3.4 * i) / 60;
          rightPts.push(xM(xr).toFixed(1) + ',' + yM(gFn(xr)).toFixed(1));
        }
        leftPts.push(xM(0).toFixed(1) + ',' + yM(0).toFixed(1));
        rightPts.push(xM(xMax).toFixed(1) + ',' + yM(0).toFixed(1));
        g += '<polygon points="' + leftPts.join(' ') + '" fill="var(--accent)" opacity="0.18"/>';
        g += '<polygon points="' + rightPts.join(' ') + '" fill="var(--ok)" opacity="0.18"/>';
        g += '<text class="mono-t" x="' + xM(-0.72).toFixed(1) + '" y="' + yM(0.11).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--accent)">1/2</text>';
        g += '<text class="mono-t" x="' + xM(0.72).toFixed(1) + '" y="' + yM(0.11).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ok)">1/2</text>';
      }

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border)" stroke-width="1.1" stroke-dasharray="3 3"/>';

      // Tangents at ±1 in 'all' mode
      if (mode === 'all') {
        g += '<line x1="' + xM(-2).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(-0.2).toFixed(1) + '" y2="' + yM(k * 1.8).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xM(0.2).toFixed(1) + '" y1="' + yM(k * 1.8).toFixed(1) + '" x2="' + xM(2).toFixed(1) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="5 3"/>';
      }

      // Curve
      var pts = [];
      for (var j = 0; j <= 160; j++) {
        var x = xMin + ((xMax - xMin) * j) / 160;
        pts.push(xM(x).toFixed(1) + ',' + yM(gFn(x)).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';

      // Vertical guides for ±1
      [-1, 1].forEach(function (xv) {
        g += '<line x1="' + xM(xv).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(xv).toFixed(1) + '" y2="' + yM(k).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="2 3"/>';
        g += '<circle cx="' + xM(xv).toFixed(1) + '" cy="' + yM(k).toFixed(1) + '" r="4.6" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
      });
      // Max point
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(invSqrt2Pi).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t halo" x="' + xM(0).toFixed(1) + '" y="' + (yM(invSqrt2Pi) - 11).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">max (0, 0.399)</text>';
      g += '<text class="mono-t halo" x="' + (xM(-1) - 52).toFixed(1) + '" y="' + (yM(k) - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" style="fill:var(--risk)">P₋ (−1, 0.242)</text>';
      g += '<text class="mono-t halo" x="' + (xM(1) + 52).toFixed(1) + '" y="' + (yM(k) - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" style="fill:var(--risk)">P₊ (1, 0.242)</text>';

      // X ticks
      [-2, -1, 0, 1, 2].forEach(function (tk) {
        g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="10">' + (tk < 0 ? '−' + (-tk) : tk) + '</text>';
      });

      svgEl.innerHTML = g;

      var msgs = {
        all: '<span>$T_{-1}(x) = k(x+2)$ e $T_1(x) = k(2-x)$ con $k = e^{-1/2}/\\sqrt{2\\pi} \\approx 0{,}242$.</span><span class="chip ok">max in x = 0</span>',
        conc: '<span>$g\'\'(x) = (x^2-1)g(x)$: positiva fuori da $[-1,1]$, negativa dentro $(-1,1)$.</span><span class="chip accent">flessi in ±1</span>',
        area: '<span>Normalizzazione: $\\int_{-\\infty}^{+\\infty} g(x)\\,dx = 1$, metà sinistra $=$ metà destra $= 1/2$.</span><span class="chip ok">inf g = 0</span>'
      };
      verdictEl.innerHTML = msgs[mode];
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-g'));
    });
    draw('all');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Corda vs grafico vs tangente
     ------------------------------------------------------------- */
  function initTanFig() {
    var chips = document.getElementById('tan-chips');
    var svgEl = document.getElementById('tan-svg');
    var verdictEl = document.getElementById('tan-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      par: {
        xMin: -1.1, xMax: 3.1, yMin: -1.6, yMax: 6.4,
        x0: 1, a: -0.4, b: 2.3,
        f: function (x) { return x * x; },
        tFn: function (x) { return 2 * x - 1; },
        lbl: 'x²', tLbl: 'T₁: 2x − 1',
        msg: '<span>Convessa: tangente sotto ($x^2 \\ge 2x-1$, scarto $(x-1)^2 \\ge 0$) e corda sopra.</span><span class="chip ok">sostegno inferiore</span>'
      },
      log: {
        xMin: 0.15, xMax: 4.3, yMin: -1.8, yMax: 2.6,
        x0: 1, a: 0.3, b: 3.5,
        f: function (x) { return Math.log(x); },
        tFn: function (x) { return x - 1; },
        lbl: 'log x', tLbl: 'T₁: x − 1',
        msg: '<span>Concava ($f\'\'=-1/x^2&lt;0$): tangente sopra ($\\log x \\le x-1$) e corda sotto.</span><span class="chip accent">sostegno superiore</span>'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 226;
      var padL = 58, padR = 54, padT = 34, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + s.lbl + '</text>';
      g += '<line x1="' + (padL + 106) + '" y1="16" x2="' + (padL + 128) + '" y2="16" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<text class="mono-t" x="' + (padL + 134) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">' + s.tLbl + '</text>';
      g += '<line x1="' + (padL + 244) + '" y1="16" x2="' + (padL + 266) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 272) + '" y="20" font-size="11" style="fill:var(--risk)">corda</text>';

      // Axis y=0
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      // Tangent line clamped
      var tPts = [];
      for (var i = 0; i <= 100; i++) {
        var xt = s.xMin + ((s.xMax - s.xMin) * i) / 100;
        var yt = s.tFn(xt);
        if (yt >= s.yMin && yt <= s.yMax) tPts.push(xM(xt).toFixed(1) + ',' + yM(yt).toFixed(1));
      }
      g += '<polyline points="' + tPts.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2"/>';

      // Chord
      g += '<line x1="' + xM(s.a).toFixed(1) + '" y1="' + yM(s.f(s.a)).toFixed(1) + '" x2="' + xM(s.b).toFixed(1) + '" y2="' + yM(s.f(s.b)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2" stroke-dasharray="6 3"/>';

      // Curve
      var pts = [];
      for (var j = 0; j <= 130; j++) {
        var x = s.xMin + ((s.xMax - s.xMin) * j) / 130;
        var y = s.f(x);
        if (y >= s.yMin && y <= s.yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Points
      g += '<circle cx="' + xM(s.a).toFixed(1) + '" cy="' + yM(s.f(s.a)).toFixed(1) + '" r="4.2" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';
      g += '<circle cx="' + xM(s.b).toFixed(1) + '" cy="' + yM(s.f(s.b)).toFixed(1) + '" r="4.2" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';
      g += '<circle cx="' + xM(s.x0).toFixed(1) + '" cy="' + yM(s.f(s.x0)).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t" x="' + xM(s.x0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">x₀ = 1</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = s.msg;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-t'));
    });
    draw('par');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Inconcludente: f'(0) = f''(0) = 0
     ------------------------------------------------------------- */
  function initInconcSvg() {
    var svgEl = document.getElementById('inconc-svg');
    if (!svgEl) return;

    var panels = [
      { title: 'x⁴', badge: 'minimo globale', color: 'var(--ok)', f: function (x) { return x * x * x * x; }, yMin: -0.6, yMax: 2.8 },
      { title: '−x⁴', badge: 'massimo globale', color: 'var(--risk)', f: function (x) { return -x * x * x * x; }, yMin: -2.8, yMax: 0.6 },
      { title: 'x³', badge: 'nessun estremo (flesso)', color: 'var(--accent)', f: function (x) { return x * x * x; }, yMin: -2.0, yMax: 2.0 }
    ];

    var pw = 270, gap = 18, startX = 17;
    var g = '';
    panels.forEach(function (p, i) {
      var x0 = startX + i * (pw + gap);
      var y0 = 12, ph = 160;
      var padL = 24, padR = 24, padT = 40, padB = 34;
      var xMin = -1.35, xMax = 1.35;
      var xM = function (x) { return x0 + padL + ((x - xMin) / (xMax - xMin)) * (pw - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(p.yMin, Math.min(p.yMax, y));
        return y0 + ph - padB - ((yc - p.yMin) / (p.yMax - p.yMin)) * (ph - padT - padB);
      };
      g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
      g += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="12.5" font-weight="700">' + p.title + ' (f\'=f\'\'=0)</text>';
      g += '<line x1="' + (x0 + padL) + '" y1="' + yM(0).toFixed(1) + '" x2="' + (x0 + pw - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + (y0 + padT) + '" x2="' + xM(0).toFixed(1) + '" y2="' + (y0 + ph - padB) + '" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="2 2"/>';
      var pts = [];
      for (var k = 0; k <= 80; k++) {
        var x = xMin + ((xMax - xMin) * k) / 80;
        var y = p.f(x);
        if (y >= p.yMin && y <= p.yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + p.color + '" stroke-width="2.5"/>';
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="4.2" fill="' + p.color + '" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + ph - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:' + p.color + '">' + p.badge + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Schema segni gaussiana g', g''
     ------------------------------------------------------------- */
  function initGTableSvg() {
    var svgEl = document.getElementById('gtable-svg');
    if (!svgEl) return;

    var W = 880, xL = 118, xR = 846;
    var xs = [xL, xL + 182, xL + 364, xL + 546, xR]; // -inf, -1, 0, 1, +inf
    var g = '';

    // Header labels
    var hdr = ['−∞', '−1', '0', '1', '+∞'];
    hdr.forEach(function (lbl, i) {
      g += '<text class="mono-t" x="' + xs[i] + '" y="24" text-anchor="middle" font-size="11.5" font-weight="700">' + lbl + '</text>';
      if (i > 0 && i < 4) {
        g += '<line x1="' + xs[i] + '" y1="32" x2="' + xs[i] + '" y2="140" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="3 3"/>';
      }
    });

    // Horizontal grid
    [36, 70, 104, 140].forEach(function (y) {
      g += '<line x1="20" y1="' + y + '" x2="' + xR + '" y2="' + y + '" stroke="var(--border)" stroke-width="1"/>';
    });

    // Row labels
    g += '<text class="mono-t" x="28" y="57" font-size="11.5" font-weight="700">g\'(x)</text>';
    g += '<text class="mono-t" x="28" y="91" font-size="11.5" font-weight="700">g\'\'(x)</text>';
    g += '<text class="mono-t" x="28" y="126" font-size="11.5" font-weight="700">Forma</text>';

    // g' row
    var gp = ['+', '+', '−', '−'];
    gp.forEach(function (s, i) {
      var xc = (xs[i] + xs[i + 1]) / 2;
      g += '<text class="mono-t" x="' + xc + '" y="58" text-anchor="middle" font-size="13" font-weight="700" style="fill:' + (s === '+' ? 'var(--ok)' : 'var(--risk)') + '">' + s + '</text>';
    });
    g += '<circle cx="' + xs[2] + '" cy="53" r="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.6"/>';
    g += '<text class="mono-t" x="' + xs[2] + '" y="57" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--ok)">0</text>';

    // g'' row
    var gpp = ['+', '−', '−', '+'];
    gpp.forEach(function (s, i) {
      var xc = (xs[i] + xs[i + 1]) / 2;
      g += '<text class="mono-t" x="' + xc + '" y="92" text-anchor="middle" font-size="13" font-weight="700" style="fill:' + (s === '+' ? 'var(--accent)' : 'var(--risk)') + '">' + s + '</text>';
    });
    [xs[1], xs[3]].forEach(function (xv) {
      g += '<circle cx="' + xv + '" cy="87" r="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + xv + '" y="91" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--accent)">0</text>';
    });

    // Forma row
    var forms = ['↗ conv.', '↗ conc.', '↘ conc.', '↘ conv.'];
    forms.forEach(function (lbl, i) {
      var xc = (xs[i] + xs[i + 1]) / 2;
      g += '<text class="mono-t" x="' + xc + '" y="126" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--text)">' + lbl + '</text>';
    });
    g += '<text class="mono-t halo" x="' + xs[1] + '" y="138" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--accent)">FLESSO</text>';
    g += '<text class="mono-t halo" x="' + xs[2] + '" y="138" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--ok)">MAX</text>';
    g += '<text class="mono-t halo" x="' + xs[3] + '" y="138" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--accent)">FLESSO</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Per una funzione convessa e derivabile su un intervallo I, dove si trova la retta tangente in x₀?',
        opts: [
          'Sopra o sul grafico su tutto I.',
          'Sotto o sul grafico su tutto I.',
          'Solo vicino a x₀ sotto il grafico, poi può incrociarlo.',
          'Coincide sempre con la corda.'
        ],
        answer: 1,
        why: 'Per una funzione convessa f(x) ≥ f(x₀) + f\'(x₀)(x−x₀) per ogni x ∈ I: la tangente è un sostegno inferiore globale.'
      },
      {
        q: 'Se f è convessa e derivabile su I e f\'(x₀) = 0 in un punto interno x₀ ∈ I, cosa è x₀?',
        opts: [
          'Sicuramente un minimo globale di f su I.',
          'Solo un minimo locale, mai globale.',
          'Un punto di flesso.',
          'Non si può concludere nulla.'
        ],
        answer: 0,
        why: 'Dalla proprietà della tangente con f\'(x₀)=0 segue f(x) ≥ f(x₀) per ogni x ∈ I.'
      },
      {
        q: 'Cosa indica la condizione f\'(x₀) = 0 e f\'\'(x₀) = 0?',
        opts: [
          'Sicuramente un punto di flesso.',
          'Sicuramente un minimo locale.',
          'Il criterio della derivata seconda è inconcludente.',
          'Sicuramente un massimo locale.'
        ],
        answer: 2,
        why: 'x⁴ ha minimo, −x⁴ ha massimo e x³ ha flesso in 0, pur avendo tutti f\'(0) = f\'\'(0) = 0.'
      },
      {
        q: 'Qual è l\'espressione compatta di g\'\'(x) per la gaussiana standard g(x) = (1/√2π)e^(−x²/2)?',
        opts: ['−x·g(x)', '(1 − x²)·g(x)', '(x² − 1)·g(x)', 'x²·g(x)'],
        answer: 2,
        why: 'Derivando g\' = −x·g si ottiene g\'\' = −g − x(−x·g) = (x² − 1)·g(x).'
      },
      {
        q: 'Dove sono collocati i punti di flesso della gaussiana standard?',
        opts: ['In x = 0.', 'In x = −1 e x = 1.', 'In x = −2 e x = 2.', 'La gaussiana non ha flessi.'],
        answer: 1,
        why: 'g\'\'(x) = (x²−1)g(x) cambia segno in x = −1 e x = 1 (mentre le tangenti nei flessi tagliano l\'asse x in ±2).'
      },
      {
        q: 'Quale disuguaglianza globale discende dalla concavità di f(x) = log(1 + x) in x₀ = 0?',
        opts: ['log(1 + x) ≥ x per ogni x > −1.', 'log(1 + x) ≤ x per ogni x > −1.', 'log(1 + x) ≤ x − 1 per ogni x > 0.', 'Nessuna disuguaglianza globale.'],
        answer: 1,
        why: 'f\'\'(x) = −1/(1+x)² < 0 rende log(1+x) concava; la tangente in 0 è y = x, quindi log(1+x) ≤ x su (−1, +∞).'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initGaussHero();
    initTanFig();
    initInconcSvg();
    initGTableSvg();
    initQuiz();
  });
})();
