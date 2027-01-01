/* Unità 06.4 — Teoremi di Rolle e Lagrange, costanza e monotonia delle funzioni */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Lagrange e Rolle interattivo
     ------------------------------------------------------------- */
  function initLagrangeHero() {
    var chips = document.getElementById('lag-chips');
    var svgEl = document.getElementById('lag-svg');
    var verdictEl = document.getElementById('lag-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      x2: {
        a: 1, b: 3, xMin: 0.7, xMax: 3.3, yMin: 0, yMax: 10,
        f: function (x) { return x * x; },
        cs: [2], m: 4,
        note: 'Pendenza media $= (9-1)/2 = 4$; $2c = 4 \\implies c = 2$ (secante $4x-3$, tangente $4x-4$).',
        chip: 'c = 2'
      },
      x3: {
        a: -1, b: 1, xMin: -1.25, xMax: 1.25, yMin: -1.35, yMax: 1.35,
        f: function (x) { return x * x * x; },
        cs: [-1 / Math.sqrt(3), 1 / Math.sqrt(3)], m: 1,
        note: 'Pendenza media $= 1$; $3c^2 = 1 \\implies c = \\pm 1/\\sqrt{3}$ (due punti, non unici!).',
        chip: 'c = ±1/√3'
      },
      sqrt: {
        a: 0, b: 1, xMin: -0.08, xMax: 1.12, yMin: -0.1, yMax: 1.25,
        f: function (x) { return Math.sqrt(Math.max(0, x)); },
        cs: [0.25], m: 1,
        note: 'Non derivabile in $0$ (bordo), ma Lagrange si applica: $1/(2\\sqrt{c}) = 1 \\implies c = 1/4$.',
        chip: 'c = 1/4'
      },
      rolle: {
        a: -1, b: 1, xMin: -1.25, xMax: 1.25, yMin: -0.25, yMax: 1.25,
        f: function (x) { return x * x; },
        cs: [0], m: 0,
        note: 'Rolle: $f(-1) = f(1) = 1$, secante orizzontale ($m = 0$) $\\implies f\'(0) = 0$.',
        chip: 'Rolle: c = 0'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 242;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x)</text>';
      g += '<line x1="' + (padL + 90) + '" y1="16" x2="' + (padL + 112) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 118) + '" y="20" font-size="11" style="fill:var(--risk)">secante (m = ' + s.m + ')</text>';
      g += '<line x1="' + (padL + 275) + '" y1="16" x2="' + (padL + 297) + '" y2="16" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<text class="mono-t" x="' + (padL + 303) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">tangente parallela</text>';

      var y0line = Math.max(s.yMin, Math.min(s.yMax, 0));
      g += '<line x1="' + padL + '" y1="' + yM(y0line).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(y0line).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      // Secant
      g += '<line x1="' + xM(s.a).toFixed(1) + '" y1="' + yM(s.f(s.a)).toFixed(1) + '" x2="' + xM(s.b).toFixed(1) + '" y2="' + yM(s.f(s.b)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';

      // Curve
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var x = s.a + ((s.b - s.a) * i) / 120;
        pts.push(xM(x).toFixed(1) + ',' + yM(s.f(x)).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Tangent(s)
      var span = (s.b - s.a) * 0.25;
      s.cs.forEach(function (c) {
        var fc = s.f(c);
        var x1 = Math.max(s.xMin, c - span), x2 = Math.min(s.xMax, c + span);
        var y1 = Math.max(s.yMin, Math.min(s.yMax, fc + s.m * (x1 - c)));
        var y2 = Math.max(s.yMin, Math.min(s.yMax, fc + s.m * (x2 - c)));
        g += '<line x1="' + xM(x1).toFixed(1) + '" y1="' + yM(y1).toFixed(1) + '" x2="' + xM(x2).toFixed(1) + '" y2="' + yM(y2).toFixed(1) + '" stroke="var(--ok)" stroke-width="2.3"/>';
        g += '<circle cx="' + xM(c).toFixed(1) + '" cy="' + yM(fc).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      });

      g += '<circle cx="' + xM(s.a).toFixed(1) + '" cy="' + yM(s.f(s.a)).toFixed(1) + '" r="4.8" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xM(s.b).toFixed(1) + '" cy="' + yM(s.f(s.b)).toFixed(1) + '" r="4.8" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t muted-t" x="' + xM(s.a).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">a=' + s.a + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.b).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">b=' + s.b + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + s.note + '</span><span class="chip ok">' + s.chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-l'));
    });
    draw('x2');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Domini disconnessi
     ------------------------------------------------------------- */
  function initDisc() {
    var chips = document.getElementById('disc-chips');
    var svgEl = document.getElementById('disc-svg');
    var verdictEl = document.getElementById('disc-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 218;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var g = '';

      if (k === 'step') {
        var xM = function (x) { return padL + (x / 3.2) * (W - padL - padR); };
        var yM = function (y) { return H / 2 + 4 - (y / 1.4) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + yM(-1).toFixed(1) + '" x2="' + xM(1).toFixed(1) + '" y2="' + yM(-1).toFixed(1) + '" stroke="var(--accent)" stroke-width="3.2"/>';
        g += '<line x1="' + xM(2).toFixed(1) + '" y1="' + yM(0.5).toFixed(1) + '" x2="' + xM(3).toFixed(1) + '" y2="' + yM(0.5).toFixed(1) + '" stroke="var(--ok)" stroke-width="3.2"/>';
        [[0, -1, 'accent'], [1, -1, 'accent'], [2, 0.5, 'ok'], [3, 0.5, 'ok']].forEach(function (p) {
          g += '<circle cx="' + xM(p[0]).toFixed(1) + '" cy="' + yM(p[1]).toFixed(1) + '" r="4.8" fill="var(--surface)" stroke="var(--' + p[2] + ')" stroke-width="2.2"/>';
        });
        g += '<rect x="' + xM(1).toFixed(1) + '" y="' + padT + '" width="' + (xM(2) - xM(1)).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--risk)" opacity="0.09"/>';
        g += '<text class="mono-t" x="' + xM(1.5).toFixed(1) + '" y="' + (H / 2 - 4) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--risk)">buco [1, 2]</text>';
        g += '<text class="mono-t halo" x="' + xM(0.5).toFixed(1) + '" y="' + (yM(-1) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--accent)">−1 (f\'=0)</text>';
        g += '<text class="mono-t halo" x="' + xM(2.5).toFixed(1) + '" y="' + (yM(0.5) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--ok)">+½ (f\'=0)</text>';
        verdictEl.innerHTML = '<span>$f\'(x) = 0$ ovunque su $(0,1) \\cup (2,3)$, ma $f(1/2) = -1 \\ne 1/2 = f(5/2)$.</span><span class="chip risk">Non costante</span>';
      } else {
        var xM2 = function (x) { return padL + ((x + 3) / 6) * (W - padL - padR); };
        var yM2 = function (y) { return H / 2 + 2 - (y / 4.8) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM2(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="4 4"/>';
        var pL = [], pR = [];
        for (var i = 0; i <= 80; i++) {
          var xl = -3 + (2.78 * i) / 80, xr = 0.22 + (2.78 * i) / 80;
          pL.push(xM2(xl).toFixed(1) + ',' + yM2(1 / xl).toFixed(1));
          pR.push(xM2(xr).toFixed(1) + ',' + yM2(1 / xr).toFixed(1));
        }
        g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        g += '<circle cx="' + xM2(-1).toFixed(1) + '" cy="' + yM2(-1).toFixed(1) + '" r="4.8" fill="var(--risk)"/>';
        g += '<circle cx="' + xM2(1).toFixed(1) + '" cy="' + yM2(1).toFixed(1) + '" r="4.8" fill="var(--ok)"/>';
        g += '<text class="mono-t halo" x="' + (xM2(-1) - 10).toFixed(1) + '" y="' + (yM2(-1) + 18).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--risk)">g(−1)=−1</text>';
        g += '<text class="mono-t halo" x="' + (xM2(1) + 10).toFixed(1) + '" y="' + (yM2(1) - 10).toFixed(1) + '" font-size="10.5" style="fill:var(--ok)">g(1)=+1</text>';
        verdictEl.innerHTML = '<span>$g\' = -1/x^2 &lt; 0$ ovunque, decresce su ogni ramo, ma $g(-1) &lt; g(1)$!</span><span class="chip risk">Non decr. globale</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-d]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-d'));
    });
    draw('step');
  }

  /* -------------------------------------------------------------
     Fig. 3 — x³ - 3x con strisce dei segni di f'
     ------------------------------------------------------------- */
  function initMonoPlot() {
    var svgEl = document.getElementById('mono-svg');
    if (!svgEl) return;

    var W = 880, H = 232;
    var padL = 62, padR = 54, padT = 26, padB = 46;
    var xMin = -2.3, xMax = 2.3, yMin = -3.4, yMax = 3.4;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

    var g = '';
    // Sign strip at bottom
    var sy = H - 28;
    g += '<rect x="' + xM(xMin).toFixed(1) + '" y="' + sy + '" width="' + (xM(-1) - xM(xMin)).toFixed(1) + '" height="18" fill="var(--ok)" opacity="0.22"/>';
    g += '<rect x="' + xM(-1).toFixed(1) + '" y="' + sy + '" width="' + (xM(1) - xM(-1)).toFixed(1) + '" height="18" fill="var(--risk)" opacity="0.20"/>';
    g += '<rect x="' + xM(1).toFixed(1) + '" y="' + sy + '" width="' + (xM(xMax) - xM(1)).toFixed(1) + '" height="18" fill="var(--ok)" opacity="0.22"/>';
    g += '<text class="mono-t" x="' + ((xM(xMin) + xM(-1)) / 2).toFixed(1) + '" y="' + (sy + 13) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">f\' &gt; 0 ↗</text>';
    g += '<text class="mono-t" x="' + xM(0).toFixed(1) + '" y="' + (sy + 13) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--risk)">f\' &lt; 0 ↘</text>';
    g += '<text class="mono-t" x="' + ((xM(1) + xM(xMax)) / 2).toFixed(1) + '" y="' + (sy + 13) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">f\' &gt; 0 ↗</text>';

    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + xM(-1).toFixed(1) + '" y1="' + padT + '" x2="' + xM(-1).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3"/>';
    g += '<line x1="' + xM(1).toFixed(1) + '" y1="' + padT + '" x2="' + xM(1).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3"/>';

    var pts = [];
    for (var i = 0; i <= 140; i++) {
      var x = xMin + ((xMax - xMin) * i) / 140;
      var y = x * x * x - 3 * x;
      if (y >= yMin && y <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<circle cx="' + xM(-1).toFixed(1) + '" cy="' + yM(2).toFixed(1) + '" r="5.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(-2).toFixed(1) + '" r="5.2" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<text class="mono-t halo" x="' + xM(-1).toFixed(1) + '" y="' + (yM(2) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">max loc. (−1, 2)</text>';
    g += '<text class="mono-t halo" x="' + xM(1).toFixed(1) + '" y="' + (yM(-2) + 20).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--risk)">min loc. (1, −2)</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali ipotesi richiede il teorema del valor medio di Lagrange su [a, b]?',
        opts: ['Derivabile su [a, b] con f\' continua.', 'Continua su [a, b] e derivabile su (a, b).', 'Continua su (a, b) e f(a) = f(b).'],
        answer: 1,
        why: 'Lagrange richiede continuità sul chiuso [a, b] e derivabilità sull\'aperto (a, b), senza continuità di f\'.'
      },
      {
        q: 'Quale funzione ausiliaria si definisce per dimostrare Lagrange a partire da Rolle?',
        opts: ['h(x) = f(x) · g(x)', 'h(x) = f(x) − g(x), dove g è la secante per (a, f(a)) e (b, f(b)).', 'h(x) = f\'(x)'],
        answer: 1,
        why: 'Con h = f − g si ottiene h(a) = h(b) = 0, quindi Rolle dà h\'(c) = 0 ⇒ f\'(c) = g\'(c).'
      },
      {
        q: 'Per f(x) = x³ su [−1, 1], quanti punti c ∈ (−1, 1) soddisfano la tesi di Lagrange?',
        opts: ['Nessuno', 'Uno (c = 0)', 'Due (c = −1/√3 e c = 1/√3)'],
        answer: 2,
        why: 'La pendenza media è 1 e 3c² = 1 ha due soluzioni interne ±1/√3.'
      },
      {
        q: 'Se f\'(x) = 0 in ogni punto di un dominio disconnesso come (0, 1) ∪ (2, 3), cosa si può concludere?',
        opts: ['f è costante su tutto il dominio.', 'f è costante separatamente su ciascuno dei due intervalli (con costanti anche diverse).', 'f è strettamente crescente.'],
        answer: 1,
        why: 'Il corollario di Lagrange richiede che il dominio sia un intervallo.'
      },
      {
        q: 'Quale funzione dimostra che "f strettamente crescente" NON implica "f\'(x) > 0 ovunque"?',
        opts: ['f(x) = x²', 'f(x) = x³ (f\'(0) = 0)', 'f(x) = eˣ'],
        answer: 1,
        why: 'x³ è strettamente crescente su tutto ℝ, ma la sua derivata si annulla in x = 0.'
      },
      {
        q: 'Se due funzioni f e g sono derivabili su uno stesso intervallo aperto I e f\'(x) = g\'(x) ovunque su I, allora:',
        opts: ['f(x) = g(x) necessariamente.', 'f(x) = g(x) + C per una costante C ∈ ℝ.', 'f(x) = C · g(x).'],
        answer: 1,
        why: 'Poiché (f − g)\' = 0 sull\'intervallo I, la differenza f − g è costante.'
      }
    ]);
  }

  initLagrangeHero();
  initDisc();
  initMonoPlot();
  initQuiz();
})();
