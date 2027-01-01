/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 03.1 Limiti per x -> +infinito: definizioni, algebra dei limiti e funzioni razionali
 */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 2;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Definizione epsilon-K interattiva su 1/x -> 0
     ------------------------------------------------------------- */
  function initEpsK() {
    var slider = document.getElementById('ek-eps');
    var valEl = document.getElementById('ek-eps-val');
    var presets = document.getElementById('ek-presets');
    var svgEl = document.getElementById('ek-svg');
    var verdictEl = document.getElementById('ek-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    function draw() {
      var eps = parseFloat(slider.value);
      var K = 1 / eps;
      valEl.textContent = fmtIt(eps, 2);

      var xMax = Math.max(10.5, K * 1.45);
      var yMin = -0.75, yMax = 1.6;
      var xM = function (v) { return 64 + (v / xMax) * 752; };
      var yM = function (v) { return 204 - ((v - yMin) / (yMax - yMin)) * 182; };

      var g = '<rect x="64" y="' + yM(eps) + '" width="752" height="' + (yM(-eps) - yM(eps)) + '" fill="var(--accent-dim)" opacity="0.6"/>';
      g += '<line x1="64" y1="' + yM(eps) + '" x2="816" y2="' + yM(eps) + '" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="5 3"/>';
      g += '<line x1="64" y1="' + yM(-eps) + '" x2="816" y2="' + yM(-eps) + '" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t accent-t halo" x="822" y="' + (yM(eps) + 4) + '" font-size="10" font-weight="600">+ε</text>';
      g += '<text class="mono-t accent-t halo" x="822" y="' + (yM(-eps) + 4) + '" font-size="10" font-weight="600">−ε</text>';

      // Axes
      g += '<line x1="56" y1="' + yM(0) + '" x2="824" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="64" y1="18" x2="64" y2="210" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t halo" x="56" y="' + (yM(0) + 4) + '" text-anchor="end" font-size="10">L=0</text>';

      // Curve before K (risk/warn) and after K (ok)
      var ptsPre = [], ptsPost = [];
      for (var i = 0; i <= 160; i++) {
        var xv = 0.6 + ((xMax - 0.6) * i) / 160;
        var yv = 1 / xv;
        if (yv > yMax) continue;
        var pt = xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1);
        if (xv <= K) ptsPre.push(pt);
        if (xv >= K) ptsPost.push(pt);
      }
      if (ptsPre.length > 1) g += '<polyline points="' + ptsPre.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';
      if (ptsPost.length > 1) g += '<polyline points="' + ptsPost.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="3.2"/>';

      // Threshold K
      g += '<line x1="' + xM(K) + '" y1="' + yM(0) + '" x2="' + xM(K) + '" y2="' + yM(eps) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="4 3"/>';
      g += '<circle cx="' + xM(K) + '" cy="' + yM(eps) + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t ok-t halo" x="' + xM(K) + '" y="' + (yM(-eps) + 18) + '" text-anchor="middle" font-size="11" font-weight="600">K = ' + fmtIt(K, 2) + '</text>';
      g += '<text class="mono-t risk-t halo" x="' + xM(1.1) + '" y="' + yM(1.25) + '" text-anchor="start" font-size="11" font-weight="600">f(x) = 1/x</text>';
      svgEl.innerHTML = g;

      var fmtTex = function (v, d) { return fmtIt(v, d).replace(/,/g, '{,}').replace(/−/g, '-'); };
      verdictEl.innerHTML = '<span>Per $\\varepsilon = ' + fmtTex(eps, 2) + '$, basta scegliere $K = 1/\\varepsilon = ' + fmtTex(K, 2) + '$; per ogni $x \\ge ' + fmtTex(K, 2) + '$, si ha $|1/x - 0| \\le ' + fmtTex(eps, 2) + '$.</span><span class="chip ok">K = ' + fmtIt(K, 2) + '</span>';
      renderMath(verdictEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-eps')) - eps) < 1e-6);
        });
      }
    }

    slider.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-eps]');
        if (!b) return;
        slider.value = b.getAttribute('data-eps');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Limiti infiniti M-K: x -> +inf e -x -> -inf
     ------------------------------------------------------------- */
  function initMK() {
    var slider = document.getElementById('mk-m');
    var valEl = document.getElementById('mk-m-val');
    var svgEl = document.getElementById('mk-svg');
    if (!slider || !svgEl) return;

    function draw() {
      var M = parseFloat(slider.value);
      valEl.textContent = fmtIt(M, 1);

      var g = '';
      // Left panel: f(x) = x -> +inf
      var xL = function (v) { return 56 + (v / 5.2) * 340; };
      var yL = function (v) { return 182 - (v / 5.2) * 150; };
      g += '<rect x="' + xL(M) + '" y="' + yL(5.2) + '" width="' + (xL(5.2) - xL(M)) + '" height="' + (yL(M) - yL(5.2)) + '" fill="var(--ok-dim)" opacity="0.68"/>';
      g += '<line x1="56" y1="' + yL(0) + '" x2="404" y2="' + yL(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="56" y1="24" x2="56" y2="188" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="56" y1="' + yL(M) + '" x2="396" y2="' + yL(M) + '" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      g += '<line x1="' + xL(M) + '" y1="32" x2="' + xL(M) + '" y2="182" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      g += '<line x1="' + xL(0) + '" y1="' + yL(0) + '" x2="' + xL(M) + '" y2="' + yL(M) + '" stroke="var(--risk)" stroke-width="2.4"/>';
      g += '<line x1="' + xL(M) + '" y1="' + yL(M) + '" x2="' + xL(5.0) + '" y2="' + yL(5.0) + '" stroke="var(--ok)" stroke-width="3.2"/>';
      g += '<circle cx="' + xL(M) + '" cy="' + yL(M) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t muted-t" x="48" y="' + (yL(M) + 4) + '" text-anchor="end" font-size="10">M=' + fmtIt(M, 1) + '</text>';
      g += '<text class="mono-t muted-t" x="' + xL(M) + '" y="198" text-anchor="middle" font-size="10">K=' + fmtIt(M, 1) + '</text>';
      g += '<text class="mono-t ok-t halo" x="226" y="20" text-anchor="middle" font-size="11" font-weight="600">f(x) = x → +∞</text>';

      // Right panel: g(x) = -x -> -inf
      var xR = function (v) { return 484 + (v / 5.2) * 340; };
      var yR = function (v) { return 36 + ((-v) / 5.2) * 150; };
      g += '<rect x="' + xR(M) + '" y="' + yR(-M) + '" width="' + (xR(5.2) - xR(M)) + '" height="' + (yR(-5.2) - yR(-M)) + '" fill="var(--ok-dim)" opacity="0.68"/>';
      g += '<line x1="484" y1="' + yR(0) + '" x2="832" y2="' + yR(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="484" y1="26" x2="484" y2="192" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="484" y1="' + yR(-M) + '" x2="824" y2="' + yR(-M) + '" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      g += '<line x1="' + xR(M) + '" y1="36" x2="' + xR(M) + '" y2="186" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      g += '<line x1="' + xR(0) + '" y1="' + yR(0) + '" x2="' + xR(M) + '" y2="' + yR(-M) + '" stroke="var(--risk)" stroke-width="2.4"/>';
      g += '<line x1="' + xR(M) + '" y1="' + yR(-M) + '" x2="' + xR(5.0) + '" y2="' + yR(-5.0) + '" stroke="var(--ok)" stroke-width="3.2"/>';
      g += '<circle cx="' + xR(M) + '" cy="' + yR(-M) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t muted-t" x="476" y="' + (yR(-M) + 4) + '" text-anchor="end" font-size="10">−M</text>';
      g += '<text class="mono-t muted-t" x="' + xR(M) + '" y="28" text-anchor="middle" font-size="10">K=' + fmtIt(M, 1) + '</text>';
      g += '<text class="mono-t accent-t halo" x="654" y="204" text-anchor="middle" font-size="11" font-weight="600">g(x) = −x → −∞</text>';
      svgEl.innerHTML = g;
    }

    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 3 — Oscillazione sin(x)
     ------------------------------------------------------------- */
  function initOsc() {
    var svgEl = document.getElementById('osc-svg');
    if (!svgEl) return;
    var xM = function (v) { return 64 + (v / (4 * Math.PI)) * 752; };
    var yM = function (v) { return 174 - ((v + 1.3) / 2.6) * 148; };

    var g = '<rect x="64" y="' + yM(0.25) + '" width="752" height="' + (yM(-0.25) - yM(0.25)) + '" fill="var(--risk-dim)" opacity="0.72"/>';
    g += '<line x1="56" y1="' + yM(1) + '" x2="824" y2="' + yM(1) + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="4 3"/>';
    g += '<line x1="56" y1="' + yM(-1) + '" x2="824" y2="' + yM(-1) + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="4 3"/>';
    g += '<line x1="56" y1="' + yM(0) + '" x2="824" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="64" y1="18" x2="64" y2="180" stroke="var(--border-bright)" stroke-width="1.3"/>';

    var pts = [];
    for (var i = 0; i <= 180; i++) {
      var xv = (4 * Math.PI * i) / 180;
      pts.push(xM(xv).toFixed(1) + ',' + yM(Math.sin(xv)).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    [Math.PI / 2, 5 * Math.PI / 2].forEach(function (xp) {
      g += '<circle cx="' + xM(xp) + '" cy="' + yM(1) + '" r="4.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';
    });
    [3 * Math.PI / 2, 7 * Math.PI / 2].forEach(function (xp) {
      g += '<circle cx="' + xM(xp) + '" cy="' + yM(-1) + '" r="4.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';
    });
    [[Math.PI, 'π'], [2 * Math.PI, '2π'], [3 * Math.PI, '3π'], [4 * Math.PI, '4π']].forEach(function (tk) {
      g += '<text class="mono-t muted-t halo" x="' + xM(tk[0]) + '" y="' + (yM(0) + 17) + '" text-anchor="middle" font-size="10">' + tk[1] + '</text>';
    });
    g += '<text class="mono-t risk-t halo" x="822" y="' + (yM(0) + 4) + '" font-size="9.5" font-weight="600">±0,25</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Tabella filtrabile forme indeterminate
     ------------------------------------------------------------- */
  function initIndTable() {
    var chips = document.getElementById('ind-chips');
    var tbody = document.querySelector('#ind-table tbody');
    if (!chips || !tbody) return;

    var ROWS = [
      { cat: 'diff', form: '$\\infty - \\infty$', expr: '$x - x$', res: '$0$' },
      { cat: 'diff', form: '$\\infty - \\infty$', expr: '$(x + 7) - x$', res: '$7$' },
      { cat: 'diff', form: '$\\infty - \\infty$', expr: '$x^2 - x$', res: '$+\\infty$' },
      { cat: 'diff', form: '$\\infty - \\infty$', expr: '$x - x^2$', res: '$-\\infty$' },
      { cat: 'diff', form: '$\\infty - \\infty$', expr: '$(x + \\sin x) - x$', res: 'Non esiste' },
      { cat: 'quot', form: '$\\infty / \\infty$', expr: '$x / x^2$', res: '$0$' },
      { cat: 'quot', form: '$\\infty / \\infty$', expr: '$3x / x$', res: '$3$' },
      { cat: 'quot', form: '$\\infty / \\infty$', expr: '$x^2 / x$', res: '$+\\infty$' },
      { cat: 'other', form: '$0 \\cdot \\infty$', expr: '$(1/x) \\cdot x$', res: '$1$' },
      { cat: 'other', form: '$0 / 0$', expr: '$(1/x^2) / (1/x)$', res: '$0$' }
    ];

    function render(filter) {
      var list = filter === 'all' ? ROWS : ROWS.filter(function (r) { return r.cat === filter; });
      tbody.innerHTML = list.map(function (r) {
        return '<tr><td>' + r.form + '</td><td>' + r.expr + '</td><td class="num"><strong>' + r.res + '</strong></td></tr>';
      }).join('');
      renderMath(tbody);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ind]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      render(b.getAttribute('data-ind'));
    });
    render('all');
  }

  /* -------------------------------------------------------------
     Fig. 5 — Confronto gradi funzioni razionali
     ------------------------------------------------------------- */
  function initRatLim() {
    var chips = document.getElementById('ratlim-chips');
    var svgEl = document.getElementById('ratlim-svg');
    var verdictEl = document.getElementById('ratlim-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var CASES = [
      {
        fn: function (x) { return (x * x * x + x * x) / (6 * x - 1); },
        xMin: 1, xMax: 10, yMin: -1, yMax: 22,
        asym: null,
        verdict: '$\\frac{x^3+x^2}{6x-1} = x^2 \\frac{1+1/x}{6-1/x} \\to (+\\infty)\\cdot\\frac{1}{6} = +\\infty$',
        chip: 'p=3 > q=1 → +∞', cls: 'ok'
      },
      {
        fn: function (x) { return (x * x * x + x * x) / (6 * Math.pow(x, 7) - 1); },
        xMin: 1, xMax: 5, yMin: -0.05, yMax: 0.45,
        asym: 0, asymLbl: 'asintoto y = 0',
        verdict: '$\\frac{x^3+x^2}{6x^7-1} = \\frac{1}{x^4} \\frac{1+1/x}{6-1/x^7} \\to 0 \\cdot \\frac{1}{6} = 0$',
        chip: 'p=3 < q=7 → 0', cls: 'accent'
      },
      {
        fn: function (x) { return (x * x * x + x * x) / (6 * x * x * x - 1); },
        xMin: 1, xMax: 16, yMin: -0.05, yMax: 0.45,
        asym: 1 / 6, asymLbl: 'asintoto y = 1/6',
        verdict: '$\\frac{x^3+x^2}{6x^3-1} = \\frac{1+1/x}{6-1/x^3} \\to \\frac{1}{6}$',
        chip: 'p=3 = q=3 → 1/6', cls: 'warn'
      },
      {
        fn: function (x) { return (-2 * Math.pow(x, 5) + 3 * x * x) / (4 * x * x - 1); },
        xMin: 1, xMax: 6, yMin: -115, yMax: 10,
        asym: null,
        verdict: '$\\frac{-2x^5+3x^2}{4x^2-1} \\sim -\\frac{1}{2}x^3 \\to -\\infty$ ($a_p/b_q = -2/4 &lt; 0$)',
        chip: 'p=5 > q=2 → −∞', cls: 'risk'
      }
    ];

    function draw(idx) {
      var c = CASES[idx];
      var xM = function (v) { return 68 + ((v - c.xMin) / (c.xMax - c.xMin)) * 748; };
      var yM = function (v) { return 188 - ((v - c.yMin) / (c.yMax - c.yMin)) * 164; };

      var g = '<line x1="56" y1="' + yM(0) + '" x2="824" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="68" y1="18" x2="68" y2="196" stroke="var(--border-bright)" stroke-width="1.3"/>';

      if (c.asym !== null) {
        g += '<line x1="68" y1="' + yM(c.asym) + '" x2="816" y2="' + yM(c.asym) + '" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="6 4"/>';
        g += '<text class="mono-t warn-t halo" x="814" y="' + (yM(c.asym) - 12) + '" text-anchor="end" font-size="10.5" font-weight="600">' + c.asymLbl + '</text>';
      }

      var pts = [];
      for (var i = 0; i <= 110; i++) {
        var xv = c.xMin + ((c.xMax - c.xMin) * i) / 110;
        var yv = c.fn(xv);
        if (yv >= c.yMin && yv <= c.yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>';
      g += '<text class="mono-t muted-t" x="' + xM(c.xMin) + '" y="206" text-anchor="middle" font-size="10">x=' + c.xMin + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(c.xMax) + '" y="206" text-anchor="middle" font-size="10">x=' + c.xMax + '</text>';
      svgEl.innerHTML = g;

      verdictEl.innerHTML = '<span>' + c.verdict + '</span><span class="chip ' + c.cls + '">' + c.chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rl]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-rl'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale di questi domini NON permette di studiare il limite per x → +∞?',
        opts: ['ℕ', '(0, +∞)', '[0, 10]'],
        answer: 2,
        why: 'Per studiare x → +∞ il dominio deve essere non limitato superiormente; [0, 10] è limitato.'
      },
      {
        q: 'Nella definizione di limite finito lim (x→+∞) f(x) = L, da chi può dipendere la soglia K?',
        opts: ['Da ε (fissato per primo), ma non dal singolo x.', 'Da x.', 'Deve essere sempre K = 100.'],
        answer: 0,
        why: 'L\'ordine è ∀ε > 0 → ∃K > 0 → ∀x ∈ A: K dipende solo dalla tolleranza ε.'
      },
      {
        q: 'Perché lim (x→+∞) sin x non esiste?',
        opts: ['Perché sin x non è definita per x > 2π.', 'Perché oscilla continuamente tra −1 e 1 e nessuna fascia abbastanza stretta contiene tutti i valori dopo una soglia K.', 'Perché tende a 0 troppo lentamente.'],
        answer: 1,
        why: 'La distanza tra i picchi +1 e −1 è sempre 2, anche per x arbitrariamente grande.'
      },
      {
        q: 'Quale di queste espressioni rappresenta una forma indeterminata?',
        opts: ['+∞ + (+∞)', '0 · ∞', 'F / (+∞) con F ∈ ℝ'],
        answer: 1,
        why: '0 · ∞ dipende dalle velocità relative con cui i due fattori tendono rispettivamente a 0 e a ∞.'
      },
      {
        q: 'Quanto vale lim (x→+∞) (−2x⁵ + 3x²) / (4x² − 1)?',
        opts: ['+∞', '−∞', '−1/2'],
        answer: 1,
        why: 'Poiché p = 5 > q = 2 e il rapporto dei coefficienti dominanti è −2/4 = −1/2 < 0, il limite è −∞.'
      },
      {
        q: 'Quanto vale lim (x→+∞) (x³ + x²) / (6x³ − 1)?',
        opts: ['0', '1/6', '+∞'],
        answer: 1,
        why: 'Numeratore e denominatore hanno lo stesso grado (p = q = 3), quindi il limite è il rapporto dei coefficienti dominanti: 1/6.'
      }
    ]);
  }

  initEpsK();
  initMK();
  initOsc();
  initIndTable();
  initRatLim();
  initQuiz();
})();
