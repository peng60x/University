/* Unità 08.1 — Integrale definito, somme di Riemann, area con segno e proprietà */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Somme di Riemann interattive su f(x) = x² in [0, 2]
     ------------------------------------------------------------- */
  function initRiemannHero() {
    var chips = document.getElementById('rie-chips');
    var slider = document.getElementById('rie-n');
    var nVal = document.getElementById('rie-n-val');
    var svgEl = document.getElementById('rie-svg');
    var verdictEl = document.getElementById('rie-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var state = { mode: 'right', N: 4 };
    var exact = 8 / 3;

    function draw() {
      var N = state.N;
      nVal.textContent = 'N = ' + N;
      var dx = 2 / N;
      var W = 880, H = 238;
      var padL = 56, padR = 54, padT = 36, padB = 34;
      var xMin = -0.1, xMax = 2.15, yMin = -0.1, yMax = 4.35;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(yMin, Math.min(yMax, y));
        return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = x²</text>';
      g += '<rect x="' + (padL + 116) + '" y="10" width="14" height="12" rx="2" fill="var(--ok)" opacity="0.28" stroke="var(--ok)" stroke-width="1"/>';
      g += '<text class="mono-t" x="' + (padL + 136) + '" y="20" font-size="11" style="fill:var(--ok)">rettangoli (Δx = ' + dx.toFixed(3) + ')</text>';

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border)" stroke-width="1"/>';

      var sum = 0;
      for (var j = 1; j <= N; j++) {
        var xl = (j - 1) * dx, xr = j * dx;
        var xi = state.mode === 'right' ? xr : (state.mode === 'left' ? xl : 0.5 * (xl + xr));
        var h = xi * xi;
        sum += h * dx;
        var rx = xM(xl), rw = xM(xr) - xM(xl);
        var ry = yM(h), rh = yM(0) - ry;
        g += '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + Math.max(0.8, rw).toFixed(1) + '" height="' + Math.max(0, rh).toFixed(1) + '" fill="var(--ok)" fill-opacity="0.22" stroke="var(--ok)" stroke-width="' + (N > 24 ? '0.6' : '1.1') + '"/>';
      }

      // Curve
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var x = (2.0 * i) / 120;
        pts.push(xM(x).toFixed(1) + ',' + yM(x * x).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Ticks
      [0, 0.5, 1, 1.5, 2].forEach(function (tk) {
        g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
      });
      svgEl.innerHTML = g;

      var diff = sum - exact;
      var sgn = diff >= 0 ? '+' : '−';
      var lbl = state.mode === 'right' ? 'S_N^{\\mathrm{des}}' : (state.mode === 'left' ? 'S_N^{\\mathrm{sin}}' : 'S_N^{\\mathrm{med}}');
      verdictEl.innerHTML =
        '<span>$' + lbl + ' = ' + sum.toFixed(4) + '$ · esatto $8/3 \\approx 2{,}6667$ (scarto $' + sgn + Math.abs(diff).toFixed(4) + '$).</span>' +
        '<span class="chip ' + (Math.abs(diff) < 0.12 ? 'ok' : (Math.abs(diff) < 0.45 ? 'accent' : 'risk')) + '">errore ' + Math.abs(diff).toFixed(3) + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-m]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state.mode = b.getAttribute('data-m');
      draw();
    });
    slider.addEventListener('input', function () {
      state.N = parseInt(slider.value, 10);
      draw();
    });
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Convergenza di S_N verso 8/3
     ------------------------------------------------------------- */
  function initConvSvg() {
    var svgEl = document.getElementById('conv-svg');
    if (!svgEl) return;
    var ptsData = [
      { n: 1, lbl: '1' }, { n: 2, lbl: '2' }, { n: 4, lbl: '4' },
      { n: 10, lbl: '10' }, { n: 25, lbl: '25' }, { n: 100, lbl: '100' }
    ];
    var W = 880, H = 176;
    var padL = 62, padR = 54, padT = 26, padB = 34;
    var exact = 8 / 3;
    var yMin = 2.4, yMax = 8.4;
    var xM = function (i) { return padL + (i / (ptsData.length - 1)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

    var g = '';
    g += '<line x1="' + padL + '" y1="' + yM(exact).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(exact).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.7" stroke-dasharray="6 3"/>';
    g += '<text class="mono-t" x="' + (padL + 6) + '" y="' + (yM(exact) + 14).toFixed(1) + '" font-size="10" font-weight="700" style="fill:var(--ok)">valore esatto: 8/3 ≈ 2.667</text>';

    var poly = [];
    ptsData.forEach(function (d, i) {
      var val = exact + 4 / d.n + 4 / (3 * d.n * d.n);
      poly.push(xM(i).toFixed(1) + ',' + yM(val).toFixed(1));
    });
    g += '<polyline points="' + poly.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';

    ptsData.forEach(function (d, i) {
      var val = exact + 4 / d.n + 4 / (3 * d.n * d.n);
      var cx = xM(i), cy = yM(val);
      g += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t halo" x="' + cx.toFixed(1) + '" y="' + (cy - 10).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--accent)">' + val.toFixed(2) + '</text>';
      g += '<text class="mono-t muted-t" x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">N=' + d.lbl + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Area con segno vs area geometrica
     ------------------------------------------------------------- */
  function initAreaFig() {
    var chips = document.getElementById('area-chips');
    var svgEl = document.getElementById('area-svg');
    var verdictEl = document.getElementById('area-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      lin: {
        a: -1, b: 1, z: 0, xMin: -1.2, xMax: 1.2, yMin: -1.2, yMax: 1.2,
        f: function (x) { return x; },
        ap: '1/2', am: '1/2', signed: '0', tot: '1'
      },
      shift: {
        a: 0, b: 3, z: 1, xMin: -0.2, xMax: 3.2, yMin: -1.2, yMax: 2.2,
        f: function (x) { return x - 1; },
        ap: '2', am: '1/2', signed: '3/2', tot: '5/2'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 202;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';
      // Negative triangle [a, z]
      var negPts = [
        xM(s.a).toFixed(1) + ',' + yM(0).toFixed(1),
        xM(s.a).toFixed(1) + ',' + yM(s.f(s.a)).toFixed(1),
        xM(s.z).toFixed(1) + ',' + yM(0).toFixed(1)
      ];
      g += '<polygon points="' + negPts.join(' ') + '" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="1.2"/>';

      // Positive triangle [z, b]
      var posPts = [
        xM(s.z).toFixed(1) + ',' + yM(0).toFixed(1),
        xM(s.b).toFixed(1) + ',' + yM(s.f(s.b)).toFixed(1),
        xM(s.b).toFixed(1) + ',' + yM(0).toFixed(1)
      ];
      g += '<polygon points="' + posPts.join(' ') + '" fill="var(--ok)" fill-opacity="0.24" stroke="var(--ok)" stroke-width="1.2"/>';

      // Axis y=0 and line
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(s.a).toFixed(1) + '" y1="' + yM(s.f(s.a)).toFixed(1) + '" x2="' + xM(s.b).toFixed(1) + '" y2="' + yM(s.f(s.b)).toFixed(1) + '" stroke="var(--text)" stroke-width="2.6"/>';

      g += '<text class="mono-t" x="' + xM((2 * s.a + s.z) / 3).toFixed(1) + '" y="' + yM(s.f(s.a) * 0.35).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--accent)">−A₋ = −' + s.am + '</text>';
      g += '<text class="mono-t" x="' + xM((s.z + 2 * s.b) / 3).toFixed(1) + '" y="' + yM(s.f(s.b) * 0.35).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--ok)">+A₊ = +' + s.ap + '</text>';

      [s.a, s.z, s.b].forEach(function (xv) {
        g += '<text class="mono-t muted-t" x="' + xM(xv).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + (xv < 0 ? '−' + (-xv) : xv) + '</text>';
      });

      svgEl.innerHTML = g;
      verdictEl.innerHTML =
        '<span>Integrale (con segno): $' + s.ap + ' - ' + s.am + ' = ' + s.signed + '$ · Area totale: $\\int|f| = ' + s.tot + '$.</span>' +
        '<span class="chip ok">∫ f = ' + s.signed + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-a'));
    });
    draw('lin');
  }

  /* -------------------------------------------------------------
     Fig. 4 — Orientamento estremi e additività non ordinata
     ------------------------------------------------------------- */
  function initOriSvg() {
    var svgEl = document.getElementById('ori-svg');
    if (!svgEl) return;
    var x0 = 140, x2 = 420, x5 = 740;
    var g = '';
    // Number line
    g += '<line x1="70" y1="80" x2="810" y2="80" stroke="var(--border-bright)" stroke-width="1.6"/>';
    [[x0, '0'], [x2, '2'], [x5, '5']].forEach(function (p) {
      g += '<circle cx="' + p[0] + '" cy="80" r="5" fill="var(--text)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t halo" x="' + p[0] + '" y="102" text-anchor="middle" font-size="12" font-weight="700">' + p[1] + '</text>';
    });
    // Forward arrow 0 -> 5 (above line)
    g += '<path d="M ' + x0 + ' 70 Q 440 16 ' + (x5 - 4) + ' 70" fill="none" stroke="var(--ok)" stroke-width="2.1" marker-end="url(#ah-ok)"/>';
    g += '<text class="mono-t halo" x="440" y="30" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ok)">∫₀⁵ 3 dx = +15</text>';
    // Backward arrow 5 -> 2 (below line)
    g += '<path d="M ' + x5 + ' 90 Q 580 132 ' + (x2 + 6) + ' 90" fill="none" stroke="var(--risk)" stroke-width="2.1" stroke-dasharray="5 3" marker-end="url(#ah-risk)"/>';
    g += '<text class="mono-t halo" x="580" y="131" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--risk)">∫₅² 3 dx = −9</text>';
    // Net highlight 0 -> 2
    g += '<line x1="' + x0 + '" y1="80" x2="' + x2 + '" y2="80" stroke="var(--accent)" stroke-width="4.5"/>';
    g += '<text class="mono-t" x="' + ((x0 + x2) / 2) + '" y="68" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--accent)">netto: +6</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Suddividendo [2, 6] in N = 8 parti uguali, quanto vale Δx e quanti punti xⱼ servono?',
        opts: [
          'Δx = 1/2 e 8 punti.',
          'Δx = 1/2 e 9 punti.',
          'Δx = 4/9 e 9 punti.',
          'Δx = 1 e 5 punti.'
        ],
        answer: 1,
        why: 'Δx = (b−a)/N = 4/8 = 1/2; per N sottointervalli servono N + 1 = 9 punti (x₀, …, x₈).'
      },
      {
        q: 'Per una funzione continua decrescente su [a, b], cosa è la somma di Riemann con gli estremi destri?',
        opts: [
          'Coincide con la somma superiore Uₙ.',
          'Coincide con la somma inferiore Lₙ.',
          'Coincide sempre con il valore esatto dell\'integrale.',
          'È sempre negativa.'
        ],
        answer: 1,
        why: 'Se f decresce, in ogni [xⱼ₋₁, xⱼ] il minimo è assunto nell\'estremo destro xⱼ.'
      },
      {
        q: 'Una funzione continua delimita area 9 sopra l\'asse x e area 4 sotto l\'asse x su [a, b] (a < b). Quanto valgono ∫ f e ∫ |f|?',
        opts: [
          '∫ f = 13 e ∫ |f| = 5',
          '∫ f = 5 e ∫ |f| = 13',
          '∫ f = −5 e ∫ |f| = 13',
          'Entrambi valgono 5'
        ],
        answer: 1,
        why: 'L\'integrale definito calcola l\'area con segno A₊ − A₋ = 5; l\'area geometrica totale è A₊ + A₋ = 13.'
      },
      {
        q: 'Quale controesempio mostra che ∫ f·g ≠ (∫ f)(∫ g) in generale?',
        opts: [
          'f(x) = g(x) = 1 su [0, 1].',
          'f(x) = g(x) = x su [0, 1], perché 1/3 ≠ 1/4.',
          'f(x) = 2 e g(x) = x su [0, 1].',
          'f(x) = 0 e g(x) = x su [0, 1].'
        ],
        answer: 1,
        why: '∫₀¹ x² dx = 1/3, mentre (∫₀¹ x dx)² = (1/2)² = 1/4.'
      },
      {
        q: 'Sapendo che f(x) ≤ g(x) su [a, b] con a < b, quale disuguaglianza vale scambiando gli estremi?',
        opts: [
          '∫ᵇₐ f(x) dx ≤ ∫ᵇₐ g(x) dx',
          '∫ᵇₐ f(x) dx ≥ ∫ᵇₐ g(x) dx',
          '∫ᵇₐ f(x) dx = ∫ᵇₐ g(x) dx',
          '∫ᵇₐ f(x) dx = 0'
        ],
        answer: 1,
        why: 'Invertendo gli estremi entrambi gli integrali cambiano segno, quindi il verso della disuguaglianza si inverte.'
      },
      {
        q: 'Perché aggiungiamo la costante +C nel calcolo dell\'integrale definito?',
        opts: [
          'Per correggere l\'errore dei rettangoli.',
          'Sempre, come regola generale.',
          'Non si aggiunge mai: un integrale definito con estremi fissi è un numero reale.',
          'Solo quando f(x) è negativa.'
        ],
        answer: 2,
        why: 'La costante +C riguarda solo le primitive e l\'integrale indefinito (Unità 08.2).'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initRiemannHero();
    initConvSvg();
    initAreaFig();
    initOriSvg();
    initQuiz();
  });
})();
