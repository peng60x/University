/* Unità 05.4 — Algoritmo di bisezione, dimostrazione di Bolzano e convergenza */
(function () {
  'use strict';

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Precompute bisection steps for f(x) = x² - 2 on [1, 2]
     ------------------------------------------------------------- */
  function buildSteps(maxN) {
    var steps = [];
    var a = 1, b = 2;
    for (var n = 0; n <= maxN; n++) {
      var c = (a + b) / 2;
      var fc = c * c - 2;
      steps.push({ n: n, a: a, b: b, c: c, fc: fc, len: b - a });
      if (fc > 0) b = c;
      else a = c;
    }
    return steps;
  }

  /* -------------------------------------------------------------
     Fig. 1 — Simulatore di bisezione
     ------------------------------------------------------------- */
  function initBisectionHero() {
    var chips = document.getElementById('bis-chips');
    var svgEl = document.getElementById('bis-svg');
    var elInt = document.getElementById('bs-int');
    var elMid = document.getElementById('bs-mid');
    var elFc = document.getElementById('bs-fc');
    var elLen = document.getElementById('bs-len');
    if (!chips || !svgEl) return;

    var steps = buildSteps(5);

    function draw(idx) {
      var st = steps[idx];
      if (elInt) elInt.textContent = '[' + fmtIt(st.a, 4) + '; ' + fmtIt(st.b, 4) + ']';
      if (elMid) elMid.textContent = fmtIt(st.c, 5);
      if (elFc) elFc.textContent = (st.fc >= 0 ? '+' : '−') + fmtIt(Math.abs(st.fc), 4) + (st.fc > 0 ? ' (>0)' : ' (<0)');
      if (elLen) elLen.textContent = '1/' + Math.pow(2, st.n) + ' ≈ ' + fmtIt(st.len, 4);

      var W = 880, H = 242;
      var padL = 62, padR = 54, padT = 30, padB = 34;
      var xMin = 0.9, xMax = 2.1, yMin = -1.35, yMax = 2.35;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      // Active interval highlight
      g += '<rect x="' + xM(st.a).toFixed(1) + '" y="' + padT + '" width="' + Math.max(2, xM(st.b) - xM(st.a)).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.13"/>';
      g += '<line x1="' + xM(st.a).toFixed(1) + '" y1="' + padT + '" x2="' + xM(st.a).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      g += '<line x1="' + xM(st.b).toFixed(1) + '" y1="' + padT + '" x2="' + xM(st.b).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="4 3"/>';

      // Axes & exact root √2
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(Math.SQRT2).toFixed(1) + '" y1="' + padT + '" x2="' + xM(Math.SQRT2).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="2 3"/>';

      // Curve x² - 2
      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var x = xMin + ((xMax - xMin) * i) / 100;
        pts.push(xM(x).toFixed(1) + ',' + yM(x * x - 2).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Midpoint vertical marker & dot
      var mcCol = st.fc > 0 ? 'var(--ok)' : 'var(--risk)';
      g += '<line x1="' + xM(st.c).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(st.c).toFixed(1) + '" y2="' + yM(st.fc).toFixed(1) + '" stroke="' + mcCol + '" stroke-width="1.6"/>';
      g += '<circle cx="' + xM(st.c).toFixed(1) + '" cy="' + yM(st.fc).toFixed(1) + '" r="5" fill="' + mcCol + '" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + xM(Math.SQRT2).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="4.2" fill="var(--text)" stroke="var(--surface)" stroke-width="1.3"/>';

      g += '<text class="mono-t" x="' + padL + '" y="16" font-size="10.5" font-weight="600" style="fill:var(--accent)">f(x) = x² − 2 · mantieni ' + (st.fc > 0 ? 'metà SINISTRA [aₙ, cₙ]' : 'metà DESTRA [cₙ, bₙ]') + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">1</text>';
      g += '<text class="mono-t halo" x="' + xM(Math.SQRT2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--text)">√2</text>';
      g += '<text class="mono-t muted-t" x="' + xM(2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">2</text>';

      svgEl.innerHTML = g;
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseInt(b.getAttribute('data-n'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Fig. 2 — Intervalli inscatolati I₀..I₄
     ------------------------------------------------------------- */
  function initNestedSvg() {
    var svgEl = document.getElementById('nest-svg');
    if (!svgEl) return;

    var steps = buildSteps(4);
    var W = 880, H = 176;
    var padL = 78, padR = 54;
    var xM = function (x) { return padL + (x - 1) * (W - padL - padR); };
    var g = '';

    // Vertical √2 reference line
    g += '<line x1="' + xM(Math.SQRT2).toFixed(1) + '" y1="14" x2="' + xM(Math.SQRT2).toFixed(1) + '" y2="' + (H - 22) + '" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="4 3"/>';
    g += '<text class="mono-t" x="' + xM(Math.SQRT2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">c = √2</text>';

    steps.forEach(function (st, idx) {
      var y = 26 + idx * 28;
      var col = idx === 4 ? 'var(--ok)' : 'var(--accent)';
      g += '<text class="mono-t muted-t" x="18" y="' + (y + 5) + '" font-size="11" font-weight="600">I' + idx + '</text>';
      g += '<line x1="' + xM(1).toFixed(1) + '" y1="' + y + '" x2="' + xM(2).toFixed(1) + '" y2="' + y + '" stroke="var(--border)" stroke-width="1"/>';
      g += '<rect x="' + xM(st.a).toFixed(1) + '" y="' + (y - 7) + '" width="' + Math.max(4, xM(st.b) - xM(st.a)).toFixed(1) + '" height="14" rx="4" fill="' + col + '" opacity="' + (0.28 + idx * 0.14).toFixed(2) + '" stroke="' + col + '" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t" x="' + (W - padR + 8) + '" y="' + (y + 4) + '" font-size="9.5">1/' + Math.pow(2, idx) + '</text>';
    });

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Calcolatore tolleranza ε (b - a = 1)
     ------------------------------------------------------------- */
  function initTolCalc() {
    var chips = document.getElementById('tol-chips');
    var elN = document.getElementById('tol-n');
    var elLen = document.getElementById('tol-len');
    var elMid = document.getElementById('tol-mid');
    var elPow = document.getElementById('tol-pow');
    if (!chips || !elN) return;

    function update(eps) {
      var n = Math.max(0, Math.ceil(Math.log(1 / eps) / Math.LN2));
      var p = Math.pow(2, n);
      elN.textContent = n + ' passi';
      elLen.textContent = '1/' + p + ' ≈ ' + fmtIt(1 / p, 6);
      elMid.textContent = '≤ ' + fmtIt(1 / (2 * p), 6);
      elPow.textContent = String(p);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-e]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      update(parseFloat(b.getAttribute('data-e')));
    });
    update(0.001);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Nell\'algoritmo di bisezione con f(aₙ) < 0 < f(bₙ), se risulta f(cₙ) > 0 quale intervallo si conserva?',
        opts: ['[cₙ, bₙ]', '[aₙ, cₙ]', 'Si termina sempre l\'algoritmo.'],
        answer: 1,
        why: 'Con f(aₙ) < 0 e f(cₙ) > 0, il cambio di segno resta nella metà sinistra [aₙ, cₙ].'
      },
      {
        q: 'Qual è la lunghezza dell\'intervallo Iₙ dopo n dimezzamenti partendo da [a, b]?',
        opts: ['(b − a) / n', '(b − a) / 2ⁿ', '(b − a) / 2ⁿ⁺¹'],
        answer: 1,
        why: 'Ogni iterazione dimezza la lunghezza, quindi Lₙ = (b − a) / 2ⁿ.'
      },
      {
        q: 'Quale teorema garantisce che aₙ → c e bₙ → c, sapendo che aₙ ≤ c ≤ bₙ e bₙ − aₙ → 0?',
        opts: ['Teorema di Weierstrass', 'Teorema del confronto (dei carabinieri)', 'Regola di de l\'Hôpital'],
        answer: 1,
        why: 'Da c − (bₙ − aₙ) ≤ aₙ ≤ c e bₙ − aₙ → 0, per il teorema del confronto aₙ → c (e analogamente bₙ → c).'
      },
      {
        q: 'Nella dimostrazione di Bolzano, quale risultato esclude sia f(c) > 0 sia f(c) < 0?',
        opts: ['Il teorema di permanenza del segno applicato in c.', 'Il limite fondamentale del seno.', 'La suriettività del logaritmo.'],
        answer: 0,
        why: 'Se f(c) > 0, per permanenza del segno f(aₙ) > 0 definitivamente, assurdo perché f(aₙ) < 0 sempre (e analogo per f(c) < 0).'
      },
      {
        q: 'Con b − a = 1, quanti dimezzamenti bastano per garantire una lunghezza Lₙ ≤ 0,001?',
        opts: ['5', '10 (2¹⁰ = 1024)', '100'],
        answer: 1,
        why: '2⁹ = 512 (< 1000) non basta, mentre 2¹⁰ = 1024 > 1000 dà L₁₀ ≈ 0,000977 ≤ 0,001.'
      },
      {
        q: 'Qual è la maggiorazione dell\'errore usando il punto medio cₙ di Iₙ come approssimazione di c?',
        opts: ['|cₙ − c| ≤ (b − a) / 2ⁿ', '|cₙ − c| ≤ (b − a) / 2ⁿ⁺¹', '|cₙ − c| = 0 sempre'],
        answer: 1,
        why: 'La distanza dal punto medio a qualunque punto di Iₙ è al massimo metà lunghezza: Lₙ/2 = (b − a)/2ⁿ⁺¹.'
      }
    ]);
  }

  initBisectionHero();
  initNestedSvg();
  initTolCalc();
  initQuiz();
})();
