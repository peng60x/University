/* Unità 04.4 — Forme indeterminate del tipo 1^∞: potenze, logaritmo ed esponenziale */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Tre limiti 1^+∞ a confronto
     ------------------------------------------------------------- */
  function initHeroOneInf() {
    var chips = document.getElementById('u-hero-chips');
    var svgEl = document.getElementById('u-hero-svg');
    var verdictEl = document.getElementById('u-hero-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      euler: {
        label: '(1 + 1/x)^x  (x → +∞)',
        xMin: 1, xMax: 25, yMin: 1.8, yMax: 2.9, L: Math.E, lLabel: 'e ≈ 2,718',
        hole: false,
        fn: function (x) { return Math.pow(1 + 1 / x, x); },
        note: 'Unità 03.3 · $H(x) = x\\log(1+1/x) \\to 1$, quindi risultato $e^1 = e$.',
        chip: 'lim = e'
      },
      '3c': {
        label: '((x²−2)/(x²+3))^(x²−x)  (x → +∞)',
        xMin: 2, xMax: 20, yMin: 0, yMax: 0.06, L: Math.exp(-5), lLabel: 'e⁻⁵ ≈ 0,0067',
        hole: false,
        fn: function (x) { return Math.pow((x * x - 2) / (x * x + 3), x * x - x); },
        note: '3(c), p. 14 · $H(x) = (x^2-x)\\log(1-5/(x^2+3)) \\to -5$, quindi $e^{-5}$.',
        chip: 'lim = e⁻⁵'
      },
      cos: {
        label: '(cos x)^(1/x²)  (x → 0)',
        xMin: -1.1, xMax: 1.1, yMin: 0.42, yMax: 0.70, L: Math.exp(-0.5), lLabel: '1/√e ≈ 0,6065',
        hole: true,
        fn: function (x) { return Math.pow(Math.cos(x), 1 / (x * x)); },
        note: 'p. 17 · $H(x) = \\log(\\cos x)/x^2 \\to -1/2$, quindi $e^{-1/2} = 1/\\sqrt{e}$.',
        chip: 'lim = 1/√e'
      }
    };

    function draw(key) {
      var s = specs[key];
      var W = 880, H = 236;
      var padL = 68, padR = 54, padT = 40, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + s.label + '</text>';
      g += '<line x1="' + (W - padR - 175) + '" y1="16" x2="' + (W - padR - 153) + '" y2="16" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (W - padR - 147) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">' + s.lLabel + '</text>';

      g += '<line x1="' + padL + '" y1="' + yM(s.L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(s.L).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="5 3"/>';
      g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      if (s.hole) {
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      }

      var ptsL = [], ptsR = [];
      for (var i = 0; i <= 140; i++) {
        var x = s.xMin + ((s.xMax - s.xMin) * i) / 140;
        if (s.hole && Math.abs(x) < 0.025) continue;
        var y = s.fn(x);
        if (!isFinite(y) || y < s.yMin || y > s.yMax) continue;
        if (s.hole && x < 0) ptsL.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        else ptsR.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      if (ptsL.length) g += '<polyline points="' + ptsL.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      if (ptsR.length) g += '<polyline points="' + ptsR.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      if (s.hole) {
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(s.L).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
        g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600">0</text>';
      }
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(s.L) + 4).toFixed(1) + '" text-anchor="end" font-size="10">' + fmtIt(s.L, key === '3c' ? 4 : 3) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMin).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.xMin, key === 'cos' ? 1 : 0) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMax).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.xMax, key === 'cos' ? 1 : 0) + (key !== 'cos' ? ' → +∞' : '') + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + s.note + '</span><span class="chip ok">' + s.chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ex]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-ex'));
    });
    draw('euler');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Stepper Esercizio 3(c)
     ------------------------------------------------------------- */
  function initStepper3c() {
    var chips = document.getElementById('s3c-chips');
    var body = document.getElementById('s3c-body');
    if (!chips || !body) return;

    var steps = {
      '1': {
        title: 'Passo 1 · Dominio e forma indeterminata',
        tag: 'Forma [1^+∞]',
        formula: 'a(x) = \\frac{x^2-2}{x^2+3} \\to 1, \\qquad b(x) = x^2 - x = x^2\\!\\left(1 - \\frac{1}{x}\\right) \\to +\\infty',
        desc: 'Per $x &gt; \\sqrt{2}$ il numeratore $x^2-2$ è positivo (il denominatore lo è sempre), quindi $\\log a(x)$ è ben definito.'
      },
      '2': {
        title: 'Passo 2 · Riscrittura della base come $1 + t$',
        tag: 'Algebra',
        formula: '\\frac{x^2-2}{x^2+3} = \\frac{x^2+3-5}{x^2+3} = 1 - \\frac{5}{x^2+3}, \\qquad t = -\\frac{5}{x^2+3} \\to 0^-',
        desc: 'Rendere esplicito lo scarto da $1$ permette di applicare lo sviluppo del logaritmo.'
      },
      '3': {
        title: 'Passo 3 · Sviluppo del logaritmo',
        tag: 'log(1+t) = t(1+o(1))',
        formula: 'H(x) = (x^2-x)\\log\\!\\left(1-\\frac{5}{x^2+3}\\right) = -5\\frac{x^2-x}{x^2+3}(1+o(1))',
        desc: 'L\'o-piccolo $o(1)$ tende a $0$ per $x \\to +\\infty$ e trasforma il prodotto $\\infty \\cdot 0$ in un quoziente razionale.'
      },
      '4': {
        title: 'Passo 4 · Limite di $H(x)$ e continuità di $\\exp$',
        tag: 'Risultato',
        formula: '\\lim_{x\\to+\\infty}H(x) = -5\\cdot\\lim_{x\\to+\\infty}\\frac{1-1/x}{1+3/x^2}\\cdot(1+o(1)) = -5 \\implies e^{-5}',
        desc: 'Per continuità dell\'esponenziale: $\\lim_{x\\to+\\infty}\\exp(H(x)) = \\exp(-5) = 1/e^5$.'
      }
    };

    function show(id) {
      var d = steps[id];
      body.innerHTML =
        '<div class="step-head"><h3>' + d.title + '</h3><span class="chip accent">' + d.tag + '</span></div>' +
        '<div class="formula-box">$$' + d.formula + '$$</div>' +
        '<p style="font-size:0.9rem;color:var(--text-dim);line-height:1.5;">' + d.desc + '</p>';
      renderMath(body);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-st]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      show(b.getAttribute('data-st'));
    });
    show('1');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Doppio pannello per (cos x)^(1/x²)
     ------------------------------------------------------------- */
  function initCosPowPlot() {
    var svgEl = document.getElementById('cos-pow-svg');
    if (!svgEl) return;

    var W = 880, H = 232;
    var padT = 36, padB = 34;
    var span = 1.1;

    // Left panel: H(x) = log(cos x)/x² -> -0.5
    var l0 = 60, l1 = 415;
    var xL = function (x) { return l0 + ((x + span) / (2 * span)) * (l1 - l0); };
    var yL = function (y) { return H - padB - ((y + 0.72) / 0.30) * (H - padT - padB); };

    // Right panel: (cos x)^(1/x²) -> e^(-1/2) ≈ 0.6065
    var r0 = 496, r1 = 842;
    var xR = function (x) { return r0 + ((x + span) / (2 * span)) * (r1 - r0); };
    var yR = function (y) { return H - padB - ((y - 0.45) / 0.22) * (H - padT - padB); };

    var g = '';
    g += '<text class="mono-t" x="' + l0 + '" y="18" font-size="11" font-weight="700" style="fill:var(--accent)">A · Esponente H(x) = log(cos x) / x² → −1/2</text>';
    g += '<text class="mono-t" x="' + r0 + '" y="18" font-size="11" font-weight="700" style="fill:var(--ok)">B · Potenza (cos x)^(1/x²) → 1/√e</text>';

    // Axes & dashed limits
    g += '<line x1="' + l0 + '" y1="' + yL(-0.5).toFixed(1) + '" x2="' + l1 + '" y2="' + yL(-0.5).toFixed(1) + '" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 3"/>';
    g += '<line x1="' + xL(0).toFixed(1) + '" y1="' + padT + '" x2="' + xL(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
    g += '<line x1="' + l0 + '" y1="' + (H - padB) + '" x2="' + l1 + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    g += '<line x1="' + r0 + '" y1="' + yR(Math.exp(-0.5)).toFixed(1) + '" x2="' + r1 + '" y2="' + yR(Math.exp(-0.5)).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 3"/>';
    g += '<line x1="' + xR(0).toFixed(1) + '" y1="' + padT + '" x2="' + xR(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
    g += '<line x1="' + r0 + '" y1="' + (H - padB) + '" x2="' + r1 + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    var hL = [], hR = [], pL = [], pR = [];
    for (var i = 0; i <= 120; i++) {
      var x = -span + (2 * span * i) / 120;
      if (Math.abs(x) < 0.025) continue;
      var h = Math.log(Math.cos(x)) / (x * x);
      var p = Math.exp(h);
      if (h >= -0.72 && h <= -0.42) {
        if (x < 0) hL.push(xL(x).toFixed(1) + ',' + yL(h).toFixed(1));
        else hR.push(xL(x).toFixed(1) + ',' + yL(h).toFixed(1));
      }
      if (p >= 0.45 && p <= 0.67) {
        if (x < 0) pL.push(xR(x).toFixed(1) + ',' + yR(p).toFixed(1));
        else pR.push(xR(x).toFixed(1) + ',' + yR(p).toFixed(1));
      }
    }
    g += '<polyline points="' + hL.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<polyline points="' + hR.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<circle cx="' + xL(0).toFixed(1) + '" cy="' + yL(-0.5).toFixed(1) + '" r="4.6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>';

    g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
    g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
    g += '<circle cx="' + xR(0).toFixed(1) + '" cy="' + yR(Math.exp(-0.5)).toFixed(1) + '" r="4.6" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';

    g += '<text class="mono-t muted-t" x="' + (l0 - 6) + '" y="' + (yL(-0.5) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">−0,5</text>';
    g += '<text class="mono-t muted-t" x="' + (r0 - 6) + '" y="' + (yR(Math.exp(-0.5)) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5">0,61</text>';
    g += '<text class="mono-t muted-t" x="' + xL(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
    g += '<text class="mono-t muted-t" x="' + xR(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
    g += '<text class="mono-t muted-t" x="' + l0 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">−1,1</text>';
    g += '<text class="mono-t muted-t" x="' + l1 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">+1,1</text>';
    g += '<text class="mono-t muted-t" x="' + r0 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">−1,1</text>';
    g += '<text class="mono-t muted-t" x="' + r1 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="9.5">+1,1</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale identità trasforma una potenza a(x)^b(x) (con a(x) > 0) in un esponenziale?',
        opts: ['a(x)^b(x) = b(x) · log a(x)', 'a(x)^b(x) = exp(b(x) · log a(x))', 'a(x)^b(x) = 1 + b(x)·a(x)'],
        answer: 1,
        why: 'Poiché esponenziale e logaritmo naturale sono funzioni inverse, per a > 0 vale a^b = e^(b log a).'
      },
      {
        q: 'Se a(x) → 1⁺, b(x) → +∞ e H(x) = b(x)·log a(x) → −5, quanto vale lim a(x)^b(x)?',
        opts: ['−5', '1', 'e⁻⁵'],
        answer: 2,
        why: 'Per la continuità dell\'esponenziale, se H(x) → L allora exp(H(x)) → e^L = e⁻⁵.'
      },
      {
        q: 'Perché non si può applicare direttamente (1 + t)^α = 1 + αt + o(t) alla forma 1^+∞?',
        opts: ['Perché t non tende a zero.', 'Perché quella formula vale per α costante, non per un esponente divergente.', 'Perché il logaritmo non è definito vicino a 1.'],
        answer: 1,
        why: 'Con esponente variabile divergente occorre prima passare al logaritmo e usare log(1+t) = t(1+o(1)).'
      },
      {
        q: 'Nell\'esercizio 3(c), come si riscrive la base (x² − 2)/(x² + 3) nella forma 1 + t?',
        opts: ['1 − 5/(x² + 3)', '1 + 2/(x² + 3)', '1 − 1/(x² + 3)'],
        answer: 0,
        why: 'Poiché x² − 2 = (x² + 3) − 5, la frazione diventa 1 − 5/(x² + 3) con t → 0⁻.'
      },
      {
        q: 'Qual è il risultato di lim (x→0) (cos x)^(1/x²)?',
        opts: ['1', 'e⁻²', 'e^(−1/2) = 1/√e'],
        answer: 2,
        why: 'cos x = 1 − x²/2 + o(x²), quindi log(cos x)/x² → −1/2 e la potenza tende a e^(−1/2) = 1/√e.'
      },
      {
        q: 'Se in un limite 1^+∞ risulta H(x) = b(x)·log a(x) → −∞, quanto vale lim a(x)^b(x)?',
        opts: ['0', '1', '−∞'],
        answer: 0,
        why: 'Poiché lim (u→−∞) e^u = 0, la potenza tende a 0.'
      }
    ]);
  }

  initHeroOneInf();
  initStepper3c();
  initCosPowPlot();
  initQuiz();
})();
