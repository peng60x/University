/* Unità 07.3 — Polinomio di Taylor e di Maclaurin, resto di Peano e sviluppi notevoli */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function fact(k) {
    var r = 1;
    for (var i = 2; i <= k; i++) r *= i;
    return r;
  }

  /* -------------------------------------------------------------
     Fig. 1 — Approssimazione di Maclaurin interattiva
     ------------------------------------------------------------- */
  function initTaylorHero() {
    var fnChips = document.getElementById('tay-fn-chips');
    var ordChips = document.getElementById('tay-ord-chips');
    var svgEl = document.getElementById('tay-svg');
    var verdictEl = document.getElementById('tay-verdict');
    if (!fnChips || !ordChips || !svgEl || !verdictEl) return;

    var state = { fn: 'exp', n: 3 };

    var specs = {
      exp: {
        name: 'eˣ', xMin: -2.4, xMax: 2.4, yMin: -0.6, yMax: 5.2, probe: 1.0,
        f: function (x) { return Math.exp(x); },
        p: function (x, n) {
          var s = 0;
          for (var j = 0; j <= n; j++) s += Math.pow(x, j) / fact(j);
          return s;
        }
      },
      sin: {
        name: 'sin x', xMin: -3.6, xMax: 3.6, yMin: -1.8, yMax: 1.8, probe: 1.5,
        f: function (x) { return Math.sin(x); },
        p: function (x, n) {
          var s = 0;
          for (var k = 0; 2 * k + 1 <= n; k++) {
            s += Math.pow(-1, k) * Math.pow(x, 2 * k + 1) / fact(2 * k + 1);
          }
          return s;
        }
      },
      cos: {
        name: 'cos x', xMin: -3.6, xMax: 3.6, yMin: -1.8, yMax: 1.8, probe: 1.5,
        f: function (x) { return Math.cos(x); },
        p: function (x, n) {
          var s = 0;
          for (var k = 0; 2 * k <= n; k++) {
            s += Math.pow(-1, k) * Math.pow(x, 2 * k) / fact(2 * k);
          }
          return s;
        }
      },
      log: {
        name: 'log(1+x)', xMin: -0.85, xMax: 2.1, yMin: -2.0, yMax: 1.6, probe: 0.7,
        f: function (x) { return Math.log(1 + x); },
        p: function (x, n) {
          var s = 0;
          for (var j = 1; j <= n; j++) s += Math.pow(-1, j - 1) * Math.pow(x, j) / j;
          return s;
        }
      },
      atan: {
        name: 'arctan x', xMin: -1.8, xMax: 1.8, yMin: -1.5, yMax: 1.5, probe: 0.8,
        f: function (x) { return Math.atan(x); },
        p: function (x, n) {
          var s = 0;
          for (var k = 0; 2 * k + 1 <= n; k++) {
            s += Math.pow(-1, k) * Math.pow(x, 2 * k + 1) / (2 * k + 1);
          }
          return s;
        }
      }
    };

    function draw() {
      var s = specs[state.fn];
      var n = state.n;
      var W = 880, H = 246;
      var padL = 56, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">' + s.name + '</text>';
      g += '<line x1="' + (padL + 120) + '" y1="16" x2="' + (padL + 142) + '" y2="16" stroke="var(--risk)" stroke-width="2.2" stroke-dasharray="6 3"/>';
      g += '<text class="mono-t" x="' + (padL + 148) + '" y="20" font-size="11" font-weight="600" style="fill:var(--risk)">P_' + n + '(x)</text>';
      g += '<line x1="' + (padL + 234) + '" y1="16" x2="' + (padL + 256) + '" y2="16" stroke="var(--ok)" stroke-width="2.8"/>';
      g += '<text class="mono-t" x="' + (padL + 262) + '" y="20" font-size="11" style="fill:var(--ok)">scarto in x=' + s.probe + '</text>';

      // Axes
      g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';

      // Target curve
      var fPts = [];
      for (var i = 0; i <= 160; i++) {
        var x = s.xMin + ((s.xMax - s.xMin) * i) / 160;
        var y = s.f(x);
        if (y >= s.yMin && y <= s.yMax) fPts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      }
      g += '<polyline points="' + fPts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';

      // Polynomial curve (break cleanly if leaving [yMin, yMax])
      var seg = [];
      for (var j = 0; j <= 180; j++) {
        var xp = s.xMin + ((s.xMax - s.xMin) * j) / 180;
        var yp = s.p(xp, n);
        if (yp >= s.yMin && yp <= s.yMax) {
          seg.push(xM(xp).toFixed(1) + ',' + yM(yp).toFixed(1));
        } else if (seg.length > 1) {
          g += '<polyline points="' + seg.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.1" stroke-dasharray="6 3"/>';
          seg = [];
        } else {
          seg = [];
        }
      }
      if (seg.length > 1) {
        g += '<polyline points="' + seg.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2.1" stroke-dasharray="6 3"/>';
      }

      // Probe error vertical bar
      var fv = s.f(s.probe), pv = s.p(s.probe, n);
      var err = Math.abs(fv - pv);
      if (fv >= s.yMin && fv <= s.yMax) {
        g += '<line x1="' + xM(s.probe).toFixed(1) + '" y1="' + yM(fv).toFixed(1) + '" x2="' + xM(s.probe).toFixed(1) + '" y2="' + yM(Math.max(s.yMin, Math.min(s.yMax, pv))).toFixed(1) + '" stroke="var(--ok)" stroke-width="3"/>';
        g += '<circle cx="' + xM(s.probe).toFixed(1) + '" cy="' + yM(fv).toFixed(1) + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.3"/>';
        if (pv >= s.yMin && pv <= s.yMax) {
          g += '<circle cx="' + xM(s.probe).toFixed(1) + '" cy="' + yM(pv).toFixed(1) + '" r="4.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';
        }
      }
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(s.f(0)).toFixed(1) + '" r="4.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">0</text>';
      g += '<text class="mono-t" x="' + xM(s.probe).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--ok)">x=' + s.probe + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML =
        '<span>In $x = ' + s.probe + '$: $f = ' + fv.toFixed(5) + '$, $P_' + n + ' = ' + pv.toFixed(5) + '$.</span>' +
        '<span class="chip ' + (err < 0.01 ? 'ok' : (err < 0.15 ? 'accent' : 'risk')) + '">|errore| ≈ ' + err.toExponential(2) + '</span>';
      renderMath(verdictEl);
    }

    fnChips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fn]');
      if (!b) return;
      fnChips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state.fn = b.getAttribute('data-fn');
      draw();
    });
    ordChips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]');
      if (!b) return;
      ordChips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state.n = parseInt(b.getAttribute('data-n'), 10);
      draw();
    });
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — Schema geometrico errore della retta tangente (p. 10)
     ------------------------------------------------------------- */
  function initErr1Svg() {
    var svgEl = document.getElementById('err1-svg');
    if (!svgEl) return;
    var W = 880, H = 198;
    var padL = 70, padR = 70, padT = 32, padB = 34;
    var xM = function (x) { return padL + (x / 2.2) * (W - padL - padR); };
    var yM = function (y) { return H - padB - (y / 4.2) * (H - padT - padB); };
    var f = function (x) { return 0.65 * Math.exp(0.92 * x); };
    var x0 = 0.55, x1 = 1.65;
    var y0 = f(x0), m = 0.92 * y0;
    var tFn = function (x) { return y0 + m * (x - x0); };

    var g = '';
    g += '<line x1="' + padL + '" y1="' + yM(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

    // Horizontal distance |x - x0|
    var yBar = yM(y0);
    g += '<line x1="' + xM(x0).toFixed(1) + '" y1="' + yBar.toFixed(1) + '" x2="' + xM(x1).toFixed(1) + '" y2="' + yBar.toFixed(1) + '" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>';
    g += '<text class="mono-t" x="' + xM((x0 + x1) / 2).toFixed(1) + '" y="' + (yBar + 18).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--accent)">|x − x₀|</text>';

    // Tangent line
    g += '<line x1="' + xM(0.1).toFixed(1) + '" y1="' + yM(tFn(0.1)).toFixed(1) + '" x2="' + xM(2.05).toFixed(1) + '" y2="' + yM(tFn(2.05)).toFixed(1) + '" stroke="var(--risk)" stroke-width="2.1"/>';

    // Vertical error R1(x)
    g += '<line x1="' + xM(x1).toFixed(1) + '" y1="' + yM(tFn(x1)).toFixed(1) + '" x2="' + xM(x1).toFixed(1) + '" y2="' + yM(f(x1)).toFixed(1) + '" stroke="var(--ok)" stroke-width="3.2"/>';
    g += '<text class="mono-t halo" x="' + (xM(x1) + 12).toFixed(1) + '" y="' + yM((tFn(x1) + f(x1)) / 2 + 0.1).toFixed(1) + '" font-size="11" font-weight="700" style="fill:var(--ok)">R₁(x) = o(x − x₀)</text>';

    // Curve
    var pts = [];
    for (var i = 0; i <= 100; i++) {
      var x = 0.05 + (2.0 * i) / 100;
      var y = f(x);
      if (y <= 4.1) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
    }
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.7"/>';

    // Guide lines and points
    g += '<line x1="' + xM(x0).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(x0).toFixed(1) + '" y2="' + yM(y0).toFixed(1) + '" stroke="var(--border)" stroke-dasharray="2 3"/>';
    g += '<line x1="' + xM(x1).toFixed(1) + '" y1="' + yM(0).toFixed(1) + '" x2="' + xM(x1).toFixed(1) + '" y2="' + yM(tFn(x1)).toFixed(1) + '" stroke="var(--border)" stroke-dasharray="2 3"/>';
    g += '<circle cx="' + xM(x0).toFixed(1) + '" cy="' + yM(y0).toFixed(1) + '" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
    g += '<circle cx="' + xM(x1).toFixed(1) + '" cy="' + yM(f(x1)).toFixed(1) + '" r="4.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.3"/>';
    g += '<circle cx="' + xM(x1).toFixed(1) + '" cy="' + yM(tFn(x1)).toFixed(1) + '" r="4.6" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.3"/>';

    g += '<text class="mono-t" x="' + xM(x0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-weight="700">x₀</text>';
    g += '<text class="mono-t" x="' + xM(x1).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-weight="700">x</text>';
    g += '<text class="mono-t" x="' + xM(1.92).toFixed(1) + '" y="' + (yM(f(1.92)) - 8).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="600" style="fill:var(--accent)">f(x)</text>';
    g += '<text class="mono-t" x="' + xM(1.98).toFixed(1) + '" y="' + (yM(tFn(1.98)) + 16).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="600" style="fill:var(--risk)">T₁(x)</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Errore log-scale per e^{0.1}
     ------------------------------------------------------------- */
  function initExpErrSvg() {
    var svgEl = document.getElementById('exp-err-svg');
    if (!svgEl) return;
    var data = [
      { n: 'n=0', err: 0.10517, lbl: '1.05e−1' },
      { n: 'n=1', err: 0.00517, lbl: '5.17e−3' },
      { n: 'n=2', err: 0.000171, lbl: '1.71e−4' },
      { n: 'n=3', err: 4.25e-6, lbl: '4.25e−6' },
      { n: 'n=5', err: 1.41e-9, lbl: '1.41e−9' },
      { n: 'n=7', err: 2.51e-13, lbl: '2.51e−13' }
    ];
    var W = 880, padL = 94, barMax = 650, rowH = 25, yTop = 22;
    var minLog = -14, maxLog = 0;
    var g = '';
    data.forEach(function (d, i) {
      var y = yTop + i * rowH;
      var lg = Math.log10(d.err);
      var frac = (lg - minLog) / (maxLog - minLog);
      var w = Math.max(12, Math.min(barMax, frac * barMax));
      var col = i >= 4 ? 'var(--ok)' : (i >= 2 ? 'var(--accent)' : 'var(--risk)');
      g += '<text class="mono-t" x="' + (padL - 12) + '" y="' + (y + 13) + '" text-anchor="end" font-size="11" font-weight="700">' + d.n + '</text>';
      g += '<rect x="' + padL + '" y="' + y + '" width="' + barMax + '" height="16" rx="4" fill="var(--surface-2)" stroke="var(--border)" stroke-width="0.8"/>';
      g += '<rect x="' + padL + '" y="' + y + '" width="' + w.toFixed(1) + '" height="16" rx="4" fill="' + col + '" opacity="0.82"/>';
      g += '<text class="mono-t" x="' + (padL + barMax + 14) + '" y="' + (y + 13) + '" font-size="10.5" font-weight="600" style="fill:' + col + '">' + d.lbl + '</text>';
    });
    g += '<text class="mono-t muted-t" x="' + (padL + barMax / 2) + '" y="179" text-anchor="middle" font-size="9.5">barra più corta = errore minore (scala log₁₀ da 10⁻¹⁴ a 10⁰)</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Mappa mnemonica delle 5 famiglie
     ------------------------------------------------------------- */
  function initPatSvg() {
    var svgEl = document.getElementById('pat-svg');
    if (!svgEl) return;
    var rows = [
      { fn: 'eˣ', pow: 'tutte (0,1,2,3…)', sgn: '+ + + +', den: 'j! (fattoriali)', col: 'var(--ok)' },
      { fn: 'sin x', pow: 'dispari (1,3,5,7)', sgn: '+ − + −', den: 'j! (fattoriali)', col: 'var(--accent)' },
      { fn: 'cos x', pow: 'pari (0,2,4,6,8)', sgn: '+ − + − +', den: 'j! (fattoriali)', col: 'var(--accent)' },
      { fn: 'log(1+x)', pow: 'tutte ≥ 1 (1,2,3…)', sgn: '+ − + − +', den: 'j (esponenti)', col: 'var(--risk)' },
      { fn: 'arctan x', pow: 'dispari (1,3,5,7)', sgn: '+ − + −', den: 'j (esponenti)', col: 'var(--risk)' }
    ];
    var g = '';
    var cols = [24, 155, 365, 530];
    g += '<text class="mono-t muted-t" x="' + cols[0] + '" y="22" font-size="10" font-weight="700">FUNZIONE</text>';
    g += '<text class="mono-t muted-t" x="' + cols[1] + '" y="22" font-size="10" font-weight="700">POTENZE PRESENTI</text>';
    g += '<text class="mono-t muted-t" x="' + cols[2] + '" y="22" font-size="10" font-weight="700">SEGNI COEFF.</text>';
    g += '<text class="mono-t muted-t" x="' + cols[3] + '" y="22" font-size="10" font-weight="700">DENOMINATORI</text>';
    g += '<line x1="18" y1="30" x2="862" y2="30" stroke="var(--border-bright)" stroke-width="1"/>';

    rows.forEach(function (r, i) {
      var y = 36 + i * 27;
      g += '<rect x="18" y="' + y + '" width="844" height="23" rx="4" fill="' + (i % 2 === 0 ? 'var(--surface-2)' : 'transparent') + '"/>';
      g += '<text class="mono-t" x="' + cols[0] + '" y="' + (y + 15) + '" font-size="11.5" font-weight="700" style="fill:' + r.col + '">' + r.fn + '</text>';
      g += '<text class="mono-t" x="' + cols[1] + '" y="' + (y + 15) + '" font-size="11">' + r.pow + '</text>';
      g += '<text class="mono-t" x="' + cols[2] + '" y="' + (y + 15) + '" font-size="11" font-weight="600">' + r.sgn + '</text>';
      g += '<text class="mono-t" x="' + cols[3] + '" y="' + (y + 15) + '" font-size="11" font-weight="700" style="fill:' + r.col + '">' + r.den + '</text>';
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
        q: 'Perché nella formula di Taylor compare il divisore j! ?',
        opts: [
          'Per rendere i termini più facili da memorizzare.',
          'Perché derivando j volte (x−x₀)ʲ si ottiene j!, e dividere per j! fa coincidere le derivate nel centro.',
          'Solo quando x₀ = 0 (Maclaurin).',
          'Per garantire la convergenza della serie infinita ovunque.'
        ],
        answer: 1,
        why: 'Q⁽ᵏ⁾(x₀) = k!·aₖ: imponendo Q⁽ᵏ⁾(x₀) = f⁽ᵏ⁾(x₀) segue necessariamente aₖ = f⁽ᵏ⁾(x₀)/k!.'
      },
      {
        q: 'Qual è la forma corretta dello sviluppo di Maclaurin di cos x fino all\'ordine 8?',
        opts: [
          '1 − x²/2 + x⁴/4! − x⁸/8! + o(x⁸)',
          '1 − x²/2 + x⁴/4! − x⁶/6! + x⁸/8! + o(x⁸)',
          '1 − x²/2 + x⁴/4 − x⁶/6 + x⁸/8 + o(x⁸)',
          '1 + x²/2 + x⁴/24 + x⁶/720 + o(x⁸)'
        ],
        answer: 1,
        why: 'Nel PDF p. 12 mancava −x⁶/6! e x⁸/8! aveva segno errato: f⁽⁶⁾(0) = −1 e f⁽⁸⁾(0) = +1.'
      },
      {
        q: 'Quale affermazione sul resto di Peano Rₙ(x) = o((x−x₀)ⁿ) è corretta?',
        opts: [
          'Fornisce un valore numerico esplicito di δ.',
          'Significa che (f(x)−Pₙ(x))/(x−x₀)ⁿ → 0 per x → x₀.',
          'Significa che il termine xⁿ può essere nascosto dentro o(xⁿ).',
          'Richiede che f sia derivabile infinite volte.'
        ],
        answer: 1,
        why: 'Il resto di Peano è una proprietà asintotica: il rapporto con (x−x₀)ⁿ tende a 0 per x → x₀.'
      },
      {
        q: 'Quale coppia di sviluppi usa gli esponenti (j) anziché i fattoriali (j!) al denominatore?',
        opts: [
          'eˣ e sin x',
          'sin x e cos x',
          'log(1+x) e arctan x',
          'eˣ e cos x'
        ],
        answer: 2,
        why: 'log(1+x) = x − x²/2 + x³/3 − … e arctan x = x − x³/3 + x⁵/5 − … hanno denominatori j, non j!.'
      },
      {
        q: 'Quali tra x⁶, −3x⁴, x⁴(eˣ−1) e x³ sono o(x⁴) per x → 0?',
        opts: [
          'Solo x⁶',
          'x⁶ e x⁴(eˣ−1)',
          'x⁶, −3x⁴ e x⁴(eˣ−1)',
          'Solo x³'
        ],
        answer: 1,
        why: 'Dividendo per x⁴: x⁶/x⁴ = x² → 0 e x⁴(eˣ−1)/x⁴ = eˣ−1 → 0; invece −3x⁴/x⁴ = −3 e x³/x⁴ = 1/x.'
      },
      {
        q: 'Quanto vale lim (x → 0) di (arctan x − x)/x³ ?',
        opts: ['0', '−1/6', '−1/3', '1/3'],
        answer: 2,
        why: 'arctan x = x − x³/3 + o(x³), quindi (arctan x − x)/x³ = −1/3 + o(1) → −1/3.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTaylorHero();
    initErr1Svg();
    initExpErrSvg();
    initPatSvg();
    initQuiz();
  });
})();
