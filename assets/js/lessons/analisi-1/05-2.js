/* Unità 05.2 — Teorema di Weierstrass, massimo e minimo globali */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — cos x su [0,4π] e i 4 controesempi
     ------------------------------------------------------------- */
  function initWeierstrass() {
    var chips = document.getElementById('w-chips');
    var svgEl = document.getElementById('w-svg');
    var verdictEl = document.getElementById('w-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 248;
      var padL = 62, padR = 54, padT = 34, padB = 34;
      var g = '';

      if (k === 'cos') {
        var xM = function (x) { return padL + (x / (4 * Math.PI)) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y + 1.25) / 2.5) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM(1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="5 3"/>';
        g += '<line x1="' + padL + '" y1="' + yM(-1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(-1).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="5 3"/>';
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

        var pts = [];
        for (var i = 0; i <= 160; i++) {
          var x = (4 * Math.PI * i) / 160;
          pts.push(xM(x).toFixed(1) + ',' + yM(Math.cos(x)).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

        [0, 2 * Math.PI, 4 * Math.PI].forEach(function (xm) {
          g += '<circle cx="' + xM(xm).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="5.2" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
        });
        [Math.PI, 3 * Math.PI].forEach(function (xm) {
          g += '<circle cx="' + xM(xm).toFixed(1) + '" cy="' + yM(-1).toFixed(1) + '" r="5.2" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        });

        g += '<text class="mono-t" x="' + padL + '" y="16" font-size="10.5" font-weight="700" style="fill:var(--ok)">max = 1 in {0, 2π, 4π}</text>';
        g += '<text class="mono-t" x="' + (W - padR) + '" y="16" text-anchor="end" font-size="10.5" font-weight="700" style="fill:var(--risk)">min = −1 in {π, 3π}</text>';
        [['0', 0], ['π', Math.PI], ['2π', 2 * Math.PI], ['3π', 3 * Math.PI], ['4π', 4 * Math.PI]].forEach(function (t) {
          g += '<text class="mono-t muted-t" x="' + xM(t[1]).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + t[0] + '</text>';
        });
        verdictEl.innerHTML = '<span>Tutte e tre le ipotesi soddisfatte su $[0, 4\\pi]$: estremi raggiunti e non unici.</span><span class="chip ok">Weierstrass applicabile</span>';
      } else if (k === 'id') {
        var xMi = function (x) { return padL + (x / 1.2) * (W - padL - padR); };
        var yMi = function (y) { return H - padB - (y / 1.2) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMi(0).toFixed(1) + '" y1="' + yMi(0).toFixed(1) + '" x2="' + xMi(1).toFixed(1) + '" y2="' + yMi(1).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.8"/>';
        g += '<circle cx="' + xMi(0).toFixed(1) + '" cy="' + yMi(0).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.4"/>';
        g += '<circle cx="' + xMi(1).toFixed(1) + '" cy="' + yMi(1).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.4"/>';
        g += '<text class="mono-t halo" x="' + (xMi(0) + 12).toFixed(1) + '" y="' + (yMi(0) - 10).toFixed(1) + '" font-size="10.5" style="fill:var(--risk)">(0, 0) escluso: inf = 0</text>';
        g += '<text class="mono-t halo" x="' + (xMi(1) - 12).toFixed(1) + '" y="' + (yMi(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--risk)">(1, 1) escluso: sup = 1</text>';
        verdictEl.innerHTML = '<span>Manca la chiusura: $0 &lt; x &lt; 1$, limitata ma nessun massimo né minimo.</span><span class="chip risk">Non chiuso</span>';
      } else if (k === 'inv') {
        var xMv = function (x) { return padL + (x / 1.1) * (W - padL - padR); };
        var yMv = function (y) { return H - padB - (y / 8.5) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 4"/>';
        var pv = [];
        for (var j = 0; j <= 100; j++) {
          var xv = 0.125 + (0.875 * j) / 100;
          pv.push(xMv(xv).toFixed(1) + ',' + yMv(1 / xv).toFixed(1));
        }
        g += '<polyline points="' + pv.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xMv(1).toFixed(1) + '" cy="' + yMv(1).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.4"/>';
        g += '<text class="mono-t halo" x="' + (padL + 16) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">x → 0⁺ : 1/x → +∞</text>';
        g += '<text class="mono-t halo" x="' + (xMv(1) - 10).toFixed(1) + '" y="' + (yMv(1) - 12).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--risk)">(1, 1) escluso: inf = 1</text>';
        verdictEl.innerHTML = '<span>Manca la chiusura: illimitata superiormente, estremo inferiore $1$ non raggiunto.</span><span class="chip risk">Non chiuso</span>';
      } else if (k === 'xsin') {
        var xMaxS = 16;
        var xMs = function (x) { return padL + (x / xMaxS) * (W - padL - padR); };
        var yMs = function (y) { return H / 2 + 2 - (y / 17.5) * (H / 2 - padT + 4); };
        g += '<line x1="' + padL + '" y1="' + yMs(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMs(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMs(0).toFixed(1) + '" y1="' + yMs(0).toFixed(1) + '" x2="' + xMs(xMaxS).toFixed(1) + '" y2="' + yMs(xMaxS).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xMs(0).toFixed(1) + '" y1="' + yMs(0).toFixed(1) + '" x2="' + xMs(xMaxS).toFixed(1) + '" y2="' + yMs(-xMaxS).toFixed(1) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="5 3"/>';
        var ps = [];
        for (var s = 0; s <= 180; s++) {
          var xs = (xMaxS * s) / 180;
          ps.push(xMs(xs).toFixed(1) + ',' + yMs(xs * Math.sin(xs)).toFixed(1));
        }
        g += '<polyline points="' + ps.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4"/>';
        g += '<text class="mono-t" x="' + padL + '" y="16" font-size="10.5" font-weight="600" style="fill:var(--risk)">inviluppo ±x: oscillazioni illimitate</text>';
        verdictEl.innerHTML = '<span>Manca la limitatezza su $[0, +\\infty)$: $f_2(x_n) \\to +\\infty$ e $f_2(y_n) \\to -\\infty$.</span><span class="chip risk">Non limitato</span>';
      } else {
        var xM3 = function (x) { return padL + ((x + 1.2) / 2.4) * (W - padL - padR); };
        var yM3 = function (y) { return H / 2 + 2 - (y / 1.35) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM3(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM3(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM3(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM3(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
        g += '<line x1="' + xM3(-1).toFixed(1) + '" y1="' + yM3(0).toFixed(1) + '" x2="' + xM3(0).toFixed(1) + '" y2="' + yM3(-1).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.7"/>';
        g += '<line x1="' + xM3(0).toFixed(1) + '" y1="' + yM3(1).toFixed(1) + '" x2="' + xM3(1).toFixed(1) + '" y2="' + yM3(0).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.7"/>';
        g += '<circle cx="' + xM3(0).toFixed(1) + '" cy="' + yM3(-1).toFixed(1) + '" r="5.2" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.3"/>';
        g += '<circle cx="' + xM3(0).toFixed(1) + '" cy="' + yM3(1).toFixed(1) + '" r="5.2" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.3"/>';
        g += '<circle cx="' + xM3(0).toFixed(1) + '" cy="' + yM3(0).toFixed(1) + '" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<text class="mono-t halo" x="' + (xM3(0) + 12).toFixed(1) + '" y="' + (yM3(1) + 4).toFixed(1) + '" font-size="10.5" style="fill:var(--risk)">(0, 1) escluso</text>';
        g += '<text class="mono-t halo" x="' + (xM3(0) - 12).toFixed(1) + '" y="' + (yM3(-1) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--risk)">(0, −1) escluso</text>';
        verdictEl.innerHTML = '<span>Manca la continuità in $0$: immagine $(-1, 1)$, estremi $\\pm 1$ non raggiunti.</span><span class="chip risk">Discontinua</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-w]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-w'));
    });
    draw('cos');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali sono le tre ipotesi del teorema di Weierstrass?',
        opts: ['Intervallo aperto, limitato, funzione derivabile.', 'Intervallo chiuso, limitato, funzione continua su tutto l\'intervallo.', 'Dominio qualsiasi e funzione limitata.'],
        answer: 1,
        why: 'Weierstrass richiede f : [a, b] → ℝ continua su un intervallo chiuso e limitato.'
      },
      {
        q: 'Quanti punti di massimo e di minimo globali possiede f(x) = cos x su [0, 4π]?',
        opts: ['Un solo massimo e un solo minimo.', '3 punti di massimo ({0, 2π, 4π}) e 2 punti di minimo ({π, 3π}).', 'Nessuno perché non è strettamente monotona.'],
        answer: 1,
        why: 'I valori max = 1 e min = −1 sono unici, ma vengono raggiunti più volte (anche agli estremi).'
      },
      {
        q: 'Quale proprietà manca a f₁(x) = x su (0, 1) per applicare Weierstrass?',
        opts: ['La continuità.', 'La limitatezza.', 'La chiusura dell\'intervallo.'],
        answer: 2,
        why: '(0, 1) è limitato e x è continua, ma gli estremi 0 e 1 non appartengono al dominio.'
      },
      {
        q: 'Quale affermazione descrive f₂(x) = x sin x su [0, +∞)?',
        opts: ['È limitata tra −1 e 1.', 'Non è né limitata superiormente né inferiormente: niente massimo né minimo.', 'Ha minimo globale in x = 0.'],
        answer: 1,
        why: 'Lungo xₙ = π/2 + 2nπ tende a +∞; lungo yₙ = 3π/2 + 2nπ tende a −∞.'
      },
      {
        q: 'Qual è l\'immagine della funzione a tratti f₃ su [−1, 1] discontinua in 0?',
        opts: ['[−1, 1]', '(−1, 1) (estremi ±1 non raggiunti)', '{0}'],
        answer: 1,
        why: 'I limiti laterali in 0 sono −1 e 1 ma non sono raggiunti in alcun punto di [−1, 1].'
      },
      {
        q: 'Se una funzione NON soddisfa un\'ipotesi di Weierstrass, allora:',
        opts: ['Sicuramente non ha né massimo né minimo.', 'Il teorema non si applica, ma gli estremi potrebbero comunque esistere (es. funzione costante su (0,1)).', 'La funzione deve divergere a +∞.'],
        answer: 1,
        why: 'Le ipotesi del teorema sono sufficienti, non necessarie.'
      }
    ]);
  }

  initWeierstrass();
  initQuiz();
})();
