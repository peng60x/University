/* Unità 04.3 — Applicazioni degli sviluppi: quozienti, differenze di radicali e prodotti */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Panoramica dei 4 limiti del PDF
     ------------------------------------------------------------- */
  function initHeroExercises() {
    var chips = document.getElementById('hero-ex-chips');
    var svgEl = document.getElementById('hero-ex-svg');
    var verdictEl = document.getElementById('hero-ex-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      '3a': {
        label: '(x sin x + x⁵) / (3x² − 4x⁶)',
        xMin: -0.75, xMax: 0.75, yMin: 0.15, yMax: 0.50, L: 1 / 3, lLabel: '1/3',
        hole: true,
        fn: function (x) { return (x * Math.sin(x) + Math.pow(x, 5)) / (3 * x * x - 4 * Math.pow(x, 6)); },
        note: '3(a), p. 11 · $x \\to 0$: numeratore $x^2 + o(x^2)$, denominatore $3x^2 + o(x^2)$.',
        chip: 'lim = 1/3'
      },
      '3b': {
        label: '⁷√(x⁷ + x) − ⁷√(x⁷ − x)',
        xMin: 1.2, xMax: 4.0, yMin: -0.02, yMax: 0.16, L: 0, lLabel: '0',
        hole: false,
        fn: function (x) { return Math.pow(Math.pow(x, 7) + x, 1 / 7) - Math.pow(Math.pow(x, 7) - x, 1 / 7); },
        note: '3(b), pp. 12–13 · $x \\to +\\infty$: termine principale $\\frac{2}{7x^5}$.',
        chip: 'lim = 0'
      },
      'p15a': {
        label: '(√(1 + x²) − cos x) / x²',
        xMin: -1.4, xMax: 1.4, yMin: 0.72, yMax: 1.08, L: 1, lLabel: '1',
        hole: true,
        fn: function (x) { return (Math.sqrt(1 + x * x) - Math.cos(x)) / (x * x); },
        note: 'p. 15 (primo) · $x \\to 0$: serve il 2° ordine su entrambi i termini.',
        chip: 'lim = 1'
      },
      'p15b': {
        label: '(e^(sin x)√(1 + x) − 1) / (3x)',
        xMin: -0.65, xMax: 0.85, yMin: 0.25, yMax: 0.75, L: 0.5, lLabel: '1/2',
        hole: true,
        fn: function (x) { return (Math.exp(Math.sin(x)) * Math.sqrt(1 + x) - 1) / (3 * x); },
        note: 'pp. 15–16 · $x \\to 0$: contributi $1/3 + 1/6 = 1/2$.',
        chip: 'lim = 1/2'
      }
    };

    function draw(key) {
      var s = specs[key];
      var W = 880, H = 238;
      var padL = 62, padR = 54, padT = 40, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = ' + s.label + '</text>';
      g += '<line x1="' + (W - padR - 120) + '" y1="16" x2="' + (W - padR - 98) + '" y2="16" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (W - padR - 92) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">lim = ' + s.lLabel + '</text>';

      // Axes & limit line
      g += '<line x1="' + padL + '" y1="' + yM(s.L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(s.L).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="5 3"/>';
      g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      if (s.xMin < 0 && s.xMax > 0) {
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      }

      var ptsL = [], ptsR = [];
      for (var i = 0; i <= 140; i++) {
        var x = s.xMin + ((s.xMax - s.xMin) * i) / 140;
        if (s.hole && Math.abs(x) < 0.018) continue;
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
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(s.L) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600">' + s.lLabel + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMin).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.xMin, 2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMax).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + fmtIt(s.xMax, 2) + (key === '3b' ? ' → +∞' : '') + '</text>';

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
    draw('3a');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Stepper Esercizio 3(a)
     ------------------------------------------------------------- */
  function initStepper3a() {
    var chips = document.getElementById('s3a-chips');
    var body = document.getElementById('s3a-body');
    if (!chips || !body) return;

    var steps = {
      '1': {
        title: 'Passo 1 · Sviluppo del seno ($t = x \\to 0$)',
        tag: 'Forma [0/0]',
        formula: '\\sin x = x + o(x) \\implies \\frac{x(x + o(x)) + x^5}{3x^2 - 4x^6}',
        desc: 'Sostituiamo $\\sin x$ con il suo sviluppo completo del resto; il denominatore si fattorizza come $x^2(3 - 4x^4) &gt; 0$ vicino a $0$ ($x \\ne 0$).'
      },
      '2': {
        title: 'Passo 2 · Distribuzione di $x$ sul resto',
        tag: 'Proprietà (iv)',
        formula: 'x(x + o(x)) + x^5 = x^2 + x\\,o(x) + x^5 = x^2 + o(x^2) + x^5',
        desc: 'Usiamo $f(x)\\,o(g(x)) = o(f(x)g(x))$: così $x\\,o(x)$ diventa $o(x^2)$.'
      },
      '3': {
        title: 'Passo 3 · Raccoglimento e semplificazione di $x^2$',
        tag: 'o(x²) = x²o(1)',
        formula: '\\frac{x^2(1 + o(1) + x^3)}{x^2(3 - 4x^4)} = \\frac{1 + o(1) + x^3}{3 - 4x^4}',
        desc: 'Per $x \\ne 0$ semplifichiamo $x^2$ tra numeratore e denominatore.'
      },
      '4': {
        title: 'Passo 4 · Algebra dei limiti',
        tag: 'Risultato',
        formula: '\\lim_{x\\to 0}\\frac{1 + o(1) + x^3}{3 - 4x^4} = \\frac{1 + 0 + 0}{3 - 0} = \\frac{1}{3}',
        desc: 'Poiché $o(1) \\to 0$, $x^3 \\to 0$, $x^4 \\to 0$ e $3 \\ne 0$, il limite vale $1/3$.'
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
     Fig. 3 — Esercizio 3(b): differenza esatta vs 2/(7x^5)
     ------------------------------------------------------------- */
  function initRad7Plot() {
    var svgEl = document.getElementById('rad7-svg');
    if (!svgEl) return;

    var W = 880, H = 220;
    var padL = 62, padR = 54, padT = 34, padB = 34;
    var xMin = 1.2, xMax = 3.2, yMin = 0, yMax = 0.14;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

    var g = '';
    g += '<line x1="' + padL + '" y1="15" x2="' + (padL + 22) + '" y2="15" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<text class="mono-t" x="' + (padL + 28) + '" y="19" font-size="11" font-weight="600" style="fill:var(--accent)">⁷√(x⁷+x) − ⁷√(x⁷−x)</text>';
    g += '<line x1="' + (padL + 215) + '" y1="15" x2="' + (padL + 237) + '" y2="15" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
    g += '<text class="mono-t" x="' + (padL + 243) + '" y="19" font-size="11" font-weight="600" style="fill:var(--ok)">2 / (7x⁵)</text>';

    g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    var pe = [], pa = [];
    for (var i = 0; i <= 100; i++) {
      var x = xMin + ((xMax - xMin) * i) / 100;
      var ye = Math.pow(Math.pow(x, 7) + x, 1 / 7) - Math.pow(Math.pow(x, 7) - x, 1 / 7);
      var ya = 2 / (7 * Math.pow(x, 5));
      if (ye <= yMax) pe.push(xM(x).toFixed(1) + ',' + yM(ye).toFixed(1));
      if (ya <= yMax) pa.push(xM(x).toFixed(1) + ',' + yM(ya).toFixed(1));
    }
    g += '<polyline points="' + pa.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
    g += '<polyline points="' + pe.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

    g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(0) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0</text>';
    g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(0.10) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0,10</text>';
    g += '<text class="mono-t muted-t" x="' + xM(1.2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">1,2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(2.2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">2,2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(3.2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">3,2</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Nell\'esercizio 3(a), qual è il termine principale di x sin x + x⁵ per x → 0?',
        opts: ['x⁵', 'x²', '3x²'],
        answer: 1,
        why: 'x sin x = x(x + o(x)) = x² + o(x²), mentre x⁵ = o(x²) è trascurabile vicino a zero.'
      },
      {
        q: 'Nell\'esercizio 3(b) con x → +∞, quale passaggio prepara lo sviluppo delle radici settime?',
        opts: ['Sostituire direttamente x = 0.', 'Raccogliere x⁷ sotto radice ottenendo x · (1 ± 1/x⁶)^(1/7).', 'Scrivere o(1/x⁶) = 0 prima di sottrarre.'],
        answer: 1,
        why: 'Con t = ±1/x⁶ → 0 possiamo applicare (1 + t)^(1/7) = 1 + t/7 + o(t).'
      },
      {
        q: 'Qual è il termine principale della differenza ⁷√(x⁷ + x) − ⁷√(x⁷ − x) per x → +∞?',
        opts: ['1 / (7x⁵)', '2 / (7x⁵)', '2 / x⁶'],
        answer: 1,
        why: 'x · [1/(7x⁶) − (−1/(7x⁶))] = x · 2/(7x⁶) = 2/(7x⁵).'
      },
      {
        q: 'Quanto vale lim (x→0) (√(1 + x²) − cos x) / x²?',
        opts: ['0', '1/2', '1'],
        answer: 2,
        why: '(1 + x²/2 + o(x²)) − (1 − x²/2 + o(x²)) = x² + o(x²), che diviso per x² tende a 1.'
      },
      {
        q: 'Qual è lo sviluppo corretto di e^(sin x) per x → 0?',
        opts: ['1 + x + o(x)', 'x + o(x)', '1 + x²/2 + o(x²)'],
        answer: 0,
        why: 'sin x = x(1 + o(1)) → 0, quindi e^(sin x) = 1 + x(1 + o(1))(1 + o(1)) = 1 + x + o(x).'
      },
      {
        q: 'Nell\'esercizio (e^(sin x)√(1 + x) − 1) / (3x) per x → 0, da dove nasce il risultato 1/2?',
        opts: ['1/3 (da e^(sin x)) + 1/6 (da √(1+x)) = 1/2.', '1/2 · 0 = 0.', 'Dalla cancellazione o(x) / o(x) = 1/2.'],
        answer: 0,
        why: 'Il termine di primo ordine del numeratore è x + x/2 = 3x/2, che diviso per 3x dà 1/3 + 1/6 = 1/2.'
      }
    ]);
  }

  initHeroExercises();
  initStepper3a();
  initRad7Plot();
  initQuiz();
})();
