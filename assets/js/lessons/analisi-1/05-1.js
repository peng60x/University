/* Unità 05.1 — Funzioni continue, intorni e permanenza del segno */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Teorema di permanenza del segno
     ------------------------------------------------------------- */
  function initPerm() {
    var chips = document.getElementById('perm-chips');
    var svgEl = document.getElementById('perm-svg');
    var verdictEl = document.getElementById('perm-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var W = 880, H = 242;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var xMin = -2.2, xMax = 2.2, yMin = -3.2, yMax = 3.2;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      // Axis y = 0
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.4"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      if (mode === 'pos' || mode === 'neg') {
        var f = function (x) { return 2.2 * Math.sin(1.2 * x); };
        var x0 = mode === 'pos' ? 0.9 : -0.9;
        var y0 = f(x0);
        var eps = Math.abs(y0) / 2;
        var dx = 0.42;
        var col = mode === 'pos' ? 'var(--ok)' : 'var(--risk)';

        var yTop = yM(y0 + eps), yBot = yM(y0 - eps);
        var xL = xM(x0 - dx), xR = xM(x0 + dx);

        g += '<rect x="' + padL + '" y="' + yTop.toFixed(1) + '" width="' + (W - padL - padR) + '" height="' + (yBot - yTop).toFixed(1) + '" fill="' + col + '" opacity="0.11"/>';
        g += '<rect x="' + xL.toFixed(1) + '" y="' + padT + '" width="' + (xR - xL).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.11"/>';
        g += '<line x1="' + xL.toFixed(1) + '" y1="' + padT + '" x2="' + xL.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        g += '<line x1="' + xR.toFixed(1) + '" y1="' + padT + '" x2="' + xR.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3"/>';

        var pts = [];
        for (var i = 0; i <= 120; i++) {
          var x = xMin + ((xMax - xMin) * i) / 120;
          pts.push(xM(x).toFixed(1) + ',' + yM(f(x)).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--text)" stroke-width="2.4"/>';
        g += '<circle cx="' + xM(x0).toFixed(1) + '" cy="' + yM(y0).toFixed(1) + '" r="5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';

        g += '<text class="mono-t halo" x="' + (xL + xR) / 2 + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--accent)">J = [x₀−δ, x₀+δ]</text>';
        g += '<text class="mono-t halo" x="' + (mode === 'pos' ? (padL + 10) : (W - padR - 10)) + '" y="' + ((yTop + yBot) / 2 + 4).toFixed(1) + '" text-anchor="' + (mode === 'pos' ? 'start' : 'end') + '" font-size="10.5" font-weight="700" style="fill:' + col + '">' + (mode === 'pos' ? 'f(x) ≥ ½f(x₀) > 0' : 'f(x) ≤ ½f(x₀) < 0') + '</text>';
        g += '<text class="mono-t halo" x="' + xM(x0).toFixed(1) + '" y="' + (yM(y0) + (mode === 'pos' ? -12 : 18)).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:' + col + '">(x₀, f(x₀))</text>';

        verdictEl.innerHTML = mode === 'pos'
          ? '<span>Caso positivo: $\\varepsilon = f(x_0)/2 &gt; 0$ impedisce alla curva di toccare $y = 0$ su $J$.</span><span class="chip ok">f(x) &gt; 0 su J</span>'
          : '<span>Caso negativo: $\\varepsilon = |f(x_0)|/2 &gt; 0$ mantiene la curva sotto $y = 0$ su $J$.</span><span class="chip risk">f(x) &lt; 0 su J</span>';
      } else if (mode === 'zero') {
        g += '<line x1="' + xM(-2).toFixed(1) + '" y1="' + yM(-2).toFixed(1) + '" x2="' + xM(2).toFixed(1) + '" y2="' + yM(2).toFixed(1) + '" stroke="var(--text)" stroke-width="2.4"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="5" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (xM(0) + 12).toFixed(1) + '" y="' + (yM(0) - 10).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--warn)">f(0) = 0: cambia segno!</text>';
        g += '<text class="mono-t halo" x="' + xM(-1.2).toFixed(1) + '" y="' + (yM(-1.2) + 22).toFixed(1) + '" font-size="10.5" style="fill:var(--risk)">f(x) &lt; 0</text>';
        g += '<text class="mono-t halo" x="' + xM(1.1).toFixed(1) + '" y="' + (yM(1.1) - 14).toFixed(1) + '" font-size="10.5" style="fill:var(--ok)">f(x) &gt; 0</text>';
        verdictEl.innerHTML = '<span>Per $f(x) = x$ si ha $f(0) = 0$: nessun intorno ha segno strettamente costante.</span><span class="chip warn">Non applicabile</span>';
      } else {
        var pm = [];
        for (var j = 0; j <= 100; j++) {
          var xm = -1.7 + (3.4 * j) / 100;
          pm.push(xM(xm).toFixed(1) + ',' + yM(xm * xm).toFixed(1));
        }
        g += '<polyline points="' + pm.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.5"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(0).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.2"/>';
        g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(-2).toFixed(1) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (xM(0) + 12).toFixed(1) + '" y="' + (yM(-2) + 4).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">m(0) = −2 &lt; 0</text>';
        g += '<text class="mono-t halo" x="' + (padL + 12) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">m(x) = x² &gt; 0 (x ≠ 0)</text>';
        verdictEl.innerHTML = '<span>Manca la continuità in $0$: $m(0) &lt; 0$ ma per ogni $x \\ne 0$ vale $m(x) &gt; 0$.</span><span class="chip risk">Non applicabile</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-p'));
    });
    draw('pos');
  }

  /* -------------------------------------------------------------
     Fig. 2 — I cinque esempi di continuità e discontinuità
     ------------------------------------------------------------- */
  function initExamples5() {
    var chips = document.getElementById('ex5-chips');
    var svgEl = document.getElementById('ex5-svg');
    var verdictEl = document.getElementById('ex5-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 236;
      var padL = 62, padR = 54, padT = 26, padB = 34;
      var g = '';

      if (k === 'g' || k === 'f') {
        var xM = function (x) { return padL + (x / 4) * (W - padL - padR); };
        var yM = function (y) { return H - padB - (y / 4) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0.2).toFixed(1) + '" y1="' + yM(0.2).toFixed(1) + '" x2="' + xM(3.8).toFixed(1) + '" y2="' + yM(3.8).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<text class="mono-t muted-t" x="' + xM(2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">2</text>';
        if (k === 'g') {
          g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + yM(2).toFixed(1) + '" r="4.8" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
          g += '<text class="mono-t halo" x="' + (xM(2) + 10).toFixed(1) + '" y="' + (yM(2) + 14).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">lim = g(x₀) = x₀</text>';
          verdictEl.innerHTML = '<span>$g(x) = x$ su $\\mathbb{R}$: $\\lim_{x\\to x_0} g(x) = x_0 = g(x_0)$ per ogni $x_0$.</span><span class="chip ok">Continua su ℝ</span>';
        } else {
          g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + yM(2).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
          g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + (padT + 10) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
          g += '<text class="mono-t halo" x="' + (xM(2) + 12).toFixed(1) + '" y="' + (padT + 14) + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">(2, 31) fuori scala</text>';
          g += '<text class="mono-t halo" x="' + (xM(2) + 12).toFixed(1) + '" y="' + (yM(2) + 14).toFixed(1) + '" font-size="10.5" style="fill:var(--accent)">foro (2, 2): lim = 2</text>';
          verdictEl.innerHTML = '<span>$\\lim_{x\\to 2} f(x) = 2 \\ne f(2) = 31$. Continua per $x_0 \\ne 2$.</span><span class="chip risk">Discontinua in 2</span>';
        }
      } else if (k === 'h' || k === 'l') {
        var xMh = function (x) { return padL + ((x + 3) / 6) * (W - padL - padR); };
        var yMh = function (y) { return H - padB - ((y + 5) / 10) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yMh(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMh(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMh(0).toFixed(1) + '" y1="' + padT + '" x2="' + xMh(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 4"/>';
        var pL = [], pR = [];
        for (var i = 0; i <= 100; i++) {
          var xl = -3 + (2.78 * i) / 100, xr = 0.22 + (2.78 * i) / 100;
          pL.push(xMh(xl).toFixed(1) + ',' + yMh(1 / xl).toFixed(1));
          pR.push(xMh(xr).toFixed(1) + ',' + yMh(1 / xr).toFixed(1));
        }
        g += '<polyline points="' + pL.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        g += '<polyline points="' + pR.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        if (k === 'h') {
          g += '<text class="mono-t halo" x="' + (xMh(0) + 12).toFixed(1) + '" y="' + (padT + 14) + '" font-size="10.5" style="fill:var(--text-dim)">x = 0 escluso dal dominio</text>';
          verdictEl.innerHTML = '<span>$h(x) = 1/x$ su $\\mathbb{R}\\setminus\\{0\\}$: $0 \\notin A$, quindi è continua su tutto il suo dominio!</span><span class="chip ok">Continua su ℝ\\{0}</span>';
        } else {
          g += '<circle cx="' + xMh(0).toFixed(1) + '" cy="' + (padT + 14) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
          g += '<text class="mono-t halo" x="' + (xMh(0) + 12).toFixed(1) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">ℓ(0) = 5</text>';
          verdictEl.innerHTML = '<span>$0 \\in \\mathbb{R}$, ma $\\lim_{x\\to 0^-} = -\\infty \\ne \\lim_{x\\to 0^+} = +\\infty$: limite inesistente.</span><span class="chip risk">Discontinua in 0</span>';
        }
      } else {
        var xMm = function (x) { return padL + ((x + 2) / 4) * (W - padL - padR); };
        var yMm = function (y) { return H - padB - ((y + 2.6) / 6.2) * (H - padT - padB); };
        g += '<line x1="' + padL + '" y1="' + yMm(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMm(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xMm(0).toFixed(1) + '" y1="' + padT + '" x2="' + xMm(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
        var pm = [];
        for (var j = 0; j <= 100; j++) {
          var xm = -1.8 + (3.6 * j) / 100;
          pm.push(xMm(xm).toFixed(1) + ',' + yMm(xm * xm).toFixed(1));
        }
        g += '<polyline points="' + pm.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
        g += '<circle cx="' + xMm(0).toFixed(1) + '" cy="' + yMm(0).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
        g += '<circle cx="' + xMm(0).toFixed(1) + '" cy="' + yMm(-2).toFixed(1) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t halo" x="' + (xMm(0) + 12).toFixed(1) + '" y="' + (yMm(0) + 14).toFixed(1) + '" font-size="10.5" style="fill:var(--accent)">foro (0, 0): lim = 0</text>';
        g += '<text class="mono-t halo" x="' + (xMm(0) + 12).toFixed(1) + '" y="' + (yMm(-2) + 4).toFixed(1) + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">m(0) = −2</text>';
        verdictEl.innerHTML = '<span>$\\lim_{x\\to 0} m(x) = 0 \\ne m(0) = -2$. Ridefinendo $m(0) = 0$ si elimina la discontinuità.</span><span class="chip risk">Discontinua in 0</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-e]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-e'));
    });
    draw('g');
  }

  /* -------------------------------------------------------------
     Fig. 4 — Intorni sulla retta reale
     ------------------------------------------------------------- */
  function initNbh() {
    var chips = document.getElementById('nbh-chips');
    var svgEl = document.getElementById('nbh-svg');
    var verdictEl = document.getElementById('nbh-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(pt) {
      var W = 880, H = 132;
      var padL = 56, padR = 56, yL = 74;
      var g = '';

      if (pt === 'inf') {
        var xM = function (x) { return padL + (x / 10) * (W - padL - padR); };
        g += '<line x1="' + padL + '" y1="' + yL + '" x2="' + (W - padR + 14) + '" y2="' + yL + '" stroke="var(--border-bright)" stroke-width="2" marker-end="url(#ah-main)"/>';
        g += '<line x1="' + xM(5).toFixed(1) + '" y1="' + yL + '" x2="' + (W - padR + 8) + '" y2="' + yL + '" stroke="var(--ok)" stroke-width="6" opacity="0.65"/>';
        g += '<circle cx="' + xM(5).toFixed(1) + '" cy="' + yL + '" r="5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.4"/>';
        g += '<text class="mono-t" x="' + xM(5).toFixed(1) + '" y="' + (yL + 24) + '" text-anchor="middle" font-size="11">M = 5</text>';
        g += '<text class="mono-t" x="' + xM(7.5).toFixed(1) + '" y="' + (yL - 18) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ok)">(5, +∞) ⊆ J</text>';
        verdictEl.innerHTML = '<span>Contiene un\'intera semiretta finale $(M, +\\infty)$.</span><span class="chip ok">Intorno di +∞</span>';
      } else {
        var xR = function (x) { return padL + ((x + 0.5) / 5.2) * (W - padL - padR); };
        g += '<line x1="' + padL + '" y1="' + yL + '" x2="' + (W - padR + 12) + '" y2="' + yL + '" stroke="var(--border-bright)" stroke-width="2" marker-end="url(#ah-main)"/>';
        // J = (0, 2) U [3, 4]
        g += '<line x1="' + xR(0).toFixed(1) + '" y1="' + yL + '" x2="' + xR(2).toFixed(1) + '" y2="' + yL + '" stroke="var(--accent)" stroke-width="6" opacity="0.55"/>';
        g += '<line x1="' + xR(3).toFixed(1) + '" y1="' + yL + '" x2="' + xR(4).toFixed(1) + '" y2="' + yL + '" stroke="var(--accent)" stroke-width="6" opacity="0.55"/>';
        g += '<circle cx="' + xR(0).toFixed(1) + '" cy="' + yL + '" r="4.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>';
        g += '<circle cx="' + xR(2).toFixed(1) + '" cy="' + yL + '" r="4.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>';
        g += '<circle cx="' + xR(3).toFixed(1) + '" cy="' + yL + '" r="4.5" fill="var(--accent)"/>';
        g += '<circle cx="' + xR(4).toFixed(1) + '" cy="' + yL + '" r="4.5" fill="var(--accent)"/>';
        [0, 1, 2, 3, 4].forEach(function (v) {
          g += '<text class="mono-t muted-t" x="' + xR(v).toFixed(1) + '" y="' + (yL + 26) + '" text-anchor="middle" font-size="11">' + v + '</text>';
        });
        if (pt === '1') {
          g += '<rect x="' + xR(0.5).toFixed(1) + '" y="' + (yL - 22) + '" width="' + (xR(1.5) - xR(0.5)).toFixed(1) + '" height="44" rx="6" fill="var(--ok)" opacity="0.18" stroke="var(--ok)" stroke-width="1.5"/>';
          g += '<text class="mono-t" x="' + xR(1).toFixed(1) + '" y="' + (yL - 30) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ok)">(1/2, 3/2) ⊆ (0, 2) ⊆ J</text>';
          verdictEl.innerHTML = '<span>Con $\\delta = 1/2$, l\'intero intervallo aperto $(1/2, 3/2)$ è contenuto in $J$.</span><span class="chip ok">È intorno di 1</span>';
        } else {
          g += '<rect x="' + xR(2.55).toFixed(1) + '" y="' + (yL - 22) + '" width="' + (xR(3.45) - xR(2.55)).toFixed(1) + '" height="44" rx="6" fill="var(--risk)" opacity="0.15" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="4 3"/>';
          g += '<text class="mono-t" x="' + xR(3).toFixed(1) + '" y="' + (yL - 30) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--risk)">parte sinistra fuori da J!</text>';
          verdictEl.innerHTML = '<span>$3 \\in J$, ma per ogni $\\delta &gt; 0$ l\'intervallo $(3-\\delta, 3+\\delta)$ interseca $(2, 3) \\not\\subseteq J$.</span><span class="chip risk">Non è intorno di 3</span>';
        }
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pt]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-pt'));
    });
    draw('1');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Come si verifica la continuità di h(x) = 1/x sul suo dominio ℝ\\{0}?',
        opts: ['È discontinua perché ha un asintoto verticale in x = 0.', 'È continua su ℝ\\{0} perché 0 non appartiene al dominio e per ogni x₀ ≠ 0 vale lim 1/x = 1/x₀.', 'È continua solo per x > 0.'],
        answer: 1,
        why: 'La continuità va verificata soltanto nei punti del dominio: 0 non appartiene a ℝ\\{0}.'
      },
      {
        q: 'Per f(x) = x (x ≠ 2) e f(2) = 31, quale affermazione è corretta?',
        opts: ['f è continua in x = 2 perché il limite esiste finito.', 'f è discontinua in x = 2 perché lim f(x) = 2 ≠ f(2) = 31.', 'f non è definita in x = 2.'],
        answer: 1,
        why: 'Il limite e il valore effettivo esistono entrambi ma non coincidono (2 ≠ 31).'
      },
      {
        q: 'Quale ipotesi aggiuntiva garantisce che g ∘ f sia continua su A, date f : A → ℝ e g : B → ℝ continue?',
        opts: ['f(A) ⊆ B', 'B ⊆ A', 'f(x) ≠ 0 per ogni x ∈ A'],
        answer: 0,
        why: 'Tutti i valori assunti da f devono appartenere al dominio B di g perché la composizione sia definita.'
      },
      {
        q: 'Dato J = (0, 2) ∪ [3, 4], per quale punto J è un intorno?',
        opts: ['x₀ = 3', 'x₀ = 1', 'x₀ = 2'],
        answer: 1,
        why: 'Per x₀ = 1, scegliendo δ = 1/2 si ha (1/2, 3/2) ⊆ J. In 3 manca il lato sinistro in (2, 3).'
      },
      {
        q: 'Nella dimostrazione del teorema di permanenza del segno, quale valore di ε si sceglie?',
        opts: ['ε = 1', 'ε = |f(x₀)| / 2', 'ε = 2|f(x₀)|'],
        answer: 1,
        why: 'Con ε = |f(x₀)|/2, tutti i valori f(x) su J restano compresi tra metà e tre mezzi di f(x₀), dunque con lo stesso segno.'
      },
      {
        q: 'Perché il teorema di permanenza del segno non vale per m(x) = x² (x ≠ 0), m(0) = −2 in x₀ = 0?',
        opts: ['Perché m(0) = 0.', 'Perché m non è continua in x₀ = 0.', 'Perché x² non è definita in 0.'],
        answer: 1,
        why: 'Anche se m(0) = −2 < 0, manca la continuità in 0 e in ogni intorno bucato vale m(x) = x² > 0.'
      }
    ]);
  }

  initPerm();
  initExamples5();
  initNbh();
  initQuiz();
})();
