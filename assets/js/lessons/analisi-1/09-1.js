/* Unità 09.1 — Disequazioni trigonometriche e limiti elementari */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Circonferenza goniometrica interattiva
     ------------------------------------------------------------- */
  function initCircHero() {
    var chips = document.getElementById('circ-chips');
    var svgEl = document.getElementById('circ-svg');
    var verdictEl = document.getElementById('circ-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function arcPath(cx, cy, r, a1, a2) {
      var pts = [];
      for (var i = 0; i <= 60; i++) {
        var a = a1 + ((a2 - a1) * i) / 60;
        pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy - r * Math.sin(a)).toFixed(1));
      }
      return 'M ' + pts.join(' L ');
    }

    function draw(k) {
      var cx = 290, cy = 132, r = 92;
      var g = '';
      // Axes
      g += '<line x1="' + (cx - r - 28) + '" y1="' + cy + '" x2="' + (cx + r + 28) + '" y2="' + cy + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + cx + '" y1="' + (cy - r - 24) + '" x2="' + cx + '" y2="' + (cy + r + 24) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<text class="mono-t muted-t" x="' + (cx + r + 32) + '" y="' + (cy + 4) + '" font-size="10">cos</text>';
      g += '<text class="mono-t muted-t" x="' + cx + '" y="' + (cy - r - 28) + '" text-anchor="middle" font-size="10">sin</text>';
      // Base circle
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--border-bright)" stroke-width="1.8"/>';

      var info = '';
      var note = '';
      if (k === 'ex1') {
        var th = Math.acos(1 / 3);
        var xLine = cx + r / 3;
        g += '<line x1="' + xLine.toFixed(1) + '" y1="' + (cy - r - 12) + '" x2="' + xLine.toFixed(1) + '" y2="' + (cy + r + 12) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (xLine + 6).toFixed(1) + '" y="' + (cy - r - 4) + '" font-size="10" font-weight="700" style="fill:var(--risk)">X = 1/3</text>';
        g += '<path d="' + arcPath(cx, cy, r, -th, th) + '" fill="none" stroke="var(--ok)" stroke-width="6" stroke-linecap="round"/>';
        [th, -th].forEach(function (a) {
          g += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy - r * Math.sin(a)).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
        });
        info = [
          'Es. 1 · cos α ≥ 1/3',
          'θ = arccos(1/3) ≈ 1.231 rad',
          'Confini inclusi (±θ)',
          'Periodo: 2kπ'
        ];
        note = '<span>$-\\theta + 2k\\pi \\le \\alpha \\le \\theta + 2k\\pi$, con $\\theta = \\arccos(1/3)$.</span><span class="chip ok">estremi inclusi</span>';
      } else if (k === 'ex2') {
        var yLine = cy + r * 0.5;
        g += '<line x1="' + (cx - r - 18) + '" y1="' + yLine.toFixed(1) + '" x2="' + (cx + r + 18) + '" y2="' + yLine.toFixed(1) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (cx - r - 24) + '" y="' + (yLine + 4).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" style="fill:var(--risk)">Y = −1/2</text>';
        g += '<path d="' + arcPath(cx, cy, r, -Math.PI / 6 + 0.04, Math.PI / 2 - 0.05) + '" fill="none" stroke="var(--ok)" stroke-width="6"/>';
        g += '<path d="' + arcPath(cx, cy, r, Math.PI / 2 + 0.05, 7 * Math.PI / 6 - 0.04) + '" fill="none" stroke="var(--ok)" stroke-width="6"/>';
        [-Math.PI / 6, Math.PI / 2, 7 * Math.PI / 6].forEach(function (a) {
          g += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy - r * Math.sin(a)).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.2"/>';
        });
        info = [
          'Es. 2 · −1/2 < sin x < 1',
          'Buco in x = π/2 (sin = 1!)',
          'Estremi esclusi (−π/6, π/2, 7π/6)',
          'Periodo: 2kπ'
        ];
        note = '<span>$(-\\tfrac{\\pi}{6}+2k\\pi,\\tfrac{\\pi}{2}+2k\\pi) \\cup (\\tfrac{\\pi}{2}+2k\\pi,\\tfrac{7\\pi}{6}+2k\\pi)$.</span><span class="chip accent">π/2 escluso</span>';
      } else {
        g += '<line x1="' + (cx - r - 12) + '" y1="' + (cy + r + 12) + '" x2="' + (cx + r + 12) + '" y2="' + (cy - r - 12) + '" stroke="var(--risk)" stroke-width="1.8" stroke-dasharray="5 3"/>';
        g += '<text class="mono-t" x="' + (cx + r * 0.72 + 8).toFixed(1) + '" y="' + (cy - r * 0.72 - 4).toFixed(1) + '" font-size="10" font-weight="700" style="fill:var(--risk)">Y = X</text>';
        g += '<path d="' + arcPath(cx, cy, r, -Math.PI / 2 + 0.04, Math.PI / 4 - 0.04) + '" fill="none" stroke="var(--ok)" stroke-width="6"/>';
        g += '<path d="' + arcPath(cx, cy, r, Math.PI / 2 + 0.04, 5 * Math.PI / 4 - 0.04) + '" fill="none" stroke="var(--ok)" stroke-width="6"/>';
        [-Math.PI / 2, Math.PI / 4, Math.PI / 2, 5 * Math.PI / 4].forEach(function (a) {
          g += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy - r * Math.sin(a)).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.2"/>';
        });
        info = [
          'Es. 3 · cos x(sin x − cos x) < 0',
          'Fattori con segni opposti',
          'Confini esclusi: π/2+kπ, π/4+kπ',
          'Periodo ridotto: kπ'
        ];
        note = '<span>Forma compatta (periodo $\\pi$): $(-\\tfrac{\\pi}{2}+k\\pi,\\; \\tfrac{\\pi}{4}+k\\pi)$, $k\\in\\mathbb{Z}$.</span><span class="chip ok">periodo π</span>';
      }

      // Side summary card inside SVG
      g += '<rect x="470" y="54" width="356" height="150" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.3"/>';
      g += '<text class="mono-t" x="494" y="84" font-size="12" font-weight="700" style="fill:var(--accent)">' + info[0] + '</text>';
      g += '<line x1="494" y1="96" x2="802" y2="96" stroke="var(--border)" stroke-width="1"/>';
      g += '<text class="mono-t" x="494" y="122" font-size="10.8">' + info[1] + '</text>';
      g += '<text class="mono-t muted-t" x="494" y="148" font-size="10.5">' + info[2] + '</text>';
      g += '<text class="mono-t" x="494" y="176" font-size="10.5" font-weight="700" style="fill:var(--ok)">' + info[3] + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = note;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-d]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-d'));
    });
    draw('ex1');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Tabella segni Es. 3
     ------------------------------------------------------------- */
  function initSignSvg() {
    var svgEl = document.getElementById('sign-svg');
    if (!svgEl) return;
    var xs = [165, 335, 505, 675, 845];
    var hdr = ['−π/2', 'π/4', 'π/2', '5π/4', '3π/2'];
    var g = '';
    hdr.forEach(function (h, i) {
      g += '<text class="mono-t" x="' + xs[i] + '" y="22" text-anchor="middle" font-size="11" font-weight="700">' + h + '</text>';
      g += '<line x1="' + xs[i] + '" y1="30" x2="' + xs[i] + '" y2="132" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="3 3"/>';
    });
    [34, 66, 98, 132].forEach(function (y) {
      g += '<line x1="20" y1="' + y + '" x2="845" y2="' + y + '" stroke="var(--border)" stroke-width="1"/>';
    });
    g += '<text class="mono-t" x="28" y="54" font-size="11" font-weight="700">cos x</text>';
    g += '<text class="mono-t" x="28" y="86" font-size="11" font-weight="700">sin x−cos x</text>';
    g += '<text class="mono-t" x="28" y="119" font-size="11" font-weight="700">Prodotto</text>';

    var r1 = ['+', '+', '−', '−'];
    var r2 = ['−', '+', '+', '−'];
    var r3 = ['−', '+', '−', '+'];
    [r1, r2, r3].forEach(function (row, ri) {
      var y = 55 + ri * 32;
      row.forEach(function (s, i) {
        var xc = (xs[i] + xs[i + 1]) / 2;
        var isHit = ri === 2 && s === '−';
        if (isHit) {
          g += '<rect x="' + (xs[i] + 6) + '" y="' + (y - 16) + '" width="' + (xs[i + 1] - xs[i] - 12) + '" height="22" rx="4" fill="var(--ok)" opacity="0.18"/>';
        }
        g += '<text class="mono-t" x="' + xc + '" y="' + y + '" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:' + (isHit ? 'var(--ok)' : (s === '+' ? 'var(--accent)' : 'var(--risk)')) + '">' + s + '</text>';
      });
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Confronto Es. 5 (√ → 3/2) vs Es. 7 (∛ → 0)
     ------------------------------------------------------------- */
  function initRadSvg() {
    var svgEl = document.getElementById('rad-svg');
    if (!svgEl) return;
    var W = 880, H = 182;
    var padL = 62, padR = 64, padT = 34, padB = 32;
    var xMin = 2, xMax = 60, yMin = -0.1, yMax = 1.9;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
    };
    var g = '';
    g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="10.8" style="fill:var(--accent)">√(4x²+3x)−√(4x²−3x) → 3/2</text>';
    g += '<line x1="' + (padL + 278) + '" y1="16" x2="' + (padL + 300) + '" y2="16" stroke="var(--ok)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (padL + 306) + '" y="20" font-size="10.8" style="fill:var(--ok)">∛(4x²+3x)−∛(4x²−3x) → 0</text>';

    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
    g += '<line x1="' + padL + '" y1="' + yM(1.5).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1.5).toFixed(1) + '" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 3"/>';
    var pSq = [], pCb = [];
    for (var i = 0; i <= 120; i++) {
      var x = xMin + ((xMax - xMin) * i) / 120;
      pSq.push(xM(x).toFixed(1) + ',' + yM(Math.sqrt(4 * x * x + 3 * x) - Math.sqrt(4 * x * x - 3 * x)).toFixed(1));
      pCb.push(xM(x).toFixed(1) + ',' + yM(Math.cbrt(4 * x * x + 3 * x) - Math.cbrt(4 * x * x - 3 * x)).toFixed(1));
    }
    g += '<polyline points="' + pSq.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<polyline points="' + pCb.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (W - padR + 8) + '" y="' + (yM(1.5) + 4).toFixed(1) + '" font-size="10" font-weight="700" style="fill:var(--accent)">3/2</text>';
    g += '<text class="mono-t" x="' + (W - padR + 8) + '" y="' + (yM(0) + 4).toFixed(1) + '" font-size="10" font-weight="700" style="fill:var(--ok)">0</text>';
    g += '<text class="mono-t muted-t" x="' + xM(2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="start" font-size="10">x=2</text>';
    g += '<text class="mono-t muted-t" x="' + xM(60).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end" font-size="10">x=60</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Casi per B(x)^x con x → +∞
     ------------------------------------------------------------- */
  function initExpSvg() {
    var svgEl = document.getElementById('exp-svg');
    if (!svgEl) return;
    var cards = [
      { t: 'B(x) → +∞', r: '→ +∞', s: 'es. Es. 9 (confronto 2ˣ)', c: 'var(--ok)' },
      { t: 'B(x) → c > 1', r: '→ +∞', s: 'base sopra 1', c: 'var(--ok)' },
      { t: 'B(x) → c ∈ [0,1)', r: '→ 0', s: 'es. ((2ˣ+1)/3ˣ)ˣ', c: 'var(--accent)' },
      { t: 'B(x) → 1', r: 'indet. 1^∞', s: 'usa exp(x log B)', c: 'var(--risk)' }
    ];
    var bw = 198, gap = 18, x0 = 17;
    var g = '';
    cards.forEach(function (cd, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="16" width="' + bw + '" height="90" rx="9" fill="var(--surface)" stroke="' + cd.c + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="42" text-anchor="middle" font-size="10.8" font-weight="700">' + cd.t + '</text>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="67" text-anchor="middle" font-size="12" font-weight="700" style="fill:' + cd.c + '">' + cd.r + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="90" text-anchor="middle" font-size="9.2">' + cd.s + '</text>';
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
        q: 'Qual è l\'insieme delle soluzioni di 2 sin² x − sin x − 1 < 0 su [−π/6, 7π/6]?',
        opts: [
          'L\'intero intervallo (−π/6, 7π/6).',
          '(−π/6, π/2) ∪ (π/2, 7π/6), escludendo anche π/2.',
          '[−π/6, 7π/6] con estremi inclusi.',
          'Solo il punto π/2.'
        ],
        answer: 1,
        why: 'La disequazione equivale a −1/2 < sin x < 1: poiché sin(π/2) = 1, il punto π/2 va escluso.'
      },
      {
        q: 'Perché in cos x(sin x − cos x) < 0 non conviene dividere subito per cos x?',
        opts: [
          'Perché cos x è sempre negativo.',
          'Perché cos x cambia segno (inversione del verso) e si annulla in π/2 + kπ.',
          'Perché il prodotto non ha periodo π.',
          'Perché sin x − cos x è sempre positivo.'
        ],
        answer: 1,
        why: 'È più sicuro studiare il segno dei due fattori e ottenere (−π/2 + kπ, π/4 + kπ).'
      },
      {
        q: 'Quali sono le soluzioni reali di log(cos(x² − 1)) ≥ 0?',
        opts: [
          'Un intervallo attorno a 0.',
          'x = ±√(1 + 2kπ) per ogni intero k ≥ 0 (punti isolati).',
          'x = ±√(1 + 2kπ) per ogni k ∈ ℤ.',
          'Nessuna soluzione reale.'
        ],
        answer: 1,
        why: 'log t ≥ 0 ⇔ t ≥ 1, e cos y ≤ 1 forza cos(x²−1) = 1, cioè x² = 1 + 2kπ ≥ 0 (quindi k ≥ 0).'
      },
      {
        q: 'Quanto valgono i limiti per x → +∞ di √(4x²+3x) − √(4x²−3x) e ∛(4x²+3x) − ∛(4x²−3x)?',
        opts: ['Entrambi 0.', 'Entrambi 3/2.', '3/2 e 0 rispettivamente.', '0 e 3/2 rispettivamente.'],
        answer: 2,
        why: 'Con le radici quadrate il denominatore razionalizzato è ~x (limite 3/2); con le cubiche è ~x^(4/3) (limite 0).'
      },
      {
        q: 'Quanto vale lim (x → +∞) di (4ˣ − 3^(x+1)) / (4^(x+2) + 2^(x+8)) ?',
        opts: ['0', '1/16', '1/4', '1'],
        answer: 1,
        why: 'Raccogliendo 4ˣ: (1 − 3(3/4)ˣ) / (16 + 256(1/2)ˣ) → 1/16.'
      },
      {
        q: 'Perché lim (x → +∞) di ((5ˣ + 53)/(3ˣ + 4^(x+3)))ˣ non è una forma 1^∞?',
        opts: [
          'Perché l\'esponente tende a 0.',
          'Perché la base tende a +∞ (come (1/64)·(5/4)ˣ), quindi la potenza diverge a +∞.',
          'Perché la base tende a 0.',
          'Perché il denominatore si annulla.'
        ],
        answer: 1,
        why: 'Definitivamente la base supera 2, quindi B(x)ˣ > 2ˣ → +∞.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCircHero();
    initSignSvg();
    initRadSvg();
    initExpSvg();
    initQuiz();
  });
})();
