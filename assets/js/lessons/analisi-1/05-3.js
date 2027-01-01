/* Unità 05.3 — Teorema degli zeri di Bolzano e applicazioni */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Bolzano e i controesempi
     ------------------------------------------------------------- */
  function initBolzanoHero() {
    var chips = document.getElementById('bz-chips');
    var svgEl = document.getElementById('bz-svg');
    var verdictEl = document.getElementById('bz-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 242;
      var padL = 62, padR = 54, padT = 30, padB = 34;
      var g = '';

      if (k === 'ok') {
        var xM = function (x) { return padL + (x / 4) * (W - padL - padR); };
        var yM = function (y) { return H / 2 + 2 - (y / 2.6) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        var pts = [];
        for (var i = 0; i <= 140; i++) {
          var x = 0.3 + (3.4 * i) / 140;
          var y = -0.55 * (x - 2) + 0.95 * Math.sin(2.1 * (x - 0.3)) * 0.65;
          pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        var fa = -0.55 * (0.3 - 2);
        var fb = -0.55 * (3.7 - 2) + 0.95 * Math.sin(2.1 * 3.4) * 0.65;
        g += '<circle cx="' + xM(0.3).toFixed(1) + '" cy="' + yM(fa).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<circle cx="' + xM(3.7).toFixed(1) + '" cy="' + yM(fb).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + xM(0.3).toFixed(1) + '" y="' + (yM(fa) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--ok)">f(a) &gt; 0</text>';
        g += '<text class="mono-t halo" x="' + xM(3.7).toFixed(1) + '" y="' + (yM(fb) + 20).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--risk)">f(b) &lt; 0</text>';
        g += '<text class="mono-t muted-t" x="' + xM(0.3).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">a</text>';
        g += '<text class="mono-t muted-t" x="' + xM(3.7).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">b</text>';
        verdictEl.innerHTML = '<span>Continua su $[a, b]$ con $f(a)f(b) &lt; 0$: esiste almeno un $c \\in (a, b)$ con $f(c) = 0$.</span><span class="chip ok">Zero garantito</span>';
      } else if (k === 'g1') {
        var xM1 = function (x) { return padL + ((x + 1.2) / 2.4) * (W - padL - padR); };
        var yM1 = function (y) { return H / 2 + 2 - (y / 1.6) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM1(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM1(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g += '<line x1="' + xM1(-1).toFixed(1) + '" y1="' + yM1(-1).toFixed(1) + '" x2="' + xM1(0).toFixed(1) + '" y2="' + yM1(-1).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.8"/>';
        g += '<line x1="' + xM1(0).toFixed(1) + '" y1="' + yM1(1).toFixed(1) + '" x2="' + xM1(1).toFixed(1) + '" y2="' + yM1(1).toFixed(1) + '" stroke="var(--ok)" stroke-width="2.8"/>';
        g += '<circle cx="' + xM1(0).toFixed(1) + '" cy="' + yM1(-1).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.2"/>';
        g += '<circle cx="' + xM1(0).toFixed(1) + '" cy="' + yM1(1).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<text class="mono-t halo" x="' + xM1(-0.5).toFixed(1) + '" y="' + (yM1(-1) + 20).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--risk)">g₁(x) = −1</text>';
        g += '<text class="mono-t halo" x="' + xM1(0.5).toFixed(1) + '" y="' + (yM1(1) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--ok)">g₁(x) = +1</text>';
        verdictEl.innerHTML = '<span>$g_1(-1)g_1(1) = -1 &lt; 0$, ma salta in $0$ senza toccare l\'asse $x$.</span><span class="chip risk">Nessuno zero</span>';
      } else if (k === 'g2') {
        var xM2 = function (x) { return padL + ((x + 1.2) / 2.4) * (W - padL - padR); };
        var yM2 = function (y) { return H / 2 + 2 - (y / 5.5) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        g += '<line x1="' + xM2(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 4"/>';
        var pL = [], pR = [];
        for (var j = 0; j <= 80; j++) {
          var xl = -1 + (0.78 * j) / 80, xr = 0.22 + (0.78 * j) / 80;
          pL.push(xM2(xl).toFixed(1) + ',' + yM2(1 / xl).toFixed(1));
          pR.push(xM2(xr).toFixed(1) + ',' + yM2(1 / xr).toFixed(1));
        }
        g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';
        g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM2(-1).toFixed(1) + '" cy="' + yM2(-1).toFixed(1) + '" r="4.8" fill="var(--risk)"/>';
        g += '<circle cx="' + xM2(1).toFixed(1) + '" cy="' + yM2(1).toFixed(1) + '" r="4.8" fill="var(--ok)"/>';
        g += '<text class="mono-t halo" x="' + (padL + 14) + '" y="' + (padT + 16) + '" font-size="10.5" style="fill:var(--risk)">x = 0 escluso dal dominio</text>';
        verdictEl.innerHTML = '<span>$g_2(-1)g_2(1) = -1 &lt; 0$, ma $0 \\notin A$: dominio spezzato in due rami.</span><span class="chip risk">Nessuno zero</span>';
      } else {
        var xM3 = function (x) { return padL + ((x + 1.2) / 2.4) * (W - padL - padR); };
        var yM3 = function (y) { return H - padB - ((y + 0.2) / 1.45) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yM3(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM3(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        var ps = [];
        for (var s = 0; s <= 100; s++) {
          var xs = -1 + (2 * s) / 100;
          ps.push(xM3(xs).toFixed(1) + ',' + yM3(xs * xs).toFixed(1));
        }
        g += '<polyline points="' + ps.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM3(-1).toFixed(1) + '" cy="' + yM3(1).toFixed(1) + '" r="4.8" fill="var(--ok)"/>';
        g += '<circle cx="' + xM3(1).toFixed(1) + '" cy="' + yM3(1).toFixed(1) + '" r="4.8" fill="var(--ok)"/>';
        g += '<circle cx="' + xM3(0).toFixed(1) + '" cy="' + yM3(0).toFixed(1) + '" r="5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + xM3(0).toFixed(1) + '" y="' + (yM3(0) - 14).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--warn)">zero in (0, 0)!</text>';
        verdictEl.innerHTML = '<span>$f(-1)f(1) = 1 &gt; 0$ (Bolzano non applicabile), eppure $f(0) = 0$.</span><span class="chip warn">Sufficiente, non nec.</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-b'));
    });
    draw('ok');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Polinomi dispari vs pari
     ------------------------------------------------------------- */
  function initPoly() {
    var chips = document.getElementById('poly-chips');
    var svgEl = document.getElementById('poly-svg');
    var verdictEl = document.getElementById('poly-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 232;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var xMin = -2.2, xMax = 2.2, yMin = -4.5, yMax = 4.5;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var fn, roots = [], note, chip, cls;
      if (k === 'oddP') {
        fn = function (x) { return x * x * x - 2 * x; };
        roots = [-Math.sqrt(2), 0, Math.sqrt(2)];
        note = 'Grado dispari, $a_d &gt; 0$: $-\\infty$ a sx, $+\\infty$ a dx.';
        chip = '3 radici reali'; cls = 'ok';
      } else if (k === 'oddN') {
        fn = function (x) { return -x * x * x + 2 * x; };
        roots = [-Math.sqrt(2), 0, Math.sqrt(2)];
        note = 'Grado dispari, $a_d &lt; 0$: $+\\infty$ a sx, $-\\infty$ a dx.';
        chip = '3 radici reali'; cls = 'ok';
      } else if (k === 'ev0') {
        fn = function (x) { return x * x + 1; };
        roots = [];
        note = 'Grado pari: $x^2 + 1 \\ge 1 &gt; 0$ per ogni $x \\in \\mathbb{R}$.';
        chip = '0 radici reali'; cls = 'risk';
      } else {
        fn = function (x) { return x * x - 1; };
        roots = [-1, 1];
        note = 'Grado pari: non garantito da Bolzano, ma ha $-1$ e $1$.';
        chip = '2 radici reali'; cls = 'accent';
      }

      var g = '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      var pts = [];
      for (var i = 0; i <= 140; i++) {
        var x = xMin + ((xMax - xMin) * i) / 140;
        var y = fn(x);
        if (y >= yMin && y <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      roots.forEach(function (r) {
        g += '<circle cx="' + xM(r).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      });
      if (k === 'ev0') {
        g += '<text class="mono-t halo" x="' + xM(0).toFixed(1) + '" y="' + (yM(1) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--risk)">vertice (0, 1) &gt; 0</text>';
      }

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + note + '</span><span class="chip ' + cls + '">' + chip + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-p'));
    });
    draw('oddP');
  }

  /* -------------------------------------------------------------
     Fig. 3 — Suriettività di log x
     ------------------------------------------------------------- */
  function initLogSurj() {
    var slider = document.getElementById('y-slider');
    var yVal = document.getElementById('y-val');
    var svgEl = document.getElementById('log-svg');
    var verdictEl = document.getElementById('log-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    function draw() {
      var y = parseFloat(slider.value);
      if (yVal) yVal.textContent = fmtIt(y, 1).replace('-', '−');
      var c = Math.exp(y);

      var W = 880, H = 232;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var xMin = 0, xMax = 8.0, yMin = -2.8, yMax = 2.4;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (v) { return H - padB - ((v - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="4 4"/>';
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + yM(y).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(y).toFixed(1) + '" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="6 3"/>';

      var pts = [];
      for (var i = 0; i <= 140; i++) {
        var x = 0.05 + (7.95 * i) / 140;
        var v = Math.log(x);
        if (v >= yMin && v <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(v).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      if (c <= xMax) {
        g += '<line x1="' + xM(c).toFixed(1) + '" y1="' + yM(y).toFixed(1) + '" x2="' + xM(c).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="3 3"/>';
        g += '<circle cx="' + xM(c).toFixed(1) + '" cy="' + yM(y).toFixed(1) + '" r="5.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + xM(c).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">c ≈ ' + fmtIt(c, 2) + '</text>';
      }
      g += '<text class="mono-t halo" x="' + (W - padR - 8) + '" y="' + (yM(y) - 8).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--warn)">v = ' + fmtIt(y, 1).replace('-', '−') + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>$F_y(c) = 0 \\implies \\log(' + fmtIt(c, 2).replace(',', '{,}') + ') \\approx ' + fmtIt(y, 1).replace(',', '{,}') + '$.</span>';
      renderMath(verdictEl);
    }

    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale condizione sul segno richiede il teorema di Bolzano su [a, b]?',
        opts: ['a · b < 0', 'f(a) · f(b) < 0', 'f(a) · f(b) ≥ 0'],
        answer: 1,
        why: 'Occorre che i VALORI f(a) e f(b) abbiano segni strettamente opposti, non le ascisse a e b.'
      },
      {
        q: 'Perché lo zero garantito da Bolzano sta nell\'intervallo aperto (a, b)?',
        opts: ['Perché f(a)f(b) < 0 esclude f(a) = 0 e f(b) = 0.', 'Perché f non è definita negli estremi.', 'Perché è sempre il punto medio (a+b)/2.'],
        answer: 0,
        why: 'Avendo segno opposto, nessuno dei due estremi può essere zero.'
      },
      {
        q: 'Quale ipotesi manca a g₂(x) = 1/x su [−1, 1]\\{0} per applicare Bolzano?',
        opts: ['f(−1)f(1) < 0', 'Non è definita né continua in x = 0, quindi non su tutto [−1, 1].', 'Non è continua su [−1, 1]\\{0}.'],
        answer: 1,
        why: 'Anche se g₂ è continua sul proprio dominio, l\'esclusione di 0 spezza l\'intervallo in due rami.'
      },
      {
        q: 'Perché ogni polinomio reale di grado dispari ha almeno una radice reale?',
        opts: ['Perché tutti i polinomi hanno sempre radici reali.', 'Perché è continuo e i suoi limiti per x → −∞ e x → +∞ hanno segni opposti.', 'Perché il termine costante a₀ è sempre 0.'],
        answer: 1,
        why: 'Dominato da a_d x^d con d dispari, assume sia valori negativi sia positivi e per Bolzano si annulla.'
      },
      {
        q: 'Che cosa si può affermare sui polinomi di grado pari positivo?',
        opts: ['Non hanno mai radici reali.', 'Hanno sempre almeno una radice reale.', 'L\'esistenza di radici reali non è garantita (es. x² + 1 non ne ha, x² − 1 sì).'],
        answer: 2,
        why: 'I limiti per x → ±∞ hanno lo stesso segno, quindi Bolzano non si applica automaticamente.'
      },
      {
        q: 'Quale funzione ausiliaria si usa con Bolzano per dimostrare che log : (0, +∞) → ℝ è suriettiva?',
        opts: ['F_y(x) = log x − y', 'F_y(x) = log x / y', 'F_y(x) = e^x − y'],
        answer: 0,
        why: 'Con F_y(x) = log x − y si ha lim (0⁺) = −∞ e lim (+∞) = +∞, quindi esiste c > 0 con log c = y.'
      }
    ]);
  }

  initBolzanoHero();
  initPoly();
  initLogSurj();
  initQuiz();
})();
