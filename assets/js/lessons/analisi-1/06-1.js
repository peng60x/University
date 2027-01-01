/* Unità 06.1 — Definizione di derivata, retta tangente, differenziabilità e derivate elementari */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Secante che converge alla tangente su f(x) = x² in x₀ = 2
     ------------------------------------------------------------- */
  function initSecantHero() {
    var slider = document.getElementById('h-slider');
    var hVal = document.getElementById('h-val');
    var presets = document.getElementById('sec-presets');
    var svgEl = document.getElementById('sec-svg');
    var scQ = document.getElementById('sc-q');
    var scDx = document.getElementById('sc-dx');
    var scMs = document.getElementById('sc-ms');
    if (!slider || !svgEl) return;

    function draw(h) {
      if (Math.abs(h) < 0.04) h = h >= 0 ? 0.05 : -0.05;
      var x0 = 2, y0 = 4;
      var xq = x0 + h, yq = xq * xq;
      var ms = 4 + h;

      if (hVal) hVal.textContent = (h >= 0 ? '' : '−') + fmtIt(Math.abs(h), 2);
      if (scQ) scQ.textContent = '(' + fmtIt(xq, 2) + '; ' + fmtIt(yq, 2) + ')';
      if (scDx) scDx.textContent = (h >= 0 ? '+' : '−') + fmtIt(Math.abs(h), 2);
      if (scMs) scMs.textContent = fmtIt(ms, 2);

      var W = 880, H = 254;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xMin = 0.2, xMax = 3.4, yMin = -0.5, yMax = 10.5;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB); };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = x²</text>';
      g += '<line x1="' + (padL + 120) + '" y1="16" x2="' + (padL + 142) + '" y2="16" stroke="var(--ok)" stroke-width="2.2"/>';
      g += '<text class="mono-t" x="' + (padL + 148) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">tangente y = 4x − 4</text>';
      g += '<line x1="' + (padL + 315) + '" y1="16" x2="' + (padL + 337) + '" y2="16" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 343) + '" y="20" font-size="11" font-weight="600" style="fill:var(--risk)">secante P–Q</text>';

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Tangent line y = 4x - 4
      g += '<line x1="' + xM(0.95).toFixed(1) + '" y1="' + yM(4 * 0.95 - 4).toFixed(1) + '" x2="' + xM(3.4).toFixed(1) + '" y2="' + yM(4 * 3.4 - 4).toFixed(1) + '" stroke="var(--ok)" stroke-width="2"/>';

      // Secant line through P and Q
      var xsL = Math.max(xMin, 0.7), xsR = Math.min(xMax, 3.35);
      var ysL = y0 + ms * (xsL - x0), ysR = y0 + ms * (xsR - x0);
      g += '<line x1="' + xM(xsL).toFixed(1) + '" y1="' + yM(Math.max(yMin, ysL)).toFixed(1) + '" x2="' + xM(xsR).toFixed(1) + '" y2="' + yM(Math.min(yMax, ysR)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';

      // Parabola x²
      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var x = xMin + ((xMax - xMin) * i) / 100;
        var y = x * x;
        if (y <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Δx, Δy legs
      g += '<line x1="' + xM(x0).toFixed(1) + '" y1="' + yM(y0).toFixed(1) + '" x2="' + xM(xq).toFixed(1) + '" y2="' + yM(y0).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="3 2"/>';
      g += '<line x1="' + xM(xq).toFixed(1) + '" y1="' + yM(y0).toFixed(1) + '" x2="' + xM(xq).toFixed(1) + '" y2="' + yM(yq).toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1.1" stroke-dasharray="3 2"/>';

      // Points P & Q
      g += '<circle cx="' + xM(x0).toFixed(1) + '" cy="' + yM(y0).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + xM(xq).toFixed(1) + '" cy="' + yM(yq).toFixed(1) + '" r="5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t halo" x="' + (xM(x0) - 10).toFixed(1) + '" y="' + (yM(y0) - 10).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="700" style="fill:var(--ok)">P(2, 4)</text>';
      g += '<text class="mono-t halo" x="' + (xM(xq) + (h > 0 ? 10 : -10)).toFixed(1) + '" y="' + (yM(yq) + 4).toFixed(1) + '" text-anchor="' + (h > 0 ? 'start' : 'end') + '" font-size="10.5" font-weight="700" style="fill:var(--risk)">Q</text>';

      [1, 2, 3].forEach(function (v) {
        g += '<text class="mono-t muted-t" x="' + xM(v).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + v + '</text>';
      });

      svgEl.innerHTML = g;
    }

    slider.addEventListener('input', function () {
      if (presets) presets.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.remove('is-active'); });
      draw(parseFloat(slider.value));
    });
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-h]');
        if (!b) return;
        presets.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        var v = parseFloat(b.getAttribute('data-h'));
        slider.value = String(v);
        draw(v);
      });
    }
    draw(1.0);
  }

  /* -------------------------------------------------------------
     Fig. 2 — Approssimazioni lineari con tangente
     ------------------------------------------------------------- */
  function initTangents() {
    var chips = document.getElementById('tan-chips');
    var svgEl = document.getElementById('tan-svg');
    var verdictEl = document.getElementById('tan-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      exp: {
        name: 'eˣ', tanName: '1 + x', x0: 0, xMin: -1.4, xMax: 1.4, yMin: -0.3, yMax: 4.1,
        f: function (x) { return Math.exp(x); }, t: function (x) { return 1 + x; },
        verdict: '$e^x = 1 + x + o(x)$ per $x \\to 0$.'
      },
      sqrt: {
        name: '√x', tanName: '2 + ¼(x − 4)', x0: 4, xMin: 0.4, xMax: 8.5, yMin: 0.2, yMax: 3.3,
        f: function (x) { return Math.sqrt(x); }, t: function (x) { return 2 + 0.25 * (x - 4); },
        verdict: '$\\sqrt{x} = 2 + \\frac{1}{4}(x-4) + o(x-4)$ per $x \\to 4$.'
      },
      inv: {
        name: '1/x', tanName: '1 − x/4', x0: 2, xMin: 0.5, xMax: 4.2, yMin: -0.2, yMax: 1.9,
        f: function (x) { return 1 / x; }, t: function (x) { return 1 - x / 4; },
        verdict: '$1/x = \\frac{1}{2} - \\frac{1}{4}(x-2) + o(x-2) = 1 - \\frac{x}{4} + o(x-2)$.'
      },
      sq: {
        name: 'x²', tanName: '4x − 4', x0: 2, xMin: 0.5, xMax: 3.5, yMin: -0.5, yMax: 11.5,
        f: function (x) { return x * x; }, t: function (x) { return 4 * x - 4; },
        verdict: '$x^2 = 4 + 4(x-2) + (x-2)^2 = 4x - 4 + o(x-2)$.'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 232;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) { return H - padB - ((y - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB); };

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">f(x) = ' + s.name + '</text>';
      g += '<line x1="' + (padL + 160) + '" y1="16" x2="' + (padL + 182) + '" y2="16" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 188) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">T(x) = ' + s.tanName + '</text>';

      var y0line = Math.max(s.yMin, Math.min(s.yMax, 0));
      g += '<line x1="' + padL + '" y1="' + yM(y0line).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(y0line).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      var pf = [], pt = [];
      for (var i = 0; i <= 110; i++) {
        var x = s.xMin + ((s.xMax - s.xMin) * i) / 110;
        var yf = s.f(x), yt = s.t(x);
        if (yf >= s.yMin && yf <= s.yMax) pf.push(xM(x).toFixed(1) + ',' + yM(yf).toFixed(1));
        if (yt >= s.yMin && yt <= s.yMax) pt.push(xM(x).toFixed(1) + ',' + yM(yt).toFixed(1));
      }
      g += '<polyline points="' + pt.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<polyline points="' + pf.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<circle cx="' + xM(s.x0).toFixed(1) + '" cy="' + yM(s.f(s.x0)).toFixed(1) + '" r="5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = '<span>' + s.verdict + '</span><span class="chip ok">x₀ = ' + s.x0 + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-t'));
    });
    draw('exp');
  }

  /* -------------------------------------------------------------
     Fig. 3 — sin x / cos x e le loro derivate
     ------------------------------------------------------------- */
  function initTrigDer() {
    var chips = document.getElementById('trig-chips');
    var svgEl = document.getElementById('trig-svg');
    var verdictEl = document.getElementById('trig-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(k) {
      var W = 880, H = 220;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xMin = -0.3, xMax = 2 * Math.PI + 0.3;
      var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
      var yM = function (y) { return H / 2 + 2 - (y / 1.35) * (H / 2 - padT); };

      var f = k === 'sin' ? Math.sin : Math.cos;
      var df = k === 'sin' ? Math.cos : function (x) { return -Math.sin(x); };
      var fLbl = k === 'sin' ? 'f(x) = sin x' : 'f(x) = cos x';
      var dLbl = k === 'sin' ? "f'(x) = cos x" : "f'(x) = −sin x";

      var g = '';
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + fLbl + '</text>';
      g += '<line x1="' + (padL + 170) + '" y1="16" x2="' + (padL + 192) + '" y2="16" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 198) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">' + dLbl + '</text>';

      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      var pf = [], pd = [];
      for (var i = 0; i <= 160; i++) {
        var x = xMin + ((xMax - xMin) * i) / 160;
        pf.push(xM(x).toFixed(1) + ',' + yM(f(x)).toFixed(1));
        pd.push(xM(x).toFixed(1) + ',' + yM(df(x)).toFixed(1));
      }
      g += '<polyline points="' + pd.join(' ') + '" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<polyline points="' + pf.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      [['0', 0], ['π/2', Math.PI / 2], ['π', Math.PI], ['3π/2', 1.5 * Math.PI], ['2π', 2 * Math.PI]].forEach(function (t) {
        g += '<text class="mono-t muted-t" x="' + xM(t[1]).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">' + t[0] + '</text>';
      });

      svgEl.innerHTML = g;
      verdictEl.innerHTML = k === 'sin'
        ? '<span>In $0$: $\\sin 0 = 0$ ma pendenza $1$. In $\\pi/2$: $\\sin(\\pi/2) = 1$ e pendenza $0$.</span>'
        : '<span>In $0$: $\\cos 0 = 1$ e pendenza $0$. In $\\pi/2$: $\\cos(\\pi/2) = 0$ e pendenza $-1$.</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tr]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-tr'));
    });
    draw('sin');
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quando una funzione f è derivabile in un punto interno x₀?',
        opts: ['Quando f(x₀) esiste.', 'Quando lim (h→0) (f(x₀+h) − f(x₀))/h esiste ed è un numero reale finito.', 'Quando il rapporto incrementale tende a +∞.'],
        answer: 1,
        why: 'La derivata ordinaria richiede che il limite del rapporto incrementale esista e sia finito.'
      },
      {
        q: 'Qual è l\'equazione della retta tangente a f(x) = x² nel punto P(2, 4)?',
        opts: ['y = 4x + 4', 'y = 4x − 4', 'y = 2x'],
        answer: 1,
        why: 'Con f(2) = 4 e f\'(2) = 4: y = 4 + 4(x − 2) = 4x − 4.'
      },
      {
        q: 'Se per h → 0 vale f(3 + h) = 7 − 2h + h², quanto valgono f(3) e f\'(3)?',
        opts: ['f(3) = 7 e f\'(3) = 1', 'f(3) = 7 e f\'(3) = −2', 'f(3) = −2 e f\'(3) = 7'],
        answer: 1,
        why: 'Poiché h² = o(h), il termine lineare è −2h e la costante è 7, quindi f(3) = 7 e f\'(3) = −2.'
      },
      {
        q: 'Su quale dominio vale la formula (√x)\' = 1 / (2√x)?',
        opts: ['x ≥ 0', 'x > 0', 'Tutto ℝ'],
        answer: 1,
        why: 'La funzione √x è definita per x ≥ 0, ma in x = 0 il denominatore si annulla e non esiste derivata finita.'
      },
      {
        q: 'Quale derivata elementare ha un segno negativo?',
        opts: ['(sin x)\' = −cos x', '(cos x)\' = −sin x', '(eˣ)\' = −eˣ'],
        answer: 1,
        why: '(sin x)\' = cos x, (eˣ)\' = eˣ e (cos x)\' = −sin x.'
      },
      {
        q: 'Quanto vale la derivata di f(x) = 1/x per x ≠ 0?',
        opts: ['1/x²', '−1/x²', 'log x'],
        answer: 1,
        why: 'Scrivendo 1/x = x⁻¹ e applicando la regola delle potenze si ottiene −1 · x⁻² = −1/x².'
      }
    ]);
  }

  initSecantHero();
  initTangents();
  initTrigDer();
  initQuiz();
})();
