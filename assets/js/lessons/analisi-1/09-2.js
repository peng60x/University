/* Unità 09.2 — Derivate di funzioni composte, potenze a esponente variabile e monotonia */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Flusso di derivazione interattivo (Es. 1, 4, 6)
     ------------------------------------------------------------- */
  function initChainHero() {
    var chips = document.getElementById('chain-chips');
    var svgEl = document.getElementById('chain-svg');
    var verdictEl = document.getElementById('chain-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function box(x, y, w, h, title, body, sub, accentColor) {
      var stroke = accentColor ? accentColor : 'var(--border-bright)';
      var lineY = h < 80 ? y + 28 : y + 30;
      var bodyY = h < 80 ? y + 48 : y + 52;
      var subY = y + h - 12;
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="var(--surface)" stroke="' + stroke + '" stroke-width="1.5"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="9.8" font-weight="700" style="fill:' + (accentColor || 'var(--text-dim)') + '">' + title + '</text>' +
        '<line x1="' + (x + 12) + '" y1="' + lineY + '" x2="' + (x + w - 12) + '" y2="' + lineY + '" stroke="var(--border)" stroke-width="1"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + bodyY + '" text-anchor="middle" font-size="11.6" font-weight="700">' + body + '</text>' +
        '<text class="mono-t muted-t" x="' + (x + w / 2) + '" y="' + subY + '" text-anchor="middle" font-size="9.6">' + sub + '</text>'
      );
    }

    function arrow(x1, y1, x2, y2, marker) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#' + (marker || 'ah-accent') + ')"/>';
    }

    function draw(k) {
      var g = '';
      var note = '';
      if (k === 'es1') {
        g += box(30, 56, 155, 88, 'INPUT', 'x', 'D: x ≠ 0', 'var(--border-bright)');
        g += arrow(185, 100, 224, 100);
        g += box(228, 56, 180, 88, '1. QUADRATO', 'g(x) = x²', 'g′(x) = 2x', 'var(--accent)');
        g += arrow(408, 100, 447, 100);
        g += box(451, 56, 190, 88, '2. LOGARITMO', 'u = log(g)', 'du/dg = 1/x²', 'var(--accent)');
        g += arrow(641, 100, 680, 100);
        g += box(684, 56, 166, 88, '3. CUBO', 'f = u³', 'df/du = 3u²', 'var(--ok)');
        g += '<text class="mono-t muted-t" x="440" y="176" text-anchor="middle" font-size="10.5">Prodotto delle derivate (da fuori a dentro):  3(log(x²))² · (1/x²) · (2x)  =  6(log(x²))² / x</text>';
        note = '<span>$f\'(x)=\\dfrac{6(\\log(x^2))^2}{x}$ per $x\\ne 0$ (check: $\\log(x^2)=2\\log|x|$).</span><span class="chip ok">3 livelli</span>';
      } else if (k === 'es4') {
        g += box(26, 62, 185, 88, 'BASE E ESPONENTE', '(x+3)^(cos x)', 'D: x + 3 > 0  (x > −3)', 'var(--border-bright)');
        g += arrow(211, 106, 250, 106);
        g += box(254, 62, 196, 88, 'RISCRITTURA EXP', 'e^(w(x))', 'w = cos x · log(x+3)', 'var(--accent)');
        g += arrow(450, 88, 492, 58);
        g += arrow(450, 124, 492, 152);
        g += box(496, 16, 354, 82, 'VARIA L’ESPONENTE (h′·log g)', '−sin x · log(x+3)', '(cos x)′ = −sin x', 'var(--ok)');
        g += box(496, 112, 354, 82, 'VARIA LA BASE (h·g′/g)', 'cos x / (x+3)', '(log(x+3))′ = 1/(x+3)', 'var(--risk)');
        note = '<span>$f\'(x)=(x+3)^{\\cos x}\\!\\left(-\\sin x\\log(x+3)+\\tfrac{\\cos x}{x+3}\\right)$, $x&gt;-3$.</span><span class="chip accent">2 contributi</span>';
      } else {
        g += box(24, 62, 170, 88, 'DESTRA → SINISTRA', 'x^(x^x)', 'D: x > 0  (≠ (x^x)^x)', 'var(--risk)');
        g += arrow(194, 106, 232, 106);
        g += box(236, 62, 190, 88, 'ESP. ESTERNO', 'e^(x^x · log x)', 'df = f · (x^x log x)′', 'var(--accent)');
        g += arrow(426, 88, 468, 58);
        g += arrow(426, 124, 468, 152);
        g += box(472, 16, 382, 82, 'SOTTO-DERIVATA (x^x)′ · log x', 'x^x(log x + 1) · log x', 'da x^x = e^(x log x)', 'var(--ok)');
        g += box(472, 112, 382, 82, 'TERMINE x^x · (log x)′', 'x^x / x', 'raccogli x^x nei 2 termini', 'var(--accent)');
        note = '<span>$f\'(x)=x^{x^x}\\,x^x\\!\\left((\\log x)^2+\\log x+\\tfrac{1}{x}\\right)$, $x&gt;0$.</span><span class="chip ok">x^x annidata</span>';
      }
      svgEl.innerHTML = g;
      verdictEl.innerHTML = note;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-c'));
    });
    draw('es1');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Es. 3: g(x) = sqrt(x^2+1) + cbrt(x^3-6x)
     ------------------------------------------------------------- */
  function initEs3Svg() {
    var svgEl = document.getElementById('es3-svg');
    if (!svgEl) return;

    var xMin = -3.4, xMax = 3.4, yMin = -0.95, yMax = 7.2;
    var padL = 54, padR = 26, padT = 30, padB = 38;
    var W = 880 - padL - padR, H = 218 - padT - padB;
    function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
    function sy(y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return padT + ((yMax - yc) / (yMax - yMin)) * H;
    }
    function gval(x) {
      var t = x * x * x - 6 * x;
      var cb = t < 0 ? -Math.pow(-t, 1 / 3) : Math.pow(t, 1 / 3);
      return Math.sqrt(x * x + 1) + cb;
    }

    var rM = Math.sqrt((33 - 7 * Math.sqrt(21)) / 30);
    var rP = Math.sqrt((33 + 7 * Math.sqrt(21)) / 30);
    var s6 = Math.sqrt(6);

    var s = '';
    // Forbidden hole shaded band [r-, r+]
    s += '<rect x="' + sx(rM).toFixed(1) + '" y="' + padT + '" width="' + (sx(rP) - sx(rM)).toFixed(1) + '" height="' + H + '" fill="var(--risk)" fill-opacity="0.14"/>';
    s += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';

    // Legend row above plot
    s += '<line x1="60" y1="14" x2="86" y2="14" stroke="var(--accent)" stroke-width="2.3"/>';
    s += '<text class="mono-t" x="92" y="18" font-size="10.2">g(x) &gt; 0 (in D_f)</text>';
    s += '<line x1="255" y1="14" x2="281" y2="14" stroke="var(--risk)" stroke-width="2.3" stroke-dasharray="4 3"/>';
    s += '<text class="mono-t" x="287" y="18" font-size="10.2">g(x) ≤ 0 (escluso: [r₋, r₊])</text>';
    s += '<circle cx="520" cy="14" r="4" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
    s += '<text class="mono-t" x="530" y="18" font-size="10.2">tang. verticale (∉ D_f′)</text>';

    // Plot curve split by positive vs non-positive
    var posPts = [], negPts = [];
    var N = 340;
    for (var i = 0; i <= N; i++) {
      var x = xMin + ((xMax - xMin) * i) / N;
      var y = gval(x);
      var pt = sx(x).toFixed(1) + ',' + sy(y).toFixed(1);
      if (x <= rM) {
        posPts.push({ p: pt, seg: 0 });
      } else if (x >= rP) {
        posPts.push({ p: pt, seg: 1 });
      } else {
        negPts.push(pt);
      }
    }
    var seg0 = posPts.filter(function (o) { return o.seg === 0; }).map(function (o) { return o.p; });
    var seg1 = posPts.filter(function (o) { return o.seg === 1; }).map(function (o) { return o.p; });
    s += '<path d="M ' + seg0.join(' L ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>';
    s += '<path d="M ' + seg1.join(' L ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>';
    s += '<path d="M ' + negPts.join(' L ') + '" fill="none" stroke="var(--risk)" stroke-width="2.2" stroke-dasharray="4 3"/>';

    // Boundary points r-, r+ on y=0
    [rM, rP].forEach(function (xr, idx) {
      s += '<circle cx="' + sx(xr).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="3.6" fill="var(--risk)"/>';
      var lx = idx === 0 ? sx(xr) - 4 : sx(xr) + 4;
      var anchor = idx === 0 ? 'end' : 'start';
      s += '<text class="mono-t halo" x="' + lx.toFixed(1) + '" y="' + (sy(0) + 15).toFixed(1) + '" text-anchor="' + anchor + '" font-size="9.5" style="fill:var(--risk)">' + (idx === 0 ? 'r₋≈0.18' : 'r₊≈1.47') + '</text>';
    });

    // Vertical tangent points: -sqrt(6), 0, sqrt(6)
    var ptsV = [
      { x: -s6, lbl: '−√6', dx: 0, dy: -12 },
      { x: 0, lbl: '0 (g′=−∞)', dx: -10, dy: -11 },
      { x: s6, lbl: '+√6', dx: -4, dy: 18 }
    ];
    ptsV.forEach(function (o) {
      var px = sx(o.x), py = sy(gval(o.x));
      s += '<line x1="' + px.toFixed(1) + '" y1="' + (py - 14).toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + (py + 14).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="2 2"/>';
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2"/>';
      s += '<text class="mono-t halo" x="' + (px + o.dx).toFixed(1) + '" y="' + (py + o.dy).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--risk)">' + o.lbl + '</text>';
    });

    // Axis ticks
    [-3, -2, -1, 1, 2, 3].forEach(function (t) {
      s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 26) + '" text-anchor="middle" font-size="9.5">' + t + '</text>';
    });
    s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(0) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">0</text>';
    s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(3) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">3</text>';
    s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(6) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">6</text>';
    s += '<text class="mono-t muted-t" x="' + ((sx(rM) + sx(rP)) / 2).toFixed(1) + '" y="' + (padT + 14) + '" text-anchor="middle" font-size="9.5" style="fill:var(--risk)">log non def.</text>';

    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Torre x^(x^x) vs (x^x)^x
     ------------------------------------------------------------- */
  function initTowerSvg() {
    var svgEl = document.getElementById('tower-svg');
    if (!svgEl) return;
    var s = '';
    // Left panel: x^(x^x)
    s += '<rect x="30" y="16" width="390" height="124" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>';
    s += '<text class="mono-t" x="52" y="42" font-size="11.5" font-weight="700" style="fill:var(--accent)">Torre:  x^(x^x)  =  x^((x^x))</text>';
    s += '<text class="mono-t muted-t" x="52" y="64" font-size="10">Associativa a destra · x = 3 → 3²⁷</text>';
    s += '<line x1="52" y1="76" x2="398" y2="76" stroke="var(--border)" stroke-width="1"/>';
    s += '<text class="mono-t" x="52" y="99" font-size="10.2">e^(x^x · log x)   con (x^x)′ = x^x(log x + 1)</text>';
    s += '<text class="mono-t" x="52" y="122" font-size="10.4" font-weight="700" style="fill:var(--ok)">f′ = x^(x^x) · x^x · ((log x)² + log x + 1/x)</text>';

    // VS badge
    s += '<text class="mono-t muted-t" x="440" y="83" text-anchor="middle" font-size="12" font-weight="700">≠</text>';

    // Right panel: (x^x)^x
    s += '<rect x="460" y="16" width="390" height="124" rx="10" fill="var(--surface)" stroke="var(--risk)" stroke-width="1.5"/>';
    s += '<text class="mono-t" x="482" y="42" font-size="11.5" font-weight="700" style="fill:var(--risk)">Parentesi:  (x^x)^x  =  x^(x²)</text>';
    s += '<text class="mono-t muted-t" x="482" y="64" font-size="10">Proprietà (A^B)^C = A^(BC) · x = 3 → 3⁹</text>';
    s += '<line x1="482" y1="76" x2="828" y2="76" stroke="var(--border)" stroke-width="1"/>';
    s += '<text class="mono-t" x="482" y="99" font-size="10.2">e^(x² · log x)   con (x²)′ = 2x</text>';
    s += '<text class="mono-t" x="482" y="122" font-size="10.4" font-weight="700" style="fill:var(--risk)">g′ = x^(x²) · (2x log x + x)</text>';
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 4 — 3 mini grafici per monotonia e Lagrange
     ------------------------------------------------------------- */
  function initMonoSvg() {
    var svgEl = document.getElementById('mono-svg');
    if (!svgEl) return;

    function panel(x0, w, title, subtitle, fn, xMin, xMax, yMin, yMax, extras) {
      var y0 = 34, h = 132, px = x0 + 18, pw = w - 36;
      function sx(x) { return px + ((x - xMin) / (xMax - xMin)) * pw; }
      function sy(y) { return y0 + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * h; }
      var out = '<rect x="' + x0 + '" y="10" width="' + w + '" height="178" rx="9" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
      out += '<text class="mono-t" x="' + (x0 + w / 2) + '" y="28" text-anchor="middle" font-size="10.5" font-weight="700">' + title + '</text>';
      if (yMin <= 0 && yMax >= 0) {
        out += '<line x1="' + px + '" y1="' + sy(0).toFixed(1) + '" x2="' + (px + pw) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1"/>';
      }
      if (xMin <= 0 && xMax >= 0) {
        out += '<line x1="' + sx(0).toFixed(1) + '" y1="' + y0 + '" x2="' + sx(0).toFixed(1) + '" y2="' + (y0 + h) + '" stroke="var(--border-bright)" stroke-width="1"/>';
      }
      out += extras(sx, sy, y0, h, fn);
      out += '<text class="mono-t muted-t" x="' + (x0 + w / 2) + '" y="179" text-anchor="middle" font-size="9.4">' + subtitle + '</text>';
      return out;
    }

    function curve(sx, sy, fn, a, b, n, color) {
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var x = a + ((b - a) * i) / n;
        pts.push(sx(x).toFixed(1) + ',' + sy(fn(x)).toFixed(1));
      }
      return '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="' + color + '" stroke-width="2.1" stroke-linejoin="round"/>';
    }

    var s = '';
    // Panel 1: 1/x
    s += panel(18, 268, '(a) f(x) = 1/x · NON intervallo', 'f(−1)=−1 < 1=f(1) benché f′<0', function (x) { return 1 / x; }, -2.6, 2.6, -2.5, 2.5, function (sx, sy) {
      var p = curve(sx, sy, function (x) { return 1 / x; }, -2.6, -0.4, 50, 'var(--risk)');
      p += curve(sx, sy, function (x) { return 1 / x; }, 0.4, 2.6, 50, 'var(--risk)');
      p += '<line x1="' + sx(-1).toFixed(1) + '" y1="' + sy(-1).toFixed(1) + '" x2="' + sx(1).toFixed(1) + '" y2="' + sy(1).toFixed(1) + '" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 3"/>';
      p += '<circle cx="' + sx(-1).toFixed(1) + '" cy="' + sy(-1).toFixed(1) + '" r="3.6" fill="var(--accent)"/>';
      p += '<circle cx="' + sx(1).toFixed(1) + '" cy="' + sy(1).toFixed(1) + '" r="3.6" fill="var(--accent)"/>';
      p += '<text class="mono-t halo" x="' + (sx(-1) - 6).toFixed(1) + '" y="' + (sy(-1) + 14).toFixed(1) + '" text-anchor="end" font-size="9" style="fill:var(--accent)">(−1,−1)</text>';
      p += '<text class="mono-t halo" x="' + (sx(1) + 6).toFixed(1) + '" y="' + (sy(1) - 7).toFixed(1) + '" text-anchor="start" font-size="9" style="fill:var(--accent)">(1,1)</text>';
      return p;
    });

    // Panel 2: x^3
    s += panel(306, 268, '(b) f(x) = x³ · f′(0) = 0', 'Strettamente crescente su tutto ℝ', function (x) { return x * x * x; }, -1.7, 1.7, -4.8, 4.8, function (sx, sy) {
      var p = curve(sx, sy, function (x) { return x * x * x; }, -1.65, 1.65, 70, 'var(--ok)');
      p += '<line x1="' + (sx(0) - 26).toFixed(1) + '" y1="' + sy(0).toFixed(1) + '" x2="' + (sx(0) + 26).toFixed(1) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--accent)" stroke-width="1.6"/>';
      p += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="3.8" fill="var(--accent)"/>';
      p += '<text class="mono-t halo" x="' + (sx(0) + 8).toFixed(1) + '" y="' + (sy(0) + 15).toFixed(1) + '" font-size="9" style="fill:var(--accent)">tang. orizz.</text>';
      return p;
    });

    // Panel 3: x^2 - 4x + 1
    s += panel(594, 268, '(c) f(x) = x² − 4x + 1', 'f′: − prima di 2, + dopo → min (2,−3)', function (x) { return x * x - 4 * x + 1; }, -0.6, 4.6, -4.2, 5.2, function (sx, sy) {
      var p = curve(sx, sy, function (x) { return x * x - 4 * x + 1; }, -0.45, 4.45, 70, 'var(--accent)');
      p += '<circle cx="' + sx(2).toFixed(1) + '" cy="' + sy(-3).toFixed(1) + '" r="4" fill="var(--ok)"/>';
      p += '<text class="mono-t halo" x="' + sx(2).toFixed(1) + '" y="' + (sy(-3) - 9).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--ok)">min (2, −3)</text>';
      p += '<text class="mono-t halo" x="' + sx(0.55).toFixed(1) + '" y="' + sy(3.6).toFixed(1) + '" text-anchor="middle" font-size="9" style="fill:var(--risk)">f′ &lt; 0</text>';
      p += '<text class="mono-t halo" x="' + sx(3.45).toFixed(1) + '" y="' + sy(3.6).toFixed(1) + '" text-anchor="middle" font-size="9" style="fill:var(--ok)">f′ &gt; 0</text>';
      return p;
    });

    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande, testo Unicode senza LaTeX grezzo)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;

    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la derivata di f(x) = (log(x²))³ sul suo dominio x ≠ 0?',
        opts: [
          '3(log(x²))² / x²',
          '6(log(x²))² / x',
          '6(log x)² / x (solo riscrivendo log(x²) = 2 log x su tutto ℝ \\ {0})',
          '3(log(x²))² · 2x'
        ],
        answer: 1,
        why: 'Catena: 3(log(x²))² · (2x / x²) = 6(log(x²))² / x. La riscrittura con 2 log|x| vale per ogni x ≠ 0 (non 2 log x).'
      },
      {
        q: 'Per f(x) = log(√(x² + 1) + ∛(x³ − 6x)), quali punti del dominio vanno esclusi dall’insieme di derivabilità?',
        opts: [
          'Nessuno: √(x² + 1) > 0 rende f derivabile ovunque su D_f.',
          'Solo x = 0.',
          'I tre punti −√6, 0 e √6, dove il radicando cubico ha zeri semplici.',
          'Gli estremi r₋ e r₊, che però appartengono a D_f.'
        ],
        answer: 2,
        why: 'In −√6, 0, √6 si ha g(x) = √(x²+1) > 0 (quindi appartengono a D_f), ma q′(x₀) ≠ 0 e il rapporto incrementale della radice cubica diverge.'
      },
      {
        q: 'Qual è la formula corretta per la derivata di g(x)^h(x) con g(x) > 0?',
        opts: [
          'h(x) · g(x)^(h(x) − 1) · g′(x)',
          'g(x)^h(x) · log(g(x)) · h′(x)',
          'g(x)^h(x) · [h′(x) log(g(x)) + h(x) · g′(x)/g(x)]',
          'e^(h(x) log(g(x))) · h′(x) · g′(x)/g(x)'
        ],
        answer: 2,
        why: 'Riscrivendo g^h = e^(h log g), la regola della catena e del prodotto danno sia il termine di variazione dell’esponente sia quello della base.'
      },
      {
        q: 'Come si interpreta correttamente la scrittura x^(x^x) rispetto a (x^x)^x (per x > 0)?',
        opts: [
          'Sono sempre uguali per la proprietà associativa delle potenze.',
          'x^(x^x) si legge da destra: x^((x^x)), mentre (x^x)^x = x^(x²).',
          'x^(x^x) = x^(2x), quindi la derivata è x^(2x)(2 log x + 2).',
          '(x^x)^x è definita solo per x intero positivo.'
        ],
        answer: 1,
        why: 'L’elevamento a potenza è associativo a destra: per x = 3 si ha 3^(3^3) = 3²⁷ ≠ 3⁹ = (3³)³.'
      },
      {
        q: 'Qual è la derivata di f(x) = x^(x^x) per x > 0?',
        opts: [
          'x^(x²) · (2x log x + x)',
          'x^(x^x) · (log x + 1)',
          'x^(x^x) · x^x · ((log x)² + log x + 1/x)',
          'x^(x^x) · x^x · (log x + 1/x)'
        ],
        answer: 2,
        why: 'Da f = e^(x^x log x), usando (x^x)′ = x^x(log x + 1) si ottiene (x^x log x)′ = x^x((log x)² + log x + 1/x).'
      },
      {
        q: 'Perché da f′(x) = −1/x² < 0 non possiamo dedurre che f(x) = 1/x sia decrescente su tutto ℝ \\ {0}?',
        opts: [
          'Perché 1/x non è derivabile per x < 0.',
          'Perché ℝ \\ {0} non è un intervallo: −1 < 1 ma f(−1) = −1 < 1 = f(1).',
          'Perché il corollario di Lagrange richiede f′(x) = 0 in almeno un punto.',
          'Perché 1/x è strettamente crescente su (0, +∞).'
        ],
        answer: 1,
        why: 'Il teorema di Lagrange richiede che [x₁, x₂] sia interamente contenuto nel dominio: tra −1 e 1 c’è lo zero, escluso dal dominio.'
      }
    ]);
  }

  function boot() {
    initChainHero();
    initEs3Svg();
    initTowerSvg();
    initMonoSvg();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
