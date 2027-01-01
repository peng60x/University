/* Unità 07.1 — Derivate successive, funzioni convesse, concave e punti di flesso */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Corda vs grafico interattivo
     ------------------------------------------------------------- */
  function initConvHero() {
    var chips = document.getElementById('conv-chips');
    var svgEl = document.getElementById('conv-svg');
    var slider = document.getElementById('conv-t');
    var tVal = document.getElementById('conv-t-val');
    var verdictEl = document.getElementById('conv-verdict');
    if (!chips || !svgEl || !slider || !verdictEl) return;

    var state = { key: 'quad', t: 0.5 };

    var specs = {
      quad: {
        x1: -1.5, x2: 2.0, xMin: -2.0, xMax: 2.5, yMin: -0.6, yMax: 4.8,
        f: function (x) { return x * x; },
        chip: 'Strett. convessa', chipCls: 'ok',
        label: 'x²'
      },
      neg: {
        x1: -1.5, x2: 2.0, xMin: -2.0, xMax: 2.5, yMin: -4.8, yMax: 0.8,
        f: function (x) { return -x * x; },
        chip: 'Strett. concava', chipCls: 'accent',
        label: '−x²'
      },
      abs: {
        x1: 0.5, x2: 2.5, xMin: -0.8, xMax: 2.9, yMin: -0.4, yMax: 3.1,
        f: function (x) { return Math.abs(x); },
        chip: 'Convessa (non stretta)', chipCls: 'risk',
        label: '|x|'
      },
      cubic: {
        x1: -1.4, x2: 1.4, xMin: -1.8, xMax: 1.8, yMin: -3.4, yMax: 3.4,
        f: function (x) { return x * x * x; },
        chip: 'Né conv. né conc. su ℝ', chipCls: 'risk',
        label: 'x³'
      }
    };

    function fmt(v) { return (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−'); }

    function draw() {
      var s = specs[state.key];
      var t = state.t;
      tVal.textContent = 't = ' + t.toFixed(2);

      var W = 880, H = 242;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var y1 = s.f(s.x1), y2 = s.f(s.x2);
      var z = t * s.x1 + (1 - t) * s.x2;
      var fz = s.f(z);
      var cz = t * y1 + (1 - t) * y2;
      var diff = cz - fz;

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = ' + s.label + '</text>';
      g += '<line x1="' + (padL + 138) + '" y1="16" x2="' + (padL + 160) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 166) + '" y="20" font-size="11" style="fill:var(--risk)">corda P₁P₂</text>';
      g += '<line x1="' + (padL + 266) + '" y1="16" x2="' + (padL + 288) + '" y2="16" stroke="var(--ok)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 294) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">scarto corda − f(z)</text>';

      // Axis y=0
      if (s.yMin <= 0 && s.yMax >= 0) {
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      }
      // Axis x=0
      if (s.xMin <= 0 && s.xMax >= 0) {
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';
      }

      // Vertical gap segment at z
      g += '<line x1="' + xM(z).toFixed(1) + '" y1="' + yM(fz).toFixed(1) + '" x2="' + xM(z).toFixed(1) + '" y2="' + yM(cz).toFixed(1) + '" stroke="var(--ok)" stroke-width="3" opacity="0.85"/>';

      // Chord
      g += '<line x1="' + xM(s.x1).toFixed(1) + '" y1="' + yM(y1).toFixed(1) + '" x2="' + xM(s.x2).toFixed(1) + '" y2="' + yM(y2).toFixed(1) + '" stroke="var(--risk)" stroke-width="2" stroke-dasharray="6 3"/>';

      // Curve
      var pts = [];
      for (var i = 0; i <= 140; i++) {
        var x = s.xMin + ((s.xMax - s.xMin) * i) / 140;
        var y = s.f(x);
        if (y >= s.yMin && y <= s.yMax) {
          pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        }
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Endpoints P1, P2
      g += '<circle cx="' + xM(s.x1).toFixed(1) + '" cy="' + yM(y1).toFixed(1) + '" r="4.8" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(s.x2).toFixed(1) + '" cy="' + yM(y2).toFixed(1) + '" r="4.8" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';

      // Moving points on chord and curve
      g += '<circle cx="' + xM(z).toFixed(1) + '" cy="' + yM(cz).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + xM(z).toFixed(1) + '" cy="' + yM(fz).toFixed(1) + '" r="5.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';

      // Ticks
      g += '<text class="mono-t muted-t" x="' + xM(s.x1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x₁=' + s.x1 + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.x2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x₂=' + s.x2 + '</text>';
      g += '<text class="mono-t" x="' + xM(z).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">z=' + fmt(z) + '</text>';

      svgEl.innerHTML = g;

      var rel = Math.abs(diff) < 0.005 ? '$=$' : (diff > 0 ? '$&lt;$' : '$&gt;$');
      var extra = state.key === 'abs'
        ? ' (stesso tratto rettilineo: uguaglianza!)'
        : (state.key === 'cubic' ? ' (la corda attraversa la curva: cambia segno!)' : '');
      verdictEl.innerHTML =
        '<span>$f(' + fmt(z) + ') = ' + fmt(fz) + '$ ' + rel + ' corda $= ' + fmt(cz) + '$ (scarto $' + fmt(diff) + '$)' + extra + '</span>' +
        '<span class="chip ' + s.chipCls + '">' + s.chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state.key = b.getAttribute('data-c');
      draw();
    });
    slider.addEventListener('input', function () {
      state.t = parseFloat(slider.value);
      draw();
    });
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Ciclo modulo 4 di sin x e cos x
     ------------------------------------------------------------- */
  function initCycle() {
    var chips = document.getElementById('cyc-chips');
    var svgEl = document.getElementById('cyc-svg');
    var verdictEl = document.getElementById('cyc-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var nodes = [
      { r: 0, sin: 'sin x', cos: 'cos x', ex: 'n = 0, 4, 8, … (es. 24 = 4·6 + 0)' },
      { r: 1, sin: 'cos x', cos: '−sin x', ex: 'n = 1, 5, 9, … (es. 25 = 4·6 + 1)' },
      { r: 2, sin: '−sin x', cos: '−cos x', ex: 'n = 2, 6, 10, … (es. 26 = 4·6 + 2)' },
      { r: 3, sin: '−cos x', cos: 'sin x', ex: 'n = 3, 7, 11, … (es. 27 = 4·6 + 3)' }
    ];

    function draw(active) {
      var W = 880, H = 148;
      var boxW = 166, boxH = 74, gap = 42;
      var startX = 45, yTop = 26;
      var g = '';

      nodes.forEach(function (nd, i) {
        var x = startX + i * (boxW + gap);
        var isA = i === active;
        var stroke = isA ? 'var(--accent)' : 'var(--border-bright)';
        var fill = isA ? 'var(--accent-dim)' : 'var(--surface)';
        var sw = isA ? '2.2' : '1.4';
        g += '<rect x="' + x + '" y="' + yTop + '" width="' + boxW + '" height="' + boxH + '" rx="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
        g += '<text class="mono-t" x="' + (x + boxW / 2) + '" y="' + (yTop + 20) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:' + (isA ? 'var(--accent)' : 'var(--text-dim)') + '">n mod 4 = ' + nd.r + '</text>';
        g += '<text class="mono-t" x="' + (x + boxW / 2) + '" y="' + (yTop + 42) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--text)">sin: ' + nd.sin + '</text>';
        g += '<text class="mono-t" x="' + (x + boxW / 2) + '" y="' + (yTop + 61) + '" text-anchor="middle" font-size="11.5" style="fill:var(--text-dim)">cos: ' + nd.cos + '</text>';

        if (i < 3) {
          var ax1 = x + boxW + 4, ax2 = x + boxW + gap - 4;
          var ay = yTop + boxH / 2;
          g += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + ax2 + '" y2="' + ay + '" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
          g += '<text class="mono-t" x="' + ((ax1 + ax2) / 2) + '" y="' + (ay - 8) + '" text-anchor="middle" font-size="9.5" style="fill:var(--accent)">d/dx</text>';
        }
      });

      // Wrap-around arrow from 3 back to 0
      var x3c = startX + 3 * (boxW + gap) + boxW / 2;
      var x0c = startX + boxW / 2;
      var yBot = yTop + boxH;
      g += '<path d="M ' + x3c + ' ' + yBot + ' L ' + x3c + ' 126 L ' + x0c + ' 126 L ' + x0c + ' ' + (yBot + 4) + '" fill="none" stroke="var(--ok)" stroke-width="1.7" stroke-dasharray="5 3" marker-end="url(#ah-ok)"/>';
      g += '<rect x="366" y="114" width="148" height="22" rx="4" fill="var(--surface)"/>';
      g += '<text class="mono-t" x="440" y="129" text-anchor="middle" font-size="10" font-weight="600" style="fill:var(--ok)">d/dx: torna all\'inizio</text>';

      svgEl.innerHTML = g;
      var nd = nodes[active];
      verdictEl.innerHTML =
        '<span>' + nd.ex + ': $\\frac{d^n}{dx^n}\\sin x = ' + nd.sin.replace('−', '-') + '$, $\\frac{d^n}{dx^n}\\cos x = ' + nd.cos.replace('−', '-') + '$.</span>' +
        '<span class="chip accent">resto ' + nd.r + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-r]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-r'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Tre punti a < b < c e pendenze m_ab <= m_bc
     ------------------------------------------------------------- */
  function initSlopeSvg() {
    var svgEl = document.getElementById('slope-svg');
    if (!svgEl) return;

    var W = 880, H = 218;
    var padL = 70, padR = 70, padT = 36, padB = 38;
    var xMin = -0.2, xMax = 3.2, yMin = -0.2, yMax = 5.0;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };
    var f = function (x) { return 0.5 * x * x + 0.15; };

    var a = 0.3, b = 1.4, c = 2.8;
    var u = (a + b) / 2, v = (b + c) / 2;
    var g = '';

    // Legend row
    g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f convessa</text>';
    g += '<line x1="' + (padL + 132) + '" y1="16" x2="' + (padL + 154) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
    g += '<text class="mono-t" x="' + (padL + 160) + '" y="20" font-size="11" style="fill:var(--risk)">corde m_ab ≤ m_bc</text>';
    g += '<line x1="' + (padL + 312) + '" y1="16" x2="' + (padL + 334) + '" y2="16" stroke="var(--ok)" stroke-width="2.2"/>';
    g += '<text class="mono-t" x="' + (padL + 340) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">tangenti f\'(u), f\'(v)</text>';

    // Axes
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    // Long chord ac (faint)
    g += '<line x1="' + xM(a).toFixed(1) + '" y1="' + yM(f(a)).toFixed(1) + '" x2="' + xM(c).toFixed(1) + '" y2="' + yM(f(c)).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.4" stroke-dasharray="3 3"/>';

    // Consecutive chords ab and bc
    g += '<line x1="' + xM(a).toFixed(1) + '" y1="' + yM(f(a)).toFixed(1) + '" x2="' + xM(b).toFixed(1) + '" y2="' + yM(f(b)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.2" stroke-dasharray="6 3"/>';
    g += '<line x1="' + xM(b).toFixed(1) + '" y1="' + yM(f(b)).toFixed(1) + '" x2="' + xM(c).toFixed(1) + '" y2="' + yM(f(c)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.2" stroke-dasharray="6 3"/>';

    // Curve
    var pts = [];
    for (var i = 0; i <= 120; i++) {
      var x = 0.05 + (2.95 * i) / 120;
      pts.push(xM(x).toFixed(1) + ',' + yM(f(x)).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

    // Lagrange tangent segments at u and v
    [[u, 0.35], [v, 0.38]].forEach(function (pair) {
      var x0 = pair[0], dx = pair[1];
      var y0 = f(x0), m = x0;
      g += '<line x1="' + xM(x0 - dx).toFixed(1) + '" y1="' + yM(y0 - m * dx).toFixed(1) + '" x2="' + xM(x0 + dx).toFixed(1) + '" y2="' + yM(y0 + m * dx).toFixed(1) + '" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<circle cx="' + xM(x0).toFixed(1) + '" cy="' + yM(y0).toFixed(1) + '" r="4.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.3"/>';
    });

    // Vertical guides + labels
    [[a, 'a'], [b, 'b'], [c, 'c']].forEach(function (p) {
      var x = p[0], lbl = p[1];
      g += '<line x1="' + xM(x).toFixed(1) + '" y1="' + yM(f(x)).toFixed(1) + '" x2="' + xM(x).toFixed(1) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 3"/>';
      g += '<circle cx="' + xM(x).toFixed(1) + '" cy="' + yM(f(x)).toFixed(1) + '" r="4.8" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t" x="' + xM(x).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="11" font-weight="700">' + lbl + '</text>';
    });
    g += '<text class="mono-t" x="' + xM(u).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="10.5" style="fill:var(--ok)">u</text>';
    g += '<text class="mono-t" x="' + xM(v).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="10.5" style="fill:var(--ok)">v</text>';

    g += '<text class="mono-t" x="' + (xM(0.82) - 22).toFixed(1) + '" y="' + (yM(1.38)).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">m_ab</text>';
    g += '<text class="mono-t" x="' + (xM(1.98) - 26).toFixed(1) + '" y="' + (yM(3.15)).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">m_bc</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Small multiples: x³, x³+x, x⁴, x² in 0
     ------------------------------------------------------------- */
  function initFlexSvg() {
    var svgEl = document.getElementById('flex-svg');
    if (!svgEl) return;

    var panels = [
      { title: 'x³', badge: 'flesso (f\'=0)', color: 'var(--accent)', f: function (x) { return x * x * x; }, yMin: -2.2, yMax: 2.2, tan: 0 },
      { title: 'x³ + x', badge: 'flesso (f\'=1)', color: 'var(--accent)', f: function (x) { return x * x * x + x; }, yMin: -3.2, yMax: 3.2, tan: 1 },
      { title: 'x⁴', badge: 'NO flesso (f\'\'=0)', color: 'var(--risk)', f: function (x) { return x * x * x * x; }, yMin: -0.6, yMax: 3.0, tan: 0 },
      { title: 'x²', badge: 'min (f\'\'=2)', color: 'var(--ok)', f: function (x) { return x * x; }, yMin: -0.5, yMax: 2.5, tan: 0 }
    ];

    var pw = 200, gap = 16, startX = 16;
    var g = '';

    panels.forEach(function (p, i) {
      var x0 = startX + i * (pw + gap);
      var y0 = 14, ph = 172;
      var padL = 20, padR = 20, padT = 44, padB = 34;
      var xMin = -1.35, xMax = 1.35;
      var xM = function (x) { return x0 + padL + ((x - xMin) / (xMax - xMin)) * (pw - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(p.yMin, Math.min(p.yMax, y));
        return y0 + ph - padB - ((yc - p.yMin) / (p.yMax - p.yMin)) * (ph - padT - padB);
      };

      g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
      g += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--text)">' + p.title + '</text>';

      // Axes
      g += '<line x1="' + (x0 + padL) + '" y1="' + yM(0).toFixed(1) + '" x2="' + (x0 + pw - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + (y0 + padT) + '" x2="' + xM(0).toFixed(1) + '" y2="' + (y0 + ph - padB) + '" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="2 2"/>';

      // Tangent at 0
      var tx = 0.85;
      g += '<line x1="' + xM(-tx).toFixed(1) + '" y1="' + yM(-p.tan * tx).toFixed(1) + '" x2="' + xM(tx).toFixed(1) + '" y2="' + yM(p.tan * tx).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="4 3"/>';

      // Curve
      var pts = [];
      for (var k = 0; k <= 80; k++) {
        var x = xMin + ((xMax - xMin) * k) / 80;
        var y = p.f(x);
        if (y >= p.yMin && y <= p.yMax) {
          pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        }
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + p.color + '" stroke-width="2.4"/>';
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="4" fill="' + p.color + '" stroke="var(--surface)" stroke-width="1.3"/>';
      g += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + ph - 12) + '" text-anchor="middle" font-size="10" font-weight="600" style="fill:' + p.color + '">' + p.badge + '</text>';
    });

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (solo Unicode, niente LaTeX grezzo)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale affermazione descrive correttamente la funzione f(x) = x·|x| in x = 0?',
        opts: [
          'Esiste f\'(0) = 0, ma f\'\'(0) non esiste.',
          'Non esiste neppure f\'(0).',
          'Esiste f\'\'(0) = 2.',
          'f è C∞ su tutto ℝ.'
        ],
        answer: 0,
        why: 'f\'(x) = 2|x| esiste ovunque su ℝ (in 0 vale 0), ma la derivata di 2|x| in 0 ha limiti laterali +2 e −2.'
      },
      {
        q: 'Quanto vale la derivata 27-esima di sin x?',
        opts: ['sin x', 'cos x', '−sin x', '−cos x'],
        answer: 3,
        why: 'Le derivate di sin x hanno periodo 4. Poiché 27 = 4·6 + 3, il resto è 3 e la derivata vale −cos x.'
      },
      {
        q: 'Qual è la forma di f(x) = e⁻ˣ su tutto ℝ?',
        opts: [
          'Crescente e strettamente convessa.',
          'Decrescente e strettamente convessa.',
          'Decrescente e strettamente concava.',
          'Crescente e strettamente concava.'
        ],
        answer: 1,
        why: 'f\'(x) = −e⁻ˣ è negativa (quindi f decresce) e strettamente crescente (quindi f è strettamente convessa).'
      },
      {
        q: 'Perché f(x) = |x| mostra che convessità ≠ convessità stretta e ≠ derivabilità?',
        opts: [
          'Perché è convessa su ℝ, ma sui tratti dello stesso segno la corda coincide col grafico e in 0 non è derivabile.',
          'Perché è concava per x < 0 e convessa per x > 0.',
          'Perché ha f\'\'(0) = 0 ma nessun flesso.',
          'Perché non rispetta la disuguaglianza triangolare.'
        ],
        answer: 0,
        why: 'Per la disuguaglianza triangolare |x| è convessa su ℝ, ma per x₁=1 e x₂=3 si ha uguaglianza e in 0 c\'è un punto angoloso.'
      },
      {
        q: 'Per quale motivo (0, 0) non è un punto di flesso per f(x) = x⁴, pur essendo f\'\'(0) = 0?',
        opts: [
          'Perché f non è continua in 0.',
          'Perché f\'(x) = 4x³ è strettamente crescente su tutto ℝ: non c\'è cambio tra concavità e convessità.',
          'Perché f\'(0) = 0 vieta la presenza di un flesso.',
          'Perché f(x) ≤ 0 vicino a 0.'
        ],
        answer: 1,
        why: 'f\'\'(0) = 0 non basta: x⁴ è strettamente convessa su tutto ℝ e ha in (0, 0) un minimo globale.'
      },
      {
        q: 'Quali funzioni f : ℝ → ℝ sono contemporaneamente convesse e concave?',
        opts: [
          'Solo le funzioni costanti.',
          'Le funzioni polinomiali di grado pari.',
          'Esattamente le funzioni affini f(x) = mx + q.',
          'Nessuna funzione reale.'
        ],
        answer: 2,
        why: 'L\'uguaglianza f(tx₁+(1−t)x₂) = tf(x₁)+(1−t)f(x₂) implica pendenza costante delle corde, quindi f(x) = mx + q.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConvHero();
    initCycle();
    initSlopeSvg();
    initFlexSvg();
    initQuiz();
  });
})();
