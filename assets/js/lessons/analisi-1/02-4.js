/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.4 Funzione esponenziale e disequazioni esponenziali
 */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 3;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Grafico interattivo y = e^x e confronto con y = 1
     ------------------------------------------------------------- */
  function initExpHero() {
    var slider = document.getElementById('exp-x');
    var valEl = document.getElementById('exp-x-val');
    var presets = document.getElementById('exp-presets');
    var svgEl = document.getElementById('exp-svg');
    var verdictEl = document.getElementById('exp-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    function draw() {
      var x = parseFloat(slider.value);
      var y = Math.exp(x);
      valEl.textContent = fmtIt(x, 1);

      var xMin = -3.4, xMax = 2.4, yMin = -0.5, yMax = 7.2;
      var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
      var yM = function (v) { return 208 - ((v - yMin) / (yMax - yMin)) * 184; };

      var g = '';
      // Asymptote y = 0 & y = 1 line
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="216" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="48" y1="' + yM(1) + '" x2="832" y2="' + yM(1) + '" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t warn-t halo" x="826" y="' + (yM(1) - 6) + '" text-anchor="end" font-size="10.5" font-weight="600">y = 1 = e⁰</text>';
      g += '<text class="mono-t muted-t halo" x="62" y="' + (yM(0) + 15) + '" font-size="10">asintoto y = 0</text>';

      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var xv = -3.3 + (5.3 * i) / 120;
        var yv = Math.exp(xv);
        if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>';
      g += '<circle cx="' + xM(0) + '" cy="' + yM(1) + '" r="4.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t muted-t halo" x="' + (xM(0) - 8) + '" y="' + (yM(1) + 16) + '" text-anchor="end" font-size="10">(0, 1)</text>';

      // Selected point with non-overlapping label placement
      var pCol = x < 0 ? 'var(--accent)' : (x > 0 ? 'var(--ok)' : 'var(--warn)');
      g += '<line x1="' + xM(x) + '" y1="' + yM(0) + '" x2="' + xM(x) + '" y2="' + yM(y) + '" stroke="' + pCol + '" stroke-width="1.4" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + xM(x) + '" cy="' + yM(y) + '" r="6.5" fill="' + pCol + '" stroke="var(--surface)" stroke-width="1.6"/>';
      var lx = x > 0.3 ? xM(x) - 14 : (x < -0.2 ? xM(x) : xM(x) - 12);
      var ly = x < 0 ? yM(1) - 12 : (x === 0 ? yM(1) - 12 : yM(y) - 6);
      var anchor = x > 0.3 ? 'end' : (x < -0.2 ? 'middle' : 'end');
      g += '<text class="mono-t halo" x="' + lx + '" y="' + ly + '" text-anchor="' + anchor + '" font-size="11.5" font-weight="600" style="fill:' + pCol + '">e^(' + fmtIt(x, 1) + ') ≈ ' + fmtIt(y, 3) + '</text>';
      svgEl.innerHTML = g;

      var cmp = x < 0 ? '$e^x &lt; 1$ (poiché $x &lt; 0$)' : (x > 0 ? '$e^x &gt; 1$ (poiché $x &gt; 0$)' : '$e^0 = 1$');
      var chip = x < 0 ? '<span class="chip accent">0 &lt; eˣ &lt; 1</span>' : (x > 0 ? '<span class="chip ok">eˣ &gt; 1</span>' : '<span class="chip warn">e⁰ = 1</span>');
      var fmtTex = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
      verdictEl.innerHTML = '<span>Per $x = ' + fmtTex(x, 1) + '$, $e^x \\approx ' + fmtTex(y, 3) + '$; quindi ' + cmp + '.</span>' + chip;
      renderMath(verdictEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-ex')) - x) < 1e-6);
        });
      }
    }

    slider.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ex]');
        if (!b) return;
        slider.value = b.getAttribute('data-ex');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Monotonia stretta x1 < x2 => e^x1 < e^x2
     ------------------------------------------------------------- */
  function initMonoLab() {
    var x1El = document.getElementById('m-x1');
    var x2El = document.getElementById('m-x2');
    var v1 = document.getElementById('m-x1-val');
    var v2 = document.getElementById('m-x2-val');
    var svgEl = document.getElementById('mono-svg');
    var verdictEl = document.getElementById('mono-verdict');
    if (!x1El || !x2El || !svgEl || !verdictEl) return;

    function draw() {
      var x1 = parseFloat(x1El.value);
      var x2 = parseFloat(x2El.value);
      if (x1 >= x2) {
        x2 = Math.min(1.6, x1 + 0.1);
        x2El.value = String(x2);
      }
      var y1 = Math.exp(x1), y2 = Math.exp(x2);
      v1.textContent = fmtIt(x1, 2);
      v2.textContent = fmtIt(x2, 2);

      var xMin = -2.0, xMax = 2.0, yMin = -0.3, yMax = 5.6;
      var xM = function (v) { return 72 + ((v - xMin) / (xMax - xMin)) * 736; };
      var yM = function (v) { return 192 - ((v - yMin) / (yMax - yMin)) * 172; };

      var g = '<line x1="56" y1="' + yM(0) + '" x2="824" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="198" stroke="var(--border-bright)" stroke-width="1.3"/>';

      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var xv = -1.9 + (3.65 * i) / 100;
        var yv = Math.exp(xv);
        if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Projections
      g += '<line x1="' + xM(x1) + '" y1="' + yM(0) + '" x2="' + xM(x1) + '" y2="' + yM(y1) + '" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="3 2"/>';
      g += '<line x1="' + xM(0) + '" y1="' + yM(y1) + '" x2="' + xM(x1) + '" y2="' + yM(y1) + '" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="3 2"/>';
      g += '<line x1="' + xM(x2) + '" y1="' + yM(0) + '" x2="' + xM(x2) + '" y2="' + yM(y2) + '" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="3 2"/>';
      g += '<line x1="' + xM(0) + '" y1="' + yM(y2) + '" x2="' + xM(x2) + '" y2="' + yM(y2) + '" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="3 2"/>';

      g += '<circle cx="' + xM(x1) + '" cy="' + yM(y1) + '" r="5.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(x2) + '" cy="' + yM(y2) + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t warn-t halo" x="' + xM(x1) + '" y="' + (yM(0) + 16) + '" text-anchor="middle" font-size="10.5" font-weight="600">x₁</text>';
      g += '<text class="mono-t ok-t halo" x="' + xM(x2) + '" y="' + (yM(0) + 16) + '" text-anchor="middle" font-size="10.5" font-weight="600">x₂</text>';
      g += '<text class="mono-t warn-t halo" x="' + (xM(0) - 8) + '" y="' + (yM(y1) + 4) + '" text-anchor="end" font-size="10" font-weight="600">e^x₁≈' + fmtIt(y1, 2) + '</text>';
      g += '<text class="mono-t ok-t halo" x="' + (xM(0) - 8) + '" y="' + (yM(y2) + 4) + '" text-anchor="end" font-size="10" font-weight="600">e^x₂≈' + fmtIt(y2, 2) + '</text>';
      svgEl.innerHTML = g;

      var fmtTexM = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
      verdictEl.innerHTML = '<span>$' + fmtTexM(x1, 2) + ' &lt; ' + fmtTexM(x2, 2) + ' \\implies e^{x_1} \\approx ' + fmtTexM(y1, 2) + ' &lt; ' + fmtTexM(y2, 2) + ' \\approx e^{x_2}$</span><span class="chip ok">Strett. crescente</span>';
      renderMath(verdictEl);
    }

    x1El.addEventListener('input', draw);
    x2El.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 3 — Esercizio 1: exp(x^3 - 8) <= 1
     ------------------------------------------------------------- */
  function initEx1() {
    var svgEl = document.getElementById('ex1-svg');
    if (!svgEl) return;
    var xMin = -0.6, xMax = 2.6, yMin = -0.4, yMax = 4.6;
    var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
    var yM = function (v) { return 194 - ((v - yMin) / (yMax - yMin)) * 172; };

    var g = '<rect x="64" y="22" width="' + (xM(2) - 64) + '" height="172" fill="var(--ok-dim)" opacity="0.58"/>';
    g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="202" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="48" y1="' + yM(1) + '" x2="832" y2="' + yM(1) + '" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="6 4"/>';
    g += '<text class="mono-t warn-t halo" x="826" y="' + (yM(1) - 6) + '" text-anchor="end" font-size="11" font-weight="600">y = 1</text>';

    var pts = [];
    for (var i = 0; i <= 140; i++) {
      var xv = -0.5 + (2.63 * i) / 140;
      var yv = Math.exp(xv * xv * xv - 8);
      if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>';
    g += '<text class="mono-t accent-t halo" x="' + (xM(2.05) - 10) + '" y="' + yM(3.8) + '" text-anchor="end" font-size="11.5" font-weight="600">y = e^(x³ − 8)</text>';

    g += '<line x1="' + xM(2) + '" y1="' + yM(0) + '" x2="' + xM(2) + '" y2="' + yM(1) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="3 2"/>';
    g += '<circle cx="' + xM(2) + '" cy="' + yM(1) + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';

    // Solution rail
    g += '<line x1="64" y1="214" x2="' + xM(2) + '" y2="214" stroke="var(--ok)" stroke-width="5"/>';
    g += '<path d="M 72 207 L 60 214 L 72 221" fill="none" stroke="var(--ok)" stroke-width="2.2"/>';
    g += '<circle cx="' + xM(2) + '" cy="214" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<text class="mono-t ok-t halo" x="' + xM(2) + '" y="229" text-anchor="middle" font-size="10.5" font-weight="600">2 (incluso)</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Esercizio 2: parabola x^2 - 5x + 6 >= 0
     ------------------------------------------------------------- */
  function initEx2() {
    var svgEl = document.getElementById('ex2-svg');
    if (!svgEl) return;
    var xMin = -0.3, xMax = 5.3, yMin = -0.9, yMax = 6.2;
    var xM = function (v) { return 64 + ((v - xMin) / (xMax - xMin)) * 752; };
    var yM = function (v) { return 194 - ((v - yMin) / (yMax - yMin)) * 172; };

    var g = '<rect x="64" y="22" width="' + (xM(2) - 64) + '" height="172" fill="var(--ok-dim)" opacity="0.55"/>';
    g += '<rect x="' + xM(3) + '" y="22" width="' + (xM(5.3) - xM(3)) + '" height="172" fill="var(--ok-dim)" opacity="0.55"/>';
    g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="202" stroke="var(--border-bright)" stroke-width="1.3"/>';

    var pts = [];
    for (var i = 0; i <= 110; i++) {
      var xv = -0.1 + (5.2 * i) / 110;
      var yv = xv * xv - 5 * xv + 6;
      if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8"/>';
    g += '<text class="mono-t accent-t halo" x="' + xM(2.5) + '" y="' + yM(4.8) + '" text-anchor="middle" font-size="11.5" font-weight="600">y = x² − 5x + 6</text>';

    [2, 3].forEach(function (r) {
      g += '<circle cx="' + xM(r) + '" cy="' + yM(0) + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
    });

    // External rails
    g += '<line x1="64" y1="214" x2="' + xM(2) + '" y2="214" stroke="var(--ok)" stroke-width="5"/>';
    g += '<path d="M 72 207 L 60 214 L 72 221" fill="none" stroke="var(--ok)" stroke-width="2.2"/>';
    g += '<circle cx="' + xM(2) + '" cy="214" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<line x1="' + xM(3) + '" y1="214" x2="816" y2="214" stroke="var(--ok)" stroke-width="5"/>';
    g += '<path d="M 808 207 L 820 214 L 808 221" fill="none" stroke="var(--ok)" stroke-width="2.2"/>';
    g += '<circle cx="' + xM(3) + '" cy="214" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
    g += '<text class="mono-t ok-t halo" x="' + xM(2) + '" y="229" text-anchor="middle" font-size="10.5" font-weight="600">2</text>';
    g += '<text class="mono-t ok-t halo" x="' + xM(3) + '" y="229" text-anchor="middle" font-size="10.5" font-weight="600">3</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è l\'immagine della funzione esponenziale naturale exp(x) = eˣ?',
        opts: ['ℝ', '[0, +∞)', '(0, +∞)'],
        answer: 2,
        why: 'eˣ è sempre strettamente positiva: non raggiunge mai 0 né valori negativi.'
      },
      {
        q: 'Che effetto ha un esponente negativo come e⁻²?',
        opts: ['Rende negativo il risultato.', 'Indica il reciproco 1/e² ≈ 0,135, che resta strettamente positivo.', 'Annulla il risultato.'],
        answer: 1,
        why: 'Per definizione e⁻ˣ = 1/eˣ > 0 per ogni x ∈ ℝ.'
      },
      {
        q: 'Perché in eᵃ ≤ eᵇ ⇔ a ≤ b il verso della disuguaglianza rimane invariato?',
        opts: ['Perché eˣ è strettamente crescente (base e > 1).', 'Perché eˣ è una funzione pari.', 'Perché eˣ è limitata.'],
        answer: 0,
        why: 'La stretta crescenza di eˣ garantisce che l\'ordine degli esponenti coincida con l\'ordine delle potenze.'
      },
      {
        q: 'Per quali valori reali x vale eˣ < 1?',
        opts: ['x < 0', 'x > 0', 'Nessun valore reale'],
        answer: 0,
        why: 'Poiché 1 = e⁰ e la funzione è strettamente crescente, eˣ < e⁰ ⇔ x < 0.'
      },
      {
        q: 'Qual è la soluzione di exp(x³ − 8) ≤ 1?',
        opts: ['(−∞, 2)', '(−∞, 2]', '[2, +∞)'],
        answer: 1,
        why: 'x³ − 8 ≤ 0 ⇔ x³ ≤ 2³ ⇔ x ≤ 2; il 2 è incluso perché il simbolo è ≤.'
      },
      {
        q: 'Come si trasforma exp(x²+1) · exp(5x−7) ≤ exp(2x²)?',
        opts: ['x² − 5x + 6 ≥ 0, con soluzione (−∞, 2] ∪ [3, +∞).', 'x² − 5x + 6 ≤ 0, con soluzione [2, 3].', 'x² + 5x − 6 ≥ 0.'],
        answer: 0,
        why: 'Sommando gli esponenti: x² + 5x − 6 ≤ 2x² ⇔ x² − 5x + 6 ≥ 0 ⇔ (x−2)(x−3) ≥ 0, verificata esternamente alle radici 2 e 3.'
      }
    ]);
  }

  initExpHero();
  initMonoLab();
  initEx1();
  initEx2();
  initQuiz();
})();
