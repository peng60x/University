/* Unità 07.4 — Applicazioni di Taylor al calcolo dei limiti e scelta dell'ordine */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Esploratore dei limiti vicino a x = 0
     ------------------------------------------------------------- */
  function initLimHero() {
    var chips = document.getElementById('lim-chips');
    var svgEl = document.getElementById('lim-svg');
    var verdictEl = document.getElementById('lim-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      sin: {
        xMin: -0.9, xMax: 0.9, yMin: 0.15, yMax: 0.42, L: 1 / 3, lLbl: 'L = 1/3 ≈ 0.333',
        f: function (x) { return (Math.sin(x * x) - Math.pow(Math.sin(x), 2)) / Math.pow(x, 4); },
        msg: '<span>$(\\sin(x^2)-\\sin^2 x)/x^4 = (x^4/3 + o(x^4))/x^4 \\to 1/3$.</span><span class="chip ok">L = 1/3</span>'
      },
      logcos: {
        xMin: -0.75, xMax: 0.75, yMin: -0.32, yMax: -0.05, L: -1 / 6, lLbl: 'L = −1/6 ≈ −0.167',
        f: function (x) { return (2 * Math.log(Math.cos(x)) + Math.atan(x * x)) / Math.pow(x, 4); },
        msg: '<span>$(2\\log(\\cos x)+\\arctan(x^2))/x^4 = (-x^4/6 + o(x^4))/x^4 \\to -1/6$.</span><span class="chip ok">L = −1/6</span>'
      },
      oneinf: {
        xMin: -1.1, xMax: 1.1, yMin: 0.85, yMax: 1.0, L: Math.exp(-1 / 12), lLbl: 'L = e⁻¹/¹² ≈ 0.920',
        f: function (x) { return Math.pow((1 - Math.cos(x)) / (0.5 * x * x), 1 / (x * x)); },
        msg: '<span>$((1-\\cos x)/(x^2/2))^{1/x^2} = \\exp(-1/12 + o(1)) \\to e^{-1/12}$.</span><span class="chip accent">L ≈ 0.920</span>'
      },
      sinatan: {
        xMin: -0.85, xMax: 0.85, yMin: -0.05, yMax: 0.25, L: 1 / 6, lLbl: 'L = 1/6 ≈ 0.167',
        f: function (x) { return (Math.sin(x) - Math.atan(x)) / (x * x * x); },
        msg: '<span>$(\\sin x - \\arctan x)/x^3 = ((-1/6 + 1/3)x^3 + o(x^3))/x^3 \\to 1/6$.</span><span class="chip ok">L = 1/6</span>'
      }
    };

    function draw(k) {
      var s = specs[k];
      var W = 880, H = 232;
      var padL = 62, padR = 54, padT = 36, padB = 34;
      var xM = function (x) { return padL + ((x - s.xMin) / (s.xMax - s.xMin)) * (W - padL - padR); };
      var yM = function (y) {
        var yc = Math.max(s.yMin, Math.min(s.yMax, y));
        return H - padB - ((yc - s.yMin) / (s.yMax - s.yMin)) * (H - padT - padB);
      };

      var g = '';
      // Top legend row
      g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.6"/>';
      g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" font-weight="600" style="fill:var(--accent)">quoziente f(x)</text>';
      g += '<line x1="' + (padL + 150) + '" y1="16" x2="' + (padL + 172) + '" y2="16" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t" x="' + (padL + 178) + '" y="20" font-size="11" font-weight="600" style="fill:var(--ok)">' + s.lLbl + '</text>';

      // Vertical axis x=0 and horizontal limit line
      g += '<line x1="' + xM(0).toFixed(1) + '" y1="' + padT + '" x2="' + xM(0).toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3 3"/>';
      g += '<line x1="' + padL + '" y1="' + yM(s.L).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(s.L).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="6 3"/>';

      // Two branches (left & right of 0)
      [[-1, s.xMin, -0.025], [1, 0.025, s.xMax]].forEach(function (br) {
        var pts = [];
        for (var i = 0; i <= 70; i++) {
          var x = br[1] + ((br[2] - br[1]) * i) / 70;
          var y = s.f(x);
          if (isFinite(y) && y >= s.yMin && y <= s.yMax) {
            pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
          }
        }
        if (pts.length > 1) {
          g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
        }
      });

      // Open circle at (0, L)
      g += '<circle cx="' + xM(0).toFixed(1) + '" cy="' + yM(s.L).toFixed(1) + '" r="5.5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.4"/>';
      g += '<text class="mono-t halo" x="' + xM(0).toFixed(1) + '" y="' + (yM(s.L) - 12).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--ok)">' + s.lLbl + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(0).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x = 0</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMin).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="start" font-size="10">' + s.xMin.toFixed(2).replace('-', '−') + '</text>';
      g += '<text class="mono-t muted-t" x="' + xM(s.xMax).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end" font-size="10">+' + s.xMax.toFixed(2) + '</text>';

      svgEl.innerHTML = g;
      verdictEl.innerHTML = s.msg;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-l'));
    });
    draw('sin');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Flusso operativo in 5 passi
     ------------------------------------------------------------- */
  function initPipeSvg() {
    var svgEl = document.getElementById('pipe-svg');
    if (!svgEl) return;
    var steps = [
      { t: '1. Controlla', s: 'dominio e forma' },
      { t: '2. Argomento', s: 't = u(x) → 0' },
      { t: '3. Sviluppa', s: 'ordine ≥ den.' },
      { t: '4. Semplifica', s: 'tieni o(xⁿ)' },
      { t: '5. Leggi L', s: 'o alza ordine' }
    ];
    var bw = 148, gap = 24, x0 = 22;
    var g = '';
    steps.forEach(function (st, i) {
      var x = x0 + i * (bw + gap);
      var col = i === 4 ? 'var(--ok)' : 'var(--accent)';
      g += '<rect x="' + x + '" y="24" width="' + bw + '" height="68" rx="9" fill="var(--surface)" stroke="' + col + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="52" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + col + '">' + st.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="73" text-anchor="middle" font-size="10">' + st.s + '</text>';
      if (i < 4) {
        g += '<line x1="' + (x + bw + 3) + '" y1="58" x2="' + (x + bw + gap - 4) + '" y2="58" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Convergenza di (1 + 1/x)^x verso e dal basso
     ------------------------------------------------------------- */
  function initEulerSvg() {
    var svgEl = document.getElementById('euler-svg');
    if (!svgEl) return;
    var W = 880, H = 188;
    var padL = 62, padR = 54, padT = 34, padB = 34;
    var xMin = 2, xMax = 40, yMin = 2.2, yMax = 2.82;
    var eVal = Math.E;
    var xM = function (x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); };
    var yM = function (y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return H - padB - ((yc - yMin) / (yMax - yMin)) * (H - padT - padB);
    };

    var g = '';
    g += '<line x1="' + padL + '" y1="16" x2="' + (padL + 22) + '" y2="16" stroke="var(--accent)" stroke-width="2.5"/>';
    g += '<text class="mono-t" x="' + (padL + 28) + '" y="20" font-size="11" style="fill:var(--accent)">(1 + 1/x)ˣ</text>';
    g += '<line x1="' + (padL + 126) + '" y1="16" x2="' + (padL + 148) + '" y2="16" stroke="var(--risk)" stroke-width="1.9" stroke-dasharray="5 3"/>';
    g += '<text class="mono-t" x="' + (padL + 154) + '" y="20" font-size="11" style="fill:var(--risk)">e − e/(2x)</text>';
    g += '<line x1="' + (padL + 248) + '" y1="16" x2="' + (padL + 270) + '" y2="16" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="4 3"/>';
    g += '<text class="mono-t" x="' + (padL + 276) + '" y="20" font-size="11" style="fill:var(--ok)">e ≈ 2.7183</text>';

    g += '<line x1="' + padL + '" y1="' + yM(eVal).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yM(eVal).toFixed(1) + '" stroke="var(--ok)" stroke-width="1.7" stroke-dasharray="5 3"/>';

    var pts = [], apPts = [];
    for (var i = 0; i <= 100; i++) {
      var x = xMin + ((xMax - xMin) * i) / 100;
      var y = Math.pow(1 + 1 / x, x);
      var ya = eVal - eVal / (2 * x);
      if (y >= yMin && y <= yMax) pts.push(xM(x).toFixed(1) + ',' + yM(y).toFixed(1));
      if (ya >= yMin && ya <= yMax) apPts.push(xM(x).toFixed(1) + ',' + yM(ya).toFixed(1));
    }
    g += '<polyline points="' + apPts.join(' ') + '" fill="none" stroke="var(--risk)" stroke-width="2" stroke-dasharray="5 3"/>';
    g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    g += '<text class="mono-t muted-t" x="' + xM(5).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x=5</text>';
    g += '<text class="mono-t muted-t" x="' + xM(20).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10">x=20</text>';
    g += '<text class="mono-t muted-t" x="' + xM(40).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end" font-size="10">x=40</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Barre dei 7 limiti finiti del PDF
     ------------------------------------------------------------- */
  function initBarsSvg() {
    var svgEl = document.getElementById('bars-svg');
    if (!svgEl) return;
    var items = [
      { lbl: 'Es. 3b (+1)', val: -1.5, txt: '−3/2 = −1.500' },
      { lbl: 'Es. 5 (Eulero)', val: -Math.E / 2, txt: '−e/2 ≈ −1.359' },
      { lbl: 'Es. 4 (radice)', val: -0.5, txt: '−1/2 = −0.500' },
      { lbl: 'Es. 2 (log cos)', val: -1 / 6, txt: '−1/6 ≈ −0.167' },
      { lbl: 'Es. 7 (rad. 5ª)', val: -2 / 25, txt: '−2/25 = −0.080' },
      { lbl: 'Es. 1 (seno)', val: 1 / 3, txt: '+1/3 ≈ +0.333' },
      { lbl: 'Es. 6 (1^∞)', val: Math.exp(-1 / 12), txt: 'e⁻¹/¹² ≈ +0.920' }
    ];
    var xMin = -1.7, xMax = 1.2;
    var xL = 148, xR = 720;
    var xM = function (v) { return xL + ((v - xMin) / (xMax - xMin)) * (xR - xL); };
    var xz = xM(0);
    var g = '';
    g += '<line x1="' + xz.toFixed(1) + '" y1="14" x2="' + xz.toFixed(1) + '" y2="180" stroke="var(--border-bright)" stroke-width="1.3"/>';
    items.forEach(function (it, i) {
      var y = 18 + i * 24;
      var xv = xM(it.val);
      var bx = Math.min(xz, xv), bw = Math.abs(xv - xz);
      var col = it.val >= 0 ? 'var(--ok)' : 'var(--accent)';
      g += '<text class="mono-t" x="' + (xL - 12) + '" y="' + (y + 13) + '" text-anchor="end" font-size="10.5" font-weight="600">' + it.lbl + '</text>';
      g += '<rect x="' + bx.toFixed(1) + '" y="' + (y + 2) + '" width="' + Math.max(4, bw).toFixed(1) + '" height="14" rx="3" fill="' + col + '" opacity="0.82"/>';
      g += '<text class="mono-t" x="' + (xR + 12) + '" y="' + (y + 13) + '" font-size="10.5" font-weight="700" style="fill:' + col + '">' + it.txt + '</text>';
    });
    g += '<text class="mono-t muted-t" x="' + xz.toFixed(1) + '" y="193" text-anchor="middle" font-size="9.5">0</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Perché nello sviluppo di (sin(x²) − (sin x)²)/x⁴ l\'ordine 1 del seno non basta?',
        opts: [
          'Perché sin(x²) non è derivabile in 0.',
          'Perché i termini x² si cancellano lasciando o(x²)/x⁴ = o(1)/x², inconcludente.',
          'Perché (sin x)² tende a 1.',
          'Perché il denominatore tende a ∞.'
        ],
        answer: 1,
        why: 'Servono termini fino a x⁴: sin x = x − x³/6 + o(x³) genera il termine −x⁴/3 nel quadrato.'
      },
      {
        q: 'Quanto vale lim (x → 0) di (2 log(cos x) + arctan(x²))/x⁴ ?',
        opts: ['−1/6', '1/6', '−1/12', '0'],
        answer: 0,
        why: '2 log(cos x) = −x² − x⁴/6 + o(x⁴) e arctan(x²) = x² + o(x⁴), quindi il rapporto tende a −1/6.'
      },
      {
        q: 'Qual è la differenza tra le due versioni dell\'esempio 3: costante −1 contro +1?',
        opts: [
          'Entrambe valgono −3/2.',
          'Con −1 il numeratore tende a −2 (limite −∞); con +1 è 0/0 e vale −3/2.',
          'Con +1 diverge a +∞.',
          'Con −1 è una forma 1^∞.'
        ],
        answer: 1,
        why: 'Controllare sempre prima il valore limite evita calcoli inutili e individua le vere cancellazioni.'
      },
      {
        q: 'Quanto vale lim (x → +∞) di x · (log(1 − 1/√x) + 1/√x) ?',
        opts: ['0', '−1/2', '1/2', '−1'],
        answer: 1,
        why: 'Con t = −1/√x: log(1+t) = −1/√x − 1/(2x) + o(1/x). Sommando 1/√x e moltiplicando per x resta −1/2.'
      },
      {
        q: 'Quale affermazione descrive la convergenza di (1 + 1/x)ˣ verso e per x → +∞?',
        opts: [
          'Si avvicina ad e dall\'alto con errore ≈ +e/(2x).',
          'Si avvicina ad e dal basso con errore ≈ −e/(2x).',
          'x((1+1/x)ˣ − e) tende a 0.',
          'x((1+1/x)ˣ − e) tende a −1/2.'
        ],
        answer: 1,
        why: '(1+1/x)ˣ = e·(1 − 1/(2x) + o(1/x)), quindi lo scarto rispetto a e vale −e/(2x) + o(1/x).'
      },
      {
        q: 'Qual è lo sviluppo corretto di (1 + t)¹/⁵ fino al secondo ordine per t → 0?',
        opts: [
          '1 + t/5 + t²/25 + o(t²)',
          '1 + t/5 − 2t²/25 + o(t²)',
          '1 + t/5 − t²/10 + o(t²)',
          '1 + t/5 + o(t²)'
        ],
        answer: 1,
        why: 'α(α−1)/2 = (1/5)·(−4/5)/2 = −2/25.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLimHero();
    initPipeSvg();
    initEulerSvg();
    initBarsSvg();
    initQuiz();
  });
})();
