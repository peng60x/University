/* Unità 03.4 — Limiti a meno infinito, limiti in un punto e successioni */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Limiti in x0 = 2: epsilon-delta e M-delta
     ------------------------------------------------------------- */
  function initPointHero() {
    var chips = document.getElementById('pt-chips');
    var slider = document.getElementById('pt-slider');
    var sliderText = document.getElementById('pt-slider-text');
    var sliderVal = document.getElementById('pt-slider-val');
    var svgEl = document.getElementById('pt-svg');
    var verdictEl = document.getElementById('pt-verdict');
    if (!chips || !slider || !svgEl || !verdictEl) return;

    var mode = 'fin';

    function configureSlider() {
      if (mode === 'fin') {
        slider.min = '0.20';
        slider.max = '0.90';
        slider.step = '0.05';
        slider.value = '0.50';
        if (sliderText) { sliderText.innerHTML = 'Tolleranza $\\varepsilon$:'; renderMath(sliderText); }
      } else {
        slider.min = '2.0';
        slider.max = '7.0';
        slider.step = '0.5';
        slider.value = '4.0';
        if (sliderText) { sliderText.innerHTML = 'Soglia $M$:'; renderMath(sliderText); }
      }
    }

    function draw() {
      var val = parseFloat(slider.value);
      sliderVal = document.getElementById('pt-slider-val');
      if (sliderVal) sliderVal.textContent = mode === 'fin' ? fmtIt(val, 2) : fmtIt(val, 1);

      var W = 880, H = 250;
      var padL = 62, padR = 54, padT = 22, padB = 34;
      var xMin = 0, xMax = 4;
      var g = '';

      if (mode === 'fin') {
        var eps = val;
        var delta = eps;
        var L = 2, x0 = 2;
        var yMin = 0, yMax = 4;
        var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

        // Horizontal epsilon band & vertical delta band
        var yTop = yM(L + eps), yBot = yM(L - eps);
        var xL = xM(x0 - delta), xR = xM(x0 + delta);
        g += '<rect x="' + padL + '" y="' + yTop.toFixed(1) + '" width="' + (W - padL - padR) + '" height="' + (yBot - yTop).toFixed(1) + '" fill="var(--warn)" opacity="0.11"/>';
        g += '<rect x="' + xL.toFixed(1) + '" y="' + padT + '" width="' + (xR - xL).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.11"/>';
        g += '<rect x="' + xL.toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + (xR - xL).toFixed(1) + '" height="' + (yBot - yTop).toFixed(1) + '" fill="var(--ok)" opacity="0.12" stroke="var(--ok)" stroke-width="1" stroke-dasharray="3 3"/>';

        // Axes
        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 10) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + (padT - 4) + '" x2="' + padL + '" y2="' + (H - padB + 4) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        // Guides
        g += '<line x1="' + padL + '" y1="' + yM(L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(L).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="4 4"/>';
        g += '<line x1="' + padL + '" y1="' + yTop.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yTop.toFixed(1) + '" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + padL + '" y1="' + yBot.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yBot.toFixed(1) + '" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xL.toFixed(1) + '" y1="' + padT + '" x2="' + xL.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xR.toFixed(1) + '" y1="' + padT + '" x2="' + xR.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xM(x0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(x0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="2 3"/>';

        // Line y = x with hole at (2, 2)
        g += '<line x1="' + xM(0.25).toFixed(1) + '" y1="' + yM(0.25).toFixed(1) + '" x2="' + xM(3.75).toFixed(1) + '" y2="' + yM(3.75).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + yM(2).toFixed(1) + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.2"/>';

        // Labels
        g += '<text class="mono-t halo" x="' + (W - padR + 8) + '" y="' + (yM(L) + 4).toFixed(1) + '" font-size="10.5" style="fill:var(--text)">L=2</text>';
        g += '<text class="mono-t halo" x="' + (W - padR + 8) + '" y="' + (yTop + 4).toFixed(1) + '" font-size="9.5" style="fill:var(--warn)">L+ε</text>';
        g += '<text class="mono-t halo" x="' + (W - padR + 8) + '" y="' + (yBot + 4).toFixed(1) + '" font-size="9.5" style="fill:var(--warn)">L−ε</text>';

        g += '<text class="mono-t halo" x="' + xL.toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="9.5" style="fill:var(--accent)">x₀−δ</text>';
        g += '<text class="mono-t halo" x="' + xM(x0).toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--text)">x₀=2</text>';
        g += '<text class="mono-t halo" x="' + xR.toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="9.5" style="fill:var(--accent)">x₀+δ</text>';
        g += '<text class="mono-t halo" x="' + (padL + 16) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="600" style="fill:var(--risk)">f(x) = x (x ≠ 2)</text>';

        var fmtTex = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
        verdictEl.innerHTML = '<span>$\\delta = \\varepsilon = ' + fmtTex(delta, 2) + '$: per $0 &lt; |x - 2| \\le ' + fmtTex(delta, 2) + '$ si ha $|f(x) - 2| \\le ' + fmtTex(eps, 2) + '$.</span>';
      } else {
        var M = val;
        var deltaInf = 1 / Math.sqrt(M);
        var yMaxI = 9;
        var xMI = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
        var yMI = function (y) { return H - padB - (Math.min(yMaxI, Math.max(0, y)) / yMaxI) * (H - padT - padB); };

        var xLI = xMI(2 - deltaInf), xRI = xMI(2 + deltaInf);
        var yMline = yMI(M);

        g += '<rect x="' + padL + '" y="' + padT + '" width="' + (W - padL - padR) + '" height="' + (yMline - padT).toFixed(1) + '" fill="var(--warn)" opacity="0.11"/>';
        g += '<rect x="' + xLI.toFixed(1) + '" y="' + padT + '" width="' + (xRI - xLI).toFixed(1) + '" height="' + (H - padT - padB) + '" fill="var(--accent)" opacity="0.11"/>';

        g += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR + 10) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + (padT - 4) + '" x2="' + padL + '" y2="' + (H - padB + 4) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        g += '<line x1="' + padL + '" y1="' + yMline.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yMline.toFixed(1) + '" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xLI.toFixed(1) + '" y1="' + padT + '" x2="' + xLI.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xRI.toFixed(1) + '" y1="' + padT + '" x2="' + xRI.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 3"/>';
        g += '<line x1="' + xMI(2).toFixed(1) + '" y1="' + padT + '" x2="' + xMI(2).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="2 3"/>';

        var ptsL = [], ptsR = [];
        for (var i = 0; i <= 90; i++) {
          var xl = 0.2 + (1.47 * i) / 90;
          var yl = 1 / ((xl - 2) * (xl - 2));
          if (yl <= yMaxI) ptsL.push(xMI(xl).toFixed(1) + ',' + yMI(yl).toFixed(1));
          var xr = 2.33 + (1.47 * i) / 90;
          var yr = 1 / ((xr - 2) * (xr - 2));
          if (yr <= yMaxI) ptsR.push(xMI(xr).toFixed(1) + ',' + yMI(yr).toFixed(1));
        }
        g += '<polyline points="' + ptsL.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';
        g += '<polyline points="' + ptsR.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';

        g += '<text class="mono-t halo" x="' + (padL - 8) + '" y="' + (yMline + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" style="fill:var(--warn)">M=' + fmtIt(M, 1) + '</text>';
        g += '<text class="mono-t halo" x="' + xLI.toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="9.5" style="fill:var(--accent)">2−δ</text>';
        g += '<text class="mono-t halo" x="' + xMI(2).toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--text)">x₀=2</text>';
        g += '<text class="mono-t halo" x="' + xRI.toFixed(1) + '" y="' + (H - 13) + '" text-anchor="middle" font-size="9.5" style="fill:var(--accent)">2+δ</text>';
        g += '<text class="mono-t halo" x="' + xMI(3.25).toFixed(1) + '" y="' + (yMI(1.6) - 8).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--risk)">1 / (x − 2)²</text>';

        var fmtTexI = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
        verdictEl.innerHTML = '<span>$\\delta = 1/\\sqrt{M} \\approx ' + fmtTexI(deltaInf, 3) + '$: per $0 &lt; |x - 2| \\le \\delta$ si ha $f(x) \\ge ' + fmtTexI(M, 1) + '$.</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pt]');
      if (!b) return;
      mode = b.getAttribute('data-pt');
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      configureSlider();
      draw();
    });
    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Curve a^x in entrambe le direzioni (−inf e +inf)
     ------------------------------------------------------------- */
  function initExpBoth() {
    var svgEl = document.getElementById('exp2-svg');
    if (!svgEl) return;

    var W = 880, H = 232;
    var padL = 60, padR = 40, padT = 20, padB = 30;
    var xMin = -2.5, xMax = 2.5, yMin = -0.25, yMax = 5.4;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

    var g = '';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + (padT - 4) + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB + 4) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    var pts2 = [], ptsH = [];
    for (var i = 0; i <= 120; i++) {
      var xv = -2.35 + (4.7 * i) / 120;
      pts2.push(xM(xv).toFixed(1) + ',' + yM(Math.pow(2, xv)).toFixed(1));
      ptsH.push(xM(xv).toFixed(1) + ',' + yM(Math.pow(0.5, xv)).toFixed(1));
    }
    g += '<line x1="' + xM(-2.35).toFixed(1) + '" y1="' + yM(1).toFixed(1) + '" x2="' + xM(2.35).toFixed(1) + '" y2="' + yM(1).toFixed(1) + '" stroke="var(--ok)" stroke-width="2.1"/>';
    g += '<polyline points="' + pts2.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<polyline points="' + ptsH.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';

    g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(1).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>';
    g += '<text class="mono-t halo" x="' + (xM(0) + 10).toFixed(1) + '" y="' + (yM(1) - 8).toFixed(1) + '" font-size="10" font-weight="600" style="fill:var(--text)">(0, 1)</text>';

    g += '<text class="mono-t halo" x="' + xM(1.95).toFixed(1) + '" y="' + (yM(4.65) + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="700" style="fill:var(--accent)">2ˣ (→ 0 a −∞, +∞ a +∞)</text>';
    g += '<text class="mono-t halo" x="' + xM(-1.95).toFixed(1) + '" y="' + (yM(4.65) + 4).toFixed(1) + '" text-anchor="start" font-size="11" font-weight="700" style="fill:var(--risk)">(1/2)ˣ (→ +∞ a −∞, 0 a +∞)</text>';
    g += '<text class="mono-t halo" x="' + xM(1.75).toFixed(1) + '" y="' + (yM(1) + 16).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:var(--ok)">1ˣ = 1</text>';

    [-2, -1, 1, 2].forEach(function (tk) {
      g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + tk + '</text>';
    });
    g += '<text class="mono-t muted-t" x="' + (W - padR + 12) + '" y="' + (yM(0) + 4).toFixed(1) + '" font-size="10.5">x</text>';
    g += '<text class="mono-t muted-t" x="' + (xM(0) + 8).toFixed(1) + '" y="' + (padT + 4) + '" font-size="10.5">y</text>';

    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Dominio A = (-inf, 1) U (1, 2) e punti di accumulazione
     ------------------------------------------------------------- */
  function initDomainExplorer() {
    var chips = document.getElementById('dom-chips');
    var svgEl = document.getElementById('dom-svg');
    var verdictEl = document.getElementById('dom-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var info = {
      '-inf': { ok: true, x: -2.0, txt: '<strong>Sì:</strong> $A$ è non limitato inferiormente, quindi si può studiare $\\lim_{x \\to -\\infty} f(x)$.', badge: 'Ammesso' },
      '0': { ok: true, x: 0.0, txt: '<strong>Sì:</strong> $A$ contiene punti arbitrariamente vicini a $0$ da entrambi i lati.', badge: 'Bilaterale' },
      '1': { ok: true, x: 1.0, txt: '<strong>Sì:</strong> anche se $1 \\notin A$ (cerchio vuoto), esistono punti di $A$ sia a sinistra sia a destra di $1$.', badge: 'Bilaterale' },
      '2': { ok: true, x: 2.0, txt: '<strong>Sì (relativo al dominio):</strong> ci sono punti di $A$ arbitrariamente vicini a $2$ solo da sinistra ($x \\to 2^-$).', badge: 'Solo sx' },
      '27': { ok: false, x: 2.75, txt: '<strong>No:</strong> non esistono punti di $A$ vicini a $27$ ($27$ non è un punto di accumulazione di $A$).', badge: 'Non definibile' }
    };

    function draw(key) {
      var d = info[key];
      var xM = function (v) { return 70 + ((v + 2.2) / 5.4) * 740; };
      var y0 = 64;
      var g = '';

      // Axis
      g += '<line x1="40" y1="' + y0 + '" x2="846" y2="' + y0 + '" stroke="var(--border-bright)" stroke-width="1.4"/>';
      g += '<polygon points="846,' + (y0 - 4) + ' 856,' + y0 + ' 846,' + (y0 + 4) + '" fill="var(--border-bright)"/>';

      // Domain segments (-inf, 1) and (1, 2)
      g += '<line x1="46" y1="' + y0 + '" x2="' + xM(1).toFixed(1) + '" y2="' + y0 + '" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>';
      g += '<polygon points="46,' + (y0 - 5) + ' 36,' + y0 + ' 46,' + (y0 + 5) + '" fill="var(--accent)"/>';
      g += '<line x1="' + xM(1).toFixed(1) + '" y1="' + y0 + '" x2="' + xM(2).toFixed(1) + '" y2="' + y0 + '" stroke="var(--accent)" stroke-width="5"/>';

      // Ticks & hollow circles
      [0, 1, 2].forEach(function (tk) {
        g += '<line x1="' + xM(tk).toFixed(1) + '" y1="' + (y0 - 7) + '" x2="' + xM(tk).toFixed(1) + '" y2="' + (y0 + 7) + '" stroke="var(--text-dim)" stroke-width="1.2"/>';
        g += '<text class="mono-t muted-t" x="' + xM(tk).toFixed(1) + '" y="' + (y0 + 26) + '" text-anchor="middle" font-size="11">' + tk + '</text>';
      });
      g += '<circle cx="' + xM(1).toFixed(1) + '" cy="' + y0 + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
      g += '<circle cx="' + xM(2).toFixed(1) + '" cy="' + y0 + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';

      g += '<text class="mono-t halo" x="' + xM(-0.5).toFixed(1) + '" y="' + (y0 - 18) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--accent)">(−∞, 1)</text>';
      g += '<text class="mono-t halo" x="' + xM(1.5).toFixed(1) + '" y="' + (y0 - 18) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--accent)">(1, 2)</text>';
      g += '<text class="mono-t muted-t" x="' + xM(2.68).toFixed(1) + '" y="' + (y0 + 26) + '" text-anchor="middle" font-size="10">fuori da A (es. 27)</text>';

      // Highlight selected point
      var hx = xM(d.x);
      var col = d.ok ? 'var(--ok)' : 'var(--risk)';
      g += '<circle cx="' + hx.toFixed(1) + '" cy="' + y0 + '" r="10" fill="' + col + '" opacity="0.22"/>';
      g += '<circle cx="' + hx.toFixed(1) + '" cy="' + y0 + '" r="5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
      var lblTxt = key === '-inf' ? '−∞' : ('x₀ = ' + key);
      g += '<text class="mono-t halo" x="' + hx.toFixed(1) + '" y="24" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + col + '">' + lblTxt + '</text>';
      g += '<line x1="' + hx.toFixed(1) + '" y1="30" x2="' + hx.toFixed(1) + '" y2="' + (y0 - 11) + '" stroke="' + col + '" stroke-width="1.3" stroke-dasharray="3 2"/>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + d.txt + '</span><span class="chip ' + (d.ok ? 'ok' : 'risk') + '">' + d.badge + '</span>';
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
     Fig. 4 — Esempi chiave in un punto (1/x, a tratti, log x)
     ------------------------------------------------------------- */
  function initPointExamples() {
    var chips = document.getElementById('expt-chips');
    var svgEl = document.getElementById('expt-svg');
    var verdictEl = document.getElementById('expt-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(kind) {
      var W = 880, H = 236;
      var padL = 62, padR = 40, padT = 22, padB = 30;
      var g = '';

      if (kind === 'inv') {
        var xM = function (x) { return padL + ((x + 3.2) / 6.4) * (W - padL - padR); };
        var yM = function (y) { return H - padB - ((y + 4.2) / 8.4) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

        var ptsP = [], ptsN = [];
        for (var i = 0; i <= 90; i++) {
          var xp = 0.25 + (2.9 * i) / 90;
          ptsP.push(xM(xp).toFixed(1) + ',' + yM(1 / xp).toFixed(1));
          var xn = -3.15 + (2.9 * i) / 90;
          ptsN.push(xM(xn).toFixed(1) + ',' + yM(1 / xn).toFixed(1));
        }
        g += '<polyline points="' + ptsP.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.6"/>';
        g += '<polyline points="' + ptsN.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

        g += '<text class="mono-t halo" x="' + xM(0.85).toFixed(1) + '" y="' + (padT + 18) + '" font-size="11" font-weight="700" style="fill:var(--risk)">x → 0⁺ : +∞</text>';
        g += '<text class="mono-t halo" x="' + xM(-0.85).toFixed(1) + '" y="' + (H - padB - 12) + '" text-anchor="end" font-size="11" font-weight="700" style="fill:var(--accent)">x → 0⁻ : −∞</text>';
        g += '<text class="mono-t halo" x="' + xM(2.1).toFixed(1) + '" y="' + (yM(0.5) - 10).toFixed(1) + '" font-size="10.5" style="fill:var(--text-dim)">y = 1/x</text>';
        g += '<text class="mono-t muted-t" x="' + (xM(0) + 8).toFixed(1) + '" y="' + (yM(0) + 15).toFixed(1) + '" font-size="10">0</text>';

        verdictEl.innerHTML = '<span>Limiti unilaterali diversi ($-\\infty \\ne +\\infty$): il limite bilaterale non esiste (ma $|1/x| \\to +\\infty$).</span><span class="chip risk">Non esiste</span>';
      } else if (kind === 'pw') {
        var xM2 = function (x) { return padL + ((x - 0) / 4) * (W - padL - padR); };
        var yM2 = function (y) { return H - padB - (y / 4.2) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM2(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + xM2(2).toFixed(1) + '" y1="' + padT + '" x2="' + xM2(2).toFixed(1) + '" y2="' + yM2(0).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3"/>';
        g += '<line x1="' + padL + '" y1="' + yM2(2).toFixed(1) + '" x2="' + xM2(2).toFixed(1) + '" y2="' + yM2(2).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="3 3"/>';

        g += '<line x1="' + xM2(0.2).toFixed(1) + '" y1="' + yM2(0.2).toFixed(1) + '" x2="' + xM2(3.8).toFixed(1) + '" y2="' + yM2(3.8).toFixed(1) + '" stroke="var(--accent)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM2(2).toFixed(1) + '" cy="' + yM2(2).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.3"/>';
        g += '<circle cx="' + xM2(2).toFixed(1) + '" cy="' + (padT + 14) + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';

        g += '<text class="mono-t halo" x="' + (xM2(2) + 12).toFixed(1) + '" y="' + (padT + 18) + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">punto isolato (2, 31) — fuori scala</text>';
        g += '<text class="mono-t halo" x="' + (xM2(2) + 12).toFixed(1) + '" y="' + (yM2(2) + 14).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--accent)">foro (2, 2): lim = 2</text>';
        g += '<text class="mono-t muted-t" x="' + xM2(2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">2</text>';
        g += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (yM2(2) + 4).toFixed(1) + '" text-anchor="end" font-size="10">2</text>';

        verdictEl.innerHTML = '<span>$\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = 2 \\ne f(2) = 31$.</span><span class="chip ok">lim = 2</span>';
      } else {
        var xM3 = function (x) { return padL + (x / 2.6) * (W - padL - padR); };
        var yM3 = function (y) { return H - padB - ((y + 6.5) / 7.8) * (H - padT - padB); };

        g += '<line x1="' + padL + '" y1="' + yM3(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM3(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
        g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="5 3"/>';

        var ptsL = [];
        for (var j = 0; j <= 120; j++) {
          var xl = 0.002 + (2.5 * j) / 120;
          var yl = Math.log(xl);
          if (yl >= -6.3) ptsL.push(xM3(xl).toFixed(1) + ',' + yM3(yl).toFixed(1));
        }
        g += '<polyline points="' + ptsL.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';
        g += '<circle cx="' + xM3(1).toFixed(1) + '" cy="' + yM3(0).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/>';
        g += '<text class="mono-t halo" x="' + xM3(1).toFixed(1) + '" y="' + (yM3(0) - 10).toFixed(1) + '" text-anchor="middle" font-size="10.5" style="fill:var(--text)">(1, 0)</text>';
        g += '<text class="mono-t halo" x="' + xM3(1.8).toFixed(1) + '" y="' + (yM3(Math.log(1.8)) - 12).toFixed(1) + '" font-size="10.5" font-weight="600" style="fill:var(--ok)">y = log x</text>';
        g += '<text class="mono-t halo" x="' + xM3(0.45).toFixed(1) + '" y="' + (H - padB - 16) + '" font-size="10.5" font-weight="700" style="fill:var(--ok)">x → 0⁺ : log x → −∞ (asintoto x = 0)</text>';

        verdictEl.innerHTML = '<span>Con $\\delta = e^{-M}$: $0 &lt; x \\le \\delta \\implies \\log x \\le -M$. Dominio $(0, +\\infty)$.</span><span class="chip ok">lim = −∞</span>';
      }

      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ex]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-ex'));
    });
    draw('inv');
  }

  /* -------------------------------------------------------------
     Fig. 5 — Successione geometrica a_n = k^n (7 casi)
     ------------------------------------------------------------- */
  function initGeom() {
    var chips = document.getElementById('geom-chips');
    var svgEl = document.getElementById('geom-svg');
    var verdictEl = document.getElementById('geom-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 232;
      var padL = 62, padR = 40, padT = 22, padB = 30;
      var nMax = 8;
      var vals = [];
      var maxAbs = 1.25;
      for (var n = 1; n <= nMax; n++) {
        var v = Math.pow(k, n);
        vals.push(v);
        if (Math.abs(v) > maxAbs) maxAbs = Math.abs(v);
      }
      var xM = function (n) { return padL + ((n - 1) / (nMax - 1)) * (W - padL - padR); };
      var yM = function (v) { return H / 2 - 4 - (v / (maxAbs * 1.15)) * (H / 2 - 34); };

      var g = '<line x1="' + (padL - 8) + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR + 8) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Envelope for -1 < k < 0
      if (k < 0 && k > -1) {
        var envP = [], envN = [];
        var b = Math.abs(k);
        for (var j = 0; j <= 80; j++) {
          var t = 1 + ((nMax - 1) * j) / 80;
          envP.push(xM(t).toFixed(1) + ',' + yM(Math.pow(b, t)).toFixed(1));
          envN.push(xM(t).toFixed(1) + ',' + yM(-Math.pow(b, t)).toFixed(1));
        }
        g += '<polyline points="' + envP.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 3" opacity="0.75"/>';
        g += '<polyline points="' + envN.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 3" opacity="0.75"/>';
      }

      vals.forEach(function (v, idx) {
        var n = idx + 1;
        var col = v > 0 ? 'var(--ok)' : (v < 0 ? 'var(--risk)' : 'var(--accent)');
        g += '<line x1="' + xM(n).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(n).toFixed(1) + '" y2="' + yM(v).toFixed(1) + '" stroke="' + col + '" stroke-width="1.8" opacity="0.65"/>';
        g += '<circle cx="' + xM(n).toFixed(1) + '" cy="' + yM(v).toFixed(1) + '" r="5.2" fill="' + col + '" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<text class="mono-t muted-t" x="' + xM(n).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10">n=' + n + '</text>';
        if (Math.abs(k) >= 1 && (n <= 4 || n === 8)) {
          var dy = v >= 0 ? -10 : 16;
          g += '<text class="mono-t halo" x="' + xM(n).toFixed(1) + '" y="' + (yM(v) + dy).toFixed(1) + '" text-anchor="middle" font-size="9.5" style="fill:' + col + '">' + (Math.round(v * 100) / 100) + '</text>';
        }
      });

      svgEl.innerHTML = g;

      if (k === 0) {
        verdictEl.innerHTML = '<span>Caso A ($k = 0$): $0^n = 0$ per ogni $n \\ge 1$.</span><span class="chip ok">Infinitesima (lim = 0)</span>';
      } else if (k === 1) {
        verdictEl.innerHTML = '<span>Caso B ($k = 1$): $1^n = 1$ costante.</span><span class="chip accent">Convergente (lim = 1)</span>';
      } else if (k === -1) {
        verdictEl.innerHTML = '<span>Caso C ($k = -1$): alterna $-1$ e $+1$ all\'infinito.</span><span class="chip risk">Oscillante (n.e.)</span>';
      } else if (k > 1) {
        verdictEl.innerHTML = '<span>Caso D ($k &gt; 1$): cresce senza limite ($2, 4, 8, \\ldots$).</span><span class="chip risk">Posit. divergente (+∞)</span>';
      } else if (k > 0) {
        verdictEl.innerHTML = '<span>Caso E ($0 &lt; k &lt; 1$): termini positivi decrescenti verso $0$.</span><span class="chip ok">Infinitesima (lim = 0)</span>';
      } else if (k > -1) {
        verdictEl.innerHTML = '<span>Caso F ($-1 &lt; k &lt; 0$): segni alterni ma $-|k|^n \\le k^n \\le |k|^n \\to 0$.</span><span class="chip ok">Infinitesima (lim = 0)</span>';
      } else {
        verdictEl.innerHTML = '<span>Caso G ($k &lt; -1$): $k^{2m} \\to +\\infty$ e $k^{2m+1} \\to -\\infty$.</span><span class="chip risk">Oscillante (n.e.)</span>';
      }
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(parseFloat(b.getAttribute('data-k')));
    });
    draw(-0.5);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale sostituzione definisce lim (x→−∞) f(x) riconducendolo a un limite per t → +∞?',
        opts: ['x = 1/t', 'x = −t', 'x = t²'],
        answer: 1,
        why: 'Con x = −t si ha x → −∞ ⇔ t → +∞, quindi lim (x→−∞) f(x) = lim (t→+∞) f(−t).'
      },
      {
        q: 'Quanto vale lim (x→−∞) e^(−x)?',
        opts: ['0', '1', '+∞'],
        answer: 2,
        why: 'Ponendo x = −t si ottiene e^(−(−t)) = e^t → +∞. Non confonderlo con e^x → 0 a −∞.'
      },
      {
        q: 'Quale identità va ricordata quando si razionalizza o si raccoglie √(x²) per x → −∞?',
        opts: ['√(x²) = x', '√(x²) = |x| = −x (per x < 0)', '√(x²) = −x²'],
        answer: 1,
        why: 'La radice quadrata è sempre non negativa: per x < 0 vale √(x²) = |x| = −x > 0.'
      },
      {
        q: 'Sia f(x) = x per x ≠ 2 e f(2) = 31. Quanto vale lim (x→2) f(x)?',
        opts: ['31', '2', 'Non esiste'],
        answer: 1,
        why: 'Il limite dipende dai valori vicini a 2 (con x ≠ 2), non dal valore isolato f(2) = 31.'
      },
      {
        q: 'Per il logaritmo naturale f(x) = log x definito su (0, +∞), quale affermazione è corretta vicino a 0?',
        opts: ['lim (x→0⁺) log x = −∞ e lim (x→0⁻) non è definibile.', 'lim (x→0) log x = 0.', 'lim (x→0⁺) log x = +∞.'],
        answer: 0,
        why: 'Con δ = e^(−M), per 0 < x ≤ δ si ha log x ≤ −M. Non esistono punti di dominio per x ≤ 0.'
      },
      {
        q: 'Come si classifica la successione geometrica aₙ = (−1/2)ⁿ (n ≥ 1)?',
        opts: ['Oscillante (limite inesistente)', 'Convergente e infinitesima (limite 0)', 'Negativamente divergente'],
        answer: 1,
        why: 'Anche se il segno alterna, vale −(1/2)ⁿ ≤ (−1/2)ⁿ ≤ (1/2)ⁿ, quindi per i carabinieri tende a 0.'
      }
    ]);
  }

  initPointHero();
  initExpBoth();
  initDomainExplorer();
  initPointExamples();
  initGeom();
  initQuiz();
})();
