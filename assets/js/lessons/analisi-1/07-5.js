/* Unità 07.5 — Teorema di de l'Hôpital e dimostrazione della formula di Taylor */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Gerarchia degli infiniti (p. 23)
     ------------------------------------------------------------- */
  function initHierHero() {
    var chips = document.getElementById('hier-chips');
    var svgEl = document.getElementById('hier-svg');
    var verdictEl = document.getElementById('hier-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var curves = [
      { name: 'eˣ', col: 'var(--risk)', f: function (x) { return Math.exp(x); } },
      { name: 'x²', col: 'var(--ok)', f: function (x) { return x * x; } },
      { name: 'x', col: 'var(--accent)', f: function (x) { return x; } },
      { name: 'x^(1/2)', col: '#7c6a9c', f: function (x) { return Math.sqrt(x); } },
      { name: 'log x', col: 'var(--text-dim)', f: function (x) { return Math.log(x); } }
    ];

    function draw(mode) {
      var W = 880, H = 236;
      var padL = 56, padR = 64, padT = 36, padB = 34;
      var xMin = 0.5, xMax = mode === 'lin' ? 6.0 : 12.0;
      var yMin = mode === 'lin' ? -0.5 : -0.5;
      var yMax = mode === 'lin' ? 40 : 12.5;
      var mapY = function (v) { return mode === 'lin' ? v : Math.log(Math.max(0.2, v)); };

      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (v) {
        var ym = mapY(v);
        var yc = Math.max(yMin, Math.min(yMax, ym));
        return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      curves.forEach(function (c, i) {
        var lx = padL + i * 112;
        g += '<line x1="' + lx + '" y1="16" x2="' + (lx + 20) + '" y2="16" stroke="' + c.col + '" stroke-width="2.5"/>';
        g += '<text class="mono-t" x="' + (lx + 26) + '" y="20" font-size="10.5" font-weight="600" style="fill:' + c.col + '">' + c.name + '</text>';
      });

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(mode === 'lin' ? 0 : 1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(mode === 'lin' ? 0 : 1).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      curves.forEach(function (c) {
        var pts = [];
        var lastX = xMin, lastY = yMin;
        for (var i = 0; i <= 140; i++) {
          var x = xMin + ((xMax - xMin) * i) / 140;
          var ym = mapY(c.f(x));
          if (ym >= yMin && ym <= yMax) {
            pts.push(xM(x).toFixed(1) + ',' + yM(c.f(x)).toFixed(1));
            lastX = x; lastY = ym;
          }
        }
        if (pts.length > 1) {
          g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + c.col + '" stroke-width="2.4"/>';
          var ly = H - padB - ((lastY - yMin) / (yMax - yMin)) * (H - padT - padB);
          var dy = 4;
          if (mode === 'lin' && c.name === 'x') dy = 1;
          if (mode === 'lin' && c.name === 'x^(1/2)') dy = 4;
          if (mode === 'lin' && c.name === 'log x') dy = 15;
          g += '<text class="mono-t halo" x="' + (xM(lastX) + 6).toFixed(1) + '" y="' + (ly + dy).toFixed(1) + '" font-size="9.5" font-weight="700" style="fill:' + c.col + '">' + c.name + '</text>';
        }
      });

      g += '<text class="mono-t muted-t" x="' + xM(xMin).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="start" font-size="10">x = ' + xMin + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(xMax).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end" font-size="10">x = ' + xMax + (mode === 'log' ? ' (asse y: log f(x))' : '') + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = mode === 'lin'
        ? '<span>In scala lineare $e^x$ esce subito in verticale mentre $\\log x$ resta quasi piatto.</span><span class="chip ok">eˣ domina</span>'
        : '<span>In scala logaritmica $e^x$ diventa una retta ($y=x$), mentre $\\log x$ scende sotto tutte le potenze.</span><span class="chip accent">∀α &gt; 0</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-h]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-h'));
    });
    draw('lin');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Controesempi iv e v (p. 24)
     ------------------------------------------------------------- */
  function initCeSvg() {
    var svgEl = document.getElementById('ce-svg');
    if (!svgEl) return;

    var g = '';
    // Panel 1: (x + sin x)/(x + 1) vs 1 + cos x
    var x0 = 18, pw = 412, y0 = 14, ph = 174;
    var pL = 36, pR = 24, pT = 38, pB = 28;
    var xm1 = function (x) { return x0 + pL + ((x - 1) / 29) * (pw - pL - pR); };
    var ym1 = function (y) { return y0 + ph - pB - (y / 2.2) * (ph - pT - pB); };

    g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
    g += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="11.5" font-weight="700">Es. iv · (x+sin x)/(x+1) vs 1+cos x</text>';
    g += '<line x1="' + (x0 + pL) + '" y1="' + ym1(1).toFixed(1) + '" x2="' + (x0 + pw - pR) + '" y2="' + ym1(1).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 3"/>';
    var pA = [], pB1 = [];
    for (var i = 0; i <= 140; i++) {
      var x = 1 + (29 * i) / 140;
      pA.push(xm1(x).toFixed(1) + ',' + ym1((x + Math.sin(x)) / (x + 1)).toFixed(1));
      pB1.push(xm1(x).toFixed(1) + ',' + ym1(1 + Math.cos(x)).toFixed(1));
    }
    g += '<polyline points="' + pB1.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="1.5" opacity="0.65"/>';
    g += '<polyline points="' + pA.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (x0 + pw - pR) + '" y="' + (ym1(1) - 6).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" style="fill:var(--ok)">lim = 1</text>';
    g += '<text class="mono-t muted-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + ph - 10) + '" text-anchor="middle" font-size="9.5">f\'/g\' = 1+cos x oscilla tra 0 e 2</text>';

    // Panel 2: 1/x as x -> 0+
    var x2 = 450;
    var xm2 = function (x) { return x2 + pL + ((x - (-1.6)) / 3.2) * (pw - pL - pR); };
    var ym2 = function (y) {
      var yc = Math.max(-5, Math.min(5, y));
      return y0 + ph - pB - ((yc + 5) / 10) * (ph - pT - pB);
    };
    g += '<rect x="' + x2 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
    g += '<text class="mono-t" x="' + (x2 + pw / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="11.5" font-weight="700">Es. v · 1/x per x → 0⁺ e 0⁻</text>';
    g += '<line x1="' + (x2 + pL) + '" y1="' + ym2(0).toFixed(1) + '" x2="' + (x2 + pw - pR) + '" y2="' + ym2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1"/>';
    g += '<line x1="' + xm2(0).toFixed(1) + '" y1="' + (y0 + pT) + '" x2="' + xm2(0).toFixed(1) + '" y2="' + (y0 + ph - pB) + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="3 3"/>';
    var lBr = [], rBr = [];
    for (var j = 0; j <= 50; j++) {
      var xl = -1.6 + (1.4 * j) / 50;
      var yl = 1 / xl;
      if (yl >= -5 && yl <= 5) lBr.push(xm2(xl).toFixed(1) + ',' + ym2(yl).toFixed(1));
      var xr = 0.2 + (1.4 * j) / 50;
      var yr = 1 / xr;
      if (yr >= -5 && yr <= 5) rBr.push(xm2(xr).toFixed(1) + ',' + ym2(yr).toFixed(1));
    }
    g += '<polyline points="' + lBr.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.3"/>';
    g += '<polyline points="' + rBr.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (xm2(0.42)).toFixed(1) + '" y="' + (y0 + pT + 14) + '" font-size="10" font-weight="700" style="fill:var(--ok)">0⁺ → +∞</text>';
    g += '<text class="mono-t" x="' + (xm2(-0.42)).toFixed(1) + '" y="' + (y0 + ph - pB - 8) + '" text-anchor="end" font-size="10" font-weight="700" style="fill:var(--risk)">0⁻ → −∞</text>';
    g += '<text class="mono-t muted-t" x="' + (x2 + pw / 2) + '" y="' + (y0 + ph - 10) + '" text-anchor="middle" font-size="9.5">Non indeterminata: Hôpital dà 0 (falso!)</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — arctan x → π/2 dal basso come π/2 − 1/x
     ------------------------------------------------------------- */
  function initAtanSvg() {
    var svgEl = document.getElementById('atan-svg');
    if (!svgEl) return;
    var W = 880, H = 182;
    var padL = 62, padR = 54, padT = 34, padB = 32;
    var xMin = 0.8, xMax = 14, yMin = 0.4, yMax = 1.75;
    var halfPi = Math.PI / 2;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
    };
    var g = '';
    g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" style="fill:var(--accent)">arctan x</text>';
    g += '<line x1="' + (padL + 112) + '" y1="16" x2="' + (padL + 134) + '" y2="16" stroke="var(--risk)" stroke-width="1.9" stroke-dasharray="5 3"/>';
    g += '<text class="mono-t" x="' + (padL + 140) + '" y="20" font-size="11" style="fill:var(--risk)">π/2 − 1/x</text>';
    g += '<line x1="' + (padL + 236) + '" y1="16" x2="' + (padL + 258) + '" y2="16" stroke="var(--ok)" stroke-width="1.7" stroke-dasharray="4 3"/>';
    g += '<text class="mono-t" x="' + (padL + 264) + '" y="20" font-size="11" style="fill:var(--ok)">π/2 ≈ 1.571</text>';

    g += '<line x1="' + padL + '" y1="' + yM(halfPi).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(halfPi).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="6 3"/>';
    var p1 = [], p2 = [];
    for (var i = 0; i <= 100; i++) {
      var x = xMin + ((xMax - xMin) * i) / 100;
      p1.push(xM(x).toFixed(1) + ',' + yM(Math.atan(x)).toFixed(1));
      var ya = halfPi - 1 / x;
      if (ya >= yMin && ya <= yMax) p2.push(xM(x).toFixed(1) + ',' + yM(ya).toFixed(1));
    }
    g += '<polyline points="' + p2.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
    g += '<polyline points="' + p1.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x=1</text>';
    g += '<text class="mono-t muted-t" x="' + xM(7).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x=7</text>';
    g += '<text class="mono-t muted-t" x="' + xM(14).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end" font-size="10">x=14</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Catena a ritroso dimostrazione Taylor (p. 26)
     ------------------------------------------------------------- */
  function initProofSvg() {
    var svgEl = document.getElementById('proof-svg');
    if (!svgEl) return;
    var nodes = [
      { t: 'def. derivata', s: 'Qₙ₋₁(x) → R⁽ⁿ⁾(x₀)/n! = 0', c: 'var(--ok)' },
      { t: 'Hôpital (1)', s: 'Qₙ₋₂(x) → 0', c: 'var(--accent)' },
      { t: '…', s: 'n − 1 passi H', c: 'var(--border-bright)' },
      { t: 'Tesi', s: 'Q₀ = R(x)/(x−x₀)ⁿ → 0', c: 'var(--ok)' }
    ];
    var bw = 186, gap = 28, x0 = 26;
    var g = '';
    nodes.forEach(function (nd, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="24" width="' + bw + '" height="78" rx="9" fill="var(--surface)" stroke="' + nd.c + '" stroke-width="1.7"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="53" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + (i === 2 ? 'var(--text-dim)' : nd.c) + '">' + nd.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="76" text-anchor="middle" font-size="9.8">' + nd.s + '</text>';
      if (i < 3) {
        g += '<line x1="' + (x + bw + 3) + '" y1="63" x2="' + (x + bw + gap - 4) + '" y2="63" stroke="var(--accent)" stroke-width="1.9" marker-end="url(#ah-accent)"/>';
      }
    });
    g += '<text class="mono-t muted-t" x="440" y="121" text-anchor="middle" font-size="9.5">si dimostra da sinistra a destra: nessuna ipotesi di continuità su f⁽ⁿ⁾!</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale affermazione sul teorema di de l\'Hôpital è corretta?',
        opts: [
          'Richiede che f\'(x) ≠ 0 vicino a x₀.',
          'Richiede g(x) ≠ 0 e g\'(x) ≠ 0 nell\'intorno bucato, forma 0/0 o ∞/∞, ed esistenza di lim f\'/g\'.',
          'Si calcola derivando il quoziente (f/g)\'.',
          'Funziona per qualsiasi frazione, anche non indeterminata.'
        ],
        answer: 1,
        why: 'La condizione di non annullamento riguarda g e g\', non f\'. Si derivano f e g separatamente.'
      },
      {
        q: 'Cosa succede applicando de l\'Hôpital a lim (x → +∞) di (x + sin x)/(x + 1)?',
        opts: [
          'Il limite originale non esiste perché 1 + cos x oscilla.',
          'Il limite originale vale 0.',
          'Il teorema è inapplicabile perché 1 + cos x non ha limite; raccogliendo x si ottiene 1.',
          'Il limite originale vale +∞.'
        ],
        answer: 2,
        why: 'De l\'Hôpital è un\'implicazione in un solo verso: se lim f\'/g\' non esiste, non si può concludere nulla.'
      },
      {
        q: 'Perché non si può applicare de l\'Hôpital a lim (x → 0⁺) di 1/x ?',
        opts: [
          'Perché 1/x non è derivabile per x > 0.',
          'Perché non è una forma 0/0 né ∞/∞ (è 1/0⁺ → +∞).',
          'Perché la derivata del denominatore è 0.',
          'Perché il limite bilaterale vale 0.'
        ],
        answer: 1,
        why: 'Applicare Hôpital illegalmente darebbe 0/1 = 0, risultato completamente falso.'
      },
      {
        q: 'Qual è l\'ordine asintotico corretto per x → +∞ (con α > 0)?',
        opts: [
          'eˣ ≪ xᵅ ≪ log x',
          'xᵅ ≪ log x ≪ eˣ',
          'log x ≪ xᵅ ≪ eˣ',
          'log x ≪ eˣ ≪ xᵅ'
        ],
        answer: 2,
        why: 'log x / xᵅ → 0 e eˣ / xᵅ → +∞ per ogni α > 0.'
      },
      {
        q: 'Quanto vale lim (x → +∞) di x · (arctan x − π/2) ?',
        opts: ['0', '−1', '1', '−π/2'],
        answer: 1,
        why: 'Riscrivendo come (arctan x − π/2)/(1/x), de l\'Hôpital dà −x²/(1+x²) → −1.'
      },
      {
        q: 'Perché nella dimostrazione di Taylor con resto di Peano ci si ferma a n − 1 derivazioni?',
        opts: [
          'Perché il resto diventa zero dopo n − 1 passi.',
          'Perché non si suppone la continuità di f⁽ⁿ⁾ in x₀: l\'ultimo passo usa la definizione di derivata R⁽ⁿ⁾(x₀) = 0.',
          'Perché il teorema vale solo per n = 2.',
          'Perché la derivata n-esima del polinomio non esiste.'
        ],
        answer: 1,
        why: 'L\'esistenza di R⁽ⁿ⁾(x₀) = 0 non implica lim R⁽ⁿ⁾(x) = 0 (es. x⁴ sin(1/x)); serve la definizione di derivata.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHierHero();
    initCeSvg();
    initAtanSvg();
    initProofSvg();
    initQuiz();
  });
})();
