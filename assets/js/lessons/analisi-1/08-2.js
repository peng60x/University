/* Unità 08.2 — Teorema fondamentale del calcolo, primitive e integrali indefiniti */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Funzione integrale F(x) = ∫_0^x f(t) dt interattiva
     ------------------------------------------------------------- */
  function initFtcHero() {
    var chips = document.getElementById('ftc-chips');
    var slider = document.getElementById('ftc-x');
    var xVal = document.getElementById('ftc-x-val');
    var svgEl = document.getElementById('ftc-svg');
    var verdictEl = document.getElementById('ftc-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var state = { key: 'const', x: 2.0 };
    var specs = {
      const: {
        xMax: 4, yMin: -0.5, yMax: 12.6, lbl: 'f(t)=3', fLbl: 'F(x)=3x',
        f: function () { return 3; },
        F: function (x) { return 3 * x; }
      },
      lin: {
        xMax: 4, yMin: -0.5, yMax: 8.6, lbl: 'f(t)=t', fLbl: 'F(x)=x²/2',
        f: function (t) { return t; },
        F: function (x) { return 0.5 * x * x; }
      },
      cos: {
        xMax: 4, yMin: -1.35, yMax: 1.35, lbl: 'f(t)=cos t', fLbl: 'F(x)=sin x',
        f: function (t) { return Math.cos(t); },
        F: function (x) { return Math.sin(x); }
      }
    };

    function draw() {
      var s = specs[state.key];
      var xv = state.x;
      xVal.textContent = 'x = ' + xv.toFixed(2);
      var W = 880, H = 236;
      var padL = 56, padR = 54, padT = 36, padB = 34;
      var xMin = 0, xMax = s.xMax;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + s.lbl + '</text>';
      g += '<line x1="' + (padL + 132) + '" y1="16" x2="' + (padL + 154) + '" y2="16" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 160) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">' + s.fLbl + '</text>';
      g += '<rect x="' + (padL + 266) + '" y="10" width="14" height="12" rx="2" fill="var(--accent)" opacity="0.2"/>';
      g += '<text class="mono-t" x="' + (padL + 286) + '" y="20" font-size="11" style="fill:var(--text-dim)">area accumulata [0, x]</text>';

      // Shaded area from 0 to xv
      if (xv > 0.01) {
        var poly = [xM(0).toFixed(1) + ',' + yM(0).toFixed(1)];
        for (var k = 0; k <= 60; k++) {
          var t = (xv * k) / 60;
          poly.push(xM(t).toFixed(1) + ',' + yM(s.f(t)).toFixed(1));
        }
        poly.push(xM(xv).toFixed(1) + ',' + yM(0).toFixed(1));
        g += '<polygon points="' + poly.join(' ') + '" fill="var(--accent)" opacity="0.18"/>';
      }

      // Axis y=0
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Curves f and F
      var fPts = [], FPts = [];
      for (var i = 0; i <= 120; i++) {
        var x = (xMax * i) / 120;
        fPts.push(xM(x).toFixed(1) + ',' + yM(s.f(x)).toFixed(1));
        FPts.push(xM(x).toFixed(1) + ',' + yM(s.F(x)).toFixed(1));
      }
      g += '<polyline points="' + fPts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<polyline points="' + FPts.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';

      // Upper limit vertical line + dots
      var fx = s.f(xv), Fx = s.F(xv);
      g += '<line x1="' + xM(xv).toFixed(1) + '" y1="' + padT + '" x2="' + xM(xv).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.4" stroke-dasharray="3 3"/>';
      g += '<circle cx="' + xM(xv).toFixed(1) + '" cy="' + yM(fx).toFixed(1) + '" r="4.8" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(xv).toFixed(1) + '" cy="' + yM(Fx).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';

      [0, 1, 2, 3, 4].forEach(function (tk) {
        g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
      });
      svgEl.innerHTML = g;

      verdictEl.innerHTML =
        '<span>$F(' + xv.toFixed(2) + ') = ' + Fx.toFixed(3) + '$ · pendenza $F\'(' + xv.toFixed(2) + ') = f(' + xv.toFixed(2) + ') = ' + fx.toFixed(3) + '$.</span>' +
        '<span class="chip ok">F\'(x) = f(x)</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state.key = b.getAttribute('data-f');
      draw();
    });
    slider.addEventListener('input', function () {
      state.x = parseFloat(slider.value);
      draw();
    });
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Schema dimostrazione FTC (banda ε/2)
     ------------------------------------------------------------- */
  function initProofSvg() {
    var svgEl = document.getElementById('proof-svg');
    if (!svgEl) return;
    var W = 880, H = 186;
    var padL = 70, padR = 64, padT = 26, padB = 34;
    var xMin = 0, xMax = 4, yMin = 0, yMax = 4.2;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };
    var f = function (x) { return 2.1 + 0.55 * Math.sin(1.25 * (x - 1.2)) + 0.14 * (x - 2); };
    var x0 = 1.9, h = 0.72, fx = f(x0), eps2 = 0.58;

    var g = '';
    // Epsilon/2 band across [x0-h, x0+h]
    g += '<rect x="' + xM(x0 - h).toFixed(1) + '" y="' + yM(fx + eps2).toFixed(1) + '" width="' + (xM(x0 + h) - xM(x0 - h)).toFixed(1) + '" height="' + (yM(fx - eps2) - yM(fx + eps2)).toFixed(1) + '" fill="var(--ok)" opacity="0.14" stroke="var(--ok)" stroke-width="1" stroke-dasharray="4 3"/>';
    // Strip [x0, x0+h]
    g += '<rect x="' + xM(x0).toFixed(1) + '" y="' + yM(fx + eps2).toFixed(1) + '" width="' + (xM(x0 + h) - xM(x0)).toFixed(1) + '" height="' + (yM(0) - yM(fx + eps2)).toFixed(1) + '" fill="var(--accent)" opacity="0.12"/>';

    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + xM(x0 - h).toFixed(1) + '" y1="' + yM(fx).toFixed(1) + '" x2="' + xM(x0 + h).toFixed(1) + '" y2="' + yM(fx).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3"/>';

    var pts = [];
    for (var i = 0; i <= 110; i++) {
      var x = 0.2 + (3.6 * i) / 110;
      pts.push(xM(x).toFixed(1) + ',' + yM(f(x)).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<circle cx="' + xM(x0).toFixed(1) + '" cy="' + yM(fx).toFixed(1) + '" r="4.8" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';

    g += '<text class="mono-t" x="' + (xM(x0 + h) + 8).toFixed(1) + '" y="' + (yM(fx + eps2) + 4).toFixed(1) + '" font-size="10" font-weight="600" style="fill:var(--ok)">f(x) + ε/2</text>';
    g += '<text class="mono-t" x="' + (xM(x0 + h) + 8).toFixed(1) + '" y="' + (yM(fx - eps2) + 4).toFixed(1) + '" font-size="10" font-weight="600" style="fill:var(--ok)">f(x) − ε/2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(x0 - h).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x−δ</text>';
    g += '<text class="mono-t" x="' + xM(x0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700">x</text>';
    g += '<text class="mono-t" x="' + xM(x0 + h).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10" font-weight="600" style="fill:var(--accent)">x+h</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Famiglia di primitive x² + C
     ------------------------------------------------------------- */
  function initFamSvg() {
    var svgEl = document.getElementById('fam-svg');
    if (!svgEl) return;
    var W = 880, H = 186;
    var padL = 62, padR = 64, padT = 20, padB = 30;
    var xMin = -2.2, xMax = 2.2, yMin = -3.8, yMax = 8.4;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
    };

    var g = '';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
    g += '<line x1="' + xM(1).toFixed(1) + '" y1="' + padT + '" x2="' + xM(1).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';

    var cs = [
      { c: -3, col: 'var(--text-dim)', lbl: 'C = −3' },
      { c: 0, col: 'var(--accent)', lbl: 'C = 0' },
      { c: 2, col: '#7c6a9c', lbl: 'C = +2' },
      { c: 4, col: 'var(--ok)', lbl: 'C = +4 (P(1)=5)' }
    ];
    cs.forEach(function (it) {
      var pts = [];
      var lx = 0, ly = 0;
      for (var i = 0; i <= 100; i++) {
        var x = xMin + ((xMax - xMin) * i) / 100;
        var y = x * x + it.c;
        if (y >= yMin && y <= yMax) {
          pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
          lx = x; ly = y;
        }
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + it.col + '" stroke-width="' + (it.c === 4 ? '2.7' : '1.9') + '"/>';
      // Short parallel tangent at x = 1 (slope 2)
      var y1 = 1 + it.c;
      g += '<line x1="' + xM(0.65).toFixed(1) + '" y1="' + yM(y1 - 0.7).toFixed(1) + '" x2="' + xM(1.35).toFixed(1) + '" y2="' + yM(y1 + 0.7).toFixed(1) + '" stroke="' + it.col + '" stroke-width="1.6" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(y1).toFixed(1) + '" r="3.8" fill="' + it.col + '" stroke="var(--surface)" stroke-width="1.1"/>';
      g += '<text class="mono-t halo" x="' + (xM(lx) + 6).toFixed(1) + '" y="' + (yM(ly) + 6).toFixed(1) + '" font-size="9.5" font-weight="600" style="fill:' + it.col + '">' + it.lbl + '</text>';
    });
    g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10">x = 1 (tutte con pendenza 2)</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Confronto integrale vs somma n^α (α = 1.5)
     ------------------------------------------------------------- */
  function initPowSvg() {
    var svgEl = document.getElementById('pow-svg');
    if (!svgEl) return;
    var W = 880, H = 176;
    var padL = 56, padR = 54, padT = 26, padB = 34;
    var N = 5;
    var xM = function (x) { return padL + (x / (N + 0.6)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - (y / Math.pow(N + 0.2, 1.5)) * (H - padT - padB); };
    var f = function (x) { return Math.pow(x, 1.5); };

    var g = '';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    for (var n = 1; n <= N; n++) {
      var h = f(n);
      g += '<rect x="' + xM(n - 1).toFixed(1) + '" y="' + yM(h).toFixed(1) + '" width="' + (xM(n) - xM(n - 1)).toFixed(1) + '" height="' + (yM(0) - yM(h)).toFixed(1) + '" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.2"/>';
      g += '<text class="mono-t muted-t" x="' + xM(n).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + n + '</text>';
    }
    var pts = [];
    for (var i = 0; i <= 100; i++) {
      var x = (N * i) / 100;
      pts.push(xM(x).toFixed(1) + ',' + yM(f(x)).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';
    g += '<text class="mono-t" x="' + (padL + 12) + '" y="42" font-size="10.5" font-weight="600" style="fill:var(--ok)">curva xᵅ sotto i rettangoli [n−1, n] ⇒ ∫₀ᴺ xᵅ ≤ Σ nᵅ</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quanto vale la derivata di H(x) = ∫₀ˣ² cos(t) dt ?',
        opts: ['cos(x²)', '2x · cos(x²)', 'sin(x²)', '2x · sin(x²)'],
        answer: 1,
        why: 'Per il teorema fondamentale e la regola della catena: d/dx ∫ₐ^{g(x)} f(t) dt = f(g(x))·g\'(x) = 2x·cos(x²).'
      },
      {
        q: 'Nella dimostrazione del teorema fondamentale per h < 0, quale proprietà gestisce il segno negativo di h?',
        opts: [
          'La linearità dell\'integrale.',
          'L\'inversione degli estremi: (1/−h) ∫(x+h → x) f = (1/h) ∫(x → x+h) f.',
          'La derivata del quoziente.',
          'Il teorema di Fermat.'
        ],
        answer: 1,
        why: 'Si integra sull\'intervallo ordinato [x+h, x] di lunghezza −h > 0 e poi si invertono gli estremi.'
      },
      {
        q: 'Perché è sbagliato scrivere ∫₋₁¹ (1/x) dx = log|1| − log|−1| = 0?',
        opts: [
          'Perché log|−1| = −1.',
          'Perché 1/x non è definita (né continua) in x = 0, interno a [−1, 1].',
          'Perché serve sempre aggiungere +C.',
          'Perché 1/x è una funzione dispari.'
        ],
        answer: 1,
        why: 'Newton–Leibniz richiede continuità sull\'intero intervallo di integrazione, non solo agli estremi.'
      },
      {
        q: 'Quanto vale l\'integrale ∫ sin x dx ?',
        opts: ['cos x + C', '−cos x + C', '−sin x + C', 'sin x + C'],
        answer: 1,
        why: 'Verificando con la derivata: (−cos x + C)\' = −(−sin x) = sin x.'
      },
      {
        q: 'Qual è la primitiva corretta di 1/√(5x + 7) per x > −7/5 ?',
        opts: ['2√(5x + 7) + C', '(2/5)√(5x + 7) + C', '(1/5)√(5x + 7) + C', '10√(5x + 7) + C'],
        answer: 1,
        why: 'Derivando 2√(5x+7) esce 5/√(5x+7), quindi occorre dividere per 5 per compensare la regola della catena.'
      },
      {
        q: 'Come si dimostra che Σ nᵅ = N^(α+1)/(α+1) + o(N^(α+1)) per α > 0 (n da 1 a N)?',
        opts: [
          'Usando il teorema di de l\'Hôpital.',
          'Dividendo per N^(α+1) e riconoscendo la somma di Riemann di xᵅ su [0, 1].',
          'Applicando la regola del prodotto.',
          'Sviluppando xᵅ con Maclaurin in 0.'
        ],
        answer: 1,
        why: '(1/N) Σ (n/N)ᵅ converge a ∫₀¹ xᵅ dx = 1/(α+1).'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFtcHero();
    initProofSvg();
    initFamSvg();
    initPowSvg();
    initQuiz();
  });
})();
