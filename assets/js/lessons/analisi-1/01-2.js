/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 01.2 Maggioranti, minoranti, massimo, minimo, estremo superiore e inferiore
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
     Fig. 2 — Tester maggioranti e minoranti su [0, 1] o Z
     ------------------------------------------------------------- */
  function initBoundsTester() {
    var setWrap = document.getElementById('bm-set');
    var slider = document.getElementById('bm-slider');
    var valEl = document.getElementById('bm-val');
    var presets = document.getElementById('bm-presets');
    var svgEl = document.getElementById('bm-svg');
    var verdictEl = document.getElementById('bm-verdict');
    if (!slider || !svgEl || !verdictEl) return;

    var mode = '01';

    function xMap(v) {
      return 56 + ((v + 3) / 6.5) * 768;
    }

    function render() {
      var b = parseFloat(slider.value);
      valEl.textContent = fmtIt(b, 1);

      var y = 92;
      var g = '<line x1="40" y1="' + y + '" x2="840" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
      for (var t = -3; t <= 3; t++) {
        var tx = xMap(t);
        g += '<line x1="' + tx + '" y1="' + (y - 4.5) + '" x2="' + tx + '" y2="' + (y + 4.5) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        g += '<text class="mono-t muted-t" x="' + tx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5">' + String(t).replace('-', '−') + '</text>';
      }

      var xb = xMap(b);
      var isMaj = false;
      var isMin = false;

      if (mode === '01') {
        var x0 = xMap(0);
        var x1 = xMap(1);
        isMaj = b >= 1 - 1e-9;
        isMin = b <= 0 + 1e-9;

        // Regions for reference
        g += '<rect x="44" y="' + (y - 30) + '" width="' + (x0 - 44) + '" height="60" rx="5" fill="var(--warn-dim)" opacity="0.55"/>';
        g += '<rect x="' + x1 + '" y="' + (y - 30) + '" width="' + (836 - x1) + '" height="60" rx="5" fill="var(--ok-dim)" opacity="0.55"/>';
        g += '<text class="mono-t warn-t" x="' + ((44 + x0) / 2) + '" y="48" text-anchor="middle" font-size="10.5" font-weight="600">minoranti (−∞, 0]</text>';
        g += '<text class="mono-t ok-t" x="' + ((x1 + 836) / 2) + '" y="48" text-anchor="middle" font-size="10.5" font-weight="600">maggioranti [1, +∞)</text>';

        // Set [0, 1]
        g += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="var(--accent)" stroke-width="6.5"/>';
        g += '<circle cx="' + x0 + '" cy="' + y + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<circle cx="' + x1 + '" cy="' + y + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
        g += '<text class="mono-t accent-t" x="' + ((x0 + x1) / 2) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="11.5" font-weight="600">S = [0, 1]</text>';

        // Counterexample if strictly inside (0, 1)
        if (!isMaj && !isMin) {
          var cxHigh = Math.min(1, b + 0.3);
          if (Math.abs(b - 0.5) < 0.05) cxHigh = 0.8;
          var xch = xMap(cxHigh);
          g += '<circle cx="' + xch + '" cy="' + y + '" r="5.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
          g += '<path d="M ' + xb + ' ' + (y - 16) + ' H ' + (xch - 3) + '" fill="none" stroke="var(--risk)" stroke-width="1.8" marker-end="url(#ah-risk)"/>';
          g += '<text class="mono-t risk-t halo" x="' + ((xb + xch) / 2) + '" y="' + (y - 24) + '" text-anchor="middle" font-size="10.5" font-weight="600">controesempio x=' + fmtIt(cxHigh, 1) + ' &gt; b</text>';
        }
      } else {
        // S = Z
        for (var k = -3; k <= 3; k++) {
          var xk = xMap(k);
          g += '<circle cx="' + xk + '" cy="' + y + '" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
        }
        g += '<path d="M 52 ' + (y - 8) + ' L 42 ' + y + ' L 52 ' + (y + 8) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        g += '<path d="M 828 ' + (y - 8) + ' L 838 ' + y + ' L 828 ' + (y + 8) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        var zGt = Math.floor(b) + 1;
        var zLt = Math.ceil(b) - 1;
        g += '<text class="mono-t risk-t halo" x="440" y="34" text-anchor="middle" font-size="11.5" font-weight="600">nessun confine: ' + String(zLt).replace('-', '−') + ' &lt; b &lt; ' + String(zGt).replace('-', '−') + ' sono entrambi in ℤ</text>';
        g += '<text class="mono-t accent-t" x="440" y="' + (y + 42) + '" text-anchor="middle" font-size="11.5" font-weight="600">S = ℤ (esteso all\'infinito da entrambi i lati)</text>';
      }

      // Candidate marker b
      var bCol = isMaj ? 'var(--ok)' : (isMin ? 'var(--warn)' : 'var(--risk)');
      g += '<line x1="' + xb + '" y1="54" x2="' + xb + '" y2="' + (y + 30) + '" stroke="' + bCol + '" stroke-width="2" stroke-dasharray="4 3"/>';
      g += '<polygon points="' + xb + ',' + (y - 6) + ' ' + (xb - 6) + ',' + (y - 16) + ' ' + (xb + 6) + ',' + (y - 16) + '" fill="' + bCol + '"/>';
      g += '<text class="mono-t halo" x="' + xb + '" y="148" text-anchor="middle" font-size="12" font-weight="600" style="fill:' + bCol + '">b = ' + fmtIt(b, 1) + '</text>';
      svgEl.innerHTML = g;

      var fmtTex = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
      var chips = '';
      if (mode === 'Z') {
        chips = '<span class="chip risk">Non maggiorante</span> <span class="chip risk">Non minorante</span>';
        verdictEl.innerHTML = '<span>In $\\mathbb{Z}$ esiste sempre un intero maggiore e uno minore di $b = ' + fmtTex(b, 1) + '$.</span><div>' + chips + '</div>';
      } else {
        chips = '<span class="chip ' + (isMaj ? 'ok' : '') + '">Maggiorante: ' + (isMaj ? 'Sì' : 'No') + '</span> ' +
          '<span class="chip ' + (isMin ? 'warn' : '') + '">Minorante: ' + (isMin ? 'Sì' : 'No') + '</span>';
        var note = isMaj
          ? (Math.abs(b - 1) < 1e-9 ? 'Ogni $x \\in [0,1]$ soddisfa $x \\le 1$ (inoltre $1 \\in S$).' : 'Ogni $x \\in [0,1]$ soddisfa $x \\le ' + fmtTex(b, 1) + '$ (anche se $b \\notin S$).')
          : (isMin
            ? (Math.abs(b) < 1e-9 ? 'Ogni $x \\in [0,1]$ soddisfa $0 \\le x$ (inoltre $0 \\in S$).' : 'Ogni $x \\in [0,1]$ soddisfa $' + fmtTex(b, 1) + ' \\le x$ (anche se $b \\notin S$).')
            : 'Esistono elementi di $[0,1]$ sia a sinistra sia a destra di $' + fmtTex(b, 1) + '$.');
        verdictEl.innerHTML = '<span>' + note + '</span><div>' + chips + '</div>';
      }
      renderMath(verdictEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (btn) {
          btn.classList.toggle('is-active', Math.abs(parseFloat(btn.getAttribute('data-b')) - b) < 1e-6);
        });
      }
    }

    slider.addEventListener('input', render);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-b]');
        if (!btn) return;
        slider.value = btn.getAttribute('data-b');
        render();
      });
    }
    if (setWrap) {
      setWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-set]');
        if (!btn) return;
        mode = btn.getAttribute('data-set');
        setWrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        render();
      });
    }
    render();
  }

  /* -------------------------------------------------------------
     Sezione 02 — Mini cards dei 6 insiemi limitati/illimitati
     ------------------------------------------------------------- */
  function initBoundedCards() {
    var wrap = document.getElementById('bnd-cards');
    if (!wrap) return;
    var items = [
      { label: '$[0, 1]$', low: true, high: true, lo: false, ro: false, il: false, ir: false, cls: 'ok' },
      { label: '$(0, 1)$', low: true, high: true, lo: true, ro: true, il: false, ir: false, cls: 'ok' },
      { label: '$[0, +\\infty)$', low: true, high: false, lo: false, ro: true, il: false, ir: true, cls: 'warn' },
      { label: '$(-\\infty, 0]$', low: false, high: true, lo: true, ro: false, il: true, ir: false, cls: 'warn' },
      { label: '$\\mathbb{Z}$', low: false, high: false, discrete: true, cls: 'risk' },
      { label: '$\\mathbb{R}$', low: false, high: false, lo: true, ro: true, il: true, ir: true, cls: 'risk' }
    ];

    wrap.innerHTML = items.map(function (it) {
      var svg = '<svg viewBox="0 0 220 38" aria-hidden="true">';
      svg += '<line x1="12" y1="19" x2="208" y2="19" stroke="var(--border-bright)" stroke-width="1.2"/>';
      if (it.discrete) {
        for (var i = 0; i < 7; i++) {
          svg += '<circle cx="' + (38 + i * 24) + '" cy="19" r="3.6" fill="var(--accent)"/>';
        }
        svg += '<path d="M 18 13 L 10 19 L 18 25 M 202 13 L 210 19 L 202 25" fill="none" stroke="var(--accent)" stroke-width="1.8"/>';
      } else {
        var xL = it.il ? 14 : 58;
        var xR = it.ir ? 206 : 162;
        svg += '<line x1="' + xL + '" y1="19" x2="' + xR + '" y2="19" stroke="var(--accent)" stroke-width="4.2"/>';
        if (it.il) svg += '<path d="M 18 13 L 10 19 L 18 25" fill="none" stroke="var(--accent)" stroke-width="1.8"/>';
        else svg += '<circle cx="' + xL + '" cy="19" r="5" fill="' + (it.lo ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2"/>';
        if (it.ir) svg += '<path d="M 202 13 L 210 19 L 202 25" fill="none" stroke="var(--accent)" stroke-width="1.8"/>';
        else svg += '<circle cx="' + xR + '" cy="19" r="5" fill="' + (it.ro ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2"/>';
      }
      svg += '</svg>';

      var statusTxt = (it.low && it.high) ? 'Limitato' : ((it.low || it.high) ? 'Semilimitato' : 'Illimitato');
      return '<div class="bnd-card">' +
        '<div class="bnd-card-head"><strong>' + it.label + '</strong><span class="chip ' + it.cls + '">' + statusTxt + '</span></div>' +
        svg +
        '<div class="bnd-chips">' +
        '<span class="chip ' + (it.low ? 'ok' : '') + '">Inf: ' + (it.low ? 'Sì' : 'No') + '</span>' +
        '<span class="chip ' + (it.high ? 'ok' : '') + '">Sup: ' + (it.high ? 'Sì' : 'No') + '</span>' +
        '</div></div>';
    }).join('');
    renderMath(wrap);
  }

  /* -------------------------------------------------------------
     Fig. 3 — I tre esempi PDF su massimo e minimo
     ------------------------------------------------------------- */
  function initMinMaxLab() {
    var tabs = document.getElementById('mm-tabs');
    var ctrls = document.getElementById('mm-controls');
    var svgEl = document.getElementById('mm-svg');
    var verdictEl = document.getElementById('mm-verdict');
    if (!tabs || !ctrls || !svgEl || !verdictEl) return;

    var tab = 'closed';
    var nVal = 4;
    var xOpen = 0.6;

    function buildControls() {
      if (tab === 'closed') {
        ctrls.innerHTML = '<span class="chip ok">Entrambi gli estremi 0 e 1 appartengono a [0, 1]</span>';
      } else if (tab === 'posint') {
        ctrls.innerHTML =
          '<span class="ctrl-field"><label for="mm-n">Candidato n =</label>' +
          '<input type="number" id="mm-n" class="num-input" min="1" max="50" value="' + nVal + '"></span>' +
          '<button type="button" class="btn btn-primary" id="mm-next-n">Prova n + 1</button>';
        var nInp = document.getElementById('mm-n');
        var nextBtn = document.getElementById('mm-next-n');
        nInp.addEventListener('input', function () {
          nVal = Math.max(1, parseInt(nInp.value, 10) || 1);
          draw();
        });
        nextBtn.addEventListener('click', function () {
          nVal += 1;
          nInp.value = String(nVal);
          draw();
        });
      } else {
        ctrls.innerHTML =
          '<span class="ctrl-field"><label for="mm-x">Scegli x ∈ (0, 1):</label>' +
          '<input type="range" id="mm-x" class="ve-range" min="0.06" max="0.94" step="0.02" value="' + xOpen + '">' +
          '<span class="live-val" id="mm-x-val">' + fmtIt(xOpen, 2) + '</span></span>';
        var xInp = document.getElementById('mm-x');
        xInp.addEventListener('input', function () {
          xOpen = parseFloat(xInp.value);
          var xv = document.getElementById('mm-x-val');
          if (xv) xv.textContent = fmtIt(xOpen, 2);
          draw();
        });
      }
    }

    function draw() {
      var y = 84;
      var g = '';
      if (tab === 'closed') {
        var map1 = function (v) { return 80 + ((v + 0.3) / 1.6) * 720; };
        g += '<line x1="48" y1="' + y + '" x2="832" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
        var x0 = map1(0), x1 = map1(1);
        g += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="var(--accent)" stroke-width="6.5"/>';
        g += '<circle cx="' + x0 + '" cy="' + y + '" r="8" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.8"/>';
        g += '<circle cx="' + x1 + '" cy="' + y + '" r="8" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.8"/>';
        g += '<text class="mono-t warn-t" x="' + x0 + '" y="' + (y - 22) + '" text-anchor="middle" font-size="12" font-weight="600">min S = 0 ∈ S</text>';
        g += '<text class="mono-t ok-t" x="' + x1 + '" y="' + (y - 22) + '" text-anchor="middle" font-size="12" font-weight="600">max S = 1 ∈ S</text>';
        g += '<text class="mono-t muted-t" x="' + x0 + '" y="' + (y + 28) + '" text-anchor="middle" font-size="11">0</text>';
        g += '<text class="mono-t muted-t" x="' + x1 + '" y="' + (y + 28) + '" text-anchor="middle" font-size="11">1</text>';
        verdictEl.innerHTML = '<span>$S = [0, 1]$: entrambi gli estremi appartengono all\'insieme.</span>' +
          '<div><span class="chip warn">min = 0</span> <span class="chip ok">max = 1</span></div>';
      } else if (tab === 'posint') {
        var minW = Math.max(0, nVal - 3);
        var maxW = nVal + 3;
        if (nVal <= 4) { minW = 0; maxW = 7; }
        var map2 = function (v) { return 70 + ((v - minW) / (maxW - minW)) * 740; };
        g += '<line x1="48" y1="' + y + '" x2="836" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
        for (var k = minW; k <= maxW; k++) {
          var xk = map2(k);
          if (k >= 1) {
            var isMin = k === 1;
            var isCand = k === nVal;
            var isNext = k === nVal + 1;
            var col = isMin ? 'var(--warn)' : (isNext ? 'var(--ok)' : (isCand ? 'var(--risk)' : 'var(--accent)'));
            g += '<circle cx="' + xk + '" cy="' + y + '" r="' + (isMin || isCand || isNext ? 7.5 : 5) + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
            if (isMin) g += '<text class="mono-t warn-t" x="' + xk + '" y="' + (y - 22) + '" text-anchor="middle" font-size="11.5" font-weight="600">min S = 1</text>';
            if (isCand) g += '<text class="mono-t risk-t" x="' + xk + '" y="' + (y - 22) + '" text-anchor="middle" font-size="11.5" font-weight="600">n = ' + nVal + '</text>';
            if (isNext) g += '<text class="mono-t ok-t" x="' + xk + '" y="' + (y - 22) + '" text-anchor="middle" font-size="11.5" font-weight="600">n+1 = ' + (nVal + 1) + ' &gt; n</text>';
          } else {
            g += '<circle cx="' + xk + '" cy="' + y + '" r="5" fill="var(--surface)" stroke="var(--border-bright)" stroke-width="1.5"/>';
          }
          g += '<text class="mono-t muted-t" x="' + xk + '" y="' + (y + 28) + '" text-anchor="middle" font-size="10.5">' + k + '</text>';
        }
        var xa = map2(nVal), xb = map2(nVal + 1);
        g += '<path d="M ' + xa + ' ' + (y - 42) + ' H ' + (xb - 3) + '" fill="none" stroke="var(--ok)" stroke-width="2" marker-end="url(#ah-ok)"/>';
        g += '<text class="mono-t ok-t halo" x="' + ((xa + xb) / 2) + '" y="' + (y - 48) + '" text-anchor="middle" font-size="10.5" font-weight="600">+1 sempre in S</text>';
        g += '<path d="M 828 ' + (y - 7) + ' L 838 ' + y + ' L 828 ' + (y + 7) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        verdictEl.innerHTML = '<span>Ogni candidato $n = ' + nVal + '$ è superato da $n + 1 = ' + (nVal + 1) + ' \\in S$: nessun massimo può esistere.</span>' +
          '<div><span class="chip warn">min = 1</span> <span class="chip risk">∄ max</span></div>';
      } else {
        var map3 = function (v) { return 80 + ((v + 0.1) / 1.2) * 720; };
        var p0 = map3(0), p1 = map3(1);
        var px = map3(xOpen), pxL = map3(xOpen / 2), pxR = map3((xOpen + 1) / 2);
        g += '<line x1="48" y1="' + y + '" x2="832" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
        g += '<line x1="' + p0 + '" y1="' + y + '" x2="' + p1 + '" y2="' + y + '" stroke="var(--accent)" stroke-width="5.5"/>';
        g += '<circle cx="' + p0 + '" cy="' + y + '" r="7" fill="var(--surface)" stroke="var(--warn)" stroke-width="2.4"/>';
        g += '<circle cx="' + p1 + '" cy="' + y + '" r="7" fill="var(--surface)" stroke="var(--ok)" stroke-width="2.4"/>';
        g += '<text class="mono-t warn-t" x="' + p0 + '" y="' + (y + 28) + '" text-anchor="middle" font-size="10.5">0 ∉ S</text>';
        g += '<text class="mono-t ok-t" x="' + p1 + '" y="' + (y + 28) + '" text-anchor="middle" font-size="10.5">1 ∉ S</text>';

        // x/2, x, (x+1)/2
        g += '<path d="M ' + px + ' ' + (y - 36) + ' H ' + (pxL + 4) + '" fill="none" stroke="var(--warn)" stroke-width="1.8" marker-end="url(#ah-main)"/>';
        g += '<path d="M ' + px + ' ' + (y - 36) + ' H ' + (pxR - 4) + '" fill="none" stroke="var(--ok)" stroke-width="1.8" marker-end="url(#ah-ok)"/>';
        g += '<circle cx="' + pxL + '" cy="' + y + '" r="6" fill="var(--warn)" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<circle cx="' + px + '" cy="' + y + '" r="6.5" fill="var(--risk)" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<circle cx="' + pxR + '" cy="' + y + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
        g += '<text class="mono-t warn-t halo" x="' + pxL + '" y="' + (y - 16) + '" text-anchor="middle" font-size="10.5" font-weight="600">x/2=' + fmtIt(xOpen / 2, 2) + '</text>';
        g += '<text class="mono-t risk-t halo" x="' + px + '" y="' + (y - 48) + '" text-anchor="middle" font-size="11" font-weight="600">x=' + fmtIt(xOpen, 2) + '</text>';
        g += '<text class="mono-t ok-t halo" x="' + pxR + '" y="' + (y - 16) + '" text-anchor="middle" font-size="10.5" font-weight="600">(x+1)/2=' + fmtIt((xOpen + 1) / 2, 2) + '</text>';
        g += '<text class="mono-t dim-t" x="440" y="138" text-anchor="middle" font-size="11">0 &lt; x/2 &lt; x &lt; (x+1)/2 &lt; 1 — tutti e tre appartengono a (0, 1)</text>';

        var fmtTex = function (v, d) { return fmtIt(v, d).replace('−', '-').replace(',', '{,}'); };
        verdictEl.innerHTML = '<span>$0 &lt; ' + fmtTex(xOpen / 2, 2) + ' &lt; ' + fmtTex(xOpen, 2) + ' &lt; ' + fmtTex((xOpen + 1) / 2, 2) + ' &lt; 1$: nessun punto in $(0,1)$ è minimo o massimo.</span>' +
          '<div><span class="chip risk">∄ min</span> <span class="chip risk">∄ max</span></div>';
      }
      svgEl.innerHTML = g;
      renderMath(verdictEl);
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-mm]');
      if (!btn) return;
      tab = btn.getAttribute('data-mm');
      tabs.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      buildControls();
      draw();
    });
    buildControls();
    draw();
  }

  /* -------------------------------------------------------------
     Fig. 4 — Confronto [0,1], (0,1), [0,1), (0,1]
     ------------------------------------------------------------- */
  function initCmpIntervals() {
    var wrap = document.getElementById('cmp-intervals');
    if (!wrap) return;
    var items = [
      { label: '$[0, 1]$', lo: false, ro: false, min: '0', max: '1', minOk: true, maxOk: true },
      { label: '$(0, 1)$', lo: true, ro: true, min: '∄', max: '∄', minOk: false, maxOk: false },
      { label: '$[0, 1)$', lo: false, ro: true, min: '0', max: '∄', minOk: true, maxOk: false },
      { label: '$(0, 1]$', lo: true, ro: false, min: '∄', max: '1', minOk: false, maxOk: true }
    ];
    wrap.innerHTML = items.map(function (c) {
      var svg = '<svg viewBox="0 0 210 52" aria-hidden="true">';
      svg += '<line x1="14" y1="24" x2="196" y2="24" stroke="var(--border-bright)" stroke-width="1.3"/>';
      svg += '<line x1="56" y1="24" x2="154" y2="24" stroke="var(--accent)" stroke-width="4.5"/>';
      svg += '<circle cx="56" cy="24" r="6" fill="' + (c.lo ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.2"/>';
      svg += '<circle cx="154" cy="24" r="6" fill="' + (c.ro ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.2"/>';
      svg += '<text class="mono-t muted-t" x="56" y="45" text-anchor="middle" font-size="10.5">0</text>';
      svg += '<text class="mono-t muted-t" x="154" y="45" text-anchor="middle" font-size="10.5">1</text>';
      svg += '</svg>';
      return '<div class="cmp-card">' +
        '<div class="bnd-card-head"><strong style="font-size:1.05rem;">' + c.label + '</strong><span class="chip accent">inf=0, sup=1</span></div>' +
        svg +
        '<div class="cmp-grid">' +
        '<span>min S</span><strong class="' + (c.minOk ? 'ok' : 'no') + '">' + c.min + (c.minOk ? ' (= inf)' : ' (0 ∉ S)') + '</strong>' +
        '<span>max S</span><strong class="' + (c.maxOk ? 'ok' : 'no') + '">' + c.max + (c.maxOk ? ' (= sup)' : ' (1 ∉ S)') + '</strong>' +
        '</div></div>';
    }).join('');
    renderMath(wrap);
  }

  /* -------------------------------------------------------------
     Fig. 5 — Risolutore guidato sui 7 esempi riepilogativi
     ------------------------------------------------------------- */
  function initEx7Explorer() {
    var chips = document.getElementById('ex7-chips');
    var svgEl = document.getElementById('ex7-svg');
    var stepsEl = document.getElementById('ex7-steps');
    var verdictEl = document.getElementById('ex7-verdict');
    var rows = document.querySelectorAll('#ex7-table tbody tr[data-erow]');
    if (!chips || !svgEl || !stepsEl || !verdictEl) return;

    var ITEMS = [
      { label: '{1, 2, 3}', type: 'pts', inf: '1', sup: '3', min: '1', max: '3', bL: true, bR: true, inInf: true, inSup: true },
      { label: '[1, 3)', type: 'co', inf: '1', sup: '3', min: '1', max: '∄', bL: true, bR: true, inInf: true, inSup: false },
      { label: '(1, 3]', type: 'oc', inf: '1', sup: '3', min: '∄', max: '3', bL: true, bR: true, inInf: false, inSup: true },
      { label: '(1, 3)', type: 'oo', inf: '1', sup: '3', min: '∄', max: '∄', bL: true, bR: true, inInf: false, inSup: false },
      { label: '[1, +∞)', type: 'ci', inf: '1', sup: '+∞', min: '1', max: '∄', bL: true, bR: false, inInf: true, inSup: false },
      { label: '(−∞, 3)', type: 'io', inf: '−∞', sup: '3', min: '∄', max: '∄', bL: false, bR: true, inInf: false, inSup: false },
      { label: 'ℤ', type: 'Z', inf: '−∞', sup: '+∞', min: '∄', max: '∄', bL: false, bR: false, inInf: false, inSup: false }
    ];

    chips.innerHTML = ITEMS.map(function (it, i) {
      return '<button type="button" class="ex-chip' + (i === 1 ? ' is-active' : '') + '" data-ei="' + i + '">' + esc(it.label) + '</button>';
    }).join('');

    function draw(idx) {
      var it = ITEMS[idx];
      var y = 78;
      var xMap = function (v) { return 70 + ((v + 1) / 6) * 740; };
      var g = '<line x1="48" y1="' + y + '" x2="832" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
      for (var t = -1; t <= 5; t++) {
        var tx = xMap(t);
        g += '<line x1="' + tx + '" y1="' + (y - 4.5) + '" x2="' + tx + '" y2="' + (y + 4.5) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        g += '<text class="mono-t muted-t" x="' + tx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5">' + String(t).replace('-', '−') + '</text>';
      }

      var x1 = xMap(1), x3 = xMap(3);
      if (it.type === 'pts') {
        [1, 2, 3].forEach(function (v) {
          g += '<circle cx="' + xMap(v) + '" cy="' + y + '" r="7" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
        });
      } else if (it.type === 'Z') {
        for (var z = -1; z <= 5; z++) {
          g += '<circle cx="' + xMap(z) + '" cy="' + y + '" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
        }
        g += '<path d="M 56 ' + (y - 7) + ' L 46 ' + y + ' L 56 ' + (y + 7) + ' M 824 ' + (y - 7) + ' L 834 ' + y + ' L 824 ' + (y + 7) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
      } else {
        var sL = it.bL ? x1 : 50;
        var sR = it.bR ? x3 : 830;
        g += '<line x1="' + sL + '" y1="' + y + '" x2="' + sR + '" y2="' + y + '" stroke="var(--accent)" stroke-width="5.5"/>';
        if (!it.bL) g += '<path d="M 58 ' + (y - 7) + ' L 46 ' + y + ' L 58 ' + (y + 7) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        else g += '<circle cx="' + x1 + '" cy="' + y + '" r="7" fill="' + (it.inInf ? 'var(--warn)' : 'var(--surface)') + '" stroke="var(--warn)" stroke-width="2.4"/>';
        if (!it.bR) g += '<path d="M 822 ' + (y - 7) + ' L 834 ' + y + ' L 822 ' + (y + 7) + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
        else g += '<circle cx="' + x3 + '" cy="' + y + '" r="7" fill="' + (it.inSup ? 'var(--ok)' : 'var(--surface)') + '" stroke="var(--ok)" stroke-width="2.4"/>';
      }

      if (it.bL) {
        g += '<text class="mono-t warn-t" x="' + x1 + '" y="' + (y - 22) + '" text-anchor="middle" font-size="11.5" font-weight="600">inf = 1' + (it.inInf ? ' = min' : ' (∉ S)') + '</text>';
      } else {
        g += '<text class="mono-t warn-t" x="62" y="' + (y - 22) + '" text-anchor="start" font-size="11.5" font-weight="600">inf = −∞</text>';
      }
      if (it.bR) {
        g += '<text class="mono-t ok-t" x="' + x3 + '" y="' + (y - 22) + '" text-anchor="middle" font-size="11.5" font-weight="600">sup = 3' + (it.inSup ? ' = max' : ' (∉ S)') + '</text>';
      } else {
        g += '<text class="mono-t ok-t" x="818" y="' + (y - 22) + '" text-anchor="end" font-size="11.5" font-weight="600">sup = +∞</text>';
      }
      g += '<text class="mono-t accent-t" x="440" y="130" text-anchor="middle" font-size="11.5" font-weight="600">S = ' + esc(it.label) + '</text>';
      svgEl.innerHTML = g;

      stepsEl.innerHTML =
        '<div class="proc-step ' + (it.bL && it.bR ? 'is-yes' : (it.bL || it.bR ? 'is-inf' : 'is-no')) + '"><strong>1 · Limiti</strong>Inf: ' + (it.bL ? 'Sì' : 'No') + ' · Sup: ' + (it.bR ? 'Sì' : 'No') + '</div>' +
        '<div class="proc-step ' + (it.bR ? 'is-yes' : 'is-inf') + '"><strong>2 · sup S</strong>' + (it.bR ? 'Min dei magg. = ' + it.sup : 'Illimitato → +∞') + '</div>' +
        '<div class="proc-step ' + (it.bL ? 'is-yes' : 'is-inf') + '"><strong>3 · inf S</strong>' + (it.bL ? 'Max dei min. = ' + it.inf : 'Illimitato → −∞') + '</div>' +
        '<div class="proc-step ' + (it.inSup ? 'is-yes' : 'is-no') + '"><strong>4 · max S</strong>' + (it.bR ? (it.inSup ? it.sup + ' ∈ S → max = ' + it.sup : it.sup + ' ∉ S → ∄ max') : '+∞ ∉ ℝ → ∄ max') + '</div>' +
        '<div class="proc-step ' + (it.inInf ? 'is-yes' : 'is-no') + '"><strong>5 · min S</strong>' + (it.bL ? (it.inInf ? it.inf + ' ∈ S → min = ' + it.inf : it.inf + ' ∉ S → ∄ min') : '−∞ ∉ ℝ → ∄ min') + '</div>';

      verdictEl.innerHTML =
        '<span>Insieme <code>S = ' + esc(it.label) + '</code></span>' +
        '<div><span class="chip warn">inf=' + esc(it.inf) + '</span> <span class="chip ' + (it.min !== '∄' ? 'warn' : '') + '">min=' + esc(it.min) + '</span> ' +
        '<span class="chip ok">sup=' + esc(it.sup) + '</span> <span class="chip ' + (it.max !== '∄' ? 'ok' : '') + '">max=' + esc(it.max) + '</span></div>';

      rows.forEach(function (tr) {
        tr.classList.toggle('row-active', parseInt(tr.getAttribute('data-erow'), 10) === idx);
      });
    }

    chips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ei]');
      if (!btn) return;
      var idx = parseInt(btn.getAttribute('data-ei'), 10);
      chips.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      draw(idx);
    });
    draw(1);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la condizione perché un numero reale b sia un maggiorante di S?',
        opts: ['b deve appartenere a S.', '∀x ∈ S, x ≤ b (non è richiesto che b ∈ S).', '∀x ∈ S, x < b e b ∈ S.'],
        answer: 1,
        why: 'Un maggiorante deve essere maggiore o uguale a ogni elemento di S; può appartenere oppure non appartenere a S.'
      },
      {
        q: 'Per S = [0, 1], perché 0,5 NON è un maggiorante?',
        opts: ['Perché 0,5 ∈ S.', 'Perché esistono elementi in S maggiori di 0,5, come 0,8.', 'Perché 0,5 non è un numero intero.'],
        answer: 1,
        why: 'Un maggiorante non deve essere superato da nessun elemento di S; 0,8 ∈ [0,1] viola 0,8 ≤ 0,5.'
      },
      {
        q: 'Nell\'intervallo aperto S = (0, 1), quali tra min, max, inf e sup esistono in ℝ?',
        opts: ['Esistono tutti e quattro.', 'Esistono solo inf S = 0 e sup S = 1; min S e max S non esistono.', 'Non esiste nessuno dei quattro.'],
        answer: 1,
        why: 'Per completezza esistono inf S = 0 e sup S = 1, ma poiché 0 ∉ S e 1 ∉ S non esistono né minimo né massimo.'
      },
      {
        q: 'Se un insieme S possiede il massimo M, quale relazione vale con sup S?',
        opts: ['M = sup S.', 'M < sup S sempre.', 'sup S non esiste.'],
        answer: 0,
        why: 'Se esiste il massimo, coincide sempre con l\'estremo superiore (e viceversa se sup S ∈ S, allora sup S = max S).'
      },
      {
        q: 'Quale ipotesi aggiuntiva è necessaria nel teorema di completezza dei numeri reali?',
        opts: ['Che S sia finito.', 'Che S sia non vuoto (oltre che limitato nella direzione considerata).', 'Che S contenga solo interi.'],
        answer: 1,
        why: 'Un sottoinsieme non vuoto di ℝ limitato superiormente ha sup reale; se limitato inferiormente ha inf reale.'
      },
      {
        q: 'Per S = [1, +∞), si può dire che max S = +∞?',
        opts: ['Sì, perché S è illimitato superiormente.', 'No: si scrive sup S = +∞ per convenzione, ma +∞ ∉ ℝ e max S non esiste.', 'No, perché max S = 1.'],
        answer: 1,
        why: '+∞ non è un numero reale e non può mai essere massimo di un insieme di numeri reali.'
      }
    ]);
  }

  initBoundsTester();
  initBoundedCards();
  initMinMaxLab();
  initCmpIntervals();
  initEx7Explorer();
  initQuiz();
})();
