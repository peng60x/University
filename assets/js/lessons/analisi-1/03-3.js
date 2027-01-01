/* Unità 03.3 — Teorema del confronto, potenze con esponente variabile e numero di Eulero */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  function fmtTex(v, d) {
    return fmtIt(v, d).replace('−', '-').replace(',', '{,}');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Teorema dei carabinieri interattivo (L=2 e sin x / x)
     ------------------------------------------------------------- */
  function initSqueezeHero() {
    var chips = document.getElementById('sqz-chips');
    var slider = document.getElementById('sqz-eps');
    var epsValEl = document.getElementById('sqz-eps-val');
    var svgEl = document.getElementById('sqz-svg');
    var verdictEl = document.getElementById('sqz-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var mode = 'l2';

    function draw() {
      var eps = parseFloat(slider.value);
      epsValEl.textContent = fmtIt(eps, 2);

      var W = 880, H = 248;
      var xMin = 0, xMax = mode === 'l2' ? 18 : 22;
      var yMin = mode === 'l2' ? -0.1 : -1.25;
      var yMax = mode === 'l2' ? 4.2 : 1.25;
      var L = mode === 'l2' ? 2 : 0;

      var padL = 56, padR = 32, padT = 34, padB = 30;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var fFn = mode === 'l2'
        ? function (x) { return 2 - 2 / (x + 1); }
        : function (x) { return -1 / Math.max(0.85, x); };
      var hFn = mode === 'l2'
        ? function (x) { return 2 + 2 / (x + 1); }
        : function (x) { return 1 / Math.max(0.85, x); };
      var gFn = mode === 'l2'
        ? function (x) { return 2 + (2 * Math.sin(x)) / (x + 1); }
        : function (x) { return Math.sin(x) / Math.max(0.85, x); };

      // Threshold K where h(x) - L <= eps
      var K = mode === 'l2' ? Math.max(0, 2 / eps - 1) : 1 / eps;
      var Kclamped = Math.min(xMax, K);

      var g = '';

      // Tolerance band [L-eps, L+eps]
      var yTop = yM(Math.min(yMax, L + eps));
      var yBot = yM(Math.max(yMin, L - eps));
      g += '<rect x="' + xM(xMin) + '" y="' + yTop.toFixed(1) + '" width="' + (W - padL - padR) + '" height="' + (yBot - yTop).toFixed(1) + '" fill="var(--accent)" opacity="0.09"/>';

      // Shaded region x >= K where g is trapped
      if (K < xMax) {
        g += '<rect x="' + xM(Kclamped).toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + (xM(xMax) - xM(Kclamped)).toFixed(1) + '" height="' + (yBot - yTop).toFixed(1) + '" fill="var(--ok)" opacity="0.11"/>';
      }

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + (padT - 6) + '" x2="' + padL + '" y2="' + (H - padB + 4) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Dashed L line and band edges
      g += '<line x1="' + padL + '" y1="' + yM(L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(L).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.2" stroke-dasharray="5 4"/>';
      g += '<line x1="' + padL + '" y1="' + yTop.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yTop.toFixed(1) + '" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>';
      g += '<line x1="' + padL + '" y1="' + yBot.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yBot.toFixed(1) + '" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>';

      // Curves
      var startX = mode === 'l2' ? 0 : 0.85;
      var steps = 220;
      var ptsF = [], ptsH = [], ptsG = [];
      for (var i = 0; i <= steps; i++) {
        var xv = startX + ((xMax - startX) * i) / steps;
        ptsF.push(xM(xv).toFixed(1) + ',' + yM(fFn(xv)).toFixed(1));
        ptsH.push(xM(xv).toFixed(1) + ',' + yM(hFn(xv)).toFixed(1));
        ptsG.push(xM(xv).toFixed(1) + ',' + yM(gFn(xv)).toFixed(1));
      }
      g += '<polyline points="' + ptsF.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="6 4"/>';
      g += '<polyline points="' + ptsH.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 4"/>';
      g += '<polyline points="' + ptsG.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.4"/>';

      // Threshold vertical line K
      if (K > startX && K <= xMax) {
        var kx = xM(K);
        g += '<line x1="' + kx.toFixed(1) + '" y1="' + padT + '" x2="' + kx.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="4 3"/>';
        g += '<circle cx="' + kx.toFixed(1) + '" cy="' + yM(hFn(K)).toFixed(1) + '" r="4" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<circle cx="' + kx.toFixed(1) + '" cy="' + yM(fFn(K)).toFixed(1) + '" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.2"/>';
        g += '<text class="mono-t halo" x="' + kx.toFixed(1) + '" y="' + (H - padB + 16) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--ok)">K = ' + fmtIt(K, 1) + '</text>';
      }

      // Labels
      g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yM(L) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--text)">L=' + L + '</text>';
      g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yTop + 4).toFixed(1) + '" text-anchor="end" font-size="9.5" style="fill:var(--accent)">L+ε</text>';
      g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yBot + 4).toFixed(1) + '" text-anchor="end" font-size="9.5" style="fill:var(--accent)">L−ε</text>';

      // Clean top legend row so labels never collide with threshold line x = K
      var legY = 15;
      var hLbl = mode === 'l2' ? 'h(x) = 2 + 2/(x+1)' : 'h(x) = 1/x';
      var gLbl = mode === 'l2' ? 'g(x) = 2 + 2sin(x)/(x+1)' : 'g(x) = sin(x)/x';
      var fLbl = mode === 'l2' ? 'f(x) = 2 − 2/(x+1)' : 'f(x) = −1/x';
      g += '<line x1="68" y1="' + (legY - 3) + '" x2="90" y2="' + (legY - 3) + '" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="96" y="' + legY + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">' + hLbl + '</text>';
      g += '<line x1="304" y1="' + (legY - 3) + '" x2="326" y2="' + (legY - 3) + '" stroke="var(--risk)" stroke-width="2.4"/>';
      g += '<text class="mono-t" x="332" y="' + legY + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">' + gLbl + '</text>';
      g += '<line x1="594" y1="' + (legY - 3) + '" x2="616" y2="' + (legY - 3) + '" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="622" y="' + legY + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">' + fLbl + '</text>';

      g += '<text class="mono-t muted-t" x="' + (W - padR + 12) + '" y="' + (yM(0) + 4).toFixed(1) + '" font-size="10.5">x</text>';
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (padT + 2) + '" text-anchor="end" font-size="10">y</text>';

      svgEl.innerHTML = g;

      verdictEl.innerHTML = K <= xMax
        ? '<span>Per $x \\ge ' + fmtTex(K, 2) + '$: $L - \\varepsilon \\le f(x) \\le g(x) \\le h(x) \\le L + \\varepsilon$.</span>'
        : '<span>Soglia $K = ' + fmtTex(K, 2) + '$ oltre il grafico ($x_{\\max} = ' + xMax + '$).</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sqz]');
      if (!b) return;
      mode = b.getAttribute('data-sqz');
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw();
    });
    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Dimostrazione teorema del confronto (5 passi)
     ------------------------------------------------------------- */
  function initProofSteps() {
    var box = document.getElementById('pf-steps');
    var verdict = document.getElementById('pf-verdict');
    if (!box || !verdict) return;

    var steps = [
      { n: 'Passo 1', t: 'Fissa tolleranza ε > 0', d: 'Sia $\\varepsilon &gt; 0$ arbitrario: vogliamo provare che esiste $K &gt; 0$ con $L - \\varepsilon \\le g(x) \\le L + \\varepsilon$ per $x \\ge K$.' },
      { n: 'Passo 2', t: 'Limite di f(x) → L', d: 'Poiché $f(x) \\to L$, esiste $K_f &gt; 0$ tale che $x \\ge K_f \\implies L - \\varepsilon \\le f(x) \\le L + \\varepsilon$.' },
      { n: 'Passo 3', t: 'Limite di h(x) → L', d: 'Poiché $h(x) \\to L$, esiste $K_h &gt; 0$ tale che $x \\ge K_h \\implies L - \\varepsilon \\le h(x) \\le L + \\varepsilon$.' },
      { n: 'Passo 4', t: 'Soglia comune K', d: 'Poniamo $K := \\max\\{K_f, K_h\\}$ (includendo eventuale $K_0$ se $f \\le g \\le h$ vale da $K_0$ in poi): per $x \\ge K$ valgono entrambe le stime.' },
      { n: 'Passo 5', t: 'Catena dei carabinieri', d: 'Per $x \\ge K$: $L - \\varepsilon \\le f(x) \\le g(x) \\le h(x) \\le L + \\varepsilon \\implies \\lim_{x \\to +\\infty} g(x) = L$.' }
    ];

    box.innerHTML = steps.map(function (s, i) {
      return '<button type="button" class="pf-step' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '"><strong>' + s.n + '</strong>' + s.t + '</button>';
    }).join('');

    function select(i) {
      box.querySelectorAll('.pf-step').forEach(function (el, idx) {
        el.classList.toggle('is-active', idx === i);
      });
      verdict.innerHTML = '<span>' + steps[i].d + '</span><span class="chip accent">' + (i + 1) + ' / 5</span>';
      renderMath(verdict);
    }

    box.addEventListener('click', function (e) {
      var b = e.target.closest('.pf-step');
      if (!b) return;
      select(parseInt(b.getAttribute('data-i'), 10));
    });
    select(0);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Funzioni limitate / divergenti
     ------------------------------------------------------------- */
  function initDamp() {
    var chips = document.getElementById('damp-chips');
    var svgEl = document.getElementById('damp-svg');
    var verdictEl = document.getElementById('damp-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(kind) {
      var W = 880, H = 228;
      var padL = 56, padR = 32, padT = 22, padB = 30;
      var g = '';

      if (kind === 'alt') {
        var nMax = 10;
        var xM = function (n) { return padL + ((n - 1) / (nMax - 1)) * (W - padL - padR); };
        var yM = function (v) { return H - padB - ((v + 0.62) / 1.24) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 6) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var envP = [], envN = [];
        for (var k = 0; k <= 80; k++) {
          var t = 1 + (9 * k) / 80;
          envP.push(xM(t).toFixed(1) + ',' + yM(Math.pow(2, -t)).toFixed(1));
          envN.push(xM(t).toFixed(1) + ',' + yM(-Math.pow(2, -t)).toFixed(1));
        }
        g += '<polyline points="' + envP.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-dasharray="5 4"/>';
        g += '<polyline points="' + envN.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-dasharray="5 4"/>';

        for (var n = 1; n <= nMax; n++) {
          var v = Math.pow(-1, n) / Math.pow(2, n);
          var col = v > 0 ? 'var(--ok)' : 'var(--risk)';
          g += '<line x1="' + xM(n).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(n).toFixed(1) + '" y2="' + yM(v).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6" opacity="0.65"/>';
          g += '<circle cx="' + xM(n).toFixed(1) + '" cy="' + yM(v).toFixed(1) + '" r="4.6" fill="' + col + '" stroke="var(--surface)" stroke-width="1.2"/>';
          g += '<text class="mono-t muted-t" x="' + xM(n).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + n + '</text>';
        }
        g += '<text class="mono-t halo" x="' + xM(2.6).toFixed(1) + '" y="' + (yM(Math.pow(2, -2.6)) - 14).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">+1 / 2ⁿ</text>';
        g += '<text class="mono-t halo" x="' + xM(2.6).toFixed(1) + '" y="' + (yM(-Math.pow(2, -2.6)) + 26).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">−1 / 2ⁿ</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(0) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(0.5) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0,5</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(-0.5) + 4).toFixed(1) + '" text-anchor="end" font-size="10">−0,5</text>';
        verdictEl.innerHTML = '<span>$-1/2^n \\le (-1)^n/2^n \\le 1/2^n$ (usata nell\'Esempio E).</span><span class="chip ok">lim = 0</span>';
      } else {
        var xMax = kind === 'sin' ? 26 : 12;
        var yLim = kind === 'sin' ? 1.15 : 1.05;
        var xStart = kind === 'sin' ? 0.9 : 1.05;
        var xM2 = function (x) { return padL + (x / xMax) * (W - padL - padR); };
        var yM2 = function (v) { return H - padB - ((v + yLim) / (2 * yLim)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR + 6) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var ptsU = [], ptsD = [], ptsC = [];
        for (var i = 0; i <= 260; i++) {
          var xv = xStart + ((xMax - xStart) * i) / 260;
          var env = kind === 'sin' ? 1 / xv : 1 / (xv * xv);
          var cv = kind === 'sin' ? Math.sin(xv) / xv : Math.cos(xv) / (xv * xv);
          ptsU.push(xM2(xv).toFixed(1) + ',' + yM2(env).toFixed(1));
          ptsD.push(xM2(xv).toFixed(1) + ',' + yM2(-env).toFixed(1));
          ptsC.push(xM2(xv).toFixed(1) + ',' + yM2(cv).toFixed(1));
        }
        g += '<polyline points="' + ptsU.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="6 4"/>';
        g += '<polyline points="' + ptsD.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="6 4"/>';
        g += '<polyline points="' + ptsC.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.4"/>';

        var ticks = kind === 'sin' ? [5, 10, 15, 20, 25] : [2, 4, 6, 8, 10, 12];
        ticks.forEach(function (tk) {
          g += '<text class="mono-t muted-t" x="' + xM2(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
        });
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM2(0) + 4).toFixed(1) + '" text-anchor="end" font-size="10">0</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM2(1) + 4).toFixed(1) + '" text-anchor="end" font-size="10">1</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM2(-1) + 4).toFixed(1) + '" text-anchor="end" font-size="10">−1</text>';

        var exLbl = kind === 'sin' ? 3.2 : 1.9;
        var evLbl = kind === 'sin' ? 1 / exLbl : 1 / (exLbl * exLbl);
        g += '<text class="mono-t halo" x="' + xM2(exLbl).toFixed(1) + '" y="' + (yM2(evLbl) - 10).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">' + (kind === 'sin' ? 'y = 1/x' : 'y = 1/x²') + '</text>';
        g += '<text class="mono-t halo" x="' + xM2(exLbl).toFixed(1) + '" y="' + (yM2(-evLbl) + 18).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">' + (kind === 'sin' ? 'y = −1/x' : 'y = −1/x²') + '</text>';
        g += '<text class="mono-t halo" x="' + (W - padR - 8) + '" y="' + (padT + 14) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--risk)">' + (kind === 'sin' ? 'y = sin(x) / x' : 'y = cos(x) / x²') + '</text>';

        verdictEl.innerHTML = kind === 'sin'
          ? '<span>$-1/x \\le \\sin x / x \\le 1/x$ per $x &gt; 0$.</span><span class="chip ok">lim = 0</span>'
          : '<span>$-1/x^2 \\le \\cos x / x^2 \\le 1/x^2$: converge ancora più rapidamente.</span><span class="chip ok">lim = 0</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dm]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-dm'));
    });
    draw('sin');
  }

  /* -------------------------------------------------------------
     Fig. 4 — Esercizio con parametro alfa: B_alpha(x)^{x^2} vs c^{x^2}
     ------------------------------------------------------------- */
  function initAlpha() {
    var chips = document.getElementById('alpha-chips');
    var svgEl = document.getElementById('alpha-svg');
    var verdictEl = document.getElementById('alpha-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function B(alpha, x) {
      return (alpha * x * x * x - Math.sqrt(x)) / (x * x * x + Math.log(x));
    }

    function draw(alpha) {
      var W = 880, H = 232;
      var padL = 62, padR = 32, padT = 22, padB = 30;
      var xMin = 1.5, xMax = 6;
      var isOne = Math.abs(alpha - 1) < 1e-6;
      var isLt = alpha < 1 && !isOne;
      var c = (alpha + 1) / 2;

      var yMax = isLt ? 1.05 : (isOne ? 1.4 : 45);
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - (Math.min(yMax, Math.max(0, y)) / yMax) * (H - padT - padB); };

      var g = '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR + 8) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      var ptsB = [], ptsC = [];
      for (var i = 0; i <= 110; i++) {
        var xv = xMin + ((xMax - xMin) * i) / 110;
        var bv = B(alpha, xv);
        var valB = bv > 0 ? Math.pow(bv, xv * xv) : 0;
        if (valB <= yMax * 1.02) ptsB.push(xM(xv).toFixed(1) + ',' + yM(valB).toFixed(1));
        if (!isOne) {
          var valC = Math.pow(c, xv * xv);
          if (valC <= yMax * 1.02) ptsC.push(xM(xv).toFixed(1) + ',' + yM(valC).toFixed(1));
        }
      }

      if (!isOne && ptsC.length > 1) {
        g += '<polyline points="' + ptsC.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-dasharray="6 4"/>';
      }
      if (ptsB.length > 1) {
        g += '<polyline points="' + ptsB.join(' ') + '" fill="none" stroke="' + (isLt ? 'var(--ok)' : (isOne ? 'var(--warn)' : 'var(--risk)')) + '" stroke-width="2.6"/>';
      }

      [2, 3, 4, 5, 6].forEach(function (tk) {
        g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x=' + tk + '</text>';
      });
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (H - padB + 4) + '" text-anchor="end" font-size="10">0</text>';
      g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (padT + 6) + '" text-anchor="end" font-size="10">' + (isLt ? '1,0' : (isOne ? '1,4' : '45')) + '</text>';

      if (isOne) {
        g += '<line x1="' + padL + '" y1="' + yM(1).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="4 4"/>';
        g += '<text class="mono-t halo" x="' + xM(3.8).toFixed(1) + '" y="' + (padT + 22) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--warn)">α = 1: B₁(x) → 1, forma indeterminata 1^(+∞)</text>';
        verdictEl.innerHTML = '<span>Per $\\alpha = 1$ la base tende a $1$ e l\'esponente a $+\\infty$.</span><span class="chip warn">Forma indet.</span>';
      } else if (isLt) {
        g += '<text class="mono-t halo" x="' + xM(4.0).toFixed(1) + '" y="' + (padT + 22) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">Confronto superiore: c^(x²) con c = ' + fmtIt(c, 3) + ' &lt; 1</text>';
        g += '<text class="mono-t halo" x="' + xM(4.0).toFixed(1) + '" y="' + (padT + 40) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">B_α(x)^(x²) schiacciata a 0</text>';
        verdictEl.innerHTML = '<span>$0 &lt; \\alpha = ' + fmtTex(alpha, 2) + ' &lt; c = ' + fmtTex(c, 3) + ' &lt; 1 \\implies 0 \\le B_\\alpha^{x^2} \\le c^{x^2} \\to 0$.</span><span class="chip ok">lim = 0</span>';
      } else {
        g += '<text class="mono-t halo" x="' + xM(2.1).toFixed(1) + '" y="' + (padT + 22) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">B_α(x)^(x²) ≥ c^(x²) → +∞</text>';
        g += '<text class="mono-t halo" x="' + xM(2.1).toFixed(1) + '" y="' + (padT + 40) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">Confronto inferiore: c = ' + fmtIt(c, 3) + ' &gt; 1</text>';
        verdictEl.innerHTML = '<span>$\\alpha = ' + fmtTex(alpha, 2) + ' &gt; c = ' + fmtTex(c, 3) + ' &gt; 1 \\implies B_\\alpha^{x^2} \\ge c^{x^2} \\to +\\infty$.</span><span class="chip risk">lim = +∞</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-a')));
    });
    draw(0.75);
  }

  /* -------------------------------------------------------------
     Fig. 5 — Successione di Eulero (1+1/n)^n e confronto fallito
     ------------------------------------------------------------- */
  function initEuler() {
    var chips = document.getElementById('euler-chips');
    var svgEl = document.getElementById('euler-svg');
    var verdictEl = document.getElementById('euler-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(view) {
      var W = 880, H = 232;
      var padL = 56, padR = 36, padT = 20, padB = 30;
      var g = '';

      if (view === 'seq') {
        var nMax = 25;
        var yMin = 1.9, yMax = 3.05;
        var xM = function (n) { return padL + ((n - 1) / (nMax - 1)) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        // Upper bound 3 and 11/4 = 2.75 and e
        var eVal = Math.E;
        g += '<line x1="' + padL + '" y1="' + yM(3).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(3).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>';
        g += '<line x1="' + padL + '" y1="' + yM(2.75).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(2.75).toFixed(1) + '" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="4 4"/>';
        g += '<line x1="' + padL + '" y1="' + yM(eVal).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(eVal).toFixed(1) + '" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="6 4"/>';

        // Points
        var pts = [];
        for (var n = 1; n <= nMax; n++) {
          var v = Math.pow(1 + 1 / n, n);
          pts.push(xM(n).toFixed(1) + ',' + yM(v).toFixed(1));
        }
        g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="1.6" opacity="0.55"/>';
        for (var n2 = 1; n2 <= nMax; n2++) {
          var v2 = Math.pow(1 + 1 / n2, n2);
          g += '<circle cx="' + xM(n2).toFixed(1) + '" cy="' + yM(v2).toFixed(1) + '" r="3.8" fill="var(--ok)" stroke="var(--surface)" stroke-width="1"/>';
        }

        [1, 5, 10, 15, 20, 25].forEach(function (tk) {
          g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
        });
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(2) + 4).toFixed(1) + '" text-anchor="end" font-size="10">2</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(2.5) + 4).toFixed(1) + '" text-anchor="end" font-size="10">2,5</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM(3) + 4).toFixed(1) + '" text-anchor="end" font-size="10">3</text>';

        g += '<text class="mono-t halo" x="' + (padL + 14) + '" y="' + (yM(eVal) + 15).toFixed(1) + '" font-size="10.5" font-weight="700" style="fill:var(--accent)">e ≈ 2,7183</text>';
        g += '<text class="mono-t halo" x="' + (padL + 14) + '" y="' + (yM(2.75) - 6).toFixed(1) + '" font-size="9.5" font-weight="600" style="fill:var(--warn)">limite 11/4 = 2,75</text>';
        g += '<text class="mono-t halo" x="' + (padL + 14) + '" y="' + (yM(2) - 8).toFixed(1) + '" font-size="10" style="fill:var(--ok)">a₁ = 2 (crescente)</text>';

        verdictEl.innerHTML = '<span>$a_n = (1 + 1/n)^n$ cresce strettamente ed è limitata in $[2, 11/4]$: per monotonia converge a $e$.</span><span class="chip ok">e ≈ 2,718</span>';
      } else {
        var nMax2 = 160;
        var yMax2 = 5.2;
        var xM2 = function (n) { return padL + (n / nMax2) * (W - padL - padR); };
        var yM2 = function (y) { return H - padB - (Math.min(yMax2, y) / yMax2) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var ptsLow = [], ptsUp = [], ptsE = [];
        for (var k = 1; k <= nMax2; k += 2) {
          ptsLow.push(xM2(k).toFixed(1) + ',' + yM2(Math.pow(0.99, k)).toFixed(1));
          ptsUp.push(xM2(k).toFixed(1) + ',' + yM2(Math.pow(1.01, k)).toFixed(1));
          ptsE.push(xM2(k).toFixed(1) + ',' + yM2(Math.pow(1 + 1 / k, k)).toFixed(1));
        }
        g += '<polyline points="' + ptsLow.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>';
        g += '<polyline points="' + ptsUp.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 4"/>';
        g += '<polyline points="' + ptsE.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';

        [0, 40, 80, 120, 160].forEach(function (tk) {
          g += '<text class="mono-t muted-t" x="' + xM2(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
        });
        [0, 1, 2, 3, 4, 5].forEach(function (yv) {
          g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM2(yv) + 4).toFixed(1) + '" text-anchor="end" font-size="10">' + yv + '</text>';
        });

        g += '<text class="mono-t halo" x="' + xM2(138).toFixed(1) + '" y="' + (yM2(4.65) + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--risk)">(1,01)ⁿ → +∞</text>';
        g += '<text class="mono-t halo" x="' + xM2(48).toFixed(1) + '" y="' + (yM2(2.72) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--ok)">(1 + 1/n)ⁿ → e</text>';
        g += '<text class="mono-t halo" x="' + xM2(124).toFixed(1) + '" y="' + (yM2(Math.pow(0.99, 124)) - 14).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--accent)">(0,99)ⁿ → 0</text>';

        verdictEl.innerHTML = '<span>I due estremi $(0{,}99)^n \\to 0$ e $(1{,}01)^n \\to +\\infty$ divergono tra loro: i carabinieri non concludono.</span><span class="chip warn">Stima troppo larga</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-eu]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-eu'));
    });
    draw('seq');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale condizione è sufficiente per applicare il teorema del confronto (dei carabinieri) a f(x) ≤ g(x) ≤ h(x) per x → +∞?',
        opts: [
          'Che g(x) sia monotona su tutto il dominio.',
          'Che lim f(x) = lim h(x) = L (anche se la disuguaglianza vale solo da una soglia in poi).',
          'Che f(x) sia limitata superiormente e h(x) sia costante.'
        ],
        answer: 1,
        why: 'La monotonia di g non serve e la disuguaglianza deve valere solo per x abbastanza grande; è essenziale che f e h abbiano lo stesso limite L.'
      },
      {
        q: 'Se sappiamo solo che f(x) ≤ g(x) per x ≥ 1 e che lim (x→+∞) g(x) = +∞, cosa possiamo concludere su lim f(x)?',
        opts: ['Che f(x) → +∞.', 'Nulla in generale (es. 1 ≤ x ma 1 → 1).', 'Che f(x) → 0.'],
        answer: 1,
        why: 'Per il limite +∞ il confronto deve essere dal basso (serve f → +∞ per trascinare g → +∞), non dall\'alto.'
      },
      {
        q: 'Perché lim (x→+∞) (sin x / x) = 0?',
        opts: [
          'Perché lim (x→+∞) sin x = 0.',
          'Perché −1/x ≤ sin x / x ≤ 1/x per x > 0 ed entrambe le funzioni esterne tendono a 0.',
          'Perché sin x è strettamente crescente.'
        ],
        answer: 1,
        why: 'lim sin x non esiste, ma essendo limitata tra −1 e 1 il teorema dei carabinieri schiaccia sin x / x verso 0.'
      },
      {
        q: 'Quanto vale lim (x→+∞) [x⁶ + x⁴ cos(u(x))] con u(x) ben definito per x > 0?',
        opts: ['Non esiste per la presenza del coseno.', '0', '+∞'],
        answer: 2,
        why: 'Poiché cos(u(x)) ≥ −1 e x⁴ ≥ 0, vale x⁶ + x⁴cos(u(x)) ≥ x⁶ − x⁴ = x⁶(1 − 1/x²) → +∞.'
      },
      {
        q: 'Per il limite lim (x→+∞) ((α x³ − √x) / (x³ + log x))^(x²), quale caso produce la forma indeterminata 1^(+∞)?',
        opts: ['0 < α < 1', 'α = 1', 'α > 1'],
        answer: 1,
        why: 'La base tende ad α: se 0 < α < 1 il limite è 0, se α > 1 è +∞, mentre per α = 1 si ottiene la forma indeterminata 1^(+∞).'
      },
      {
        q: 'Quale proprietà della successione aₙ = (1 + 1/n)ⁿ garantisce l\'esistenza del numero di Eulero e?',
        opts: [
          'Il confronto con (0,99)ⁿ ≤ aₙ ≤ (1,01)ⁿ.',
          'È crescente e limitata (2 ≤ aₙ ≤ 3), quindi converge per il teorema di monotonia.',
          'È una successione oscillante tra 2 e 3.'
        ],
        answer: 1,
        why: 'Le stime (0,99)ⁿ → 0 e (1,01)ⁿ → +∞ sono troppo larghe; la convergenza segue dal teorema di monotonia (crescente e limitata superiormente).'
      }
    ]);
  }

  initSqueezeHero();
  initProofSteps();
  initDamp();
  initAlpha();
  initEuler();
  initQuiz();
})();
