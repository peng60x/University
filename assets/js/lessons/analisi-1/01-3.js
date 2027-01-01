/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 01.3 Potenze, radici ed esponenti reali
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
    var digits = typeof d === 'number' ? d : 4;
    var r = Math.round(num * Math.pow(10, digits)) / Math.pow(10, digits);
    if (Math.abs(r) < 1e-12) r = 0;
    var s = r.toFixed(digits).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Traccia della ricorrenza a^(n+1) = a^n * a
     ------------------------------------------------------------- */
  function initRecurrence() {
    var wrap = document.getElementById('rec-base');
    var svgEl = document.getElementById('rec-svg');
    var verdictEl = document.getElementById('rec-verdict');
    if (!wrap || !svgEl || !verdictEl) return;

    function draw(base) {
      var vals = base === 0 ? ['?', '0', '0', '0', '0'] : [1, base, base * base, base * base * base, base * base * base * base];
      var g = '';
      for (var i = 0; i <= 4; i++) {
        var x = 24 + i * 172;
        var y = 42;
        var isZeroZero = base === 0 && i === 0;
        var valStr = String(vals[i]).replace('-', '−');
        var col = isZeroZero ? 'var(--warn)' : (base < 0 ? (i % 2 === 0 ? 'var(--ok)' : 'var(--risk)') : 'var(--accent)');
        var bg = isZeroZero ? 'var(--warn-dim)' : (base < 0 ? (i % 2 === 0 ? 'var(--ok-dim)' : 'var(--risk-dim)') : 'var(--surface)');
        var bLabel = base < 0 ? '(−2)' : String(base);
        g += '<g>';
        g += '<rect x="' + x + '" y="' + y + '" width="136" height="74" rx="8" fill="' + bg + '" stroke="' + col + '" stroke-width="1.6"' + (isZeroZero ? ' stroke-dasharray="4 3"' : '') + '/>';
        g += '<text class="mono-t dim-t" x="' + (x + 68) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="11.5">' + bLabel + '^' + i + '</text>';
        g += '<text class="mono-t" x="' + (x + 68) + '" y="' + (y + 52) + '" text-anchor="middle" font-size="19" font-weight="600" style="fill:' + col + '">' + esc(valStr) + '</text>';
        g += '</g>';

        if (i < 4) {
          var ax = x + 136;
          var mulTxt = '× ' + (base < 0 ? '(−2)' : String(base));
          g += '<path d="M ' + ax + ' ' + (y + 37) + ' H ' + (ax + 32) + '" fill="none" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>';
          g += '<text class="mono-t muted-t" x="' + (ax + 18) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="10">' + esc(mulTxt) + '</text>';
        }
      }
      g += '<text class="mono-t muted-t" x="440" y="140" text-anchor="middle" font-size="11">' +
        (base === 0 ? '0ⁿ = 0 per n > 0; 0⁰ richiede una convenzione specifica' : (base < 0 ? 'esponente pari → positivo (+) · esponente dispari → negativo (−)' : 'ogni passo moltiplica il valore precedente per 2')) +
        '</text>';
      svgEl.innerHTML = g;

      if (base === 2) {
        verdictEl.innerHTML = '<span>$2^0=1,\\ 2^1=2,\\ 2^2=4,\\ 2^3=8,\\ 2^4=16$.</span><span class="chip ok">Base positiva</span>';
      } else if (base === -2) {
        verdictEl.innerHTML = '<span>$(-2)^4 = 16$ (pari), mentre $-2^4 = -(2^4) = -16$.</span><span class="chip warn">Attento alle parentesi</span>';
      } else {
        verdictEl.innerHTML = '<span>Per $n &gt; 0$ vale sempre $0^n = 0$; $0^0$ non è definita in generale in $\\mathbb{R}$.</span><span class="chip risk">0⁰ convenzionale</span>';
      }
      renderMath(verdictEl);
    }

    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-rb]');
      if (!btn) return;
      wrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      draw(parseInt(btn.getAttribute('data-rb'), 10));
    });
    draw(2);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Esempi passo-passo per esponenti razionali
     ------------------------------------------------------------- */
  function initRationalExamples() {
    var chips = document.getElementById('rat-chips');
    var stepsEl = document.getElementById('rat-steps');
    if (!chips || !stepsEl) return;

    var EXAMPLES = [
      [
        { k: 'Partenza', math: '$3^{5/2}$', note: 'base $a=3>0$, numeratore $n=5$, indice $m=2$' },
        { k: 'Definizione', math: '$(\\sqrt{3})^5 = \\sqrt{3^5}$', note: 'radice prima o potenza prima: stesso risultato' },
        { k: 'Scomposizione', math: '$\\sqrt{3^2 \\cdot 3^2 \\cdot 3}$', note: 'si isolano i fattori quadrati' },
        { k: 'Estrazione', math: '$\\sqrt{3^2} \\cdot \\sqrt{3^2} \\cdot \\sqrt{3} = 3 \\cdot 3 \\cdot \\sqrt{3}$', note: 'ogni $\\sqrt{3^2}$ esce come $3$' },
        { k: 'Risultato', math: '$3^{5/2} = 9\\sqrt{3}$', note: 'forma esatta semplificata', fin: true }
      ],
      [
        { k: 'Partenza', math: '$14^{6/27}$', note: 'base $a=14>0$, esponente frazionario non ridotto' },
        { k: 'Applicazione', math: '$\\left(\\sqrt[27]{14}\\right)^6$', note: 'indice $27$, esponente $6$' },
        { k: 'Semplificazione', math: '$\\dfrac{6}{27} = \\dfrac{2}{9}$', note: 'si divide numeratore e denominatore per $3$' },
        { k: 'Risultato', math: '$14^{6/27} = 14^{2/9} = \\left(\\sqrt[9]{14}\\right)^2$', note: 'indipendente dalla frazione scelta', fin: true }
      ],
      [
        { k: 'Partenza', math: '$8^{-2/3}$', note: 'esponente razionale negativo' },
        { k: 'Reciproco', math: '$\\dfrac{1}{8^{2/3}}$', note: 'si combina con $a^{-k} = 1/a^k$' },
        { k: 'Radice', math: '$\\dfrac{1}{\\left(\\sqrt[3]{8}\\right)^2} = \\dfrac{1}{2^2}$', note: 'poiché $2^3 = 8$, si ha $\\sqrt[3]{8} = 2$' },
        { k: 'Risultato', math: '$8^{-2/3} = \\dfrac{1}{4}$', note: 'calcolo esatto completato', fin: true }
      ]
    ];

    function render(idx) {
      stepsEl.innerHTML = EXAMPLES[idx].map(function (s) {
        return '<div class="rat-row' + (s.fin ? ' is-final' : '') + '">' +
          '<span class="r-idx">' + esc(s.k) + '</span>' +
          '<strong>' + s.math + '</strong>' +
          '<span style="color:var(--text-dim); font-size:0.84rem; margin-left:auto; text-align:right;">' + s.note + '</span>' +
          '</div>';
      }).join('');
      renderMath(stepsEl);
    }

    chips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-rat]');
      if (!btn) return;
      chips.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render(parseInt(btn.getAttribute('data-rat'), 10));
    });
    render(0);
  }

  /* -------------------------------------------------------------
     Fig. 4 — Radice quadrata e valore assoluto: sqrt(t^2) = |t|
     ------------------------------------------------------------- */
  function initAbsLab() {
    var slider = document.getElementById('abs-slider');
    var valEl = document.getElementById('abs-val');
    var presets = document.getElementById('abs-presets');
    var svgEl = document.getElementById('abs-svg');
    var infoEl = document.getElementById('abs-info');
    if (!slider || !svgEl || !infoEl) return;

    function xMap(t) { return 46 + ((t + 6) / 12) * 368; }
    function yMap(y) { return 182 - (y / 7) * 144; }

    function render() {
      var t = parseInt(slider.value, 10);
      var t2 = t * t;
      var absT = Math.abs(t);
      valEl.textContent = String(t).replace('-', '−');

      var g = '';
      // Axes
      g += '<line x1="36" y1="' + yMap(0) + '" x2="424" y2="' + yMap(0) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<line x1="' + xMap(0) + '" y1="22" x2="' + xMap(0) + '" y2="196" stroke="var(--border-bright)" stroke-width="1.3"/>';
      g += '<text class="mono-t muted-t" x="424" y="' + (yMap(0) + 16) + '" text-anchor="end" font-size="10">t</text>';
      g += '<text class="mono-t muted-t" x="' + (xMap(0) + 8) + '" y="30" font-size="10">y</text>';

      // Dashed y = t for comparison (true y = t coordinates passing through (0,0)!)
      g += '<line x1="' + xMap(-0.8) + '" y1="' + yMap(-0.8) + '" x2="' + xMap(6) + '" y2="' + yMap(6) + '" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>';
      g += '<text class="mono-t muted-t halo" x="' + (xMap(-0.8) - 4) + '" y="' + (yMap(-0.8) + 12) + '" text-anchor="end" font-size="10">y = t</text>';

      // V-curve: y = |t| = sqrt(t^2)
      g += '<polyline points="' + xMap(-6) + ',' + yMap(6) + ' ' + xMap(0) + ',' + yMap(0) + ' ' + xMap(6) + ',' + yMap(6) + '" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>';
      g += '<text class="mono-t accent-t halo" x="46" y="20" text-anchor="start" font-size="11" font-weight="600">y = |t| = √(t²)</text>';

      // Selected point (t, |t|)
      var px = xMap(t), py = yMap(absT), pCol = t < 0 ? 'var(--ok)' : 'var(--accent)';
      g += '<line x1="' + px + '" y1="' + yMap(0) + '" x2="' + px + '" y2="' + py + '" stroke="' + pCol + '" stroke-width="1.4" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + px + '" cy="' + py + '" r="6.5" fill="' + pCol + '" stroke="var(--surface)" stroke-width="1.6"/>';
      var lblY = t === 0 ? (yMap(0) + 20) : (py - 12);
      g += '<text class="mono-t halo" x="' + px + '" y="' + lblY + '" text-anchor="middle" font-size="11" font-weight="600" style="fill:' + pCol + '">(' + String(t).replace('-', '−') + ', ' + absT + ')</text>';

      // Mirror point when t != 0
      if (t !== 0) {
        var mx = xMap(-t);
        g += '<circle cx="' + mx + '" cy="' + py + '" r="4.5" fill="var(--surface)" stroke="var(--border-bright)" stroke-width="1.6"/>';
        g += '<line x1="' + px + '" y1="' + py + '" x2="' + mx + '" y2="' + py + '" stroke="var(--border-bright)" stroke-width="1" stroke-dasharray="2 3"/>';
      }

      svgEl.innerHTML = g;

      var badge = t < 0
        ? '<span class="chip ok">√(t²) = −t &gt; 0 (diverso da t!)</span>'
        : '<span class="chip accent">√(t²) = t ≥ 0</span>';
      infoEl.innerHTML =
        '<div class="def-card" style="background: var(--bg);">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
        '<strong>Valore scelto: $t = ' + t + '$</strong>' + badge + '</div>' +
        '<div style="font-size:0.95rem; line-height:1.9;">' +
        '$t^2 = (' + (t < 0 ? t : t) + ')^2 = ' + t2 + '$<br>' +
        '$\\sqrt{t^2} = \\sqrt{' + t2 + '} = ' + absT + '$<br>' +
        '$|t| = |' + t + '| = ' + absT + '$' +
        '</div>' +
        '<p style="font-size:0.82rem; color:var(--text-dim);">' +
        (t < 0 ? 'Attenzione: qui $\\sqrt{t^2} = ' + absT + ' \\ne ' + t + ' = t$, perché la radice restituisce sempre il valore non negativo.' : 'Per $t \\ge 0$ il valore assoluto coincide con $t$.') +
        '</p></div>';
      renderMath(infoEl);

      if (presets) {
        presets.querySelectorAll('.ex-chip').forEach(function (b) {
          b.classList.toggle('is-active', parseInt(b.getAttribute('data-t'), 10) === t);
        });
      }
    }

    slider.addEventListener('input', render);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var b = e.target.closest('[data-t]');
        if (!b) return;
        slider.value = b.getAttribute('data-t');
        render();
      });
    }
    render();
  }

  /* -------------------------------------------------------------
     Fig. 5 — Stepper dual-track per 2^pi (e alternativa / base 1/2)
     ------------------------------------------------------------- */
  function initIrrationalStepper() {
    var svgEl = document.getElementById('irr-svg');
    var seqWrap = document.getElementById('irr-seq');
    var baseWrap = document.getElementById('irr-base');
    var stepNumEl = document.getElementById('irr-step-num');
    var capEl = document.getElementById('irr-cap');
    var prevBtn = document.getElementById('irr-prev');
    var playBtn = document.getElementById('irr-play');
    var nextBtn = document.getElementById('irr-next');
    var scrubEl = document.getElementById('irr-scrub');
    if (!svgEl || !capEl || !window.LezioniUI) return;

    var SEQS = {
      std: [
        { p: 3, q: 4, dec: 0, label: '[3, 4]' },
        { p: 3.1, q: 3.2, dec: 1, label: '[3,1; 3,2]' },
        { p: 3.14, q: 3.15, dec: 2, label: '[3,14; 3,15]' },
        { p: 3.141, q: 3.142, dec: 3, label: '[3,141; 3,142]' }
      ],
      alt: [
        { p: 3.1, q: 3.2, dec: 1, label: '[3,1; 3,2]' },
        { p: 3.14, q: 3.16, dec: 2, label: '[3,14; 3,16]' },
        { p: 3.1415, q: 3.1420, dec: 4, label: '[3,1415; 3,1420]' },
        { p: 3.141592, q: 3.141594, dec: 6, label: '[3,141592; 3,141594]' }
      ]
    };

    var seqKey = 'std';
    var baseVal = 2;
    var PI = Math.PI;

    function draw(idx) {
      var list = SEQS[seqKey];
      var st = list[idx];
      var target = Math.pow(baseVal, PI);
      var vp = Math.pow(baseVal, st.p);
      var vq = Math.pow(baseVal, st.q);
      var lo = Math.min(vp, vq);
      var hi = Math.max(vp, vq);
      var flipped = baseVal < 1;

      var xL = 70, xR = 810, w = xR - xL;
      var yTop = 66, yBot = 196;

      // Top window centered on [p, q] with margin
      var ePad = (st.q - st.p) * 0.28;
      var eMin = st.p - ePad, eMax = st.q + ePad;
      var mapTop = function (v) { return xL + ((v - eMin) / (eMax - eMin)) * w; };

      // Bottom window centered on [lo, hi] with margin
      var pPad = (hi - lo) * 0.28;
      var pMin = lo - pPad, pMax = hi + pPad;
      var mapBot = function (v) { return xL + ((v - pMin) / (pMax - pMin)) * w; };

      var xp = mapTop(st.p), xq = mapTop(st.q), xpi = mapTop(PI);
      var yLo = mapBot(lo), yHi = mapBot(hi), yTgt = mapBot(target);

      var g = '';
      // Mapping connector lines (crossing when 0 < a < 1!)
      g += '<line x1="' + xp + '" y1="' + (yTop + 8) + '" x2="' + (flipped ? yHi : yLo) + '" y2="' + (yBot - 8) + '" stroke="' + (flipped ? 'var(--warn)' : 'var(--accent)') + '" stroke-width="1.5" stroke-dasharray="5 3"/>';
      g += '<line x1="' + xq + '" y1="' + (yTop + 8) + '" x2="' + (flipped ? yLo : yHi) + '" y2="' + (yBot - 8) + '" stroke="' + (flipped ? 'var(--warn)' : 'var(--accent)') + '" stroke-width="1.5" stroke-dasharray="5 3"/>';
      g += '<text class="mono-t halo" x="440" y="136" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:' + (flipped ? 'var(--warn)' : 'var(--accent)') + '">' +
        (flipped ? 'x ↦ (1/2)ˣ (decrescente: ordine invertito)' : 'x ↦ 2ˣ (crescente: ordine conservato)') + '</text>';

      // Top axis (exponents)
      g += '<text class="mono-t dim-t" x="' + xL + '" y="26" font-size="11.5" font-weight="600">Asse esponenti · intervallo ' + st.label + '</text>';
      g += '<line x1="' + xL + '" y1="' + yTop + '" x2="' + xR + '" y2="' + yTop + '" stroke="var(--border-bright)" stroke-width="1.6"/>';
      g += '<line x1="' + xp + '" y1="' + yTop + '" x2="' + xq + '" y2="' + yTop + '" stroke="var(--accent)" stroke-width="5.5"/>';
      g += '<circle cx="' + xp + '" cy="' + yTop + '" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + xq + '" cy="' + yTop + '" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<text class="mono-t accent-t" x="' + xp + '" y="' + (yTop - 13) + '" text-anchor="middle" font-size="11" font-weight="600">p' + (idx + 1) + '=' + fmtIt(st.p, st.dec) + '</text>';
      g += '<text class="mono-t accent-t" x="' + xq + '" y="' + (yTop - 13) + '" text-anchor="middle" font-size="11" font-weight="600">q' + (idx + 1) + '=' + fmtIt(st.q, st.dec) + '</text>';
      g += '<circle cx="' + xpi + '" cy="' + yTop + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t ok-t halo" x="' + xpi + '" y="' + (yTop + 23) + '" text-anchor="middle" font-size="11" font-weight="600">π ≈ 3,141593</text>';

      // Bottom axis (powers)
      var bTxt = flipped ? '(1/2)' : '2';
      g += '<text class="mono-t dim-t" x="' + xL + '" y="166" font-size="11.5" font-weight="600">Asse potenze · [' + bTxt + '^' + fmtIt(flipped ? st.q : st.p, st.dec) + '; ' + bTxt + '^' + fmtIt(flipped ? st.p : st.q, st.dec) + ']</text>';
      g += '<line x1="' + xL + '" y1="' + yBot + '" x2="' + xR + '" y2="' + yBot + '" stroke="var(--border-bright)" stroke-width="1.6"/>';
      g += '<line x1="' + yLo + '" y1="' + yBot + '" x2="' + yHi + '" y2="' + yBot + '" stroke="var(--ok)" stroke-width="5.5"/>';
      g += '<circle cx="' + yLo + '" cy="' + yBot + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';
      g += '<circle cx="' + yHi + '" cy="' + yBot + '" r="5.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.4"/>';

      var decPow = idx === 0 ? 3 : (idx === 1 ? 4 : (idx === 2 ? 5 : 6));
      if (hi - lo > 0 && hi - lo < 1e-4) {
        decPow = Math.min(8, Math.max(decPow, Math.ceil(-Math.log10(hi - lo)) + 1));
      } else if (flipped) {
        decPow = Math.max(decPow, 5);
      }
      g += '<text class="mono-t ok-t" x="' + yLo + '" y="' + (yBot - 13) + '" text-anchor="middle" font-size="11" font-weight="600">' + fmtIt(lo, decPow) + '</text>';
      g += '<text class="mono-t ok-t" x="' + yHi + '" y="' + (yBot - 13) + '" text-anchor="middle" font-size="11" font-weight="600">' + fmtIt(hi, decPow) + '</text>';

      g += '<circle cx="' + yTgt + '" cy="' + yBot + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.6"/>';
      g += '<text class="mono-t accent-t halo" x="' + yTgt + '" y="' + (yBot + 24) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + bTxt + '^π ≈ ' + fmtIt(target, 6) + '</text>';

      // Dimension rail
      g += '<path d="M ' + yLo + ' 230 V 248 M ' + yHi + ' 230 V 248 M ' + yLo + ' 242 H ' + yHi + '" stroke="var(--ok)" stroke-width="1.2"/>';
      g += '<text class="mono-t ok-t halo" x="440" y="238" text-anchor="middle" font-size="11" font-weight="600">ampiezza = ' + fmtIt(hi - lo, decPow) + ' → 0</text>';

      svgEl.innerHTML = g;
      if (stepNumEl) stepNumEl.textContent = (idx + 1) + ' / ' + list.length;
      capEl.textContent =
        'Passo ' + (idx + 1) + ': π ∈ ' + st.label + ' ⇒ ' + bTxt + '^π ∈ [' + fmtIt(lo, decPow) + '; ' + fmtIt(hi, decPow) + '] (ampiezza ' + fmtIt(hi - lo, decPow) + ').';
    }

    var ctrl = window.LezioniUI.stepper({
      prevBtn: prevBtn,
      nextBtn: nextBtn,
      playBtn: playBtn,
      scrubEl: scrubEl,
      intervalMs: 1700,
      max: 3,
      initial: 0,
      onChange: function (s) { draw(s); }
    });

    if (seqWrap) {
      seqWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-seq]');
        if (!btn) return;
        seqKey = btn.getAttribute('data-seq');
        seqWrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        draw(ctrl.get());
      });
    }
    if (baseWrap) {
      baseWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-base]');
        if (!btn) return;
        baseVal = parseFloat(btn.getAttribute('data-base'));
        baseWrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        draw(ctrl.get());
      });
    }
    ctrl.sync();
    draw(0);
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza tra (−2)⁴ e −2⁴?',
        opts: ['Nessuna: valgono entrambe 16.', '(−2)⁴ = 16, mentre −2⁴ = −(2⁴) = −16.', '(−2)⁴ = −16, mentre −2⁴ = 16.'],
        answer: 1,
        why: 'Senza parentesi, la potenza agisce solo sul 2 e il segno meno resta davanti al risultato.'
      },
      {
        q: 'Perché l\'espressione 0⁻² non è definita?',
        opts: ['Perché un esponente negativo non è ammesso per numeri pari.', 'Perché equivarrebbe a 1 / 0², che richiede una divisione per zero.', 'Perché vale 0.'],
        answer: 1,
        why: 'La definizione a⁻ᵏ = 1/aᵏ richiede sempre a ≠ 0.'
      },
      {
        q: 'Quanto vale 8^(−2/3)?',
        opts: ['−4', '1/4', '−1/4'],
        answer: 1,
        why: '8^(−2/3) = 1 / (∛8)² = 1 / 2² = 1/4.'
      },
      {
        q: 'Quale identità vale per OGNI numero reale t ∈ ℝ?',
        opts: ['√(t²) = t', '√(t²) = |t|', '(√t)² = t'],
        answer: 1,
        why: 'La radice quadrata restituisce sempre il valore non negativo, quindi per t < 0 si ha √(t²) = −t = |t|.'
      },
      {
        q: 'Nella definizione di 2^π tramite intervalli inscatolati [pₙ, qₙ] attorno a π, come si individua 2^π?',
        opts: ['Come media aritmetica tra 2³ e 2⁴.', 'Come unico punto appartenente all\'intersezione di tutti gli intervalli [2^(pₙ), 2^(qₙ)].', 'Come valore massimo degli intervalli.'],
        answer: 1,
        why: 'Poiché gli intervalli sono chiusi, limitati, inscatolati e di ampiezza tendente a zero, l\'intersezione contiene un unico numero reale.'
      },
      {
        q: 'Cosa succede all\'ordine degli estremi di [a^(pₙ), a^(qₙ)] se 0 < a < 1?',
        opts: ['Resta invariato.', 'Si inverte: da pₙ ≤ qₙ segue a^(qₙ) ≤ a^(pₙ).', 'La potenza diventa sempre negativa.'],
        answer: 1,
        why: 'Per 0 < a < 1 aumentare l\'esponente diminuisce il valore della potenza, quindi l\'ordine degli estremi si inverte.'
      }
    ]);
  }

  initRecurrence();
  initRationalExamples();
  initAbsLab();
  initIrrationalStepper();
  initQuiz();
})();
