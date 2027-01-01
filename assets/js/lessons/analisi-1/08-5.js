/* Unità 08.5 — Integrazione per parti, identità trigonometriche ed esercizi */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — I 4 integrali delle pp. 28–31
     ------------------------------------------------------------- */
  function initPtsHero() {
    var chips = document.getElementById('pts-chips');
    var svgEl = document.getElementById('pts-svg');
    var verdictEl = document.getElementById('pts-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      ex1: {
        a: 0, b: 1, xMin: -0.05, xMax: 1.08, yMin: -0.1, yMax: 2.95,
        f: function (x) { return x * Math.exp(x); },
        ticks: [['0', 0], ['1', 1]],
        lbl: 'x·eˣ',
        msg: '<span>$f=x,\\; g\'=e^x \\implies [xe^x]_0^1 - \\int_0^1 e^x\\,dx = e - (e-1)$.</span><span class="chip ok">Area = 1</span>'
      },
      ex2: {
        a: 1, b: Math.E, xMin: 0.9, xMax: 2.85, yMin: -0.05, yMax: 1.12,
        f: function (x) { return Math.log(x); },
        ticks: [['1', 1], ['e ≈ 2.72', Math.E]],
        lbl: 'log x',
        msg: '<span>$f=\\log x,\\; g\'=1 \\implies [x\\log x]_1^e - \\int_1^e 1\\,dx = e - (e-1)$.</span><span class="chip ok">Area = 1</span>'
      },
      ex3: {
        a: 0, b: Math.PI, xMin: -0.15, xMax: 3.3, yMin: -0.05, yMax: 1.15,
        f: function (x) { return Math.sin(x) * Math.sin(x); },
        ticks: [['0', 0], ['π/2', Math.PI / 2], ['π', Math.PI]],
        lbl: 'sin² x',
        msg: '<span>Parti ($I_3 = \\pi - I_3$) oppure $\\sin^2 x = \\tfrac{1-\\cos 2x}{2}$.</span><span class="chip accent">Area = π/2</span>'
      },
      ex4: {
        a: 0, b: 2, xMin: -0.1, xMax: 2.1, yMin: -0.01, yMax: 0.16,
        f: function (x) { return Math.log(2 * x + 1) / Math.pow(2 * x + 1, 2); },
        ticks: [['0', 0], ['1', 1], ['2', 2]],
        lbl: 'log(2x+1)/(2x+1)²',
        msg: '<span>$u = 2x+1$ e poi parti su $\\tfrac{1}{2}\\int_1^5 \\tfrac{\\log u}{u^2}\\,du$.</span><span class="chip ok">(4−log 5)/10 ≈ 0.239</span>'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 222;
      var padL = 56, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + s.lbl + '</text>';
      g += '<rect x="' + (padL + 178) + '" y="10" width="14" height="12" rx="2" fill="var(--ok)" opacity="0.22"/>';
      g += '<text class="mono-t" x="' + (padL + 198) + '" y="20" font-size="11" style="fill:var(--ok)">area integrata</text>';

      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var poly = [xM(s.a).toFixed(1) + ',' + yM(0).toFixed(1)];
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var x = s.a + ((s.b - s.a) * i) / 120;
        var y = s.f(x);
        poly.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      poly.push(xM(s.b).toFixed(1) + ',' + yM(0).toFixed(1));
      g += '<polygon points="' + poly.join(' ') + '" fill="var(--ok)" opacity="0.20"/>';
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      s.ticks.forEach(function (tk) {
        g += '<text class="mono-t muted-t" x="' + xM(tk[1]).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk[0] + '</text>';
      });

      svgEl.innerHTML = g;
      verdictEl.innerHTML = s.msg;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-p'));
    });
    draw('ex1');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Dimostrazione in 3 passi
     ------------------------------------------------------------- */
  function initProofSvg() {
    var svgEl = document.getElementById('proof-svg');
    if (!svgEl) return;
    var nodes = [
      { t: '1. Leibniz', s: '(fg)\' = f\'g + fg\'', c: 'var(--accent)' },
      { t: '2. Integra su [a,b]', s: '[fg]ₐᵇ = ∫ f\'g + ∫ fg\'', c: 'var(--accent)' },
      { t: '3. Isola ∫ fg\'', s: '∫ fg\' = [fg]ₐᵇ − ∫ f\'g', c: 'var(--ok)' }
    ];
    var bw = 248, gap = 36, x0 = 32;
    var g = '';
    nodes.forEach(function (nd, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="20" width="' + bw + '" height="74" rx="9" fill="var(--surface)" stroke="' + nd.c + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="48" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + nd.c + '">' + nd.t + '</text>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="71" text-anchor="middle" font-size="11" font-weight="600">' + nd.s + '</text>';
      if (i < 2) {
        g += '<line x1="' + (x + bw + 4) + '" y1="57" x2="' + (x + bw + gap - 5) + '" y2="57" stroke="var(--accent)" stroke-width="1.9" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Flusso operativo per parti
     ------------------------------------------------------------- */
  function initFlowSvg() {
    var svgEl = document.getElementById('flow-svg');
    if (!svgEl) return;
    var steps = [
      { t: '1. Scegli', s: 'f (deriva), g\' (int.)', c: 'var(--accent)' },
      { t: '2. Calcola', s: 'f\' e primitiva g', c: 'var(--accent)' },
      { t: '3. Applica', s: '[fg] − ∫ f\'g', c: 'var(--risk)' },
      { t: '4. Chiudi', s: 'risolvi / isola I', c: 'var(--ok)' }
    ];
    var bw = 188, gap = 26, x0 = 25;
    var g = '';
    steps.forEach(function (st, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="20" width="' + bw + '" height="70" rx="9" fill="var(--surface)" stroke="' + st.c + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="48" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + st.c + '">' + st.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="70" text-anchor="middle" font-size="10">' + st.s + '</text>';
      if (i < 3) {
        g += '<line x1="' + (x + bw + 3) + '" y1="55" x2="' + (x + bw + gap - 4) + '" y2="55" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — sin² x simmetrica attorno a y = 1/2 su [0, π]
     ------------------------------------------------------------- */
  function initSin2Svg() {
    var svgEl = document.getElementById('sin2-svg');
    if (!svgEl) return;
    var W = 880, H = 174;
    var padL = 62, padR = 64, padT = 24, padB = 32;
    var xM = function (x) { return padL + (x / Math.PI) * (W - padL - padR); };
    var yM = function (y) { return H - padB - (y / 1.15) * (H - padT - padB); };

    var g = '';
    g += '<rect x="' + xM(0).toFixed(1) + '" y="' + yM(0.5).toFixed(1) + '" width="' + (xM(Math.PI) - xM(0)).toFixed(1) + '" height="' + (yM(0) - yM(0.5)).toFixed(1) + '" fill="var(--ok)" opacity="0.14"/>';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + padL + '" y1="' + yM(0.5).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0.5).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.7" stroke-dasharray="6 3"/>';
    var pts = [];
    for (var i = 0; i <= 120; i++) {
      var x = (Math.PI * i) / 120;
      pts.push(xM(x).toFixed(1) + ',' + yM(Math.sin(x) * Math.sin(x)).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<text class="mono-t" x="' + (W - padR + 8) + '" y="' + (yM(0.5) + 4).toFixed(1) + '" font-size="10.5" font-weight="700" style="fill:var(--ok)">y=1/2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 11) + '" text-anchor="middle" font-size="10">0</text>';
    g += '<text class="mono-t muted-t" x="' + xM(Math.PI / 2).toFixed(1) + '" y="' + (H - 11) + '" text-anchor="middle" font-size="10">π/2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(Math.PI).toFixed(1) + '" y="' + (H - 11) + '" text-anchor="middle" font-size="10">π</text>';
    g += '<text class="mono-t halo" x="' + xM(Math.PI / 2).toFixed(1) + '" y="' + yM(0.26).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ok)">area rettangolo = π · ½ = π/2</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Da quale regola di derivazione nasce l\'integrazione per parti?',
        opts: [
          'Regola della catena.',
          'Regola di derivazione del prodotto (Leibniz): (fg)\' = f\'g + fg\'.',
          'Regola del quoziente.',
          'Derivata della funzione inversa.'
        ],
        answer: 1,
        why: 'Integrando (fg)\' = f\'g + fg\' su [a, b] si ottiene ∫ fg\' = [fg] − ∫ f\'g.'
      },
      {
        q: 'Qual è la scelta migliore per calcolare ∫ x·eˣ dx per parti?',
        opts: [
          'f = eˣ e g\' = x.',
          'f = x e g\' = eˣ.',
          'f = xeˣ e g\' = 1.',
          'Moltiplicare le primitive (x²/2)·eˣ.'
        ],
        answer: 1,
        why: 'Con f = x il grado scende a 0 (f\' = 1), lasciando soltanto ∫ eˣ dx.'
      },
      {
        q: 'Qual è la primitiva di log x per x > 0?',
        opts: ['1/x + C', 'x log x + C', 'x log x − x + C', 'x log x + x + C'],
        answer: 2,
        why: 'Scrivendo log x · 1 con f = log x e g\' = 1 si ottiene x log x − ∫ 1 dx = x log x − x + C.'
      },
      {
        q: 'Quale identità trigonometrica permette di integrare rapidamente sin² x ?',
        opts: [
          'sin² x = (1 + cos(2x))/2',
          'sin² x = (1 − cos(2x))/2',
          'sin² x = sin(2x)/2',
          'sin² x = 1 − cos x'
        ],
        answer: 1,
        why: 'Da cos(2x) = 1 − 2 sin² x segue sin² x = (1 − cos(2x))/2.'
      },
      {
        q: 'Quanto vale ∫₀^π sin² x dx ?',
        opts: ['0', 'π/4', 'π/2', 'π'],
        answer: 2,
        why: 'Sia per parti (I = π − I) sia via riduzione si ottiene π/2.'
      },
      {
        q: 'Quanto vale ∫₀² log(2x+1)/(2x+1)² dx ?',
        opts: ['(4 − log 5)/5', '(4 − log 5)/10', '(log 5 − 4)/10', 'log 5 / 10'],
        answer: 1,
        why: 'Con u = 2x+1 si ottiene (1/2) ∫₁⁵ (log u)/u² du = (1/2)(−(log 5)/5 + 4/5) = (4 − log 5)/10.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPtsHero();
    initProofSvg();
    initFlowSvg();
    initSin2Svg();
    initQuiz();
  });
})();
