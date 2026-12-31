/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.3 Funzioni polinomiali, razionali e valore assoluto
 */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  /* -------------------------------------------------------------
     Fig. 1 — Quattro polinomi fondamentali
     ------------------------------------------------------------- */
  function initPoly4() {
    var wrap = document.getElementById('poly4-cards');
    if (!wrap) return;

    function axes(xM, yM) {
      return '<line x1="16" y1="' + yM(0) + '" x2="184" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1"/>' +
        '<line x1="' + xM(0) + '" y1="14" x2="' + xM(0) + '" y2="106" stroke="var(--border-bright)" stroke-width="1"/>';
    }
    var xM = function (x) { return 20 + ((x + 1.9) / 3.8) * 160; };
    var yM = function (y) { return 102 - ((y + 1.8) / 3.8) * 86; };
    var yM3 = function (y) { return 102 - ((y + 3.4) / 7.4) * 86; };

    function polyLine(fn, a, b, ym) {
      var pts = [];
      for (var i = 0; i <= 40; i++) {
        var x = a + ((b - a) * i) / 40;
        pts.push(xM(x).toFixed(1) + ',' + ym(fn(x)).toFixed(1));
      }
      return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>';
    }

    var cards = [
      { expr: '$f(x) = 3$', deg: 'grado 0', svg: axes(xM, yM3) + '<line x1="' + xM(-1.7) + '" y1="' + yM3(3) + '" x2="' + xM(1.7) + '" y2="' + yM3(3) + '" stroke="var(--accent)" stroke-width="2.6"/><text class="mono-t muted-t halo" x="' + (xM(0) - 7) + '" y="' + (yM3(3) + 14) + '" text-anchor="end" font-size="9">3</text>' },
      { expr: '$f(x) = 2x+1$', deg: 'grado 1', svg: axes(xM, yM) + polyLine(function (x) { return 2 * x + 1; }, -1.35, 0.45, yM) },
      { expr: '$f(x) = x^2$', deg: 'grado 2', svg: axes(xM, yM) + polyLine(function (x) { return x * x; }, -1.35, 1.35, yM) },
      { expr: '$f(x) = x^3$', deg: 'grado 3', svg: axes(xM, yM) + polyLine(function (x) { return x * x * x; }, -1.19, 1.19, yM) }
    ];

    wrap.innerHTML = cards.map(function (c) {
      return '<div class="poly-card">' +
        '<div class="poly-head"><strong>' + c.expr + '</strong><span class="chip accent">' + c.deg + '</span></div>' +
        '<svg viewBox="0 0 200 116" aria-hidden="true">' + c.svg + '</svg>' +
        '</div>';
    }).join('');
    renderMath(wrap);
  }

  /* -------------------------------------------------------------
     Fig. 2 — Funzioni razionali: asintoti vs buco rimovibile
     ------------------------------------------------------------- */
  function initRationalLab() {
    var chips = document.getElementById('rat-fn-chips');
    var svgEl = document.getElementById('rat-svg');
    var verdictEl = document.getElementById('rat-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(idx) {
      var xMin = -4.2, xMax = 6.2, yMin = -5.5, yMax = 6.5;
      var xM = function (x) { return 64 + ((x - xMin) / (xMax - xMin)) * 752; };
      var yM = function (y) { return 212 - ((y - yMin) / (yMax - yMin)) * 188; };

      var g = '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="218" stroke="var(--border-bright)" stroke-width="1.3"/>';
      [-4, -2, 1, 2, 4, 6].forEach(function (t) {
        g += '<text class="mono-t muted-t halo" x="' + xM(t) + '" y="' + (yM(0) + 15) + '" text-anchor="middle" font-size="9.5">' + String(t).replace('-', '−') + '</text>';
      });

      function branch(fn, a, b) {
        var pts = [];
        for (var i = 0; i <= 80; i++) {
          var x = a + ((b - a) * i) / 80;
          var y = fn(x);
          if (y >= yMin && y <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        }
        return pts.length > 1 ? '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>' : '';
      }

      if (idx === 0) {
        g += '<line x1="' + xM(2) + '" y1="18" x2="' + xM(2) + '" y2="218" stroke="var(--risk)" stroke-width="1.6" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t risk-t halo" x="' + (xM(2) + 8) + '" y="32" font-size="11" font-weight="600">x = 2 escluso</text>';
        g += branch(function (x) { return (x + 1) / (x - 2); }, -4, 1.5);
        g += branch(function (x) { return (x + 1) / (x - 2); }, 2.5, 6);
        verdictEl.innerHTML = '<span>$x - 2 \\ne 0 \\implies x \\ne 2$ · in intervalli: $(-\\infty, 2) \\cup (2, +\\infty)$.</span><span class="chip risk">D = ℝ \\ {2}</span>';
      } else if (idx === 1) {
        [-2, 2].forEach(function (v) {
          g += '<line x1="' + xM(v) + '" y1="18" x2="' + xM(v) + '" y2="218" stroke="var(--risk)" stroke-width="1.6" stroke-dasharray="5 3"/>';
          g += '<text class="mono-t risk-t halo" x="' + (xM(v) - 8) + '" y="32" text-anchor="end" font-size="10.5" font-weight="600">x=' + String(v).replace('-', '−') + '</text>';
        });
        g += branch(function (x) { return (2 * x + 3) / (x * x - 4); }, -4, -2.18);
        g += branch(function (x) { return (2 * x + 3) / (x * x - 4); }, -1.82, 1.45);
        g += branch(function (x) { return (2 * x + 3) / (x * x - 4); }, 2.25, 6);
        verdictEl.innerHTML = '<span>$x^2 - 4 = (x-2)(x+2) \\ne 0 \\implies x \\ne -2,\\ x \\ne 2$.</span><span class="chip risk">D = ℝ \\ {−2, 2}</span>';
      } else {
        g += '<line x1="' + xM(-4) + '" y1="' + yM(-3) + '" x2="' + xM(5.4) + '" y2="' + yM(6.4) + '" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<line x1="' + xM(1) + '" y1="' + yM(0) + '" x2="' + xM(1) + '" y2="' + yM(2) + '" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="3 2"/>';
        g += '<circle cx="' + xM(1) + '" cy="' + yM(2) + '" r="7" fill="var(--surface)" stroke="var(--warn)" stroke-width="2.6"/>';
        g += '<text class="mono-t warn-t halo" x="' + (xM(1) + 12) + '" y="' + (yM(2) + 4) + '" font-size="11.5" font-weight="600">buco (1, 2) · x ≠ 1</text>';
        verdictEl.innerHTML = '<span>Anche se $\\frac{(x-1)(x+1)}{x-1} = x+1$ per $x \\ne 1$, il punto $x = 1$ resta <strong>escluso</strong>!</span><span class="chip warn">D = ℝ \\ {1}</span>';
      }
      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rf]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-rf'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Esercizio 1: |x-2| <= x+1
     ------------------------------------------------------------- */
  function initEx1() {
    var chips = document.getElementById('ex1-chips');
    var svgEl = document.getElementById('ex1-svg');
    var verdictEl = document.getElementById('ex1-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xMin = -2.2, xMax = 5.0, yMin = -1.2, yMax = 5.8;
      var xM = function (x) { return 64 + ((x - xMin) / (xMax - xMin)) * 752; };
      var yM = function (y) { return 208 - ((y - yMin) / (yMax - yMin)) * 186; };

      var g = '';
      // Shaded solution interval band
      var sxL = mode === 'c1' ? xM(2) : xM(0.5);
      var sxR = mode === 'c2' ? xM(2) : xM(5.0);
      g += '<rect x="' + sxL + '" y="22" width="' + (sxR - sxL) + '" height="186" fill="var(--ok-dim)" opacity="0.6"/>';
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="216" stroke="var(--border-bright)" stroke-width="1.3"/>';

      // Curves: y = |x-2| and y = x+1
      g += '<polyline points="' + xM(-2.2) + ',' + yM(4.2) + ' ' + xM(2) + ',' + yM(0) + ' ' + xM(5) + ',' + yM(3) + '" fill="none" stroke="var(--accent)" stroke-width="2.7" stroke-linejoin="round"/>';
      g += '<line x1="' + xM(-2.2) + '" y1="' + yM(-1.2) + '" x2="' + xM(4.8) + '" y2="' + yM(5.8) + '" stroke="var(--warn)" stroke-width="2.5"/>';
      g += '<text class="mono-t accent-t halo" x="' + xM(-1.35) + '" y="' + yM(2.2) + '" text-anchor="end" font-size="11" font-weight="600">y = |x − 2|</text>';
      g += '<text class="mono-t warn-t halo" x="' + xM(3.85) + '" y="' + yM(3.7) + '" text-anchor="start" font-size="11" font-weight="600">y = x + 1</text>';

      // Intersection (0.5, 1.5)
      g += '<line x1="' + xM(0.5) + '" y1="' + yM(0) + '" x2="' + xM(0.5) + '" y2="' + yM(1.5) + '" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + xM(0.5) + '" cy="' + yM(1.5) + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';

      // Number-line solution rail at bottom
      g += '<line x1="' + sxL + '" y1="230" x2="' + sxR + '" y2="230" stroke="var(--ok)" stroke-width="5"/>';
      g += '<circle cx="' + sxL + '" cy="230" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      if (mode === 'c2') {
        g += '<circle cx="' + sxR + '" cy="230" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
      } else {
        g += '<path d="M ' + (sxR - 8) + ' 223 L ' + (sxR + 2) + ' 230 L ' + (sxR - 8) + ' 237" fill="none" stroke="var(--ok)" stroke-width="2.2"/>';
      }
      g += '<text class="mono-t ok-t halo" x="' + xM(0.5) + '" y="246" text-anchor="middle" font-size="10.5" font-weight="600">1/2</text>';
      g += '<text class="mono-t muted-t halo" x="' + xM(2) + '" y="246" text-anchor="middle" font-size="10.5">2</text>';
      svgEl.innerHTML = g;

      if (mode === 'c1') {
        verdictEl.innerHTML = '<span>Caso 1 ($x \\ge 2$): $x - 2 \\le x + 1 \\iff -2 \\le 1$ (sempre vera).</span><span class="chip ok">S₁ = [2, +∞)</span>';
      } else if (mode === 'c2') {
        verdictEl.innerHTML = '<span>Caso 2 ($x &lt; 2$): $2 - x \\le x + 1 \\iff x \\ge \\frac{1}{2}$, intersecato con $x &lt; 2$.</span><span class="chip ok">S₂ = [1/2, 2)</span>';
      } else {
        verdictEl.innerHTML = '<span>Unione senza buchi: $S = S_1 \\cup S_2 = [2, +\\infty) \\cup [\\frac{1}{2}, 2)$.</span><span class="chip ok">S = [1/2, +∞)</span>';
      }
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-e1]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-e1'));
    });
    draw('all');
  }

  /* -------------------------------------------------------------
     Fig. 4 — Esercizio 2: x^2 - 2x < |x-2|
     ------------------------------------------------------------- */
  function initEx2() {
    var chips = document.getElementById('ex2-chips');
    var svgEl = document.getElementById('ex2-svg');
    var verdictEl = document.getElementById('ex2-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xMin = -2.0, xMax = 3.6, yMin = -1.5, yMax = 5.2;
      var xM = function (x) { return 64 + ((x - xMin) / (xMax - xMin)) * 752; };
      var yM = function (y) { return 208 - ((y - yMin) / (yMax - yMin)) * 186; };

      var g = '';
      if (mode !== 'c2') {
        g += '<rect x="' + xM(-1) + '" y="22" width="' + (xM(2) - xM(-1)) + '" height="186" fill="var(--ok-dim)" opacity="0.62"/>';
      } else {
        g += '<rect x="' + xM(2) + '" y="22" width="' + (xM(3.6) - xM(2)) + '" height="186" fill="var(--risk-dim)" opacity="0.5"/>';
      }
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="16" x2="' + xM(0) + '" y2="216" stroke="var(--border-bright)" stroke-width="1.3"/>';

      var pts = [];
      for (var i = 0; i <= 90; i++) {
        var xv = -1.45 + (4.9 * i) / 90;
        var yv = xv * xv - 2 * xv;
        if (yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';
      g += '<polyline points="' + xM(-2.0) + ',' + yM(4.0) + ' ' + xM(2) + ',' + yM(0) + ' ' + xM(3.6) + ',' + yM(1.6) + '" fill="none" stroke="var(--warn)" stroke-width="2.5" stroke-linejoin="round"/>';
      g += '<text class="mono-t accent-t halo" x="' + xM(1.9) + '" y="' + yM(4.5) + '" text-anchor="middle" font-size="11" font-weight="600">y = x² − 2x</text>';
      g += '<text class="mono-t warn-t halo" x="' + xM(3.15) + '" y="' + yM(0.45) + '" text-anchor="middle" font-size="11" font-weight="600">y = |x − 2|</text>';

      // Intersection dots (-1, 3) and (2, 0)
      g += '<circle cx="' + xM(-1) + '" cy="' + yM(3) + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<circle cx="' + xM(2) + '" cy="' + yM(0) + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';

      // Bottom solution rail
      if (mode !== 'c2') {
        g += '<line x1="' + xM(-1) + '" y1="230" x2="' + xM(2) + '" y2="230" stroke="var(--ok)" stroke-width="5"/>';
        g += '<circle cx="' + xM(-1) + '" cy="230" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
        g += '<circle cx="' + xM(2) + '" cy="230" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
      } else {
        g += '<text class="mono-t risk-t" x="' + xM(2.8) + '" y="234" text-anchor="middle" font-size="11" font-weight="600">S₂ = ∅ (nessun punto)</text>';
      }
      g += '<text class="mono-t ok-t halo" x="' + xM(-1) + '" y="246" text-anchor="middle" font-size="10.5" font-weight="600">−1</text>';
      g += '<text class="mono-t ok-t halo" x="' + xM(2) + '" y="246" text-anchor="middle" font-size="10.5" font-weight="600">2</text>';
      svgEl.innerHTML = g;

      if (mode === 'c1') {
        verdictEl.innerHTML = '<span>Caso 1 ($x &lt; 2$): $(x+1)(x-2) &lt; 0 \\implies -1 &lt; x &lt; 2$.</span><span class="chip ok">S₁ = (−1, 2)</span>';
      } else if (mode === 'c2') {
        verdictEl.innerHTML = '<span>Caso 2 ($x \\ge 2$): $(x-1)(x-2) &lt; 0 \\implies (1, 2)$, incompatibile con $x \\ge 2$.</span><span class="chip risk">S₂ = ∅</span>';
      } else {
        verdictEl.innerHTML = '<span>Unione: $S = (-1, 2) \\cup \\varnothing = (-1, 2)$ (estremi esclusi).</span><span class="chip ok">S = (−1, 2)</span>';
      }
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-e2]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-e2'));
    });
    draw('all');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale di queste espressioni NON è una funzione polinomiale?',
        opts: ['f(x) = 3x⁴ − 2x² + 5', 'f(x) = 3', 'f(x) = 1/x'],
        answer: 2,
        why: 'Nei polinomi gli esponenti di x devono essere interi non negativi; 1/x = x⁻¹ è una funzione razionale.'
      },
      {
        q: 'Qual è il dominio di f(x) = (x² − 1)/(x − 1)?',
        opts: ['ℝ (perché si semplifica in x + 1).', 'ℝ \\ {1}, perché la condizione x ≠ 1 va imposta prima di semplificare.', 'ℝ \\ {−1, 1}.'],
        answer: 1,
        why: 'La semplificazione mantiene la condizione iniziale del denominatore: in x = 1 il grafico presenta un buco.'
      },
      {
        q: 'Quanto vale |−5|?',
        opts: ['−5', '5', '0'],
        answer: 1,
        why: 'Il valore assoluto misura la distanza dallo zero sulla retta reale, quindi è sempre non negativo.'
      },
      {
        q: 'Come si riscrive correttamente √(x² − 4x + 4)?',
        opts: ['x − 2', '|x − 2|', '(x − 2)²'],
        answer: 1,
        why: 'Poiché x² − 4x + 4 = (x − 2)², applicando √(a²) = |a| si ottiene |x − 2|.'
      },
      {
        q: 'Quando si risolve una disequazione con valore assoluto mediante due casi (sistemi), cosa si fa alla fine con S₁ e S₂?',
        opts: ['Se ne fa l\'intersezione S₁ ∩ S₂.', 'Se ne fa l\'unione S₁ ∪ S₂.', 'Si sceglie solo il primo caso.'],
        answer: 1,
        why: 'All\'interno di ciascun sistema si intersecano le condizioni; alla fine si uniscono i risultati dei due casi distinti.'
      },
      {
        q: 'Qual è la soluzione di x² − 2x < |x − 2|?',
        opts: ['[−1, 2]', '(−1, 2)', '[1/2, +∞)'],
        answer: 1,
        why: 'Il Caso 1 dà (−1, 2), il Caso 2 dà ∅, e la disuguaglianza è stretta quindi −1 e 2 sono esclusi.'
      }
    ]);
  }

  initPoly4();
  initRationalLab();
  initEx1();
  initEx2();
  initQuiz();
})();
