/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.6 Funzioni trigonometriche: seno, coseno e tangente
 */
(function () {
  'use strict';

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 3;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Circonferenza goniometrica interattiva
     ------------------------------------------------------------- */
  function initUnitCircle() {
    var slider = document.getElementById('uc-deg');
    var degVal = document.getElementById('uc-deg-val');
    var presets = document.getElementById('uc-presets');
    var svgEl = document.getElementById('uc-svg');
    var statsEl = document.getElementById('uc-stats');
    if (!slider || !svgEl || !statsEl) return;

    var EXACT = {
      '-90': { rad: '−π/2', s: '−1', c: '0', t: 'Non def.' },
      '0': { rad: '0', s: '0', c: '1', t: '0' },
      '30': { rad: 'π/6', s: '1/2', c: '√3/2', t: '√3/3' },
      '45': { rad: 'π/4', s: '√2/2', c: '√2/2', t: '1' },
      '60': { rad: 'π/3', s: '√3/2', c: '1/2', t: '√3' },
      '90': { rad: 'π/2', s: '1', c: '0', t: 'Non def.' },
      '180': { rad: 'π', s: '0', c: '−1', t: '0' },
      '270': { rad: '3π/2', s: '−1', c: '0', t: 'Non def.' },
      '360': { rad: '2π', s: '0', c: '1', t: '0' }
    };

    function draw() {
      var deg = parseInt(slider.value, 10);
      var rad = (deg * Math.PI) / 180;
      var c = Math.cos(rad), s = Math.sin(rad);
      degVal.textContent = String(deg).replace('-', '−') + '°';

      var cx = 180, cy = 160, R = 112;
      var px = cx + c * R;
      var py = cy - s * R;

      var g = '';
      // Subtle axes & circle
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border-bright)" stroke-width="1.5"/>';
      g += '<line x1="36" y1="' + cy + '" x2="324" y2="' + cy + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="302" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t" x="326" y="' + (cy + 4) + '" font-size="11">x</text>';
      g += '<text class="mono-t muted-t" x="' + cx + '" y="13" text-anchor="middle" font-size="11">y</text>';

      // Arc from 0 to rad
      var arcR = 32;
      if (deg !== 0) {
        var absDeg = Math.min(359.5, Math.abs(deg));
        var endR = (deg > 0 ? absDeg : -absDeg) * (Math.PI / 180);
        var ax = cx + Math.cos(endR) * arcR;
        var ay = cy - Math.sin(endR) * arcR;
        var large = absDeg > 180 ? 1 : 0;
        var sweep = deg > 0 ? 0 : 1;
        g += '<path d="M ' + (cx + arcR) + ' ' + cy + ' A ' + arcR + ' ' + arcR + ' 0 ' + large + ' ' + sweep + ' ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
      }

      // Projections: cos (amber) & sin (ok)
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + cy + '" stroke="var(--warn)" stroke-width="4.2"/>';
      g += '<line x1="' + px + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '" stroke="var(--ok)" stroke-width="4.2"/>';
      g += '<line x1="' + px + '" y1="' + py + '" x2="' + cx + '" y2="' + py + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3 2"/>';

      // Radius 1
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '" stroke="var(--text-dim)" stroke-width="1.8"/>';
      g += '<circle cx="' + (cx + R) + '" cy="' + cy + '" r="3.5" fill="var(--text-dim)"/>';
      g += '<circle cx="' + px + '" cy="' + py + '" r="6.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.6"/>';

      // Labels
      var lx = cx + c * (R + 22);
      var ly = Math.abs(s) < 0.12 ? cy - 12 : (cy - s * (R + 22));
      g += '<text class="mono-t accent-t halo" x="' + lx.toFixed(1) + '" y="' + (ly + (Math.abs(s) < 0.12 ? 0 : 4)).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600">Pα</text>';
      if (Math.abs(c) > 0.25) {
        g += '<text class="mono-t warn-t halo" x="' + ((cx + px) / 2).toFixed(1) + '" y="' + (cy + (s >= 0 ? 18 : -10)) + '" text-anchor="middle" font-size="10.5" font-weight="600">cos α</text>';
      }
      if (Math.abs(s) > 0.25) {
        g += '<text class="mono-t ok-t halo" x="' + (px + (c >= 0 ? 8 : -8)).toFixed(1) + '" y="' + ((cy + py) / 2 + 4).toFixed(1) + '" text-anchor="' + (c >= 0 ? 'start' : 'end') + '" font-size="10.5" font-weight="600">sin α</text>';
      }
      svgEl.innerHTML = g;

      var ex = EXACT[String(deg)];
      var tanStr = Math.abs(c) < 1e-6 ? 'Non def.' : (ex ? ex.t : fmtIt(s / c, 3));
      var sinStr = ex ? ex.s : fmtIt(s, 3);
      var cosStr = ex ? ex.c : fmtIt(c, 3);
      var radStr = ex ? ex.rad : fmtIt(rad, 3) + ' rad';
      var normDeg = ((deg % 360) + 360) % 360;
      var quad = (normDeg === 0 || normDeg === 90 || normDeg === 180 || normDeg === 270) ? 'su asse' : (normDeg < 90 ? 'I quadrante' : (normDeg < 180 ? 'II quadrante' : (normDeg < 270 ? 'III quadrante' : 'IV quadrante')));

      statsEl.innerHTML =
        '<div class="uc-stat"><small>Angolo α</small><strong style="color:var(--accent);">' + radStr + ' (' + String(deg).replace('-', '−') + '°)</strong></div>' +
        '<div class="uc-stat"><small>Quadrante</small><strong>' + quad + '</strong></div>' +
        '<div class="uc-stat"><small>cos α (ascissa)</small><strong style="color:var(--warn);">' + cosStr + '</strong></div>' +
        '<div class="uc-stat"><small>sin α (ordinata)</small><strong style="color:var(--ok);">' + sinStr + '</strong></div>' +
        '<div class="uc-stat"><small>tan α = sin/cos</small><strong>' + tanStr + '</strong></div>' +
        '<div class="uc-stat"><small>Identità</small><strong>sin²α + cos²α = 1</strong></div>';

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', parseInt(b.getAttribute('data-deg'), 10) === deg);
        });
      }
    }

    slider.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-deg]');
        if (!b) return;
        slider.value = b.getAttribute('data-deg');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 2 — 16 angoli principali in radianti
     ------------------------------------------------------------- */
  function initAngles16() {
    var svgEl = document.getElementById('ang16-svg');
    if (!svgEl) return;
    var cx = 180, cy = 160, R = 104;
    var ANGS = [
      [0, '0, 2π'], [30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'],
      [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [180, 'π'],
      [210, '7π/6'], [225, '5π/4'], [240, '4π/3'], [270, '3π/2'],
      [300, '5π/3'], [315, '7π/4'], [330, '11π/6']
    ];
    var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border-bright)" stroke-width="1.4"/>';
    g += '<line x1="46" y1="' + cy + '" x2="314" y2="' + cy + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
    g += '<line x1="' + cx + '" y1="26" x2="' + cx + '" y2="294" stroke="var(--border-bright)" stroke-width="1.2"/>';
    ANGS.forEach(function (item) {
      var r = (item[0] * Math.PI) / 180;
      var px = cx + Math.cos(r) * R;
      var py = cy - Math.sin(r) * R;
      var lx = cx + Math.cos(r) * (R + 28);
      var ly = item[0] === 0 ? cy - 12 : (item[0] === 180 ? cy - 12 : cy - Math.sin(r) * (R + 24));
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>';
      g += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3.4" fill="var(--accent)"/>';
      g += '<text class="mono-t halo" x="' + lx.toFixed(1) + '" y="' + (ly + (item[0] === 0 || item[0] === 180 ? 0 : 3.5)).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="600" style="fill:var(--text-dim);">' + item[1] + '</text>';
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Sinusoide, cosinusoide e periodo T = 2pi
     ------------------------------------------------------------- */
  function initWaveLab() {
    var chips = document.getElementById('wave-chips');
    var svgEl = document.getElementById('wave-svg');
    var verdictEl = document.getElementById('wave-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xMin = -6.5, xMax = 6.7, yMin = -1.45, yMax = 1.65;
      var xM = function (v) { return 56 + ((v - xMin) / (xMax - xMin)) * 768; };
      var yM = function (v) { return 208 - ((v - yMin) / (yMax - yMin)) * 184; };

      var g = '<rect x="56" y="' + yM(1) + '" width="768" height="' + (yM(-1) - yM(1)) + '" fill="var(--accent-dim)" opacity="0.35"/>';
      g += '<line x1="48" y1="' + yM(1) + '" x2="832" y2="' + yM(1) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="4 3"/>';
      g += '<line x1="48" y1="' + yM(-1) + '" x2="832" y2="' + yM(-1) + '" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="4 3"/>';
      g += '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="214" stroke="var(--border-bright)" stroke-width="1.3"/>';

      [[-2 * Math.PI, '−2π'], [-3 * Math.PI / 2, '−3π/2'], [-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [3 * Math.PI / 2, '3π/2'], [2 * Math.PI, '2π']].forEach(function (tk) {
        g += '<line x1="' + xM(tk[0]) + '" y1="' + (yM(0) - 4) + '" x2="' + xM(tk[0]) + '" y2="' + (yM(0) + 4) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        g += '<text class="mono-t muted-t halo" x="' + xM(tk[0]) + '" y="' + (yM(0) + 17) + '" text-anchor="middle" font-size="9.5">' + tk[1] + '</text>';
      });

      function curve(fn, col) {
        var pts = [];
        for (var i = 0; i <= 180; i++) {
          var xv = -2 * Math.PI + (4 * Math.PI * i) / 180;
          pts.push(xM(xv).toFixed(1) + ',' + yM(fn(xv)).toFixed(1));
        }
        return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linejoin="round"/>';
      }

      if (mode === 'sin' || mode === 'both') g += curve(Math.sin, 'var(--ok)');
      if (mode === 'cos' || mode === 'both') g += curve(Math.cos, 'var(--warn)');

      // Period dimension rail T = 2pi
      g += '<path d="M ' + xM(0) + ' 34 H ' + xM(2 * Math.PI) + '" stroke="var(--accent)" stroke-width="1.6" marker-start="url(#ah-accent)" marker-end="url(#ah-accent)"/>';
      g += '<text class="mono-t accent-t halo" x="' + ((xM(0) + xM(2 * Math.PI)) / 2) + '" y="27" text-anchor="middle" font-size="11" font-weight="600">T = 2π</text>';
      svgEl.innerHTML = g;

      if (mode === 'sin') {
        verdictEl.innerHTML = '<span>Seno: zeri in $x = k\\pi$, max $1$ in $\\frac{\\pi}{2}+2k\\pi$, min $-1$ in $\\frac{3\\pi}{2}+2k\\pi$.</span><span class="chip ok">sin x · dispari</span>';
      } else if (mode === 'cos') {
        verdictEl.innerHTML = '<span>Coseno: zeri in $x = \\frac{\\pi}{2}+k\\pi$, max $1$ in $2k\\pi$, min $-1$ in $\\pi+2k\\pi$.</span><span class="chip warn">cos x · pari</span>';
      } else {
        verdictEl.innerHTML = '<span>Entrambe limitate in $[-1, 1]$ con periodo fondamentale $T = 2\\pi$.</span><span class="chip accent">verde: sin x · ambra: cos x</span>';
      }
      if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wv]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-wv'));
    });
    draw('both');
  }

  /* -------------------------------------------------------------
     Fig. 4 — Parità: alpha vs -alpha sulla circonferenza
     ------------------------------------------------------------- */
  function initParityCircle() {
    var slider = document.getElementById('par-deg');
    var valEl = document.getElementById('par-deg-val');
    var svgEl = document.getElementById('par-uc-svg');
    if (!slider || !svgEl) return;

    function draw() {
      var deg = parseInt(slider.value, 10);
      valEl.textContent = deg + '°';
      var r = (deg * Math.PI) / 180;
      var cx = 180, cy = 140, R = 98;
      var px = cx + Math.cos(r) * R;
      var py1 = cy - Math.sin(r) * R;
      var py2 = cy + Math.sin(r) * R;

      var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border-bright)" stroke-width="1.4"/>';
      g += '<line x1="46" y1="' + cy + '" x2="314" y2="' + cy + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="262" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + cy + '" stroke="var(--warn)" stroke-width="3.6"/>';
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py1 + '" stroke="var(--text-dim)" stroke-width="1.5"/>';
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py2 + '" stroke="var(--text-dim)" stroke-width="1.5"/>';
      g += '<line x1="' + px + '" y1="' + py1 + '" x2="' + px + '" y2="' + py2 + '" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="4 3"/>';
      g += '<circle cx="' + px + '" cy="' + py1 + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + px + '" cy="' + py2 + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      var absCos = Math.abs(Math.cos(r));
      var side = Math.cos(r) >= 0 ? 1 : -1;
      var inward = absCos > 0.7;
      var anc = inward ? (side > 0 ? 'end' : 'start') : (side > 0 ? 'start' : 'end');
      var lx = px + (inward ? -side : side) * 10;
      g += '<text class="mono-t ok-t halo" x="' + lx + '" y="' + (py1 - 6) + '" text-anchor="' + anc + '" font-size="10.5" font-weight="600">(cos α, sin α)</text>';
      g += '<text class="mono-t accent-t halo" x="' + lx + '" y="' + (py2 + 12) + '" text-anchor="' + anc + '" font-size="10.5" font-weight="600">(cos α, −sin α)</text>';
      svgEl.innerHTML = g;
    }

    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 5 — Grafico di y = tan(x)
     ------------------------------------------------------------- */
  function initTanPlot() {
    var svgEl = document.getElementById('tan-svg');
    if (!svgEl) return;
    var xMin = -5.1, xMax = 5.1, yMin = -4.0, yMax = 4.0;
    var xM = function (v) { return 56 + ((v - xMin) / (xMax - xMin)) * 768; };
    var yM = function (v) { return 212 - ((v - yMin) / (yMax - yMin)) * 188; };

    var g = '<line x1="48" y1="' + yM(0) + '" x2="832" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xM(0) + '" y1="18" x2="' + xM(0) + '" y2="218" stroke="var(--border-bright)" stroke-width="1.3"/>';

    [[-3 * Math.PI / 2, '−3π/2'], [-Math.PI / 2, '−π/2'], [Math.PI / 2, 'π/2'], [3 * Math.PI / 2, '3π/2']].forEach(function (a) {
      g += '<line x1="' + xM(a[0]) + '" y1="20" x2="' + xM(a[0]) + '" y2="216" stroke="var(--risk)" stroke-width="1.4" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t risk-t halo" x="' + xM(a[0]) + '" y="232" text-anchor="middle" font-size="9.5" font-weight="600">' + a[1] + '</text>';
    });

    [[-4.45, -1.83], [-1.31, 1.31], [1.83, 4.45]].forEach(function (seg) {
      var pts = [];
      for (var i = 0; i <= 80; i++) {
        var xv = seg[0] + ((seg[1] - seg[0]) * i) / 80;
        var yv = Math.tan(xv);
        if (yv >= yMin && yv <= yMax) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.6"/>';
    });

    [[-Math.PI, '−π'], [0, '0'], [Math.PI, 'π']].forEach(function (z) {
      g += '<circle cx="' + xM(z[0]) + '" cy="' + yM(0) + '" r="4.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.3"/>';
      g += '<text class="mono-t ok-t halo" x="' + xM(z[0]) + '" y="' + (yM(0) - 10) + '" text-anchor="middle" font-size="10" font-weight="600">' + z[1] + '</text>';
    });

    // Period T = pi rail
    g += '<path d="M ' + xM(0) + ' 32 H ' + xM(Math.PI) + '" stroke="var(--accent)" stroke-width="1.5" marker-start="url(#ah-accent)" marker-end="url(#ah-accent)"/>';
    g += '<text class="mono-t accent-t halo" x="' + ((xM(0) + xM(Math.PI)) / 2) + '" y="26" text-anchor="middle" font-size="10.5" font-weight="600">T = π</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'A quanti radianti corrisponde un angolo di 60°?',
        opts: ['π/6', 'π/4', 'π/3'],
        answer: 2,
        why: '60° · (π / 180) = π/3.'
      },
      {
        q: 'Quali sono le coordinate del punto Pα sulla circonferenza goniometrica?',
        opts: ['(sin α, cos α)', '(cos α, sin α)', '(tan α, 1)'],
        answer: 1,
        why: 'Il coseno è l\'ascissa (x) e il seno è l\'ordinata (y).'
      },
      {
        q: 'In quale quadrante si ha sin α > 0 e cos α < 0?',
        opts: ['I quadrante', 'II quadrante', 'IV quadrante'],
        answer: 1,
        why: 'Nel II quadrante le ascisse sono negative (cos < 0) e le ordinate positive (sin > 0).'
      },
      {
        q: 'Qual è la parità rispettivamente di seno, coseno e tangente?',
        opts: ['Pari, dispari, pari', 'Dispari, pari, dispari', 'Tutte e tre dispari'],
        answer: 1,
        why: 'sin(−x) = −sin x (dispari), cos(−x) = cos x (pari), tan(−x) = −tan x (dispari).'
      },
      {
        q: 'Per quali valori di x NON è definita la funzione tangente?',
        opts: ['x = kπ (k ∈ ℤ)', 'x = π/2 + kπ (k ∈ ℤ)', 'x = 2kπ (k ∈ ℤ)'],
        answer: 1,
        why: 'tan x = sin x / cos x non è definita quando cos x = 0, cioè x = π/2 + kπ.'
      },
      {
        q: 'Qual è il periodo fondamentale della funzione tangente?',
        opts: ['2π', 'π', 'π/2'],
        answer: 1,
        why: 'Dopo mezzo giro sin e cos cambiano entrambi segno, quindi il loro rapporto resta invariato: tan(x + π) = tan x.'
      }
    ]);
  }

  initUnitCircle();
  initAngles16();
  initWaveLab();
  initParityCircle();
  initTanPlot();
  initQuiz();
})();
