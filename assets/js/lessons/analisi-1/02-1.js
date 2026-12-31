/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 02.1 Definizione di funzione, dominio, immagine, iniettività, suriettività e biettività
 */
(function () {
  'use strict';

  var esc = function (s) {
    return window.LezioniUI ? window.LezioniUI.esc(s) : String(s);
  };

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  function fmtIt(num, d) {
    var digits = typeof d === 'number' ? d : 2;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Quattro schemi bipartiti A -> B
     ------------------------------------------------------------- */
  function buildBipartiteSvg(dom, cod, edges) {
    var g = '<svg viewBox="0 0 210 128" aria-hidden="true">';
    // Domain & codomain ovals
    g += '<rect x="14" y="16" width="58" height="102" rx="26" fill="var(--accent-dim)" stroke="var(--accent-line)" stroke-width="1.3"/>';
    g += '<rect x="138" y="16" width="58" height="102" rx="26" fill="var(--surface-2)" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<text class="mono-t accent-t" x="43" y="11" text-anchor="middle" font-size="9.5" font-weight="600">A</text>';
    g += '<text class="mono-t dim-t" x="167" y="11" text-anchor="middle" font-size="9.5" font-weight="600">B</text>';

    var dy = function (i, n) { return 34 + (n === 1 ? 33 : (i * 66) / (n - 1)); };

    // Arrows first
    edges.forEach(function (e) {
      var y1 = dy(e[0], dom.length);
      var y2 = dy(e[1], cod.length);
      var col = e[2] || 'var(--accent)';
      var mk = col === 'var(--ok)' ? 'ah-ok' : (col === 'var(--warn)' ? 'ah-main' : 'ah-accent');
      g += '<line x1="56" y1="' + y1 + '" x2="152" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.7" marker-end="url(#' + mk + ')"/>';
    });

    dom.forEach(function (lbl, i) {
      var y = dy(i, dom.length);
      g += '<circle cx="43" cy="' + y + '" r="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>';
      g += '<text class="mono-t" x="43" y="' + (y + 3.5) + '" text-anchor="middle" font-size="9.5" font-weight="600">' + esc(lbl) + '</text>';
    });

    cod.forEach(function (lbl, j) {
      var y = dy(j, cod.length);
      var hitCount = edges.filter(function (e) { return e[1] === j; }).length;
      var st = hitCount === 0 ? 'var(--border-bright)' : (hitCount === 1 ? 'var(--ok)' : 'var(--warn)');
      var fl = hitCount === 0 ? 'var(--surface)' : (hitCount === 1 ? 'var(--ok-dim)' : 'var(--warn-dim)');
      g += '<circle cx="167" cy="' + y + '" r="10" fill="' + fl + '" stroke="' + st + '" stroke-width="1.5"' + (hitCount === 0 ? ' stroke-dasharray="2.5 2"' : '') + '/>';
      g += '<text class="mono-t" x="167" y="' + (y + 3.5) + '" text-anchor="middle" font-size="9.5" font-weight="600">' + esc(lbl) + '</text>';
    });
    g += '</svg>';
    return g;
  }

  function initOverviewMaps() {
    var wrap = document.getElementById('overview-maps');
    if (!wrap) return;
    var cards = [
      {
        title: 'Funzione', chip: 'generica', cls: '',
        svg: buildBipartiteSvg(['x₁', 'x₂', 'x₃'], ['y₁', 'y₂', 'y₃', 'y₄'], [[0, 0], [1, 2, 'var(--warn)'], [2, 2, 'var(--warn)']]),
        desc: 'y₂, y₄ non raggiunti; y₃ colpito 2 volte'
      },
      {
        title: 'Iniettiva', chip: '≤ 1 freccia', cls: 'accent',
        svg: buildBipartiteSvg(['x₁', 'x₂', 'x₃'], ['y₁', 'y₂', 'y₃', 'y₄'], [[0, 0, 'var(--ok)'], [1, 2, 'var(--ok)'], [2, 3, 'var(--ok)']]),
        desc: 'nessuna y riceve più di una freccia'
      },
      {
        title: 'Suriettiva', chip: '≥ 1 freccia', cls: 'ok',
        svg: buildBipartiteSvg(['x₁', 'x₂', 'x₃', 'x₄'], ['y₁', 'y₂', 'y₃'], [[0, 0, 'var(--ok)'], [1, 1, 'var(--warn)'], [2, 1, 'var(--warn)'], [3, 2, 'var(--ok)']]),
        desc: 'tutto B è raggiunto (f(A) = B)'
      },
      {
        title: 'Biettiva', chip: '= 1 freccia', cls: 'ok',
        svg: buildBipartiteSvg(['x₁', 'x₂', 'x₃'], ['y₁', 'y₂', 'y₃'], [[0, 0, 'var(--ok)'], [1, 1, 'var(--ok)'], [2, 2, 'var(--ok)']]),
        desc: 'corrispondenza uno a uno'
      }
    ];
    wrap.innerHTML = cards.map(function (c) {
      return '<div class="map-card">' +
        '<div class="map-card-head"><strong>' + esc(c.title) + '</strong><span class="chip ' + c.cls + '">' + esc(c.chip) + '</span></div>' +
        c.svg +
        '<p>' + esc(c.desc) + '</p>' +
        '</div>';
    }).join('');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Criterio delle rette orizzontali interattivo
     ------------------------------------------------------------- */
  function initHltLab() {
    var fnWrap = document.getElementById('hlt-fn');
    var yEl = document.getElementById('hlt-y');
    var yVal = document.getElementById('hlt-y-val');
    var presets = document.getElementById('hlt-presets');
    var svgEl = document.getElementById('hlt-svg');
    var statusEl = document.getElementById('hlt-status');
    if (!svgEl || !yEl || !statusEl) return;

    var curFn = 'x3';

    var FNS = {
      x3: {
        name: '$f(x) = x^3$', sig: '$\\mathbb{R} \\to \\mathbb{R}$',
        inj: true, sur: true, bij: true, img: '$\\mathbb{R}$',
        fn: function (x) { return x * x * x; },
        xMin: -2.6, xMax: 2.6, dMin: -2.6, dMax: 2.6,
        solve: function (y) { return [Math.cbrt(y)]; },
        yMinCod: -999
      },
      x2: {
        name: '$g(x) = x^2$', sig: '$\\mathbb{R} \\to \\mathbb{R}$',
        inj: false, sur: false, bij: false, img: '$[0, +\\infty)$',
        fn: function (x) { return x * x; },
        xMin: -2.6, xMax: 2.6, dMin: -2.6, dMax: 2.6,
        solve: function (y) {
          if (y < 0) return [];
          if (Math.abs(y) < 1e-9) return [0];
          return [-Math.sqrt(y), Math.sqrt(y)];
        },
        yMinCod: -999
      },
      exp2: {
        name: '$f(x) = 2^x$', sig: '$\\mathbb{R} \\to \\mathbb{R}$',
        inj: true, sur: false, bij: false, img: '$(0, +\\infty)$',
        fn: function (x) { return Math.pow(2, x); },
        xMin: -3.2, xMax: 2.6, dMin: -3.2, dMax: 2.6,
        solve: function (y) { return y > 0 ? [Math.log2(y)] : []; },
        yMinCod: -999
      },
      x2r: {
        name: '$f(x) = x^2$', sig: '$[0, +\\infty) \\to [0, +\\infty)$',
        inj: true, sur: true, bij: true, img: '$[0, +\\infty)$',
        fn: function (x) { return x * x; },
        xMin: -2.6, xMax: 2.6, dMin: 0, dMax: 2.6,
        solve: function (y) { return y >= 0 ? [Math.sqrt(y)] : []; },
        yMinCod: 0
      }
    };

    function draw() {
      var spec = FNS[curFn];
      var y = parseFloat(yEl.value);
      yVal.textContent = fmtIt(y, 1);

      var yLo = -2.8, yHi = 5.0;
      var xMap = function (x) { return 48 + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * 444; };
      var yMap = function (v) { return 284 - ((v - yLo) / (yHi - yLo)) * 256; };

      var g = '';
      // Dim excluded domain for x2r
      if (spec.dMin > spec.xMin) {
        g += '<rect x="' + xMap(spec.xMin) + '" y="28" width="' + (xMap(spec.dMin) - xMap(spec.xMin)) + '" height="256" fill="var(--surface-sunk)" opacity="0.72"/>';
      }
      // Axes
      g += '<line x1="40" y1="' + yMap(0) + '" x2="504" y2="' + yMap(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xMap(0) + '" y1="22" x2="' + xMap(0) + '" y2="290" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t" x="504" y="' + (yMap(0) + 15) + '" text-anchor="end" font-size="10.5">x</text>';
      g += '<text class="mono-t muted-t" x="' + (xMap(0) + 8) + '" y="28" font-size="10.5">y</text>';

      // Horizontal test line y = c (drawn before tick labels so numbers stay crisp)
      var sols = spec.solve(y);
      var outOfCod = y < spec.yMinCod;
      var lineCol = outOfCod ? 'var(--text-muted)' : (sols.length === 1 ? 'var(--ok)' : (sols.length === 0 ? 'var(--risk)' : 'var(--warn)'));
      g += '<line x1="40" y1="' + yMap(y) + '" x2="500" y2="' + yMap(y) + '" stroke="' + lineCol + '" stroke-width="1.8" stroke-dasharray="6 4"/>';
      g += '<text class="mono-t halo" x="496" y="' + (yMap(y) - 6) + '" text-anchor="end" font-size="11" font-weight="600" style="fill:' + lineCol + '">y = ' + fmtIt(y, 1) + '</text>';

      // Light integer ticks with halo so dashed test line never cuts across digits
      for (var t = -2; t <= 4; t++) {
        if (t === 0) continue;
        g += '<line x1="' + (xMap(0) - 4) + '" y1="' + yMap(t) + '" x2="' + (xMap(0) + 4) + '" y2="' + yMap(t) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        g += '<text class="mono-t muted-t halo" x="' + (xMap(0) - 8) + '" y="' + (yMap(t) + 3.5) + '" text-anchor="end" font-size="9.5">' + String(t).replace('-', '−') + '</text>';
      }

      // Curve
      var pts = [];
      var N = 140;
      for (var i = 0; i <= N; i++) {
        var xv = spec.dMin + ((spec.dMax - spec.dMin) * i) / N;
        var yv = spec.fn(xv);
        if (yv >= yLo && yv <= yHi) {
          pts.push(xMap(xv).toFixed(1) + ',' + yMap(yv).toFixed(1));
        }
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>';

      // Intersection points
      sols.forEach(function (sx) {
        if (sx >= spec.xMin && sx <= spec.xMax) {
          g += '<line x1="' + xMap(sx) + '" y1="' + yMap(0) + '" x2="' + xMap(sx) + '" y2="' + yMap(y) + '" stroke="' + lineCol + '" stroke-width="1.2" stroke-dasharray="3 2"/>';
          g += '<circle cx="' + xMap(sx) + '" cy="' + yMap(y) + '" r="6" fill="' + lineCol + '" stroke="var(--surface)" stroke-width="1.6"/>';
          var xOff = Math.abs(sx) < 0.08 ? 10 : 0;
          g += '<text class="mono-t halo" x="' + (xMap(sx) + xOff) + '" y="' + (yMap(0) + (y >= 0 ? 15 : -8)) + '" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:' + lineCol + '">' + fmtIt(sx, 2) + '</text>';
        }
      });

      svgEl.innerHTML = g;

      var solNote = outOfCod
        ? 'Fuori dal codominio $[0, +\\infty)$'
        : (sols.length === 0 ? '0 soluzioni reali' : (sols.length === 1 ? '1 soluzione reale' : sols.length + ' soluzioni reali'));
      statusEl.innerHTML =
        '<div style="font-size:0.9rem;">' + spec.name + ' &nbsp;·&nbsp; ' + spec.sig + '<br>Immagine: ' + spec.img + '</div>' +
        '<div class="chip ' + (outOfCod ? '' : (sols.length === 1 ? 'ok' : (sols.length === 0 ? 'risk' : 'warn'))) + '" style="align-self:flex-start;">' + solNote + '</div>' +
        '<div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">' +
        '<span class="chip ' + (spec.inj ? 'ok' : 'risk') + '">Iniettiva: ' + (spec.inj ? 'Sì' : 'No') + '</span>' +
        '<span class="chip ' + (spec.sur ? 'ok' : 'risk') + '">Suriettiva: ' + (spec.sur ? 'Sì' : 'No') + '</span>' +
        '<span class="chip ' + (spec.bij ? 'ok' : 'risk') + '">Biettiva: ' + (spec.bij ? 'Sì' : 'No') + '</span>' +
        '</div>';
      renderMath(statusEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-y')) - y) < 1e-6);
        });
      }
    }

    if (fnWrap) {
      fnWrap.addEventListener('click', function (e) {
        var b = e.target.closest('[data-fn]');
        if (!b) return;
        curFn = b.getAttribute('data-fn');
        fnWrap.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        draw();
      });
    }
    yEl.addEventListener('input', draw);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-y]');
        if (!b) return;
        yEl.value = b.getAttribute('data-y');
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 3 — Tre versioni di f(x) = x^2
     ------------------------------------------------------------- */
  function initDom3() {
    var wrap = document.getElementById('dom3-cards');
    if (!wrap) return;
    var items = [
      { sig: '$\\mathbb{R} \\to \\mathbb{R}$', fullDom: true, fullCod: true, inj: false, sur: false, bij: false },
      { sig: '$\\mathbb{R} \\to [0, +\\infty)$', fullDom: true, fullCod: false, inj: false, sur: true, bij: false },
      { sig: '$[0, +\\infty) \\to [0, +\\infty)$', fullDom: false, fullCod: false, inj: true, sur: true, bij: true }
    ];
    wrap.innerHTML = items.map(function (it) {
      var xM = function (x) { return 24 + ((x + 2.2) / 4.4) * 192; };
      var yM = function (y) { return 112 - ((y + 1.2) / 6.0) * 98; };
      var g = '<svg viewBox="0 0 240 126" aria-hidden="true">';
      if (!it.fullCod) {
        g += '<rect x="18" y="' + yM(0) + '" width="204" height="' + (120 - yM(0)) + '" fill="var(--surface-sunk)" opacity="0.8"/>';
      }
      if (!it.fullDom) {
        g += '<rect x="18" y="12" width="' + (xM(0) - 18) + '" height="108" fill="var(--surface-sunk)" opacity="0.8"/>';
      }
      g += '<line x1="18" y1="' + yM(0) + '" x2="222" y2="' + yM(0) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';
      g += '<line x1="' + xM(0) + '" y1="12" x2="' + xM(0) + '" y2="118" stroke="var(--border-bright)" stroke-width="1.2"/>';
      var pts = [];
      var dStart = it.fullDom ? -2.15 : 0;
      for (var i = 0; i <= 50; i++) {
        var xv = dStart + ((2.15 - dStart) * i) / 50;
        var yv = xv * xv;
        if (yv <= 4.7) pts.push(xM(xv).toFixed(1) + ',' + yM(yv).toFixed(1));
      }
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
      if (!it.inj) {
        g += '<line x1="28" y1="' + yM(3) + '" x2="212" y2="' + yM(3) + '" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        g += '<circle cx="' + xM(-Math.sqrt(3)) + '" cy="' + yM(3) + '" r="3.6" fill="var(--warn)"/>';
        g += '<circle cx="' + xM(Math.sqrt(3)) + '" cy="' + yM(3) + '" r="3.6" fill="var(--warn)"/>';
      }
      if (it.fullCod) {
        g += '<line x1="28" y1="' + yM(-0.8) + '" x2="212" y2="' + yM(-0.8) + '" stroke="var(--risk)" stroke-width="1.2" stroke-dasharray="4 3"/>';
      }
      g += '</svg>';
      return '<div class="dom-card">' +
        '<div style="text-align:center; font-weight:600;">' + it.sig + '</div>' +
        g +
        '<div class="dom-badges">' +
        '<span class="chip ' + (it.inj ? 'ok' : 'risk') + '">In.: ' + (it.inj ? 'Sì' : 'No') + '</span>' +
        '<span class="chip ' + (it.sur ? 'ok' : 'risk') + '">Sur.: ' + (it.sur ? 'Sì' : 'No') + '</span>' +
        '<span class="chip ' + (it.bij ? 'ok' : 'risk') + '">Bi.: ' + (it.bij ? 'Sì' : 'No') + '</span>' +
        '</div></div>';
    }).join('');
    renderMath(wrap);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'In f(x) = x² (da ℝ in ℝ), si ha f(2) = 4 e f(−2) = 4. Perché resta comunque una funzione?',
        opts: ['Perché ogni x ha esattamente una sola immagine (il fatto che 2 e −2 condividano 4 viola l\'iniettività, non la definizione di funzione).', 'Perché 4 è positivo.', 'Non è una funzione.'],
        answer: 0,
        why: 'Una funzione permette a più ingressi di avere la stessa uscita; ciò che vieta è che un singolo ingresso abbia due uscite diverse.'
      },
      {
        q: 'Qual è l\'immagine della funzione f : ℝ → ℝ, f(x) = 2ˣ?',
        opts: ['ℝ', '(0, +∞)', '[0, +∞)'],
        answer: 1,
        why: '2ˣ è sempre strettamente positiva per ogni x ∈ ℝ, quindi lo 0 non viene mai raggiunto.'
      },
      {
        q: 'Quando una funzione f : A → B si dice suriettiva?',
        opts: ['Quando f(A) = B, cioè ogni y ∈ B è raggiunto da almeno un x ∈ A.', 'Quando elementi distinti hanno immagini distinte.', 'Quando A = B.'],
        answer: 0,
        why: 'Suriettività significa che l\'immagine coincide con l\'intero codominio.'
      },
      {
        q: 'Quale criterio grafico distingue iniettività, suriettività e biettività?',
        opts: ['Rette verticali.', 'Rette orizzontali y = c con c nel codominio (≤1, ≥1, =1 intersezioni).', 'Bisettrice y = x.'],
        answer: 1,
        why: 'Le rette orizzontali contano le soluzioni di f(x) = y; quelle verticali controllano se il grafico è una funzione.'
      },
      {
        q: 'Considerata come f : [0, +∞) → [0, +∞), com\'è f(x) = x²?',
        opts: ['Né iniettiva né suriettiva.', 'Solo suriettiva.', 'Biettiva (sia iniettiva sia suriettiva).'],
        answer: 2,
        why: 'Restringere il codominio a [0,+∞) la rende suriettiva; restringere il dominio a [0,+∞) elimina il ramo negativo e la rende iniettiva.'
      },
      {
        q: 'Quale di queste funzioni da ℝ in ℝ è biettiva?',
        opts: ['f(x) = x²', 'f(x) = x³', 'f(x) = 2ˣ'],
        answer: 1,
        why: 'Per ogni y ∈ ℝ l\'equazione x³ = y ha esattamente una soluzione reale: x = ∛y.'
      }
    ]);
  }

  initOverviewMaps();
  initHltLab();
  initDom3();
  initQuiz();
})();
