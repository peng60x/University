/* Unità 08.4 — Integrazione delle funzioni razionali: divisione e fratti semplici */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Esploratore interattivo dei 6 esempi del PDF
     ------------------------------------------------------------- */
  function initRatHero() {
    var chips = document.getElementById('rat-chips');
    var svgEl = document.getElementById('rat-svg');
    var verdictEl = document.getElementById('rat-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      I: {
        s1: '0 < 2 (propria)', s2: '(x−1)(x−2)', s3: '−1/(x−1) + 1/(x−2)', s4: '−log|x−1|+log|x−2|',
        msg: '<span>Due radici reali distinte ($\\Delta = 1 > 0$) $\\Rightarrow$ somma di due logaritmi.</span><span class="chip ok">Es. I · pp. 15–16</span>'
      },
      II: {
        s1: '2 = 2 → div.: 3 + …', s2: '(x−1)(x−2)', s3: '3 − 1/(x−1) + 10/(x−2)', s4: '3x−log|x−1|+10log|x−2|',
        msg: '<span>Frazione impropria: prima la divisione ($3 + \\frac{9x-8}{Q}$), poi i fratti semplici.</span><span class="chip accent">Es. II · pp. 17–18</span>'
      },
      III: {
        s1: '0 < 2 (propria)', s2: 'Δ=−8: (x+2)²+2', s3: 'u = (x+2)/√2', s4: '(1/√2)arctan((x+2)/√2)',
        msg: '<span>Quadratico irriducibile con numeratore costante $\\Rightarrow$ arcotangente.</span><span class="chip accent">Es. III · p. 19</span>'
      },
      IV: {
        s1: '2 = 2 → div.: 1 + …', s2: 'Δ=−4: (x+2)²+1', s3: '1 − 2Q\'/Q + 3/Q', s4: 'x−2log Q+3arctan(x+2)',
        msg: '<span>Divisione + separazione della derivata $Q\'=2x+4$ + completamento quadrato.</span><span class="chip ok">Es. IV · p. 21</span>'
      },
      V: {
        s1: '1 < 3 (propria)', s2: 'x(x+2)²', s3: '−3/(4x)+3/(4(x+2))+5/(2(x+2)²)', s4: '¾log|(x+2)/x|−5/(2(x+2))',
        msg: '<span>Radice doppia $x=-2$: inserire <em>sia</em> $x+2$ <em>sia</em> $(x+2)^2$!</span><span class="chip risk">Es. V · p. 23</span>'
      },
      VI: {
        s1: '0 < 3 (propria)', s2: '(x+1)(x²−x+1)', s3: '1/(3(x+1)) + (−x+2)/(3Q)', s4: '⅓log|x+1|−⅙log Q+(1/√3)atan',
        msg: '<span>Somma di cubi: fattore lineare + quadratico irriducibile ($\\Delta=-3$).</span><span class="chip accent">Es. VI · p. 25</span>'
      }
    };

    function draw(k) {
      var s = specs[k];
      var cols = [
        { t: '1. GRADI', v: s.s1, c: 'var(--text)' },
        { t: '2. FATTORI', v: s.s2, c: 'var(--accent)' },
        { t: '3. SCOMPOSIZIONE', v: s.s3, c: 'var(--risk)' },
        { t: '4. PRIMITIVA (+C)', v: s.s4, c: 'var(--ok)' }
      ];
      var bw = 196, gap = 20, x0 = 18;
      var g = '';
      cols.forEach(function (col, i) {
        var x = x0 + i * (bw + gap);
        g += '<rect x="' + x + '" y="22" width="' + bw + '" height="106" rx="10" fill="var(--surface)" stroke="' + (i === 0 ? 'var(--border-bright)' : col.c) + '" stroke-width="1.6"/>';
        g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="48" text-anchor="middle" font-size="9.5" font-weight="700">' + col.t + '</text>';
        g += '<line x1="' + (x + 16) + '" y1="58" x2="' + (x + bw - 16) + '" y2="58" stroke="var(--border)" stroke-width="1"/>';
        g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="88" text-anchor="middle" font-size="9.6" font-weight="700" style="fill:' + col.c + '">' + col.v + '</text>';
        if (i < 3) {
          g += '<line x1="' + (x + bw + 3) + '" y1="75" x2="' + (x + bw + gap - 4) + '" y2="75" stroke="var(--accent)" stroke-width="1.9" marker-end="url(#ah-accent)"/>';
        }
      });
      svgEl.innerHTML = g;
      verdictEl.innerHTML = s.msg;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-r]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-r'));
    });
    draw('I');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Pipeline algoritmo generale
     ------------------------------------------------------------- */
  function initAlgoSvg() {
    var svgEl = document.getElementById('algo-svg');
    if (!svgEl) return;
    var steps = [
      { t: '1. Gradi', s: 'deg P ≥ deg Q?', c: 'var(--accent)' },
      { t: '2. Divisione', s: 'S + T/Q (se imp.)', c: 'var(--accent)' },
      { t: '3. Scomponi', s: 'lineari + irrid.', c: 'var(--accent)' },
      { t: '4. Fratti', s: 'trova A, B, C…', c: 'var(--risk)' },
      { t: '5. Integra', s: 'verifica derivata', c: 'var(--ok)' }
    ];
    var bw = 148, gap = 24, x0 = 22;
    var g = '';
    steps.forEach(function (st, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="20" width="' + bw + '" height="72" rx="9" fill="var(--surface)" stroke="' + st.c + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="49" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + st.c + '">' + st.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="71" text-anchor="middle" font-size="9.8">' + st.s + '</text>';
      if (i < 4) {
        g += '<line x1="' + (x + bw + 3) + '" y1="56" x2="' + (x + bw + gap - 4) + '" y2="56" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Tricotomia del discriminante Δ = b² − 4ac
     ------------------------------------------------------------- */
  function initDiscSvg() {
    var svgEl = document.getElementById('disc-svg');
    if (!svgEl) return;
    var cards = [
      { t: 'Δ > 0', s: '2 radici distinte', f: 'a(x − r)(x − s)', out: '→ due logaritmi', c: 'var(--ok)' },
      { t: 'Δ = 0', s: '1 radice doppia', f: 'a(x − r)²', out: '→ log + 1/(x−r)', c: 'var(--accent)' },
      { t: 'Δ < 0', s: 'irriducibile su ℝ', f: 'a[(x − h)² + k²]', out: '→ (log +) arctan', c: 'var(--risk)' }
    ];
    var bw = 266, gap = 24, x0 = 17;
    var g = '';
    cards.forEach(function (cd, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="14" width="' + bw + '" height="114" rx="9" fill="var(--surface)" stroke="' + cd.c + '" stroke-width="1.7"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="40" text-anchor="middle" font-size="13.5" font-weight="700" style="fill:' + cd.c + '">' + cd.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="60" text-anchor="middle" font-size="10">' + cd.s + '</text>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="84" text-anchor="middle" font-size="11.5" font-weight="700">' + cd.f + '</text>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="109" text-anchor="middle" font-size="10.2" font-weight="600" style="fill:' + cd.c + '">' + cd.out + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Riepilogo visivo delle 6 famiglie di primitive
     ------------------------------------------------------------- */
  function initMapSvg() {
    var svgEl = document.getElementById('map-svg');
    if (!svgEl) return;
    var rows = [
      { id: 'I', fn: '1 / (x²−3x+2)', out: 'log + log', c: 'var(--ok)' },
      { id: 'II', fn: '(3x²−2) / (x²−3x+2)', out: 'pol. + log + log', c: 'var(--ok)' },
      { id: 'III', fn: '1 / (x²+4x+6)', out: 'arctan', c: 'var(--accent)' },
      { id: 'IV', fn: 'x² / (x²+4x+5)', out: 'pol. + log + arctan', c: 'var(--accent)' },
      { id: 'V', fn: '(x−3) / (x³+4x²+4x)', out: 'log + potenza neg.', c: 'var(--risk)' },
      { id: 'VI', fn: '1 / (x³+1)', out: 'log + log + arctan', c: 'var(--risk)' }
    ];
    var g = '';
    rows.forEach(function (r, i) {
      var col = i % 2, row = Math.floor(i / 2);
      var x = 18 + col * 428, y = 14 + row * 42;
      g += '<rect x="' + x + '" y="' + y + '" width="416" height="34" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
      g += '<text class="mono-t" x="' + (x + 14) + '" y="' + (y + 21) + '" font-size="11" font-weight="700" style="fill:' + r.c + '">' + r.id + '.</text>';
      g += '<text class="mono-t" x="' + (x + 44) + '" y="' + (y + 21) + '" font-size="10.8">' + r.fn + '</text>';
      g += '<text class="mono-t" x="' + (x + 402) + '" y="' + (y + 21) + '" text-anchor="end" font-size="10.2" font-weight="700" style="fill:' + r.c + '">' + r.out + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il primo passo per integrare (3x² − 2)/(x² − 3x + 2)?',
        opts: [
          'Scrivere subito A/(x−1) + B/(x−2).',
          'Effettuare la divisione tra polinomi perché deg P ≥ deg Q.',
          'Completare il quadrato al denominatore.',
          'Usare il teorema di de l\'Hôpital.'
        ],
        answer: 1,
        why: 'Essendo deg P = deg Q = 2, si divide prima ottenendo 3 + (9x − 8)/(x² − 3x + 2).'
      },
      {
        q: 'Quale scomposizione in fratti semplici è corretta per (x − 3)/(x(x + 2)²)?',
        opts: [
          'A/x + B/(x+2)²',
          'A/x + B/(x+2) + C/(x+2)²',
          'A/x + (Bx+C)/(x+2)²',
          'A/(x(x+2)) + B/(x+2)'
        ],
        answer: 1,
        why: 'Un fattore lineare ripetuto (x+2)² richiede tutte le potenze dal grado 1 al grado 2.'
      },
      {
        q: 'Quanto vale ∫ dx / (x − r)² ?',
        opts: ['log|(x−r)²| + C', '2 log|x−r| + C', '−1/(x−r) + C', '1/(x−r) + C'],
        answer: 2,
        why: 'Si integra con la regola delle potenze: ∫ (x−r)⁻² dx = −(x−r)⁻¹ + C.'
      },
      {
        q: 'Che tipo di numeratore va previsto sopra un fattore quadratico irriducibile Q₀(x) nei reali?',
        opts: [
          'Solo una costante A.',
          'Un polinomio di primo grado Bx + C.',
          'Un polinomio di secondo grado.',
          'Zero.'
        ],
        answer: 1,
        why: 'Il grado del numeratore di un fratto semplice deve essere strettamente minore di quello del denominatore di base.'
      },
      {
        q: 'Quanto vale ∫ dx / (x² + 4x + 6) ?',
        opts: [
          'arctan(x + 2) + C',
          '(1/2) arctan((x + 2)/2) + C',
          '(1/√2) arctan((x + 2)/√2) + C',
          'log(x² + 4x + 6) + C'
        ],
        answer: 2,
        why: 'Completando il quadrato: (x+2)² + (√2)², quindi si applica (1/k)arctan((x−h)/k) con k = √2.'
      },
      {
        q: 'Quali termini compaiono nella primitiva di 1/(x³ + 1)?',
        opts: [
          'Solo due logaritmi.',
          'Solo un\'arcotangente.',
          'Due logaritmi e un\'arcotangente.',
          'Un polinomio e una potenza negativa.'
        ],
        answer: 2,
        why: 'x³+1 = (x+1)(x²−x+1) dà (1/3)log|x+1| − (1/6)log(x²−x+1) + (1/√3)arctan((2x−1)/√3) + C.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initRatHero();
    initAlgoSvg();
    initDiscSvg();
    initMapSvg();
    initQuiz();
  });
})();
