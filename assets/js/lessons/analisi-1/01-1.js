/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 01.1 Insiemi numerici, proprietà dei numeri reali e intervalli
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

  function fmtIt(num, digits) {
    var d = typeof digits === 'number' ? digits : 2;
    var rounded = Math.round(num * Math.pow(10, d)) / Math.pow(10, d);
    if (Math.abs(rounded) < 1e-12) rounded = 0;
    var s = rounded.toFixed(d).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Classificatore interattivo di appartenenza (N, Z, Q, R)
     ------------------------------------------------------------- */
  function initClassifier() {
    var chipsEl = document.getElementById('cls-chips');
    var svgEl = document.getElementById('cls-svg');
    var detailEl = document.getElementById('cls-detail');
    if (!chipsEl || !svgEl || !detailEl) return;

    var ITEMS = [
      {
        id: '5', label: '5', tex: '$5$', level: 0,
        minSet: '$\\mathbb{N}$', chipCls: 'accent',
        frac: '$5 = \\frac{5}{1}$',
        dec: 'Finito: $5$',
        note: 'Intero non negativo usato per contare: appartiene a $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$.'
      },
      {
        id: '0', label: '0', tex: '$0$', level: 0, conv: true,
        minSet: '$\\mathbb{N}$ o $\\mathbb{Z}$', chipCls: 'warn',
        frac: '$0 = \\frac{0}{1}$',
        dec: 'Finito: $0$',
        note: 'Dipende dalla convenzione adottata: negli appunti compare tra parentesi per segnalare che può essere incluso o escluso da $\\mathbb{N}$.'
      },
      {
        id: '-27', label: '−27', tex: '$-27$', level: 1,
        minSet: '$\\mathbb{Z}$', chipCls: 'warn',
        frac: '$-27 = \\frac{-27}{1}$',
        dec: 'Finito: $-27$',
        note: '$-27 \\in \\mathbb{Z}$, ma $-27 \\notin \\mathbb{N}$ perché è negativo.'
      },
      {
        id: '-3/4', label: '−3/4', tex: '$-\\frac{3}{4}$', level: 2,
        minSet: '$\\mathbb{Q}$', chipCls: 'ok',
        frac: '$-\\frac{3}{4}$ (già ridotta)',
        dec: 'Finito: $-0{,}75$',
        note: 'Rapporto tra gli interi $-3$ e $4$ ($q \\ne 0$). Non è intero.'
      },
      {
        id: '27/5', label: '27/5', tex: '$\\frac{27}{5}$', level: 2,
        minSet: '$\\mathbb{Q}$', chipCls: 'ok',
        frac: '$\\frac{27}{5}$',
        dec: 'Finito: $5{,}4$',
        note: 'Esempio di numero razionale con parte decimale finita.'
      },
      {
        id: '3', label: '3', tex: '$3$', level: 0,
        minSet: '$\\mathbb{N}$', chipCls: 'accent',
        frac: '$3 = \\frac{3}{1}$',
        dec: 'Finito: $3$',
        note: 'Ogni naturale è anche intero e razionale ($3 = \\frac{3}{1}$).'
      },
      {
        id: '1/3', label: '1/3', tex: '$\\frac{1}{3}$', level: 2,
        minSet: '$\\mathbb{Q}$', chipCls: 'ok',
        frac: '$\\frac{1}{3}$',
        dec: 'Periodico: $0{,}\\overline{3}$',
        note: 'Uno sviluppo decimale infinito ma periodico è sempre razionale.'
      },
      {
        id: 'sqrt2', label: '√2', tex: '$\\sqrt{2}$', level: 3,
        minSet: '$\\mathbb{R}$', chipCls: '',
        frac: 'Non esiste $p/q$ con $p,q \\in \\mathbb{Z}$',
        dec: 'Infinito non periodico: $1{,}414213\\ldots$',
        note: 'Irrazionale: $\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$.'
      },
      {
        id: 'sqrt57', label: '√57', tex: '$\\sqrt{57}$', level: 3,
        minSet: '$\\mathbb{R}$', chipCls: '',
        frac: 'Non esiste $p/q$ con $p,q \\in \\mathbb{Z}$',
        dec: 'Infinito non periodico: $7{,}549834\\ldots$',
        note: 'Irrazionale citato negli appunti ($57$ non è un quadrato perfetto).'
      },
      {
        id: 'pi', label: 'π', tex: '$\\pi$', level: 3,
        minSet: '$\\mathbb{R}$', chipCls: '',
        frac: 'Non esiste $p/q$ con $p,q \\in \\mathbb{Z}$',
        dec: 'Infinito non periodico: $3{,}141592\\ldots$',
        note: 'Costante geometrica irrazionale.'
      },
      {
        id: 'e', label: 'e', tex: '$e$', level: 3,
        minSet: '$\\mathbb{R}$', chipCls: '',
        frac: 'Non esiste $p/q$ con $p,q \\in \\mathbb{Z}$',
        dec: 'Infinito non periodico: $2{,}718281\\ldots$',
        note: 'Numero di Nepero, irrazionale.'
      }
    ];

    var SETS = [
      { sym: 'ℕ', name: 'Naturali', color: 'var(--accent)', dim: 'var(--accent-dim)' },
      { sym: 'ℤ', name: 'Interi', color: 'var(--warn)', dim: 'var(--warn-dim)' },
      { sym: 'ℚ', name: 'Razionali', color: 'var(--ok)', dim: 'var(--ok-dim)' },
      { sym: 'ℝ', name: 'Reali', color: 'var(--accent)', dim: 'var(--accent-dim)' }
    ];

    chipsEl.innerHTML = ITEMS.map(function (it, i) {
      return '<button type="button" class="num-chip' + (i === 3 ? ' is-active' : '') + '" data-cid="' + esc(it.id) + '" aria-pressed="' + (i === 3) + '">' + esc(it.label) + '</button>';
    }).join('');

    function draw(it) {
      var boxes = '';
      for (var i = 0; i < 4; i++) {
        var x = 14 + i * 112;
        var inside = i >= it.level;
        var convZero = Boolean(it.conv && i === 0);
        var stroke = convZero ? 'var(--warn)' : (inside ? SETS[i].color : 'var(--border)');
        var fill = convZero ? 'var(--warn-dim)' : (inside ? SETS[i].dim : 'var(--surface-2)');
        var dash = convZero ? ' stroke-dasharray="5 3"' : (inside ? '' : ' stroke-dasharray="3 3"');
        var symTxt = inside ? '∈' : '∉';
        var status = convZero ? '0 ?' : (symTxt + ' ' + SETS[i].sym);
        var statusCol = convZero ? 'var(--warn)' : (inside ? SETS[i].color : 'var(--text-muted)');

        boxes +=
          '<g>' +
          '<rect x="' + x + '" y="22" width="96" height="96" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (inside ? '2' : '1.2') + '"' + dash + '/>' +
          '<text class="serif-t" x="' + (x + 48) + '" y="58" text-anchor="middle" font-size="24" font-weight="600" style="fill:' + (inside ? 'var(--text)' : 'var(--text-muted)') + '">' + SETS[i].sym + '</text>' +
          '<text x="' + (x + 48) + '" y="76" text-anchor="middle" font-size="11" style="fill:' + (inside ? 'var(--text-dim)' : 'var(--text-muted)') + '">' + SETS[i].name + '</text>' +
          '<text class="mono-t" x="' + (x + 48) + '" y="102" text-anchor="middle" font-size="12.5" font-weight="600" style="fill:' + statusCol + '">' + status + '</text>' +
          '</g>';

        if (i < 3) {
          boxes += '<text class="serif-t muted-t" x="' + (x + 104) + '" y="76" text-anchor="middle" font-size="15">⊊</text>';
        }
      }
      boxes += '<text class="mono-t dim-t" x="230" y="142" text-anchor="middle" font-size="11.5">Elemento selezionato: ' + esc(it.label) + ' · appartenenza propagata verso destra</text>';
      svgEl.innerHTML = boxes;

      var chip = '<span class="chip ' + it.chipCls + '">' + it.minSet + '</span>';
      detailEl.innerHTML =
        '<div class="cls-val"><span>' + it.tex + '</span>' + chip + '</div>' +
        '<dl class="cls-meta">' +
        '<dt>Frazione</dt><dd>' + it.frac + '</dd>' +
        '<dt>Decimale</dt><dd>' + it.dec + '</dd>' +
        '<dt>Nota</dt><dd>' + it.note + '</dd>' +
        '</dl>';
      renderMath(detailEl);
    }

    chipsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.num-chip');
      if (!btn) return;
      var id = btn.getAttribute('data-cid');
      var found = ITEMS.find(function (x) { return x.id === id; });
      if (!found) return;
      chipsEl.querySelectorAll('.num-chip').forEach(function (b) {
        var hit = b === btn;
        b.classList.toggle('is-active', hit);
        b.setAttribute('aria-pressed', String(hit));
      });
      draw(found);
    });

    draw(ITEMS[3]);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Campo ordinato: traslazione vs moltiplicazione
     ------------------------------------------------------------- */
  function initOrderLab() {
    var aEl = document.getElementById('ord-a');
    var bEl = document.getElementById('ord-b');
    var cEl = document.getElementById('ord-c');
    var aVal = document.getElementById('ord-a-val');
    var bVal = document.getElementById('ord-b-val');
    var cVal = document.getElementById('ord-c-val');
    var svgEl = document.getElementById('ord-svg');
    var verdictEl = document.getElementById('ord-verdict');
    var presetWrap = document.getElementById('ord-presets');
    if (!aEl || !bEl || !cEl || !svgEl || !verdictEl) return;

    function xMap(v) {
      // domain [-12, 12] -> [60, 820]
      var clamped = Math.max(-12, Math.min(12, v));
      return 60 + ((clamped + 12) / 24) * 760;
    }

    function drawAxis(y, title, sub, p1, p2, lbl1, lbl2, state) {
      var color = state === 'flip' ? 'var(--risk)' : (state === 'zero' ? 'var(--warn)' : 'var(--ok)');
      var marker = state === 'flip' ? 'ah-risk' : (state === 'zero' ? 'ah-main' : 'ah-ok');
      var x1 = xMap(p1);
      var x2 = xMap(p2);
      var g = '<g>';
      g += '<text x="60" y="' + (y - 34) + '" font-size="13" font-weight="600" style="fill: var(--text)">' + esc(title) + '</text>';
      g += '<text class="mono-t" x="820" y="' + (y - 34) + '" text-anchor="end" font-size="11.5" font-weight="600" style="fill: ' + color + '">' + esc(sub) + '</text>';

      g += '<line x1="50" y1="' + y + '" x2="830" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.4"/>';
      for (var t = -12; t <= 12; t += 2) {
        var tx = xMap(t);
        var isZero = t === 0;
        g += '<line x1="' + tx + '" y1="' + (y - (isZero ? 8 : 4)) + '" x2="' + tx + '" y2="' + (y + (isZero ? 8 : 4)) + '" stroke="' + (isZero ? 'var(--text)' : 'var(--border-bright)') + '" stroke-width="' + (isZero ? 1.6 : 1) + '"/>';
        if (t % 4 === 0 || isZero) {
          g += '<text class="mono-t muted-t" x="' + tx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10">' + String(t).replace('-', '−') + '</text>';
        }
      }

      if (Math.abs(x2 - x1) > 12) {
        g += '<path d="M ' + x1 + ' ' + (y - 14) + ' H ' + (x2 + (x2 > x1 ? -4 : 4)) + '" fill="none" stroke="' + color + '" stroke-width="2.4" marker-end="url(#' + marker + ')"/>';
      }

      // point a'
      g += '<circle cx="' + x1 + '" cy="' + y + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t accent-t halo" x="' + x1 + '" y="' + (y - 20) + '" text-anchor="middle" font-size="11" font-weight="600">' + esc(lbl1) + '</text>';

      // point b'
      var dy2 = Math.abs(x2 - x1) < 34 ? (y + 36) : (y - 20);
      g += '<rect x="' + (x2 - 5.5) + '" y="' + (y - 5.5) + '" width="11" height="11" rx="2" fill="' + color + '" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t halo" x="' + x2 + '" y="' + dy2 + '" text-anchor="middle" font-size="11" font-weight="600" style="fill: ' + color + '">' + esc(lbl2) + '</text>';
      g += '</g>';
      return g;
    }

    function update() {
      var a = parseFloat(aEl.value);
      var b = parseFloat(bEl.value);
      if (a > b) {
        b = a;
        bEl.value = String(b);
      }
      var c = parseFloat(cEl.value);

      aVal.textContent = fmtIt(a, 1);
      bVal.textContent = fmtIt(b, 1);
      cVal.textContent = fmtIt(c, 1);

      var ac = a * c;
      var bc = b * c;
      var addState = 'ok';
      var mulState = c > 0 ? 'ok' : (c < 0 ? 'flip' : 'zero');
      var mulSub = c > 0 ? 'verso conservato: ac ≤ bc' : (c < 0 ? 'verso invertito: ac ≥ bc' : 'collassa in 0: ac = bc = 0');

      var out = '';
      out += drawAxis(66, '1. Coppia iniziale (a ≤ b)', 'riferimento: ' + fmtIt(a, 1) + ' ≤ ' + fmtIt(b, 1), a, b, 'a=' + fmtIt(a, 1), 'b=' + fmtIt(b, 1), 'ok');
      out += drawAxis(160, '2. Addizione (a + c ≤ b + c)', 'traslazione di ' + fmtIt(c, 1) + ' · verso conservato', a + c, b + c, 'a+c=' + fmtIt(a + c, 1), 'b+c=' + fmtIt(b + c, 1), addState);
      out += drawAxis(254, '3. Moltiplicazione (a·c vs b·c)', mulSub, ac, bc, 'ac=' + fmtIt(ac, 1), 'bc=' + fmtIt(bc, 1), mulState);
      svgEl.innerHTML = out;

      var chip = c > 0
        ? '<span class="chip ok">c &gt; 0 · Verso conservato</span>'
        : (c < 0 ? '<span class="chip risk">c &lt; 0 · Verso invertito</span>' : '<span class="chip warn">c = 0 · Uguaglianza</span>');
      var sym = c > 0 ? '≤' : (c < 0 ? '≥' : '=');
      verdictEl.innerHTML =
        '<span>Addizione: $' + fmtIt(a + c, 1).replace('−', '-') + ' \\le ' + fmtIt(b + c, 1).replace('−', '-') + '$ &nbsp;·&nbsp; ' +
        'Prodotto: $' + fmtIt(ac, 1).replace('−', '-') + ' ' + (sym === '≤' ? '\\le' : (sym === '≥' ? '\\ge' : '=')) + ' ' + fmtIt(bc, 1).replace('−', '-') + '$</span>' + chip;
      renderMath(verdictEl);

      if (presetWrap) {
        presetWrap.querySelectorAll('.seg-btn').forEach(function (btn) {
          var v = parseFloat(btn.getAttribute('data-ord-c'));
          var hit = (v > 0 && c > 0) || (v === 0 && c === 0) || (v < 0 && c < 0);
          btn.classList.toggle('is-active', hit);
        });
      }
    }

    aEl.addEventListener('input', update);
    bEl.addEventListener('input', update);
    cEl.addEventListener('input', update);
    if (presetWrap) {
      presetWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-ord-c]');
        if (!btn) return;
        cEl.value = btn.getAttribute('data-ord-c');
        update();
      });
    }
    update();
  }

  /* -------------------------------------------------------------
     Fig. 4 — Postulato di Eudosso-Archimede
     ------------------------------------------------------------- */
  function initArchLab() {
    var inp = document.getElementById('arch-input');
    var presets = document.getElementById('arch-presets');
    var proofBtn = document.getElementById('arch-proof-btn');
    var svgEl = document.getElementById('arch-svg');
    var verdictEl = document.getElementById('arch-verdict');
    if (!inp || !svgEl || !verdictEl) return;

    var proofMode = false;

    function render() {
      var raw = parseFloat(inp.value);
      if (isNaN(raw)) raw = 0;
      var target = proofMode ? raw + 1 : raw;
      var n = target <= 0 ? 1 : Math.ceil(target);
      var minWin = Math.floor(Math.min(raw, target, n) - 2);
      var maxWin = Math.ceil(Math.max(raw, target, n) + 2);
      if (maxWin - minWin < 8) {
        minWin = Math.floor((raw + n) / 2 - 4);
        maxWin = minWin + 8;
      }

      function xMap(v) {
        return 56 + ((v - minWin) / (maxWin - minWin)) * 768;
      }

      var y = 112;
      var g = '<line x1="40" y1="' + y + '" x2="840" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
      var step = Math.max(1, Math.ceil((maxWin - minWin) / 12));
      for (var t = minWin; t <= maxWin; t += step) {
        var tx = xMap(t);
        var isNat = t >= 1;
        g += '<line x1="' + tx + '" y1="' + (y - 5) + '" x2="' + tx + '" y2="' + (y + 5) + '" stroke="' + (isNat ? 'var(--accent)' : 'var(--border-bright)') + '" stroke-width="' + (isNat ? 1.4 : 1) + '"/>';
        g += '<text class="mono-t" x="' + tx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5" style="fill:' + (isNat ? 'var(--accent)' : 'var(--text-muted)') + '">' + String(t).replace('-', '−') + '</text>';
      }

      // Label b if proof mode (non-overlapping vertical lanes)
      if (proofMode) {
        var xb = xMap(raw);
        var xa = xMap(target);
        g += '<path d="M ' + xb + ' ' + (y - 46) + ' H ' + (xa - 3) + '" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#ah-main)"/>';
        g += '<text class="mono-t warn-t halo" x="' + ((xb + xa) / 2) + '" y="' + (y - 54) + '" text-anchor="middle" font-size="11" font-weight="600">+1</text>';
        g += '<line x1="' + xb + '" y1="' + (y - 46) + '" x2="' + xb + '" y2="' + (y - 7) + '" stroke="var(--warn)" stroke-width="1" stroke-dasharray="2 2"/>';
        g += '<circle cx="' + xb + '" cy="' + y + '" r="6" fill="var(--surface)" stroke="var(--warn)" stroke-width="2.2"/>';
        g += '<text class="mono-t warn-t halo" x="' + xb + '" y="' + (y + 46) + '" text-anchor="middle" font-size="11" font-weight="600">b=' + fmtIt(raw, 2) + '</text>';
      }

      var xt = xMap(target);
      var xn = xMap(n);
      if (Math.abs(xn - xt) > 8) {
        g += '<path d="M ' + xt + ' ' + (y - 72) + ' H ' + (xn - 3) + '" fill="none" stroke="var(--ok)" stroke-width="2.2" marker-end="url(#ah-ok)"/>';
        g += '<text class="mono-t ok-t halo" x="' + ((xt + xn) / 2) + '" y="' + (y - 80) + '" text-anchor="middle" font-size="11" font-weight="600">n ≥ a</text>';
        g += '<line x1="' + xn + '" y1="' + (y - 72) + '" x2="' + xn + '" y2="' + (y - 8) + '" stroke="var(--ok)" stroke-width="1" stroke-dasharray="2 2"/>';
      }

      // real point a (hollow circle)
      g += '<circle cx="' + xt + '" cy="' + y + '" r="6.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.4"/>';
      g += '<text class="mono-t accent-t halo" x="' + xt + '" y="' + (y - 18) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + (proofMode ? 'a=b+1' : 'a=' + fmtIt(target, 2)) + '</text>';

      // natural n (filled square)
      g += '<rect x="' + (xn - 7) + '" y="' + (y - 7) + '" width="14" height="14" rx="2.5" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.6"/>';
      g += '<text class="mono-t ok-t halo" x="' + xn + '" y="' + (y + 46) + '" text-anchor="middle" font-size="12" font-weight="600">n = ' + n + ' ∈ ℕ</text>';

      g += '<text class="mono-t muted-t" x="840" y="20" text-anchor="end" font-size="10.5">tacche blu = naturali ≥ 1</text>';
      svgEl.innerHTML = g;

      if (proofMode) {
        verdictEl.innerHTML =
          '<span>Assurdo: ipotizzando un massimo $b = ' + fmtIt(raw, 2).replace('−', '-') + '$, con $a = b + 1 = ' + fmtIt(target, 2).replace('−', '-') + '$ troviamo $n = ' + n + ' \\in \\mathbb{N}$ tale che $' + n + ' \\ge a &gt; b$.</span>' +
          '<span class="chip risk">ℕ non limitato superiormente</span>';
      } else {
        verdictEl.innerHTML =
          '<span>Per $a = ' + fmtIt(raw, 2).replace('−', '-') + '$, possiamo scegliere $n = ' + n + ' \\in \\mathbb{N}$ (infatti $' + n + ' \\ge ' + fmtIt(raw, 2).replace('−', '-') + '$).</span>' +
          '<span class="chip ok">Esiste n ∈ ℕ</span>';
      }
      renderMath(verdictEl);
    }

    inp.addEventListener('input', render);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-arch]');
        if (!btn) return;
        inp.value = btn.getAttribute('data-arch');
        presets.querySelectorAll('.player-btn').forEach(function (b) { b.classList.toggle('is-playing', b === btn); });
        render();
      });
    }
    if (proofBtn) {
      proofBtn.addEventListener('click', function () {
        proofMode = !proofMode;
        proofBtn.setAttribute('aria-pressed', String(proofMode));
        proofBtn.classList.toggle('btn-primary', proofMode);
        render();
      });
    }
    render();
  }

  /* -------------------------------------------------------------
     Sezione 04 — Small Multiples per intervalli limitati e illimitati
     ------------------------------------------------------------- */
  function miniIntervalSvg(leftOpen, rightOpen, infLeft, infRight) {
    var xL = infLeft ? 16 : 48;
    var xR = infRight ? 184 : 152;
    var g = '<svg viewBox="0 0 200 44" aria-hidden="true">';
    g += '<line x1="12" y1="22" x2="188" y2="22" stroke="var(--border-bright)" stroke-width="1.3"/>';
    g += '<line x1="' + xL + '" y1="22" x2="' + xR + '" y2="22" stroke="var(--accent)" stroke-width="4.2"/>';

    if (infLeft) {
      g += '<path d="M 18 16 L 10 22 L 18 28" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    } else {
      g += '<circle cx="' + xL + '" cy="22" r="5.5" fill="' + (leftOpen ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.2"/>';
      g += '<text class="serif-t dim-t" x="' + xL + '" y="40" text-anchor="middle" font-size="11" font-style="italic">a</text>';
    }

    if (infRight) {
      g += '<path d="M 182 16 L 190 22 L 182 28" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    } else {
      g += '<circle cx="' + xR + '" cy="22" r="5.5" fill="' + (rightOpen ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.2"/>';
      g += '<text class="serif-t dim-t" x="' + xR + '" y="40" text-anchor="middle" font-size="11" font-style="italic">' + (infLeft ? 'a' : 'b') + '</text>';
    }
    g += '</svg>';
    return g;
  }

  function initIntervalCards() {
    var bEl = document.getElementById('bounded-cases');
    var uEl = document.getElementById('unbounded-cases');
    if (bEl) {
      var bounded = [
        { code: '[a, b]', chip: 'Chiuso', cls: 'accent', cond: '$a \\le x \\le b$', note: 'Entrambi inclusi', lo: false, ro: false },
        { code: '(a, b)', chip: 'Aperto', cls: '', cond: '$a &lt; x &lt; b$', note: 'Nessuno incluso', lo: true, ro: true },
        { code: '[a, b)', chip: 'Semiaperto', cls: 'warn', cond: '$a \\le x &lt; b$', note: 'Solo $a$ incluso', lo: false, ro: true },
        { code: '(a, b]', chip: 'Semiaperto', cls: 'warn', cond: '$a &lt; x \\le b$', note: 'Solo $b$ incluso', lo: true, ro: false }
      ];
      bEl.innerHTML = bounded.map(function (c) {
        return '<div class="int-card">' +
          '<div class="int-card-head"><code>' + esc(c.code) + '</code><span class="chip ' + c.cls + '">' + esc(c.chip) + '</span></div>' +
          miniIntervalSvg(c.lo, c.ro, false, false) +
          '<div class="int-card-cond">' + c.cond + '</div>' +
          '<div class="int-card-note">' + c.note + '</div>' +
          '</div>';
      }).join('');
      renderMath(bEl);
    }

    if (uEl) {
      var unbounded = [
        { code: '[a, +∞)', cond: '$x \\ge a$', note: 'Incluso $a$', lo: false, ro: true, il: false, ir: true },
        { code: '(a, +∞)', cond: '$x &gt; a$', note: 'Escluso $a$', lo: true, ro: true, il: false, ir: true },
        { code: '(−∞, a]', cond: '$x \\le a$', note: 'Incluso $a$', lo: true, ro: false, il: true, ir: false },
        { code: '(−∞, a)', cond: '$x &lt; a$', note: 'Escluso $a$', lo: true, ro: true, il: true, ir: false },
        { code: '(−∞, +∞)', cond: '$x \\in \\mathbb{R}$', note: 'Tutta la retta', lo: true, ro: true, il: true, ir: true }
      ];
      uEl.innerHTML = unbounded.map(function (c) {
        return '<div class="int-card">' +
          '<div class="int-card-head"><code>' + esc(c.code) + '</code></div>' +
          miniIntervalSvg(c.lo, c.ro, c.il, c.ir) +
          '<div class="int-card-cond">' + c.cond + '</div>' +
          '<div class="int-card-note">' + c.note + '</div>' +
          '</div>';
      }).join('');
      renderMath(uEl);
    }
  }

  /* -------------------------------------------------------------
     Fig. 5 — Laboratorio interattivo degli intervalli
     ------------------------------------------------------------- */
  function initIntervalLab() {
    var typeEl = document.getElementById('int-type');
    var aEl = document.getElementById('int-a');
    var bEl = document.getElementById('int-b');
    var bWrap = document.getElementById('int-b-wrap');
    var xEl = document.getElementById('int-x');
    var notWrap = document.getElementById('int-notation');
    var presets = document.getElementById('int-presets');
    var svgEl = document.getElementById('int-svg');
    var verdictEl = document.getElementById('int-verdict');
    if (!typeEl || !aEl || !bEl || !xEl || !svgEl || !verdictEl) return;

    var french = false;

    function fmtBracket(type, a, b) {
      var lO = french ? ']' : '(';
      var rO = french ? '[' : ')';
      var fa = fmtIt(a, 1);
      var fb = fmtIt(b, 1);
      var sep = (fa.indexOf(',') !== -1 || fb.indexOf(',') !== -1) ? '; ' : ', ';
      switch (type) {
        case 'cc': return '[' + fa + sep + fb + ']';
        case 'oo': return lO + fa + sep + fb + rO;
        case 'co': return '[' + fa + sep + fb + rO;
        case 'oc': return lO + fa + sep + fb + ']';
        case 'ci': return '[' + fa + sep + '+∞' + rO;
        case 'oi': return lO + fa + sep + '+∞' + rO;
        case 'ic': return lO + '−∞' + sep + fa + ']';
        case 'io': return lO + '−∞' + sep + fa + rO;
        default: return lO + '−∞, +∞' + rO;
      }
    }

    function render() {
      var type = typeEl.value;
      var isBounded = (type === 'cc' || type === 'oo' || type === 'co' || type === 'oc');
      var isAll = type === 'ii';
      aEl.disabled = isAll;
      bWrap.style.display = isBounded ? '' : 'none';

      var a = parseFloat(aEl.value); if (isNaN(a)) a = 0;
      var b = parseFloat(bEl.value); if (isNaN(b)) b = a;
      if (isBounded && b < a) {
        b = a;
        bEl.value = String(b);
      }
      var x = parseFloat(xEl.value); if (isNaN(x)) x = 0;

      var lo = type[0] === 'o' || type[0] === 'i';
      var ro = type[1] === 'o' || type[1] === 'i';
      var infL = type[0] === 'i';
      var infR = type[1] === 'i';

      var empty = isBounded && a === b && (lo || ro);
      var singleton = isBounded && a === b && !lo && !ro;

      var inside = false;
      if (!empty) {
        var okL = infL ? true : (lo ? x > a : x >= a);
        var okR = infR ? true : (ro ? x < (isBounded ? b : a) : x <= (isBounded ? b : a));
        inside = okL && okR;
      }

      var minW = -5, maxW = 9;
      function xMap(v) {
        var cl = Math.max(minW, Math.min(maxW, v));
        return 60 + ((cl - minW) / (maxW - minW)) * 760;
      }

      var y = 84;
      var g = '<line x1="44" y1="' + y + '" x2="836" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.5"/>';
      for (var t = minW; t <= maxW; t++) {
        var tx = xMap(t);
        g += '<line x1="' + tx + '" y1="' + (y - 4.5) + '" x2="' + tx + '" y2="' + (y + 4.5) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        g += '<text class="mono-t muted-t" x="' + tx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5">' + String(t).replace('-', '−') + '</text>';
      }

      if (!empty) {
        var sxL = infL ? 46 : xMap(a);
        var sxR = infR ? 834 : xMap(isBounded ? b : a);
        if (singleton) {
          g += '<circle cx="' + sxL + '" cy="' + y + '" r="7" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.8"/>';
          g += '<text class="mono-t accent-t" x="' + sxL + '" y="' + (y - 20) + '" text-anchor="middle" font-size="11.5" font-weight="600">{' + fmtIt(a, 1) + '}</text>';
        } else {
          g += '<line x1="' + sxL + '" y1="' + y + '" x2="' + sxR + '" y2="' + y + '" stroke="var(--accent)" stroke-width="6" opacity="0.88"/>';
          if (infL) {
            g += '<path d="M 54 76 L 42 84 L 54 92" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
          } else {
            g += '<circle cx="' + sxL + '" cy="' + y + '" r="6.5" fill="' + (lo ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.4"/>';
            g += '<text class="mono-t accent-t" x="' + sxL + '" y="' + (y - 18) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + (lo ? 'escl. ' : 'incl. ') + fmtIt(a, 1) + '</text>';
          }
          if (infR) {
            g += '<path d="M 826 76 L 838 84 L 826 92" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
          } else {
            var lblEnd = isBounded ? b : a;
            g += '<circle cx="' + sxR + '" cy="' + y + '" r="6.5" fill="' + (ro ? 'var(--surface)' : 'var(--accent)') + '" stroke="var(--accent)" stroke-width="2.4"/>';
            g += '<text class="mono-t accent-t" x="' + sxR + '" y="' + (y - 18) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + (ro ? 'escl. ' : 'incl. ') + fmtIt(lblEnd, 1) + '</text>';
          }
        }
      } else {
        g += '<rect x="220" y="16" width="440" height="28" rx="6" fill="var(--risk-dim)" stroke="var(--risk)" stroke-opacity="0.45"/>';
        g += '<text class="mono-t risk-t" x="440" y="35" text-anchor="middle" font-size="12.5" font-weight="600">∅ — Insieme vuoto (a = b e almeno un estremo escluso)</text>';
      }

      // Test point x
      var xx = xMap(x);
      var pCol = inside ? 'var(--ok)' : 'var(--risk)';
      g += '<line x1="' + xx + '" y1="' + (empty ? 50 : 32) + '" x2="' + xx + '" y2="' + (y + 38) + '" stroke="' + pCol + '" stroke-width="1.6" stroke-dasharray="3 3"/>';
      g += '<polygon points="' + xx + ',' + (y + 4) + ' ' + (xx - 6) + ',' + (y + 14) + ' ' + (xx + 6) + ',' + (y + 14) + '" fill="' + pCol + '"/>';
      g += '<text class="mono-t halo" x="' + xx + '" y="' + (empty ? 68 : 28) + '" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:' + pCol + '">x = ' + fmtIt(x, 1) + ' (' + (inside ? '∈' : '∉') + ')</text>';

      g += '<text class="mono-t muted-t" x="60" y="140" font-size="10.5">● estremo incluso &nbsp;·&nbsp; ○ estremo escluso</text>';
      g += '<text class="mono-t accent-t" x="820" y="140" text-anchor="end" font-size="11.5" font-weight="600">I = ' + esc(fmtBracket(type, a, b)) + '</text>';
      svgEl.innerHTML = g;

      var chip = empty
        ? '<span class="chip risk">I = ∅ (vuoto)</span>'
        : (inside ? '<span class="chip ok">x ∈ I</span>' : '<span class="chip risk">x ∉ I</span>');
      var extra = singleton ? ' · Caso degenere: contiene il solo punto {' + fmtIt(a, 1) + '}.' : (empty ? ' · Con a = b solo [a, a] è non vuoto.' : '');
      verdictEl.innerHTML = '<span>Intervallo <code>' + esc(fmtBracket(type, a, b)) + '</code> · punto <code>x = ' + fmtIt(x, 1) + '</code>' + esc(extra) + '</span>' + chip;
    }

    typeEl.addEventListener('change', render);
    aEl.addEventListener('input', render);
    bEl.addEventListener('input', render);
    xEl.addEventListener('input', render);
    function syncNotationLabels() {
      var lO = french ? ']' : '(';
      var rO = french ? '[' : ')';
      var optLabels = {
        cc: '[a, b] chiuso',
        oo: lO + 'a, b' + rO + ' aperto',
        co: '[a, b' + rO + ' semiaperto dx',
        oc: lO + 'a, b] semiaperto sx',
        ci: '[a, +∞' + rO,
        oi: lO + 'a, +∞' + rO,
        ic: lO + '−∞, a]',
        io: lO + '−∞, a' + rO,
        ii: lO + '−∞, +∞' + rO
      };
      Array.prototype.forEach.call(typeEl.options, function (opt) {
        if (optLabels[opt.value]) opt.textContent = optLabels[opt.value];
      });
      if (presets) {
        presets.querySelectorAll('[data-ix]').forEach(function (btn) {
          var p = btn.getAttribute('data-ix').split(',');
          var txt = fmtBracket(p[0], parseFloat(p[1]), parseFloat(p[2]));
          if (p[0] === 'co' && p[1] === '2' && p[2] === '5') {
            btn.textContent = fmtIt(parseFloat(p[3]), 1) + (parseFloat(p[3]) < 5 ? ' ∈ ' : ' ∉ ') + txt;
          } else if (p[0] === 'ci') {
            btn.textContent = fmtIt(parseFloat(p[3]), 1) + ' ∈ ' + txt;
          } else if (p[0] === 'cc') {
            btn.textContent = 'a=b chiuso ' + txt;
          } else if (p[0] === 'co' && p[1] === p[2]) {
            btn.textContent = 'a=b semiap. ' + txt;
          }
        });
      }
    }

    if (notWrap) {
      notWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-not]');
        if (!btn) return;
        french = btn.getAttribute('data-not') === 'french';
        notWrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        syncNotationLabels();
        render();
      });
    }
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-ix]');
        if (!btn) return;
        var p = btn.getAttribute('data-ix').split(',');
        typeEl.value = p[0];
        aEl.value = p[1];
        bEl.value = p[2];
        xEl.value = p[3];
        render();
      });
    }
    render();
  }

  /* -------------------------------------------------------------
     Fig. 6 — Stepper intervalli inscatolati per √2
     ------------------------------------------------------------- */
  function initNestedStepper() {
    var svgEl = document.getElementById('nest-svg');
    var chipEl = document.getElementById('nest-chip');
    var stepNumEl = document.getElementById('nest-step-num');
    var capEl = document.getElementById('nest-cap');
    var prevBtn = document.getElementById('nest-prev');
    var playBtn = document.getElementById('nest-play');
    var nextBtn = document.getElementById('nest-next');
    var scrubEl = document.getElementById('nest-scrub');
    var rows = document.querySelectorAll('#nest-table tbody tr[data-nrow]');
    if (!svgEl || !capEl || !window.LezioniUI) return;

    var SQRT2 = Math.SQRT2;
    var STEPS = [
      { a: 1, b: 2, len: '1', label: '[1, 2]', cap: 'Partiamo dall\'intervallo [1, 2]: poiché 1² = 1 < 2 < 4 = 2², √2 sta all\'interno. Lunghezza = 1.' },
      { a: 1.4, b: 1.5, len: '0,1', label: '[1,4; 1,5]', cap: 'Dividiamo in 10 decimi: 1,4² = 1,96 e 1,5² = 2,25. Ci restringiamo a [1,4; 1,5]. Lunghezza = 0,1.' },
      { a: 1.41, b: 1.42, len: '0,01', label: '[1,41; 1,42]', cap: 'Zoom ×10 sui centesimi: 1,41² = 1,9881 e 1,42² = 2,0164. Restiamo in [1,41; 1,42]. Lunghezza = 0,01.' },
      { a: 1.414, b: 1.415, len: '0,001', label: '[1,414; 1,415]', cap: 'Zoom ×10 sui millesimi: l\'ampiezza scende a 0,001, sempre con √2 intrappolato all\'interno.' },
      { a: 1.4142, b: 1.4143, len: '0,0001', label: '[1,4142; 1,4143]', cap: 'Zoom ×10 sui decimillesimi: lunghezza 0,0001. Ripetendo all\'infinito, bₙ − aₙ → 0 e l\'unico punto comune è √2.' }
    ];

    function fmtExact(v, dec) {
      return v.toFixed(dec).replace('.', ',');
    }

    function draw(idx) {
      var st = STEPS[idx];
      var prev = idx > 0 ? STEPS[idx - 1] : { a: 0, b: 3 };
      var decTop = idx === 0 ? 0 : idx - 1;
      var decBot = idx;

      var xL = 70, xR = 810, w = xR - xL;
      function mapTop(v) { return xL + ((v - prev.a) / (prev.b - prev.a)) * w; }
      function mapBot(v) { return xL + ((v - st.a) / (st.b - st.a)) * w; }

      var yTop = 66, yBot = 186;
      var selL = mapTop(st.a);
      var selR = mapTop(st.b);
      var sqTop = mapTop(SQRT2);
      var sqBot = mapBot(SQRT2);

      var g = '';
      // Zoom trapezoid connecting top bracket to full bottom axis
      g += '<polygon points="' + selL + ',' + (yTop + 8) + ' ' + selR + ',' + (yTop + 8) + ' ' + xR + ',' + (yBot - 8) + ' ' + xL + ',' + (yBot - 8) + '" fill="var(--accent-dim)" opacity="0.55" stroke="var(--accent-line)" stroke-dasharray="4 3"/>';

      // Top axis (parent interval)
      g += '<text class="mono-t dim-t" x="' + xL + '" y="26" font-size="11.5" font-weight="600">' + (idx === 0 ? 'Scala di riferimento: [0, 3]' : 'Passo precedente: ' + prev.label) + '</text>';
      g += '<line x1="' + xL + '" y1="' + yTop + '" x2="' + xR + '" y2="' + yTop + '" stroke="var(--border-bright)" stroke-width="2"/>';
      var tTicks = idx === 0 ? 3 : 10;
      for (var i = 0; i <= tTicks; i++) {
        var val = prev.a + ((prev.b - prev.a) * i) / tTicks;
        var tx = mapTop(val);
        g += '<line x1="' + tx + '" y1="' + (yTop - 5) + '" x2="' + tx + '" y2="' + (yTop + 5) + '" stroke="var(--border-bright)" stroke-width="1"/>';
        if (i === 0 || i === tTicks || idx === 0 || i % 2 === 0) {
          g += '<text class="mono-t muted-t" x="' + tx + '" y="' + (yTop - 11) + '" text-anchor="middle" font-size="10">' + fmtExact(val, idx === 0 ? 0 : decTop + 1) + '</text>';
        }
      }
      // Highlighted child segment on top axis
      g += '<line x1="' + selL + '" y1="' + yTop + '" x2="' + selR + '" y2="' + yTop + '" stroke="var(--accent)" stroke-width="5"/>';
      g += '<circle cx="' + selL + '" cy="' + yTop + '" r="4.5" fill="var(--accent)"/>';
      g += '<circle cx="' + selR + '" cy="' + yTop + '" r="4.5" fill="var(--accent)"/>';
      g += '<circle cx="' + sqTop + '" cy="' + yTop + '" r="4" fill="var(--ok)"/>';

      // Zoom label
      g += '<text class="mono-t accent-t halo" x="440" y="130" text-anchor="middle" font-size="11.5" font-weight="600">' + (idx === 0 ? 'Selezione [1, 2]' : 'Ingrandimento ×10 → ' + st.label) + '</text>';

      // Bottom axis (current zoomed interval)
      g += '<line x1="' + xL + '" y1="' + yBot + '" x2="' + xR + '" y2="' + yBot + '" stroke="var(--accent)" stroke-width="3.2"/>';
      for (var j = 0; j <= 10; j++) {
        var bVal = st.a + ((st.b - st.a) * j) / 10;
        var bx = mapBot(bVal);
        g += '<line x1="' + bx + '" y1="' + (yBot - 6) + '" x2="' + bx + '" y2="' + (yBot + 6) + '" stroke="' + (j === 0 || j === 10 ? 'var(--accent)' : 'var(--border-bright)') + '" stroke-width="' + (j === 0 || j === 10 ? 2 : 1) + '"/>';
        if (j === 0 || j === 10 || j === 5) {
          g += '<text class="mono-t" x="' + bx + '" y="' + (yBot + 22) + '" text-anchor="middle" font-size="11" font-weight="' + (j === 0 || j === 10 ? '600' : '400') + '" style="fill:' + (j === 0 || j === 10 ? 'var(--accent)' : 'var(--text-muted)') + '">' + fmtExact(bVal, decBot + (j === 5 ? 1 : 0)) + '</text>';
        }
      }
      g += '<circle cx="' + xL + '" cy="' + yBot + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<circle cx="' + xR + '" cy="' + yBot + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';

      // √2 marker on bottom axis
      g += '<line x1="' + sqBot + '" y1="' + (yBot - 22) + '" x2="' + sqBot + '" y2="' + (yBot + 2) + '" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="3 2"/>';
      g += '<circle cx="' + sqBot + '" cy="' + yBot + '" r="6" fill="var(--ok)" stroke="var(--surface)" stroke-width="1.5"/>';
      g += '<text class="mono-t ok-t halo" x="' + sqBot + '" y="' + (yBot - 28) + '" text-anchor="middle" font-size="11.5" font-weight="600">√2 ≈ 1,414213…</text>';

      // Dimension rail for length
      g += '<g><path d="M ' + xL + ' 216 V 236 M ' + xR + ' 216 V 236" stroke="var(--accent)" stroke-width="1.1"/>';
      g += '<path d="M ' + xL + ' 230 H ' + xR + ' M ' + (xL - 4) + ' 234 l 8 -8 M ' + (xR - 4) + ' 234 l 8 -8" stroke="var(--accent)" stroke-width="1.3"/>';
      g += '<text class="mono-t accent-t halo" x="440" y="226" text-anchor="middle" font-size="11.5" font-weight="600">lunghezza b' + (idx + 1) + ' − a' + (idx + 1) + ' = ' + st.len + '</text></g>';

      svgEl.innerHTML = g;
      capEl.textContent = st.cap;
      if (stepNumEl) stepNumEl.textContent = (idx + 1) + ' / ' + STEPS.length;
      if (chipEl) chipEl.textContent = 'Passo ' + (idx + 1) + ' / ' + STEPS.length + ' · Lunghezza ' + st.len;

      rows.forEach(function (tr) {
        tr.classList.toggle('row-active', parseInt(tr.getAttribute('data-nrow'), 10) === idx);
      });
    }

    var ctrl = window.LezioniUI.stepper({
      prevBtn: prevBtn,
      nextBtn: nextBtn,
      playBtn: playBtn,
      scrubEl: scrubEl,
      intervalMs: 1700,
      max: STEPS.length - 1,
      initial: 0,
      onChange: function (s) { draw(s); }
    });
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
        q: 'Quale affermazione è vera per il numero −27?',
        opts: [
          '−27 ∈ ℕ e −27 ∈ ℤ',
          '−27 ∈ ℤ, ma −27 ∉ ℕ',
          '−27 ∉ ℚ perché è negativo'
        ],
        answer: 1,
        why: 'Gli interi negativi appartengono a ℤ (e quindi a ℚ e ℝ), ma non ai naturali ℕ.'
      },
      {
        q: 'Sapendo che a ≤ b e c < 0, quale disuguaglianza vale sicuramente?',
        opts: [
          'a + c ≥ b + c',
          'a·c ≤ b·c',
          'a·c ≥ b·c'
        ],
        answer: 2,
        why: 'L\'addizione conserva sempre il verso; la moltiplicazione per un numero negativo (c < 0) inverte il verso della disuguaglianza.'
      },
      {
        q: 'Perché il postulato di Eudosso-Archimede implica che ℕ non è limitato superiormente?',
        opts: [
          'Perché dato qualsiasi b ∈ ℝ, applicando il postulato ad a = b + 1 esiste n ∈ ℕ con n ≥ b + 1 > b.',
          'Perché ogni numero reale coincide con un numero naturale.',
          'Perché l\'insieme ℕ contiene anche numeri negativi.'
        ],
        answer: 0,
        why: 'Nessun reale b può superare tutti i naturali: per a = b + 1 esiste sempre un naturale almeno pari a b + 1.'
      },
      {
        q: 'Se a = b, quali dei quattro intervalli limitati [a,a], (a,a), [a,a), (a,a] non sono vuoti?',
        opts: [
          'Solo l\'intervallo chiuso [a, a], che contiene il solo punto a.',
          'Tutti e quattro contengono il punto a.',
          'Sono tutti e quattro vuoti.'
        ],
        answer: 0,
        why: 'Solo se entrambi gli estremi sono inclusi il punto a soddisfa la condizione (a ≤ x ≤ a); negli altri casi si chiede a < x o x < a con a = b, impossibile.'
      },
      {
        q: 'Quale notazione è corretta per indicare tutti i numeri reali maggiori o uguali a 3?',
        opts: [
          '[3, +∞]',
          '[3, +∞)',
          '(3, +∞)'
        ],
        answer: 1,
        why: 'Il 3 è incluso (parentesi quadra), mentre +∞ non è un numero reale e richiede sempre una parentesi tonda.'
      },
      {
        q: 'Una successione di intervalli chiusi e limitati inscatolati [aₙ, bₙ] garantisce sempre un UNICO punto comune?',
        opts: [
          'Sì, in ogni caso.',
          'No: garantisce almeno un punto comune; è unico solo se le lunghezze bₙ − aₙ tendono a zero.',
          'No, l\'intersezione può anche essere vuota.'
        ],
        answer: 1,
        why: 'Per esempio [−1 − 1/n, 1 + 1/n] contiene tutto l\'intervallo [−1, 1], che ha infiniti punti.'
      }
    ]);
  }

  initClassifier();
  initOrderLab();
  initArchLab();
  initIntervalCards();
  initIntervalLab();
  initNestedStepper();
  initQuiz();
})();
