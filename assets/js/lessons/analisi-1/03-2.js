/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 03.2 Teorema di monotonia e gerarchia degli infiniti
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
     Fig. 1 — Teorema di monotonia (pp. 13-14)
     ------------------------------------------------------------- */
  function initMonoHero() {
    var chips = document.getElementById('mt-chips');
    var svgEl = document.getElementById('mt-svg');
    var verdictEl = document.getElementById('mt-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      if (mode === 0) {
        var xM = function (v) { return 64 + (v / 8.2) * 752; };
        var yM = function (v) { return 208 - ((v + 1.4) / 8.8) * 184; };
        var g = '<line x1="56" y1="' + yM(0) + '" x2="824" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="214" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g += '<line x1="' + xM(0) + '" y1="' + yM(5) + '" x2="' + xM(8) + '" y2="' + yM(5) + '" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t accent-t halo" x="' + (xM(0) - 8) + '" y="' + (yM(5) + 4) + '" text-anchor="end" font-size="10.5" font-weight="600">5</text>';

        var p1 = [], p2 = [];
        for (var i = 0; i <= 90; i++) {
          var xv = (8 * i) / 90;
          p1.push(xM(xv).toFixed(1) + ',' + yM(5 - 6 * Math.exp(-xv)).toFixed(1));
          var y2 = xv - 1;
          if (y2 <= 7.2) p2.push(xM(xv).toFixed(1) + ',' + yM(y2).toFixed(1));
        }
        g += '<polyline points="' + p1.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8"/>';
        g += '<polyline points="' + p2.join(' ') + '" fill="none" stroke="var(--warn)" stroke-width="2.6"/>';
        g += '<text class="mono-t accent-t halo" x="' + xM(3.5) + '" y="' + (yM(5) - 10) + '" text-anchor="middle" font-size="11" font-weight="600">f(x) → sup = 5</text>';
        g += '<text class="mono-t warn-t halo" x="' + (xM(6.8) - 10) + '" y="' + (yM(6.0) - 8) + '" text-anchor="end" font-size="11" font-weight="600">g(x) → +∞</text>';
        svgEl.innerHTML = g;
        verdictEl.innerHTML = '<span>$f(x) = 5 - 6e^{-x}$ è crescente e limitata dall\'alto; $g(x) = x - 1$ è crescente ma illimitata.</span><span class="chip ok">Esistono entrambi</span>';
      } else {
        var xM2 = function (v) { return 64 + ((v + 2.1) / 13.4) * 752; };
        var yM2 = function (v) { return 208 - ((v + 0.5) / 11.4) * 184; };
        var g2 = '<rect x="' + xM2(5) + '" y="22" width="' + (xM2(11) - xM2(5)) + '" height="186" fill="var(--warn-dim)" opacity="0.55"/>';
        g2 += '<line x1="56" y1="' + yM2(0) + '" x2="824" y2="' + yM2(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g2 += '<line x1="' + xM2(0) + '" y1="18" x2="' + xM2(0) + '" y2="214" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g2 += '<line x1="' + xM2(-2) + '" y1="' + yM2(7) + '" x2="' + xM2(11) + '" y2="' + yM2(7) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 3"/>';
        g2 += '<line x1="' + xM2(5) + '" y1="22" x2="' + xM2(5) + '" y2="' + yM2(0) + '" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="4 3"/>';
        var pre = [[-2, 1], [-1, 3], [0, 6.8], [1, 7.2], [2, 5.3], [3, 6.1], [4, 8.7], [5, 10]].map(function (p) { return xM2(p[0]).toFixed(1) + ',' + yM2(p[1]).toFixed(1); });
        var post = [];
        for (var j = 0; j <= 60; j++) {
          var xt = 5 + (6 * j) / 60;
          post.push(xM2(xt).toFixed(1) + ',' + yM2(7 + 3 * Math.exp(5 - xt)).toFixed(1));
        }
        g2 += '<polyline points="' + pre.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.4" stroke-linejoin="round"/>';
        g2 += '<polyline points="' + post.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="3"/>';
        g2 += '<text class="mono-t ok-t halo" x="' + xM2(8.3) + '" y="' + (yM2(8.6) - 6) + '" text-anchor="middle" font-size="11" font-weight="600">inf su (5,+∞) = 7</text>';
        g2 += '<text class="mono-t warn-t halo" x="' + xM2(8.0) + '" y="' + (yM2(0) + 16) + '" text-anchor="middle" font-size="10.5" font-weight="600">zona monotona (x &gt; 5)</text>';
        g2 += '<text class="mono-t muted-t halo" x="' + xM2(5) + '" y="' + (yM2(0) + 16) + '" text-anchor="middle" font-size="10">5</text>';
        g2 += '<text class="mono-t ok-t halo" x="' + (xM2(11) + 6) + '" y="' + (yM2(7) + 4) + '" font-size="10" font-weight="600">7</text>';
        svgEl.innerHTML = g2;
        verdictEl.innerHTML = '<span>Prima di $x = 5$ può oscillare liberamente (su tutto il dominio $\\inf = 1$): il teorema di monotonia si applica alla restrizione su $(5, +\\infty)$.</span><span class="chip ok">lim = 7</span>';
      }
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mt]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-mt'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Fig. 2 — 5 passi della dimostrazione del teorema di monotonia
     ------------------------------------------------------------- */
  function initProofSteps() {
    var wrap = document.getElementById('pf-steps');
    var verdictEl = document.getElementById('pf-verdict');
    if (!wrap || !verdictEl) return;
    var STEPS = [
      { k: 'Passo 1', t: 'Fissa ε > 0', d: 'Sia $\\varepsilon &gt; 0$ una tolleranza arbitraria scelta per prima.' },
      { k: 'Passo 2', t: 'Trova K̃ ∈ A', d: 'Poiché $L = \\sup f(A)$, $L - \\varepsilon$ non è un maggiorante: esiste $\\widetilde{K} \\in A$ con $f(\\widetilde{K}) &gt; L - \\varepsilon$.' },
      { k: 'Passo 3', t: 'Soglia K > 0', d: 'Poniamo $K := \\max\\{\\widetilde{K}, 1\\} &gt; 0$ (garantisce positività anche se $\\widetilde{K} \\le 0$).' },
      { k: 'Passo 4', t: 'Lato superiore', d: 'Per ogni $x \\in A$ con $x \\ge K$, poiché $L$ è maggiorante, $f(x) \\le L &lt; L + \\varepsilon$.' },
      { k: 'Passo 5', t: 'Lato inferiore', d: 'Da $x \\ge K \\ge \\widetilde{K}$ e monotonia crescente segue $f(x) \\ge f(\\widetilde{K}) &gt; L - \\varepsilon$. Dunque $L - \\varepsilon &lt; f(x) \\le L &lt; L + \\varepsilon$.' }
    ];

    function render(idx) {
      wrap.innerHTML = STEPS.map(function (s, i) {
        return '<button type="button" class="pf-step' + (i === idx ? ' is-active' : '') + '" data-pi="' + i + '"><strong>' + s.k + '</strong>' + s.t + '</button>';
      }).join('');
      verdictEl.innerHTML = '<span>' + STEPS[idx].d + '</span><span class="chip accent">' + (idx + 1) + ' / 5</span>';
      renderMath(verdictEl);
    }

    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pi]');
      if (!b) return;
      render(parseInt(b.getAttribute('data-pi'), 10));
    });
    render(0);
  }

  /* -------------------------------------------------------------
     Fig. 3a — a^x per a > 0
     ------------------------------------------------------------- */
  function initAxPlot() {
    var svgEl = document.getElementById('ax-svg');
    if (!svgEl) return;
    var xM = function (v) { return 46 + ((v + 2.5) / 5.2) * 336; };
    var yM = function (v) { return 196 - ((v + 0.3) / 5.3) * 170; };
    var g = '<line x1="36" y1="' + yM(0) + '" x2="392" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="202" stroke="var(--border-bright)" stroke-width="1.2"/>';

    function curve(b, col) {
      var pts = [];
      for (var i = 0; i <= 80; i++) {
        var xv = -2.2 + (4.5 * i) / 80;
        var yv = Math.pow(b, xv);
        if (yv <= 4.9) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>';
    }
    g += curve(2, 'var(--accent)');
    g += curve(0.5, 'var(--risk)');
    g += '<line x1="' + xM(-2.3) + '" y1="' + yM(1) + '" x2="' + xM(2.4) + '" y2="' + yM(1) + '" stroke="var(--ok)" stroke-width="2"/>';
    g += '<circle cx="' + xM(0) + '" cy="' + yM(1) + '" r="4" fill="var(--text)"/>';
    g += '<text class="mono-t accent-t halo" x="' + (xM(1.9) - 8) + '" y="' + yM(4.3) + '" text-anchor="end" font-size="10.5" font-weight="600">2ˣ → +∞</text>';
    g += '<text class="mono-t risk-t halo" x="' + (xM(-1.9) + 8) + '" y="' + yM(4.3) + '" text-anchor="start" font-size="10.5" font-weight="600">(1/2)ˣ → 0</text>';
    g += '<text class="mono-t ok-t halo" x="' + xM(1.6) + '" y="' + (yM(1) - 8) + '" text-anchor="middle" font-size="10.5" font-weight="600">1ˣ = 1</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3b — Successione a^n per a <= 0
     ------------------------------------------------------------- */
  function initAnPlot() {
    var chips = document.getElementById('an-chips');
    var svgEl = document.getElementById('an-svg');
    var verdictEl = document.getElementById('an-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(a) {
      var vals = [];
      var maxAbs = 1.2;
      for (var n = 1; n <= 10; n++) {
        var v = Math.pow(a, n);
        vals.push(v);
        if (Math.abs(v) > maxAbs) maxAbs = Math.abs(v);
      }
      var xM = function (n) { return 48 + ((n - 1) / 9) * 336; };
      var yM = function (v) { return 110 - (v / (maxAbs * 1.15)) * 84; };

      var g = '<line x1="36" y1="' + yM(0) + '" x2="394" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      vals.forEach(function (v, idx) {
        var n = idx + 1;
        var col = v > 0 ? 'var(--ok)' : (v < 0 ? 'var(--risk)' : 'var(--accent)');
        g += '<line x1="' + xM(n) + '" y1="' + yM(0) + '" x2="' + xM(n) + '" y2="' + yM(v) + '" stroke="' + col + '" stroke-width="1.5" opacity="0.6"/>';
        g += '<circle cx="' + xM(n) + '" cy="' + yM(v) + '" r="4.8" fill="' + col + '" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t muted-t" x="' + xM(n) + '" y="208" text-anchor="middle" font-size="9">' + n + '</text>';
      });
      svgEl.innerHTML = g;

      if (a === 0) {
        verdictEl.innerHTML = '<span>$0^n = 0$ per ogni $n \\ge 1$.</span><span class="chip ok">lim = 0</span>';
      } else if (a > -1) {
        verdictEl.innerHTML = '<span>Segni alterni ma $|a^n| = ' + fmtIt(Math.abs(a), 2).replace(',', '{,}') + '^n \\to 0$.</span><span class="chip ok">lim = 0</span>';
      } else if (a === -1) {
        verdictEl.innerHTML = '<span>Alterna $+1$ e $-1$ all\'infinito.</span><span class="chip risk">Non esiste</span>';
      } else {
        verdictEl.innerHTML = '<span>Alterna segni con modulo $|a|^n \\to +\\infty$.</span><span class="chip risk">Non esiste</span>';
      }
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-a')));
    });
    draw(-0.75);
  }

  /* -------------------------------------------------------------
     Fig. 4 — Gerarchia degli infiniti (log10 vs lineare)
     ------------------------------------------------------------- */
  function initHier() {
    var chips = document.getElementById('hier-chips');
    var svgEl = document.getElementById('hier-svg');
    if (!chips || !svgEl) return;

    function draw(scale) {
      var xMax = scale === 'log' ? 30 : 10;
      var yMax = scale === 'log' ? 9.5 : 110;
      var xM = function (v) { return 64 + ((v - 2) / (xMax - 2)) * 736; };
      var yM = function (v) { return 194 - (v / yMax) * 164; };
      var mapVal = function (y) { return scale === 'log' ? Math.max(0, Math.log10(Math.max(1, y))) : y; };

      var g = '<line x1="56" y1="' + yM(0) + '" x2="816" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="64" y1="18" x2="64" y2="200" stroke="var(--border-bright)" stroke-width="1.3"/>';

      var series = [
        { lbl: '2ˣ', fn: function (x) { return Math.pow(2, x); }, col: 'var(--risk)', dy: 0 },
        { lbl: 'x²', fn: function (x) { return x * x; }, col: 'var(--accent)', dy: 0 },
        { lbl: '√x', fn: function (x) { return Math.sqrt(x); }, col: 'var(--warn)', dy: -11 },
        { lbl: 'log x', fn: function (x) { return Math.log(x); }, col: 'var(--ok)', dy: 8 }
      ];

      series.forEach(function (s) {
        var pts = [];
        for (var i = 0; i <= 90; i++) {
          var xv = 2 + ((xMax - 2) * i) / 90;
          var mv = mapVal(s.fn(xv));
          if (mv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(mv).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + s.col + '" stroke-width="2.6"/>';
        var last = pts[pts.length - 1].split(',');
        var lx = parseFloat(last[0]);
        var ly = parseFloat(last[1]);
        var ty = ly + 4 + s.dy;
        if (Math.abs(s.dy) >= 6) {
          g += '<line x1="' + (lx + 2) + '" y1="' + ly + '" x2="' + (lx + 10) + '" y2="' + (ty - 3) + '" stroke="' + s.col + '" stroke-width="1" stroke-dasharray="2 2" opacity="0.75"/>';
        }
        g += '<text class="mono-t halo" x="' + (lx + (Math.abs(s.dy) >= 6 ? 13 : 8)) + '" y="' + ty + '" font-size="11.5" font-weight="600" style="fill:' + s.col + '">' + s.lbl + '</text>';
      });

      g += '<text class="mono-t muted-t" x="64" y="214" text-anchor="middle" font-size="10">x=2</text>';
      g += '<text class="mono-t muted-t" x="' + xM(xMax) + '" y="214" text-anchor="middle" font-size="10">x=' + xMax + '</text>';
      g += '<text class="mono-t muted-t" x="56" y="26" text-anchor="end" font-size="9.5">' + (scale === 'log' ? 'log₁₀(y)' : 'y') + '</text>';
      svgEl.innerHTML = g;
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sc]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-sc'));
    });
    draw('log');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Secondo il teorema di monotonia, a cosa tende una funzione decrescente f : A → ℝ per x → +∞?',
        opts: ['A sup f(A)', 'A inf f(A) (finito o −∞)', 'Sempre a 0'],
        answer: 1,
        why: 'Se la funzione è decrescente, il limite a +∞ coincide con inf f(A), che è reale se f è limitata dal basso oppure −∞.'
      },
      {
        q: 'Se una funzione oscilla tra x = 0 e x = 5 ma è strettamente decrescente su (5, +∞) con inf = 7, qual è il limite per x → +∞?',
        opts: ['Non esiste perché non è monotona su tutto ℝ.', '7, perché basta la monotonia da una soglia in poi.', '5.'],
        answer: 1,
        why: 'Per i limiti a +∞ il comportamento su un intervallo limitato superiormente è irrilevante.'
      },
      {
        q: 'Per quale intervallo di basi a ≤ 0 la successione aⁿ (n ≥ 1 intero) converge a 0?',
        opts: ['Solo per a = 0.', 'Per −1 < a ≤ 0.', 'Per ogni a < 0.'],
        answer: 1,
        why: 'Per −1 < a < 0 il modulo |aⁿ| = |a|ⁿ tende a 0 anche se i segni si alternano; per a ≤ −1 il limite non esiste.'
      },
      {
        q: 'Qual è l\'ordine corretto di crescita per x → +∞ (con α > 0 e b > 1)?',
        opts: ['bˣ ≪ xᵅ ≪ log x', 'log x ≪ xᵅ ≪ bˣ', 'xᵅ ≪ log x ≪ bˣ'],
        answer: 1,
        why: 'L\'esponenziale domina ogni potenza positiva, che a sua volta domina il logaritmo.'
      },
      {
        q: 'Quanto vale lim (x→+∞) (√x − log x)?',
        opts: ['0', '+∞', '−∞'],
        answer: 1,
        why: '√x = x^(1/2) domina log x, quindi √x(1 − log x / √x) → (+∞)·1 = +∞.'
      },
      {
        q: 'Quanto vale lim (x→+∞) log x?',
        opts: ['0', '1', '+∞'],
        answer: 2,
        why: 'Anche se cresce molto lentamente, log x supera qualsiasi soglia reale positiva.'
      }
    ]);
  }

  initMonoHero();
  initProofSteps();
  initAxPlot();
  initAnPlot();
  initHier();
  initQuiz();
})();
