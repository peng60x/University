/* Unità 06.3 — Differenziabilità, continuità, derivate laterali, estremi e teorema di Fermat */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Galleria di funzioni continue non derivabili in 0
     ------------------------------------------------------------- */
  function initNonDiff() {
    var chips = document.getElementById('nd-chips');
    var svgEl = document.getElementById('nd-svg');
    var verdictEl = document.getElementById('nd-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 236;
      var padL = 62, padR = 54, padT = 30, padB = 34;
      var g = '';

      if (k === 'abs') {
        var xM = function (x) { return padL + ((x + 2) / 4) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y + 0.3) / 2.5) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
        g += '<polyline points="' + xM(-2).toFixed(1) + ',' + yM(2).toFixed(1) + ' ' + xM(0).toFixed(1) + ',' + yM(0).toFixed(1) + ' ' + xM(2).toFixed(1) + ',' + yM(2).toFixed(1) + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + xM(-1.2).toFixed(1) + '" y="' + (yM(1.2) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--risk)">f\'₋(0) = −1</text>';
        g += '<text class="mono-t halo" x="' + xM(1.2).toFixed(1) + '" y="' + (yM(1.2) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--ok)">f\'₊(0) = +1</text>';
        verdictEl.innerHTML = '<span>$L_- = -1 \\ne L_+ = +1$ (entrambi finiti): <strong>punto angoloso</strong>.</span><span class="chip warn">Non derivabile</span>';
      } else if (k === 'sqrt') {
        var xMs = function (x) { return padL + (x / 4) * (W - padL - padR); };
        var yMs = function (y) { return H - padB - (y / 2.3) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yMs(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMs(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMs(0).toFixed(1) + '" y1="' + padT + '" x2="' + xMs(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="5 3"/>';
        var ps = [];
        for (var i = 0; i <= 100; i++) {
          var xs = (4 * i) / 100;
          ps.push(xMs(xs).toFixed(1) + ',' + yMs(Math.sqrt(xs)).toFixed(1));
        }
        g += '<polyline points="' + ps.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xMs(0).toFixed(1) + '" cy="' + yMs(0).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (padL + 14) + '" y="' + (padT + 16) + '" font-size="10.5" style="fill:var(--risk)">semitangente verticale x = 0 (L₊ = +∞)</text>';
        verdictEl.innerHTML = '<span>Definita per $x \\ge 0$; limite destro del rapporto incrementale $= +\\infty$.</span><span class="chip risk">Bordo verticale</span>';
      } else if (k === 'cbrt') {
        var xMc = function (x) { return padL + ((x + 3) / 6) * (W - padL - padR); };
        var yMc = function (y) { return H / 2 + 2 - (y / 1.8) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yMc(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMc(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMc(0).toFixed(1) + '" y1="' + padT + '" x2="' + xMc(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="5 3"/>';
        var pc = [];
        for (var j = 0; j <= 120; j++) {
          var xc = -3 + (6 * j) / 120;
          var yc = xc < 0 ? -Math.pow(-xc, 1 / 3) : Math.pow(xc, 1 / 3);
          pc.push(xMc(xc).toFixed(1) + ',' + yMc(yc).toFixed(1));
        }
        g += '<polyline points="' + pc.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xMc(0).toFixed(1) + '" cy="' + yMc(0).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (xMc(0) + 12).toFixed(1) + '" y="' + (padT + 16) + '" font-size="10.5" style="fill:var(--risk)">L₋ = +∞, L₊ = +∞</text>';
        verdictEl.innerHTML = '<span>Punto interno con entrambi i limiti laterali $= +\\infty$: <strong>tangente verticale</strong>.</span><span class="chip risk">Tang. verticale</span>';
      } else if (k === 'cusp') {
        var xMu = function (x) { return padL + ((x + 2.5) / 5) * (W - padL - padR); };
        var yMu = function (y) { return H - padB - ((y + 0.2) / 2.2) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yMu(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMu(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMu(0).toFixed(1) + '" y1="' + padT + '" x2="' + xMu(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="5 3"/>';
        var pu = [];
        for (var q = 0; q <= 120; q++) {
          var xu = -2.5 + (5 * q) / 120;
          pu.push(xMu(xu).toFixed(1) + ',' + yMu(Math.pow(Math.abs(xu), 2 / 3)).toFixed(1));
        }
        g += '<polyline points="' + pu.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xMu(0).toFixed(1) + '" cy="' + yMu(0).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (xMu(0) - 12).toFixed(1) + '" y="' + (padT + 16) + '" text-anchor="end" font-size="10.5" style="fill:var(--risk)">L₋ = −∞</text>';
        g += '<text class="mono-t halo" x="' + (xMu(0) + 12).toFixed(1) + '" y="' + (padT + 16) + '" font-size="10.5" style="fill:var(--ok)">L₊ = +∞</text>';
        verdictEl.innerHTML = '<span>Infiniti di segno opposto ($L_- = -\\infty$, $L_+ = +\\infty$): <strong>cuspide</strong>.</span><span class="chip risk">Cuspide</span>';
      } else {
        var xMo = function (x) { return padL + ((x + 0.5) / 1.0) * (W - padL - padR); };
        var yMo = function (y) { return H / 2 + 2 - (y / 0.55) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yMo(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMo(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMo(-0.5).toFixed(1) + '" y1="' + yMo(-0.5).toFixed(1) + '" x2="' + xMo(0.5).toFixed(1) + '" y2="' + yMo(0.5).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="4 3"/>';
        g += '<line x1="' + xMo(-0.5).toFixed(1) + '" y1="' + yMo(0.5).toFixed(1) + '" x2="' + xMo(0.5).toFixed(1) + '" y2="' + yMo(-0.5).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="4 3"/>';
        var po = [];
        for (var m = 0; m <= 240; m++) {
          var xo = -0.48 + (0.96 * m) / 240;
          var yo = Math.abs(xo) < 0.008 ? 0 : xo * Math.sin(1 / xo);
          po.push(xMo(xo).toFixed(1) + ',' + yMo(yo).toFixed(1));
        }
        g += '<polyline points="' + po.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        g += '<circle cx="' + xMo(0).toFixed(1) + '" cy="' + yMo(0).toFixed(1) + '" r="4.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';
        verdictEl.innerHTML = '<span>Continua ($|w(x)| \\le |x|$), ma $w(h)/h = \\sin(1/h)$ oscilla senza limite.</span><span class="chip warn">Oscillante</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nd]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-nd'));
    });
    draw('abs');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Fermat: 5 casi a confronto
     ------------------------------------------------------------- */
  function initFermatCases() {
    var chips = document.getElementById('fm-chips');
    var svgEl = document.getElementById('fm-svg');
    var verdictEl = document.getElementById('fm-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 226;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var g = '';

      if (k === 'lin') {
        var xM = function (x) { return padL + ((x + 0.1) / 1.2) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y + 0.1) / 1.2) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(1).toFixed(1) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.7"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="5" fill="var(--risk)"/>';
        g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="5" fill="var(--ok)"/>';
        g += '<text class="mono-t halo" x="' + (xM(0) + 12).toFixed(1) + '" y="' + (yM(0) - 10).toFixed(1) + '" font-size="10.5" style="fill:var(--risk)">min (bordo): f\'₊(0) = 1</text>';
        g += '<text class="mono-t halo" x="' + (xM(1) - 12).toFixed(1) + '" y="' + (yM(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--ok)">max (bordo): f\'₋(1) = 1</text>';
        verdictEl.innerHTML = '<span>I punti $0$ e $1$ non sono interni: Fermat non si applica.</span><span class="chip warn">Bordo</span>';
      } else {
        var xM2 = function (x) { return padL + ((x + 1.6) / 3.2) * (W - padL - padR); };
        var yM2 = function (y) { return H / 2 + 2 - (y / 2.8) * (H / 2 - padT); };
        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM2(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

        var fn, lbl, chip, cls;
        if (k === 'cub') {
          fn = function (x) { return x * x * x * 0.7; };
          lbl = '$f\'(0) = 0$, ma $x^3$ cambia segno: <strong>né max né min</strong>.';
          chip = 'Stazionario, no estremo'; cls = 'warn';
          g += '<line x1="' + xM2(-0.9).toFixed(1) + '" y1="' + yM2(0).toFixed(1) + '" x2="' + xM2(0.9).toFixed(1) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>';
        } else if (k === 'abs') {
          fn = function (x) { return Math.abs(x) * 1.4; };
          lbl = 'Minimo globale in $0$, ma non derivabile ($f\'_\\pm(0) = \\pm 1$).';
          chip = 'Non derivabile'; cls = 'risk';
        } else if (k === 'sq') {
          fn = function (x) { return x * x; };
          lbl = '$f\'(0) = 0$ e $x^2 \\ge 0$: <strong>minimo globale</strong>.';
          chip = 'Minimo'; cls = 'ok';
          g += '<line x1="' + xM2(-0.9).toFixed(1) + '" y1="' + yM2(0).toFixed(1) + '" x2="' + xM2(0.9).toFixed(1) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
        } else {
          fn = function (x) { return -x * x; };
          lbl = '$f\'(0) = 0$ e $-x^2 \\le 0$: <strong>massimo globale</strong>.';
          chip = 'Massimo'; cls = 'ok';
          g += '<line x1="' + xM2(-0.9).toFixed(1) + '" y1="' + yM2(0).toFixed(1) + '" x2="' + xM2(0.9).toFixed(1) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>';
        }

        var pts = [];
        for (var i = 0; i <= 120; i++) {
          var x = -1.6 + (3.2 * i) / 120;
          var y = fn(x);
          if (y >= -2.7 && y <= 2.7) pts.push(xM2(x).toFixed(1) + ',' + yM2(y).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM2(0).toFixed(1) + '" cy="' + yM2(0).toFixed(1) + '" r="5" fill="var(--' + cls + ')" stroke="var(--surface)" stroke-width="1.5"/>';
        verdictEl.innerHTML = '<span>' + lbl + '</span><span class="chip ' + cls + '">' + chip + '</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-f'));
    });
    draw('cub');
  }

  /* -------------------------------------------------------------
     Fig. 3 — x³ - 3x² + 1 su [-1, 1] (con x = 2 escluso)
     ------------------------------------------------------------- */
  function initOptPlot() {
    var svgEl = document.getElementById('opt-svg');
    if (!svgEl) return;

    var W = 880, H = 232;
    var padL = 62, padR = 54, padT = 30, padB = 34;
    var xMin = -1.2, xMax = 2.4, yMin = -3.6, yMax = 1.8;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

    var fn = function (x) { return x * x * x - 3 * x * x + 1; };
    var g = '';

    // Highlight valid domain [-1, 1]
    g += '<rect x="' + xM(-1).toFixed(1) + '" y="' + padT + '" width="' + (xM(1) - xM(-1)).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.08"/>';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    var pIn = [], pOut = [];
    for (var i = 0; i <= 140; i++) {
      var x = -1 + (3.3 * i) / 140;
      var y = fn(x);
      if (y < yMin || y > yMax) continue;
      if (x <= 1.0) pIn.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      if (x >= 1.0) pOut.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
    }
    g += '<polyline points="' + pOut.join(' ') + '" fill="none" stroke="var(--text-dim)" stroke-width="1.8" stroke-dasharray="5 4"/>';
    g += '<polyline points="' + pIn.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8"/>';

    // Candidates & excluded point 2
    g += '<circle cx="' + xM(-1).toFixed(1) + '" cy="' + yM(-3).toFixed(1) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + yM(-1).toFixed(1) + '" r="4.8" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + yM(-3).toFixed(1) + '" r="4.8" fill="var(--surface)" stroke="var(--text-dim)" stroke-width="2"/>';

    g += '<text class="mono-t halo" x="' + (xM(-1) + 10).toFixed(1) + '" y="' + (yM(-3) + 4).toFixed(1) + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">min (−1, −3)</text>';
    g += '<text class="mono-t halo" x="' + xM(0).toFixed(1) + '" y="' + (yM(1) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">max (0, 1)</text>';
    g += '<text class="mono-t halo" x="' + (xM(1) + 10).toFixed(1) + '" y="' + (yM(-1) + 4).toFixed(1) + '" font-size="10" style="fill:var(--accent)">(1, −1)</text>';
    g += '<text class="mono-t halo" x="' + xM(2).toFixed(1) + '" y="' + (yM(-3) + 20).toFixed(1) + '" text-anchor="middle" font-size="10" style="fill:var(--text-dim)">x = 2 ∉ [−1, 1]</text>';

    [-1, 0, 1, 2].forEach(function (v) {
      g += '<text class="mono-t muted-t" x="' + xM(v).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + v + '</text>';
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
        q: 'Quale implicazione tra derivabilità e continuità in x₀ è sempre vera?',
        opts: ['Continua ⇒ derivabile.', 'Derivabile ⇒ continua.', 'Non derivabile ⇒ discontinua.'],
        answer: 1,
        why: 'La derivabilità implica la continuità (e quindi discontinua ⇒ non derivabile). Il viceversa è falso (es. |x| in 0).'
      },
      {
        q: 'Come si classifica il punto x₀ = 0 per la funzione f(x) = |x|^(2/3)?',
        opts: ['Punto angoloso (L₋ = −1, L₊ = 1)', 'Cuspide (L₋ = −∞, L₊ = +∞)', 'Tangente verticale (L₋ = +∞, L₊ = +∞)'],
        answer: 1,
        why: 'Per h → 0⁺ il rapporto tende a +∞, per h → 0⁻ tende a −∞: è una cuspide.'
      },
      {
        q: 'In un punto di minimo locale interno in cui f è derivabile, che cosa afferma il teorema di Fermat?',
        opts: ['f(x₀) = 0', 'f\'(x₀) = 0', 'f\'(x₀) > 0'],
        answer: 1,
        why: 'Da f\'₊(x₀) ≥ 0 e f\'₋(x₀) ≤ 0 con f\'₊ = f\'₋ segue necessariamente f\'(x₀) = 0.'
      },
      {
        q: 'Perché f(x) = x³ in x₀ = 0 dimostra che il viceversa di Fermat è falso?',
        opts: ['Perché non è continua in 0.', 'Perché f\'(0) = 0 ma 0 non è né massimo né minimo locale.', 'Perché non è derivabile in 0.'],
        answer: 1,
        why: 'Per x < 0 si ha x³ < 0 e per x > 0 si ha x³ > 0, quindi 0 non è un estremo nonostante f\'(0) = 0.'
      },
      {
        q: 'Per trovare max e min globali di f(x) = x³ − 3x² + 1 su [−1, 1], quali punti candidati vanno valutati?',
        opts: ['Solo x = 0 e x = 2.', 'x = −1, x = 0 e x = 1 (x = 2 è fuori dal dominio).', 'Solo x = 0.'],
        answer: 1,
        why: 'Vanno controllati gli estremi −1 e 1 e i punti stazionari interni (solo 0). I risultati sono max = 1 e min = −3.'
      },
      {
        q: 'Per quali parametri a, b la funzione g(x) = x² + 2x (x < 1), ax + b (x ≥ 1) è derivabile in x₀ = 1?',
        opts: ['a = 4, b = −1', 'a = 2, b = 1', 'a = 3, b = 0'],
        answer: 0,
        why: 'Continuità dà a + b = 3; uguaglianza delle derivate laterali dà a = g\'₋(1) = 4, quindi b = −1.'
      }
    ]);
  }

  initNonDiff();
  initFermatCases();
  initOptPlot();
  initQuiz();
})();
