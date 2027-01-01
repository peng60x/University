/**
 * Simulazioni interattive dedicate alla lezione:
 * 01.4 Selezione
 */
(function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  function numVal(v, fb) {
    var n = parseFloat(v);
    return isNaN(n) ? fb : n;
  }

  // Reusable elongated-hexagon conditional block (course slide convention)
  function hex(cx, cy, hw, hh, lines, hot, okBranch) {
    var pts = (cx - hw + 16) + ',' + (cy - hh) + ' ' +
              (cx + hw - 16) + ',' + (cy - hh) + ' ' +
              (cx + hw) + ',' + cy + ' ' +
              (cx + hw - 16) + ',' + (cy + hh) + ' ' +
              (cx - hw + 16) + ',' + (cy + hh) + ' ' +
              (cx - hw) + ',' + cy;
    var cls = hot ? 'is-key' : '';
    var op = okBranch === false ? ' opacity="0.32"' : '';
    var text = '';
    if (lines.length === 1) {
      text = '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11.5" font-weight="600">' + esc(lines[0]) + '</text>';
    } else {
      text = '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-size="10.2" font-weight="600">' + esc(lines[0]) + '</text>' +
             '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy + 11) + '" text-anchor="middle" font-size="10.2" font-weight="600">' + esc(lines[1]) + '</text>';
    }
    return '<g' + op + '><polygon class="node-box ' + cls + '" points="' + pts + '"/>' + text + '</g>';
  }

  function ioBox(cx, cy, w, h, label, active, tone) {
    var x0 = cx - w / 2, y0 = cy - h / 2;
    var pts = (x0 + 10) + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + (x0 + w - 10) + ',' + (y0 + h) + ' ' + x0 + ',' + (y0 + h);
    var cls = active ? (tone === 'risk' ? 'is-risk' : (tone === 'warn' ? 'is-warn' : 'is-ok')) : '';
    var tCls = active ? (tone === 'risk' ? 'risk-t' : (tone === 'warn' ? 'warn-t' : 'ok-t')) : '';
    return '<g opacity="' + (active ? '1' : '0.32') + '"><polygon class="node-box ' + cls + '" points="' + pts + '"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11" font-weight="600">' + esc(label) + '</text></g>';
  }

  function opBox(cx, cy, w, h, label, active, tone) {
    var cls = active ? (tone === 'ok' ? 'is-ok' : 'is-key') : '';
    var tCls = active ? (tone === 'ok' ? 'ok-t' : 'accent-t') : '';
    return '<g opacity="' + (active ? '1' : '0.32') + '"><rect class="node-box ' + cls + '" x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11.2" font-weight="600">' + esc(label) + '</text></g>';
  }

  function termBox(cx, cy, label, isEnd) {
    return '<rect class="node-box ' + (isEnd ? 'is-ok' : '') + '" x="' + (cx - 48) + '" y="' + (cy - 16) + '" width="96" height="32" rx="16"/>' +
           '<text ' + (isEnd ? 'class="ok-t"' : '') + ' x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="600">' + esc(label) + '</text>';
  }

  function edge(d, active, tone) {
    var cls = active ? (tone === 'risk' ? 'is-risk' : (tone === 'ok' ? 'is-ok' : 'is-hot')) : 'is-dim';
    var mk = active ? (tone === 'risk' ? 'ah-risk' : (tone === 'ok' ? 'ah-ok' : 'ah-accent')) : 'ah-main';
    return '<path class="edge-path ' + cls + '" d="' + d + '" marker-end="url(#' + mk + ')"/>';
  }

  /* =========================================================
     FIG. 2 — Tipi di selezione (semplice / doppia / annidata)
     ========================================================= */
  function initTypeSwitcher() {
    var tabs = document.getElementById('sel-type-tabs');
    var nInp = document.getElementById('sel-n');
    var svg = document.getElementById('sel-type-svg');
    var codeEl = document.getElementById('sel-type-code');
    var outEl = document.getElementById('sel-type-out');
    var presetsEl = document.getElementById('sel-type-presets');
    if (!tabs || !svg) return;

    var type = 'simple';

    function render() {
      var n = Math.round(numVal(nInp.value, -5));
      if (type === 'simple') {
        var neg = n < 0;
        var res = neg ? -n : n;
        codeEl.textContent = 'Leggi(n)\n\nSe n < 0:\n    n = -n\n\nScrivi(n)';
        outEl.innerHTML = '<span>n iniziale = <strong>' + n + '</strong></span><span>ramo: <strong>' + (neg ? 'Vero (cambia segno)' : 'Falso (salta operazione)') + '</strong></span><span>output: <strong>' + res + '</strong></span>';
        presetsEl.innerHTML = '<span class="label">Prova:</span><button type="button" class="player-btn" data-sn="-5">n = −5</button><button type="button" class="player-btn" data-sn="8">n = 8</button><button type="button" class="player-btn" data-sn="0">n = 0</button>';
        svg.innerHTML =
          edge('M280 42 V72', true, 'hot') +
          edge('M192 98 H134 V142', neg, 'ok') +
          edge('M368 98 H426 V232 H330', !neg, 'ok') +
          edge('M134 184 V232 H230', neg, 'ok') +
          edge('M280 250 V274', true, 'ok') +
          '<text class="mono-t halo ' + (neg ? 'ok-t' : 'muted-t') + '" x="150" y="90" text-anchor="middle" font-size="11" font-weight="600">Vero</text>' +
          '<text class="mono-t halo ' + (!neg ? 'ok-t' : 'muted-t') + '" x="410" y="90" text-anchor="middle" font-size="11" font-weight="600">Falso</text>' +
          termBox(280, 26, 'Inizio', false) +
          hex(280, 98, 88, 26, ['n < 0? (' + n + ')'], true, true) +
          opBox(134, 163, 132, 42, 'n = -n → ' + res, neg, 'ok') +
          ioBox(280, 232, 102, 36, 'Scrivi(' + res + ')', true, 'ok') +
          termBox(280, 290, 'Fine', true);
      } else if (type === 'double') {
        var even = n % 2 === 0;
        codeEl.textContent = 'Leggi(n)\n\nSe n % 2 == 0:\n    Scrivi("Pari")\nAltrimenti:\n    Scrivi("Dispari")';
        outEl.innerHTML = '<span>n = <strong>' + n + '</strong></span><span>' + n + ' % 2 = <strong>' + Math.abs(n % 2) + '</strong></span><span>output: <strong>«' + (even ? 'Pari' : 'Dispari') + '»</strong></span>';
        presetsEl.innerHTML = '<span class="label">Prova:</span><button type="button" class="player-btn" data-sn="8">n = 8</button><button type="button" class="player-btn" data-sn="7">n = 7</button><button type="button" class="player-btn" data-sn="0">n = 0</button>';
        svg.innerHTML =
          edge('M280 42 V72', true, 'hot') +
          edge('M186 98 H134 V148', even, 'ok') +
          edge('M374 98 H426 V148', !even, 'ok') +
          edge('M134 190 V252 H230', even, 'ok') +
          edge('M426 190 V252 H330', !even, 'ok') +
          '<text class="mono-t halo ' + (even ? 'ok-t' : 'muted-t') + '" x="150" y="90" text-anchor="middle" font-size="11" font-weight="600">Vero</text>' +
          '<text class="mono-t halo ' + (!even ? 'ok-t' : 'muted-t') + '" x="410" y="90" text-anchor="middle" font-size="11" font-weight="600">Falso</text>' +
          termBox(280, 26, 'Inizio', false) +
          hex(280, 98, 94, 26, ['n % 2 == 0?'], true, true) +
          ioBox(134, 169, 148, 42, 'Scrivi("Pari")', even, 'ok') +
          ioBox(426, 169, 158, 42, 'Scrivi("Dispari")', !even, 'ok') +
          termBox(280, 252, 'Fine', true);
      } else {
        var isPos = n > 0;
        var isNeg = !isPos && n < 0;
        var isZero = !isPos && !isNeg;
        var msg = isPos ? 'Positivo' : (isNeg ? 'Negativo' : 'Zero');
        codeEl.textContent = 'Se n > 0:\n  Scrivi("Positivo")\nAltrimenti:\n  Se n < 0:\n    Scrivi("Negativo")\n  Altrimenti:\n    Scrivi("Zero")';
        outEl.innerHTML = '<span>n = <strong>' + n + '</strong></span><span>output: <strong>«' + msg + '»</strong></span>';
        presetsEl.innerHTML = '<span class="label">Prova:</span><button type="button" class="player-btn" data-sn="10">n = 10</button><button type="button" class="player-btn" data-sn="-4">n = −4</button><button type="button" class="player-btn" data-sn="0">n = 0</button>';
        svg.innerHTML =
          edge('M230 42 V66', true, 'hot') +
          edge('M148 90 H94 V142', isPos, 'ok') +
          edge('M312 90 H376 V118', !isPos, 'hot') +
          edge('M294 144 H254 V196', isNeg, 'ok') +
          edge('M458 144 H478 V196', isZero, 'ok') +
          edge('M94 182 V276 H232', isPos, 'ok') +
          edge('M254 236 V254 H280 V260', isNeg, 'ok') +
          edge('M478 236 V276 H328', isZero, 'ok') +
          '<text class="mono-t halo ' + (isPos ? 'ok-t' : 'muted-t') + '" x="114" y="82" text-anchor="middle" font-size="10.5" font-weight="600">Vero</text>' +
          '<text class="mono-t halo ' + (!isPos ? 'accent-t' : 'muted-t') + '" x="352" y="82" text-anchor="middle" font-size="10.5" font-weight="600">Falso</text>' +
          '<text class="mono-t halo ' + (isNeg ? 'ok-t' : 'muted-t') + '" x="268" y="136" text-anchor="middle" font-size="10.5" font-weight="600">V</text>' +
          '<text class="mono-t halo ' + (isZero ? 'ok-t' : 'muted-t') + '" x="470" y="136" text-anchor="middle" font-size="10.5" font-weight="600">F</text>' +
          termBox(230, 26, 'Inizio', false) +
          hex(230, 90, 82, 24, ['n > 0?'], true, true) +
          ioBox(94, 162, 134, 40, 'Positivo', isPos, 'ok') +
          hex(376, 144, 82, 24, ['n < 0?'], !isPos, !isPos) +
          ioBox(254, 216, 126, 40, 'Negativo', isNeg, 'ok') +
          ioBox(478, 216, 118, 40, 'Zero', isZero, 'ok') +
          termBox(280, 276, 'Fine', true);
      }

      presetsEl.querySelectorAll('[data-sn]').forEach(function (b) {
        b.addEventListener('click', function () {
          nInp.value = b.getAttribute('data-sn');
          render();
        });
      });
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-stype]');
      if (!btn) return;
      type = btn.getAttribute('data-stype');
      tabs.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    nInp.addEventListener('input', render);
    render();
  }

  /* =========================================================
     FIG. 3 — Condizioni semplici vs composte
     ========================================================= */
  function initCondFigure() {
    var modeGroup = document.getElementById('cond-mode');
    var nInp = document.getElementById('cond-n');
    var svg = document.getElementById('cond-svg');
    if (!modeGroup || !svg) return;

    var mode = 'simple';

    function render() {
      var n = numVal(nInp.value, 4);
      var condOk = mode === 'simple' ? n > 0 : (n >= 0 && n <= 10);
      var label = mode === 'simple' ? 'n > 0?' : 'n >= 0 and n <= 10?';
      var tMsg = mode === 'simple' ? 'Scrivi: positivo' : 'Scrivi: in [0, 10]';
      var fMsg = mode === 'simple' ? 'Scrivi: non positivo' : 'Scrivi: fuori [0, 10]';

      svg.innerHTML =
        edge('M124 110 H164', true, 'hot') +
        edge('M298 110 H336', true, 'hot') +
        edge('M444 82 V46 H532', condOk, 'ok') +
        edge('M444 138 V174 H532', !condOk, 'risk') +
        edge('M744 46 H778 V94', condOk, 'ok') +
        edge('M744 174 H778 V126', !condOk, 'risk') +
        '<text class="mono-t halo ' + (condOk ? 'ok-t' : 'muted-t') + '" x="488" y="38" text-anchor="middle" font-size="11" font-weight="600">Vero</text>' +
        '<text class="mono-t halo ' + (!condOk ? 'risk-t' : 'muted-t') + '" x="488" y="191" text-anchor="middle" font-size="11" font-weight="600">Falso</text>' +
        termBox(76, 110, 'Inizio', false) +
        ioBox(231, 110, 134, 42, 'Leggi(n=' + n + ')', true, 'ok') +
        hex(444, 110, 108, 28, [label], true, true) +
        ioBox(638, 46, 212, 42, tMsg, condOk, 'ok') +
        ioBox(638, 174, 212, 42, fMsg, !condOk, 'risk') +
        termBox(794, 110, 'Fine', true);
    }

    modeGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-cmode]');
      if (!btn) return;
      mode = btn.getAttribute('data-cmode');
      modeGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    nInp.addEventListener('input', render);
    render();
  }

  /* =========================================================
     SEZIONE 5 — Laboratorio: tutti i 10 esercizi sulla selezione
     ========================================================= */
  function initExercisesLab() {
    var tabsEl = document.getElementById('sel-ex-tabs');
    var panelEl = document.getElementById('sel-ex-panel');
    if (!tabsEl || !panelEl) return;

    var state = {
      active: 0,
      e1n: -7,
      e2n: 5,
      e3n: 10,
      e4a: 7, e4b: 3,
      e5s: 14, e5l: 4,
      e6a: 2, e6b: -6,
      e7y: 2024,
      e8a: 3, e8b: 4, e8c: 5,
      e9a: 5, e9b: 5, e9c: 3,
      e10l: 4, e10r: 3
    };

    var meta = [
      { code: 'Es. 1', short: 'Valore abs.' },
      { code: 'Es. 2', short: 'Precedente' },
      { code: 'Es. 3', short: 'Segno (3 casi)' },
      { code: 'Es. 4', short: 'Maggiore' },
      { code: 'Es. 5', short: 'Esame' },
      { code: 'Es. 6', short: 'Equazione' },
      { code: 'Es. 7', short: 'Bisestile' },
      { code: 'Es. 8', short: 'Pitagorica' },
      { code: 'Es. 9', short: 'Triangolo' },
      { code: 'Es. 10', short: 'Perimetri' }
    ];

    function renderTabs() {
      tabsEl.innerHTML = meta
        .map(function (m, i) {
          return '<button type="button" class="ex-tab' + (i === state.active ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === state.active) + '" data-ex="' + i + '"><span class="ex-num">' + m.code + '</span><span>' + esc(m.short) + '</span></button>';
        })
        .join('');
    }

    function renderPanel() {
      var i = state.active;
      var flow = '';
      var right = '';

      if (i === 0) {
        // Es 1: Valore assoluto
        var n = numVal(state.e1n, -7);
        var pos = n >= 0;
        var va = pos ? n : -n;
        flow = '<svg class="diagram" viewBox="0 0 460 320">' +
          edge('M230 38 V60', true, 'hot') + edge('M230 96 V118', true, 'hot') +
          edge('M146 144 H104 V182', pos, 'ok') + edge('M314 144 H356 V182', !pos, 'ok') +
          edge('M104 220 V248 H172', pos, 'ok') + edge('M356 220 V248 H288', !pos, 'ok') +
          edge('M230 266 V282', true, 'ok') +
          '<text class="mono-t halo ' + (pos ? 'ok-t' : 'muted-t') + '" x="120" y="136" text-anchor="middle" font-size="10.5">Vero</text>' +
          '<text class="mono-t halo ' + (!pos ? 'ok-t' : 'muted-t') + '" x="340" y="136" text-anchor="middle" font-size="10.5">Falso</text>' +
          termBox(230, 22, 'Inizio', false) + ioBox(230, 78, 128, 36, 'Leggi(n=' + n + ')', true, 'ok') +
          hex(230, 144, 84, 26, ['n >= 0?'], true, true) +
          opBox(104, 201, 132, 38, 'VA = n → ' + va, pos, 'ok') +
          opBox(356, 201, 132, 38, 'VA = -n → ' + va, !pos, 'ok') +
          ioBox(230, 248, 118, 36, 'Scrivi(' + va + ')', true, 'ok') + termBox(230, 298, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 1</p><h3>Valore assoluto</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Risolvibile anche con una selezione semplice che modifica <code>n</code> solo se negativo.</p></div>' +
          '<div class="ex-formula">|n| = n (se n ≥ 0) &nbsp;·&nbsp; −n (se n &lt; 0)</div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e1n">n:</label><input class="num-input" id="e1n" type="number" value="' + n + '"></span>' +
          '<button type="button" class="player-btn" data-e1="-7">-7</button><button type="button" class="player-btn" data-e1="5">5</button><button type="button" class="player-btn" data-e1="0">0</button></div>' +
          '<div class="ex-output-box"><span>|' + n + '| = <strong>' + va + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n</th><th class="num">Valore assoluto</th></tr></thead><tbody>' +
          '<tr class="' + (n === -7 ? 'trace-row-active' : '') + '"><td class="num">-7</td><td class="num">7</td></tr>' +
          '<tr class="' + (n === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">5</td></tr>' +
          '<tr class="' + (n === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">0</td></tr></tbody></table></div>';
      } else if (i === 1) {
        // Es 2: Precedente positivo
        var n2 = Math.round(numVal(state.e2n, 5));
        var ok2 = n2 > 0;
        var p2 = n2 - 1;
        flow = '<svg class="diagram" viewBox="0 0 460 326">' +
          edge('M230 38 V60', true, 'hot') + edge('M230 96 V118', true, 'hot') +
          edge('M146 144 H110 V174', ok2, 'ok') + edge('M110 212 V232', ok2, 'ok') +
          edge('M314 144 H348 V232', !ok2, 'risk') +
          edge('M110 268 V298 H182', ok2, 'ok') + edge('M348 268 V298 H278', !ok2, 'risk') +
          '<text class="mono-t halo ' + (ok2 ? 'ok-t' : 'muted-t') + '" x="122" y="136" text-anchor="middle" font-size="10.5">Vero</text>' +
          '<text class="mono-t halo ' + (!ok2 ? 'risk-t' : 'muted-t') + '" x="336" y="136" text-anchor="middle" font-size="10.5">Falso</text>' +
          termBox(230, 22, 'Inizio', false) + ioBox(230, 78, 128, 36, 'Leggi(n=' + n2 + ')', true, 'ok') +
          hex(230, 144, 84, 26, ['n > 0?'], true, true) +
          opBox(110, 193, 134, 38, 'p = n - 1 → ' + p2, ok2, 'ok') +
          ioBox(110, 250, 128, 36, 'Scrivi(' + p2 + ')', ok2, 'ok') +
          ioBox(348, 250, 166, 36, 'numero non valido', !ok2, 'risk') +
          termBox(230, 298, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 2</p><h3>Precedente di un numero positivo</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Aggiungiamo un controllo di validità prima di calcolare <code>p = n - 1</code>.</p></div>' +
          '<div class="ex-formula">p = n − 1 &nbsp;&nbsp;(valido solo per n &gt; 0)</div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e2n">n:</label><input class="num-input" id="e2n" type="number" value="' + n2 + '"></span>' +
          '<button type="button" class="player-btn" data-e2="5">5</button><button type="button" class="player-btn" data-e2="1">1</button><button type="button" class="player-btn" data-e2="0">0</button><button type="button" class="player-btn" data-e2="-3">-3</button></div>' +
          '<div class="ex-output-box"><span>Esito: <strong style="color:' + (ok2 ? 'var(--ok)' : 'var(--risk)') + ';">' + (ok2 ? 'p = ' + p2 : 'Numero non valido') + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n</th><th>Risultato</th></tr></thead><tbody>' +
          '<tr class="' + (n2 === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td>4</td></tr>' +
          '<tr class="' + (n2 === 1 ? 'trace-row-active' : '') + '"><td class="num">1</td><td>0</td></tr>' +
          '<tr class="' + (n2 === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td>Numero non valido</td></tr>' +
          '<tr class="' + (n2 === -3 ? 'trace-row-active' : '') + '"><td class="num">-3</td><td>Numero non valido</td></tr></tbody></table></div>';
      } else if (i === 2) {
        // Es 3: Positivo, negativo o zero
        var n3 = numVal(state.e3n, 10);
        var p3 = n3 > 0, ng3 = !p3 && n3 < 0, z3 = !p3 && !ng3;
        var m3 = p3 ? 'Positivo' : (ng3 ? 'Negativo' : 'Zero');
        flow = '<svg class="diagram" viewBox="0 0 490 326">' +
          edge('M210 38 V58', true, 'hot') + edge('M210 92 V112', true, 'hot') +
          edge('M132 136 H84 V186', p3, 'ok') + edge('M288 136 H344 V158', !p3, 'hot') +
          edge('M266 182 H234 V224', ng3, 'ok') + edge('M422 182 H428 V224', z3, 'ok') +
          edge('M84 222 V296 H196', p3, 'ok') + edge('M234 260 V280', ng3, 'ok') + edge('M428 260 V296 H292', z3, 'ok') +
          '<text class="mono-t halo ' + (p3 ? 'ok-t' : 'muted-t') + '" x="104" y="128" font-size="10">Vero</text>' +
          '<text class="mono-t halo ' + (!p3 ? 'accent-t' : 'muted-t') + '" x="318" y="128" font-size="10">Falso</text>' +
          termBox(210, 22, 'Inizio', false) + ioBox(210, 75, 128, 34, 'Leggi(n=' + n3 + ')', true, 'ok') +
          hex(210, 136, 78, 24, ['n > 0?'], true, true) +
          ioBox(84, 204, 118, 36, 'Positivo', p3, 'ok') +
          hex(344, 182, 78, 24, ['n < 0?'], !p3, !p3) +
          ioBox(234, 242, 118, 36, 'Negativo', ng3, 'ok') +
          ioBox(428, 242, 102, 36, 'Zero', z3, 'ok') +
          termBox(244, 296, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 3</p><h3>Positivo, negativo o nullo</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Due selezioni annidate distinguono i tre casi (copre le richieste 3 e 7 dell\'elenco assegnato).</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e3n">n:</label><input class="num-input" id="e3n" type="number" value="' + n3 + '"></span>' +
          '<button type="button" class="player-btn" data-e3="10">10</button><button type="button" class="player-btn" data-e3="-4">-4</button><button type="button" class="player-btn" data-e3="0">0</button></div>' +
          '<div class="ex-output-box"><span>n = ' + n3 + ' → <strong>' + m3 + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n</th><th>Risultato</th></tr></thead><tbody>' +
          '<tr class="' + (n3 === 10 ? 'trace-row-active' : '') + '"><td class="num">10</td><td>Positivo</td></tr>' +
          '<tr class="' + (n3 === -4 ? 'trace-row-active' : '') + '"><td class="num">-4</td><td>Negativo</td></tr>' +
          '<tr class="' + (n3 === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td>Zero</td></tr></tbody></table></div>';
      } else if (i === 3) {
        // Es 4: Maggiore tra due numeri
        var a4 = numVal(state.e4a, 7), b4 = numVal(state.e4b, 3);
        var gt = a4 > b4;
        var mx = gt ? a4 : b4;
        flow = '<svg class="diagram" viewBox="0 0 460 304">' +
          edge('M230 38 V58', true, 'hot') + edge('M230 94 V116', true, 'hot') +
          edge('M146 142 H112 V188', gt, 'ok') + edge('M314 142 H348 V188', !gt, 'ok') +
          edge('M112 226 V268 H182', gt, 'ok') + edge('M348 226 V268 H278', !gt, 'ok') +
          '<text class="mono-t halo ' + (gt ? 'ok-t' : 'muted-t') + '" x="122" y="134" font-size="10.5">Vero</text>' +
          '<text class="mono-t halo ' + (!gt ? 'ok-t' : 'muted-t') + '" x="338" y="134" font-size="10.5">Falso</text>' +
          termBox(230, 22, 'Inizio', false) + ioBox(230, 76, 152, 36, 'Leggi(' + a4 + ', ' + b4 + ')', true, 'ok') +
          hex(230, 142, 84, 26, ['a > b?'], true, true) +
          ioBox(112, 207, 136, 38, 'Scrivi(a=' + a4 + ')', gt, 'ok') +
          ioBox(348, 207, 136, 38, 'Scrivi(b=' + b4 + ')', !gt, 'ok') +
          termBox(230, 268, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 4</p><h3>Maggiore tra due numeri</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Se <code>a == b</code>, viene stampato <code>b</code> che ha lo stesso valore di <code>a</code>.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e4a">a:</label><input class="num-input" id="e4a" type="number" value="' + a4 + '"></span>' +
          '<span class="ctrl-field"><label for="e4b">b:</label><input class="num-input" id="e4b" type="number" value="' + b4 + '"></span>' +
          '<button type="button" class="player-btn" data-e4="7,3">7, 3</button><button type="button" class="player-btn" data-e4="2,9">2, 9</button><button type="button" class="player-btn" data-e4="5,5">5, 5</button></div>' +
          '<div class="ex-output-box"><span>Massimo = <strong>' + mx + '</strong></span>' + (a4 === b4 ? '<span class="chip warn">numeri uguali</span>' : '') + '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">a</th><th class="num">b</th><th class="num">Massimo</th></tr></thead><tbody>' +
          '<tr class="' + (a4 === 7 && b4 === 3 ? 'trace-row-active' : '') + '"><td class="num">7</td><td class="num">3</td><td class="num">7</td></tr>' +
          '<tr class="' + (a4 === 2 && b4 === 9 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">9</td><td class="num">9</td></tr>' +
          '<tr class="' + (a4 === 5 && b4 === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">5</td><td class="num">5</td></tr></tbody></table></div>';
      } else if (i === 4) {
        // Es 5: Esame
        var sc = numVal(state.e5s, 14), lab = numVal(state.e5l, 4);
        var valid = sc >= 0 && sc <= 27 && lab >= 0 && lab <= 6;
        var tot = sc + lab;
        var pass = valid && tot >= 18;
        flow = '<svg class="diagram" viewBox="0 0 500 356">' +
          edge('M230 36 V54', true, 'hot') + edge('M230 88 V104', true, 'hot') +
          edge('M108 134 H66 V204', !valid, 'risk') +
          edge('M352 134 H392 V164', valid, 'ok') +
          edge('M392 200 V218', valid, 'ok') +
          edge('M308 244 H268 V276', pass, 'ok') +
          edge('M476 244 H448 V276', valid && !pass, 'risk') +
          edge('M66 240 V332 H196', !valid, 'risk') +
          edge('M268 312 V318', pass, 'ok') +
          edge('M448 312 V332 H292', valid && !pass, 'risk') +
          '<text class="mono-t halo ' + (!valid ? 'risk-t' : 'muted-t') + '" x="72" y="122" text-anchor="middle" font-size="10.2" font-weight="600">Falso</text>' +
          '<text class="mono-t halo ' + (valid ? 'ok-t' : 'muted-t') + '" x="386" y="122" text-anchor="middle" font-size="10.2" font-weight="600">Vero</text>' +
          termBox(230, 20, 'Inizio', false) +
          ioBox(230, 71, 184, 34, 'Leggi(' + sc + ', ' + lab + ')', true, 'ok') +
          hex(230, 134, 122, 30, ['0≤scr≤27 and', '0≤lab≤6?'], true, true) +
          ioBox(66, 222, 124, 36, 'dati non validi', !valid, 'risk') +
          opBox(392, 182, 156, 36, 'tot = ' + sc + '+' + lab + ' = ' + tot, valid, 'ok') +
          hex(392, 244, 84, 26, ['tot >= 18?'], valid, valid) +
          ioBox(268, 294, 124, 36, 'Promosso', pass, 'ok') +
          ioBox(444, 294, 108, 36, 'Bocciato', valid && !pass, 'risk') +
          termBox(244, 334, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 5</p><h3>Superamento di un esame</h3></div>' +
          '<div class="callout" style="padding: var(--s-3);"><span class="chip warn">Ipotesi didattica</span><p style="font-size:0.84rem;">Il PDF non indica la soglia effettiva di superamento né minimi per prova: assumiamo a scopo didattico <code>totale &gt;= 18</code> (non è una conferma delle regole d\'esame).</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e5s">scritto:</label><input class="num-input" id="e5s" type="number" value="' + sc + '"></span>' +
          '<span class="ctrl-field"><label for="e5l">lab:</label><input class="num-input" id="e5l" type="number" value="' + lab + '"></span>' +
          '<button type="button" class="player-btn" data-e5="14,4">14,4</button><button type="button" class="player-btn" data-e5="12,3">12,3</button><button type="button" class="player-btn" data-e5="28,2">28,2</button><button type="button" class="player-btn" data-e5="18,7">18,7</button></div>' +
          '<div class="ex-output-box"><span>Esito: <strong style="color:' + (!valid ? 'var(--risk)' : (pass ? 'var(--ok)' : 'var(--warn)')) + ';">' + (!valid ? 'Dati non validi' : (pass ? 'Promosso (tot = ' + tot + ')' : 'Bocciato (tot = ' + tot + ')')) + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Scritto</th><th class="num">Lab</th><th class="num">Tot</th><th>Esito</th></tr></thead><tbody>' +
          '<tr class="' + (sc === 14 && lab === 4 ? 'trace-row-active' : '') + '"><td class="num">14</td><td class="num">4</td><td class="num">18</td><td>Promosso</td></tr>' +
          '<tr class="' + (sc === 12 && lab === 3 ? 'trace-row-active' : '') + '"><td class="num">12</td><td class="num">3</td><td class="num">15</td><td>Bocciato</td></tr>' +
          '<tr class="' + (sc === 28 && lab === 2 ? 'trace-row-active' : '') + '"><td class="num">28</td><td class="num">2</td><td class="num">—</td><td>Dati non validi</td></tr>' +
          '<tr class="' + (sc === 18 && lab === 7 ? 'trace-row-active' : '') + '"><td class="num">18</td><td class="num">7</td><td class="num">—</td><td>Dati non validi</td></tr></tbody></table></div>';
      } else if (i === 5) {
        // Es 6: Equazione ax + b = 0
        var a6 = numVal(state.e6a, 2), b6 = numVal(state.e6b, -6);
        var det = a6 !== 0, ind = !det && b6 === 0, imp = !det && b6 !== 0;
        var sol = det ? r2(-b6 / a6) : null;
        flow = '<svg class="diagram" viewBox="0 0 490 342">' +
          edge('M220 36 V56', true, 'hot') + edge('M220 90 V108', true, 'hot') +
          edge('M138 134 H92 V166', det, 'ok') + edge('M92 204 V224', det, 'ok') +
          edge('M302 134 H352 V158', !det, 'hot') +
          edge('M272 182 H242 V224', ind, 'ok') + edge('M432 182 H428 V224', imp, 'risk') +
          edge('M92 260 V314 H196', det, 'ok') + edge('M242 260 V296', ind, 'ok') + edge('M428 260 V314 H292', imp, 'risk') +
          '<text class="mono-t halo ' + (det ? 'ok-t' : 'muted-t') + '" x="110" y="126" font-size="10">Vero</text>' +
          '<text class="mono-t halo ' + (!det ? 'accent-t' : 'muted-t') + '" x="330" y="126" font-size="10">Falso</text>' +
          termBox(220, 20, 'Inizio', false) + ioBox(220, 73, 146, 34, 'Leggi(' + a6 + ', ' + b6 + ')', true, 'ok') +
          hex(220, 134, 82, 26, ['a != 0?'], true, true) +
          opBox(92, 185, 132, 38, 'x = -b / a', det, 'ok') +
          ioBox(92, 242, 128, 36, 'Scrivi(' + (det ? sol : 'x') + ')', det, 'ok') +
          hex(352, 182, 80, 24, ['b == 0?'], !det, !det) +
          ioBox(242, 242, 132, 36, 'Indeterminata', ind, 'warn') +
          ioBox(428, 242, 118, 36, 'Impossibile', imp, 'risk') +
          termBox(244, 314, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 6</p><h3>Equazione di primo grado</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">La divisione reale <code>-b / a</code> viene eseguita solo dopo aver verificato <code>a != 0</code>.</p></div>' +
          '<div class="ex-formula">ax + b = 0 &nbsp;·&nbsp; ' + a6 + 'x + (' + b6 + ') = 0</div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e6a">a:</label><input class="num-input" id="e6a" type="number" value="' + a6 + '"></span>' +
          '<span class="ctrl-field"><label for="e6b">b:</label><input class="num-input" id="e6b" type="number" value="' + b6 + '"></span>' +
          '<button type="button" class="player-btn" data-e6="2,-6">2,-6</button><button type="button" class="player-btn" data-e6="2,1">2,1</button><button type="button" class="player-btn" data-e6="0,0">0,0</button><button type="button" class="player-btn" data-e6="0,5">0,5</button></div>' +
          '<div class="ex-output-box"><span>Esito: <strong>' + (det ? 'Determinata · x = ' + sol : (ind ? 'Indeterminata (∞ soluzioni)' : 'Impossibile (nessuna soluzione)')) + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">a</th><th class="num">b</th><th>Risultato</th></tr></thead><tbody>' +
          '<tr class="' + (a6 === 2 && b6 === -6 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">-6</td><td>x = 3</td></tr>' +
          '<tr class="' + (a6 === 2 && b6 === 1 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">1</td><td>x = -0.5</td></tr>' +
          '<tr class="' + (a6 === 0 && b6 === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">0</td><td>Indeterminata</td></tr>' +
          '<tr class="' + (a6 === 0 && b6 === 5 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">5</td><td>Impossibile</td></tr></tbody></table></div>';
      } else if (i === 6) {
        // Es 7: Anno bisestile
        var y = Math.round(numVal(state.e7y, 2024));
        var d4 = y % 4 === 0, d100 = y % 100 === 0, d400 = y % 400 === 0;
        var bis = (d4 && !d100) || d400;
        flow = '<svg class="diagram" viewBox="0 0 500 324">' +
          edge('M250 38 V58', true, 'hot') + edge('M250 94 V114', true, 'hot') +
          edge('M116 146 H84 V202', bis, 'ok') + edge('M384 146 H416 V202', !bis, 'risk') +
          edge('M84 240 V284 H202', bis, 'ok') + edge('M416 240 V284 H298', !bis, 'risk') +
          '<text class="mono-t halo ' + (bis ? 'ok-t' : 'muted-t') + '" x="84" y="136" text-anchor="middle" font-size="10.5" font-weight="600">Vero</text>' +
          '<text class="mono-t halo ' + (!bis ? 'risk-t' : 'muted-t') + '" x="416" y="136" text-anchor="middle" font-size="10.5" font-weight="600">Falso</text>' +
          termBox(250, 22, 'Inizio', false) + ioBox(250, 76, 152, 36, 'Leggi(' + y + ')', true, 'ok') +
          hex(250, 146, 134, 32, ['(y%4==0 and y%100!=0)', 'or y%400==0?'], true, true) +
          ioBox(84, 221, 144, 38, 'Bisestile', bis, 'ok') +
          ioBox(416, 221, 148, 38, 'Non bisestile', !bis, 'risk') +
          termBox(250, 284, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 7</p><h3>Anno bisestile</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Controllare solo <code>anno % 4 == 0</code> fallisce su anni secolari come <code>1900</code>.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e7y">anno:</label><input class="num-input" style="width:86px;" id="e7y" type="number" value="' + y + '"></span>' +
          '<button type="button" class="player-btn" data-e7="2024">2024</button><button type="button" class="player-btn" data-e7="2025">2025</button><button type="button" class="player-btn" data-e7="1900">1900</button><button type="button" class="player-btn" data-e7="2000">2000</button></div>' +
          '<div class="ex-output-box">' +
            '<span class="chip ' + (d4 ? 'ok' : 'risk') + '">÷ 4: ' + (d4 ? 'Sì' : 'No') + '</span>' +
            '<span class="chip ' + (d100 ? 'warn' : 'ok') + '">÷ 100: ' + (d100 ? 'Sì' : 'No') + '</span>' +
            '<span class="chip ' + (d400 ? 'ok' : '') + '">÷ 400: ' + (d400 ? 'Sì' : 'No') + '</span>' +
            '<strong style="margin-left:auto;color:' + (bis ? 'var(--ok)' : 'var(--risk)') + ';">' + (bis ? 'Bisestile' : 'Non bisestile') + '</strong>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Anno</th><th>÷4</th><th>÷100</th><th>÷400</th><th>Esito</th></tr></thead><tbody>' +
          '<tr class="' + (y === 2024 ? 'trace-row-active' : '') + '"><td class="num">2024</td><td>Sì</td><td>No</td><td>No</td><td>Sì</td></tr>' +
          '<tr class="' + (y === 2025 ? 'trace-row-active' : '') + '"><td class="num">2025</td><td>No</td><td>No</td><td>No</td><td>No</td></tr>' +
          '<tr class="' + (y === 1900 ? 'trace-row-active' : '') + '"><td class="num">1900</td><td>Sì</td><td>Sì</td><td>No</td><td>No</td></tr>' +
          '<tr class="' + (y === 2000 ? 'trace-row-active' : '') + '"><td class="num">2000</td><td>Sì</td><td>Sì</td><td>Sì</td><td>Sì</td></tr></tbody></table></div>';
      } else if (i === 7) {
        // Es 8: Terna pitagorica
        var a8 = numVal(state.e8a, 3), b8 = numVal(state.e8b, 4), c8 = numVal(state.e8c, 5);
        var pos8 = a8 > 0 && b8 > 0 && c8 > 0;
        var pit = pos8 && ((a8 * a8 + b8 * b8 === c8 * c8) || (a8 * a8 + c8 * c8 === b8 * b8) || (b8 * b8 + c8 * c8 === a8 * a8));
        flow = '<svg class="diagram" viewBox="0 0 518 350">' +
          edge('M230 36 V54', true, 'hot') + edge('M230 88 V104', true, 'hot') +
          edge('M124 132 H78 V214', !pos8, 'risk') +
          edge('M336 132 H344 V172', pos8, 'ok') +
          edge('M230 202 H214 V246', pit, 'ok') +
          edge('M458 202 H466 V228 H434 V246', pos8 && !pit, 'risk') +
          edge('M78 250 V320 H196', !pos8, 'risk') +
          edge('M214 282 V304', pit, 'ok') +
          edge('M434 282 V320 H292', pos8 && !pit, 'risk') +
          '<text class="mono-t halo ' + (!pos8 ? 'risk-t' : 'muted-t') + '" x="96" y="124" font-size="10">Falso</text>' +
          '<text class="mono-t halo ' + (pos8 ? 'ok-t' : 'muted-t') + '" x="352" y="124" font-size="10">Vero</text>' +
          termBox(230, 20, 'Inizio', false) +
          ioBox(230, 71, 166, 34, 'Leggi(' + a8 + ',' + b8 + ',' + c8 + ')', true, 'ok') +
          hex(230, 132, 108, 28, ['a>0 and b>0', 'and c>0?'], true, true) +
          ioBox(78, 232, 134, 36, 'dati non validi', !pos8, 'risk') +
          hex(344, 202, 114, 30, ['a²+b²==c² or', 'a²+c²==b² or b²+c²==a²'], pos8, pos8) +
          ioBox(214, 264, 148, 36, 'Terna pitagorica', pit, 'ok') +
          ioBox(434, 264, 136, 36, 'Non pitagorica', pos8 && !pit, 'risk') +
          termBox(244, 320, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 8</p><h3>Terna pitagorica</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Poiché i tre valori possono arrivare in qualsiasi ordine, controlliamo tutte e tre le combinazioni. (Con float approssimati servirebbe tolleranza.)</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e8a">a:</label><input class="num-input" id="e8a" type="number" value="' + a8 + '"></span>' +
          '<span class="ctrl-field"><label for="e8b">b:</label><input class="num-input" id="e8b" type="number" value="' + b8 + '"></span>' +
          '<span class="ctrl-field"><label for="e8c">c:</label><input class="num-input" id="e8c" type="number" value="' + c8 + '"></span>' +
          '<button type="button" class="player-btn" data-e8="3,4,5">3,4,5</button><button type="button" class="player-btn" data-e8="5,3,4">5,3,4</button><button type="button" class="player-btn" data-e8="2,3,4">2,3,4</button><button type="button" class="player-btn" data-e8="0,5,5">0,5,5</button></div>' +
          '<div class="ex-output-box"><span>Esito: <strong style="color:' + (!pos8 || !pit ? 'var(--risk)' : 'var(--ok)') + ';">' + (!pos8 ? 'Dati non validi' : (pit ? 'Terna pitagorica' : 'Non pitagorica')) + '</strong></span><span class="mono" style="font-size:0.8rem;">a²=' + (a8 * a8) + ', b²=' + (b8 * b8) + ', c²=' + (c8 * c8) + '</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">a</th><th class="num">b</th><th class="num">c</th><th>Risultato</th></tr></thead><tbody>' +
          '<tr class="' + (a8 === 3 && b8 === 4 && c8 === 5 ? 'trace-row-active' : '') + '"><td class="num">3</td><td class="num">4</td><td class="num">5</td><td>Terna pitagorica</td></tr>' +
          '<tr class="' + (a8 === 5 && b8 === 3 && c8 === 4 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">3</td><td class="num">4</td><td>Terna pitagorica</td></tr>' +
          '<tr class="' + (a8 === 4 && b8 === 5 && c8 === 3 ? 'trace-row-active' : '') + '"><td class="num">4</td><td class="num">5</td><td class="num">3</td><td>Terna pitagorica</td></tr>' +
          '<tr class="' + (a8 === 2 && b8 === 3 && c8 === 4 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">3</td><td class="num">4</td><td>Non pitagorica</td></tr>' +
          '<tr class="' + (a8 === 0 && b8 === 5 && c8 === 5 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">5</td><td class="num">5</td><td>Dati non validi</td></tr></tbody></table></div>';
      } else if (i === 8) {
        // Es 9: Triangolo (con disegno geometrico reale!)
        var ta = numVal(state.e9a, 5), tb = numVal(state.e9b, 5), tc = numVal(state.e9c, 3);
        var validT = ta > 0 && tb > 0 && tc > 0 && (ta + tb > tc) && (ta + tc > tb) && (tb + tc > ta);
        var eq = validT && ta === tb && tb === tc;
        var iso = validT && !eq && (ta === tb || ta === tc || tb === tc);
        var sca = validT && !eq && !iso;
        var tName = !validT ? 'Triangolo non valido' : (eq ? 'Equilatero' : (iso ? 'Isoscele' : 'Scaleno'));

        // Draw live triangle geometry
        var triSvg = '';
        if (validT) {
          var s = 110 / Math.max(ta, tb, tc);
          var base = tc * s;
          var xA = 140 - base / 2, yA = 104;
          var xB = 140 + base / 2, yB = 104;
          var cosA = (tb * tb + tc * tc - ta * ta) / (2 * tb * tc);
          cosA = Math.max(-1, Math.min(1, cosA));
          var sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          var xC = xA + tb * s * cosA;
          var yC = yA - tb * s * sinA;
          triSvg = '<svg class="diagram" viewBox="0 0 280 124" style="max-width:260px;height:auto;display:block;margin:0 auto;">' +
            '<polygon points="' + xA.toFixed(1) + ',' + yA + ' ' + xB.toFixed(1) + ',' + yB + ' ' + xC.toFixed(1) + ',' + yC.toFixed(1) + '" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>' +
            '<text class="mono-t" x="' + ((xA + xB) / 2).toFixed(1) + '" y="' + (yA + 15) + '" text-anchor="middle" font-size="10.5">c=' + tc + '</text>' +
            '<text class="mono-t" x="' + ((xA + xC) / 2 - 12).toFixed(1) + '" y="' + ((yA + yC) / 2).toFixed(1) + '" text-anchor="middle" font-size="10.5">b=' + tb + '</text>' +
            '<text class="mono-t" x="' + ((xB + xC) / 2 + 12).toFixed(1) + '" y="' + ((yB + yC) / 2).toFixed(1) + '" text-anchor="middle" font-size="10.5">a=' + ta + '</text></svg>';
        } else {
          triSvg = '<div class="callout" style="padding:var(--s-3);text-align:center;"><span class="chip risk" style="align-self:center;">Non chiude / lato ≤ 0</span><p style="font-size:0.84rem;">I lati (' + ta + ', ' + tb + ', ' + tc + ') non rispettano la disuguaglianza triangolare.</p></div>';
        }

        flow = '<svg class="diagram" viewBox="0 0 520 382">' +
          edge('M220 34 V50', true, 'hot') + edge('M220 84 V98', true, 'hot') +
          edge('M102 128 H72 V240', !validT, 'risk') +
          edge('M338 128 H344 V154', validT, 'ok') +
          edge('M254 178 H210 V240', eq, 'ok') +
          edge('M434 178 H420 V206', validT && !eq, 'hot') +
          edge('M316 230 H308 V284', iso, 'ok') +
          edge('M488 230 H456 V284', sca, 'ok') +
          edge('M72 276 V354 H196', !validT, 'risk') +
          edge('M210 276 V354 H244', eq, 'ok') +
          edge('M308 320 V354 H270', iso, 'ok') +
          edge('M456 320 V354 H292', sca, 'ok') +
          '<text class="mono-t halo ' + (!validT ? 'risk-t' : 'muted-t') + '" x="84" y="120" text-anchor="middle" font-size="9.5">F</text>' +
          '<text class="mono-t halo ' + (validT ? 'ok-t' : 'muted-t') + '" x="358" y="120" text-anchor="middle" font-size="9.5">V</text>' +
          '<text class="mono-t halo ' + (eq ? 'ok-t' : 'muted-t') + '" x="228" y="170" text-anchor="middle" font-size="9.5">V</text>' +
          '<text class="mono-t halo ' + (validT && !eq ? 'accent-t' : 'muted-t') + '" x="442" y="170" text-anchor="middle" font-size="9.5">F</text>' +
          '<text class="mono-t halo ' + (iso ? 'ok-t' : 'muted-t') + '" x="304" y="222" text-anchor="middle" font-size="9.5">V</text>' +
          '<text class="mono-t halo ' + (sca ? 'ok-t' : 'muted-t') + '" x="488" y="222" text-anchor="middle" font-size="9.5">F</text>' +
          termBox(220, 18, 'Inizio', false) +
          ioBox(220, 67, 166, 34, 'Leggi(' + ta + ',' + tb + ',' + tc + ')', true, 'ok') +
          hex(220, 128, 120, 30, ['a,b,c>0 e', 'a+b>c, a+c>b, b+c>a?'], true, true) +
          ioBox(72, 258, 122, 36, 'Non valido', !validT, 'risk') +
          hex(344, 178, 92, 24, ['a==b and b==c?'], validT, validT) +
          ioBox(210, 258, 122, 36, 'Equilatero', eq, 'ok') +
          hex(402, 230, 86, 24, ['a==b or a==c or b==c?'], validT && !eq, validT && !eq) +
          ioBox(308, 302, 118, 36, 'Isoscele', iso, 'ok') +
          ioBox(456, 302, 108, 36, 'Scaleno', sca, 'ok') +
          termBox(244, 354, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 9</p><h3>Validità e classificazione di un triangolo</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Ordine obbligatorio: <strong>validità → equilatero → isoscele → scaleno</strong> (altrimenti l\'equilatero verrebbe classificato come isoscele!).</p></div>' +
          triSvg +
          '<div class="preset-row"><span class="ctrl-field"><label for="e9a">a:</label><input class="num-input" id="e9a" type="number" value="' + ta + '"></span>' +
          '<span class="ctrl-field"><label for="e9b">b:</label><input class="num-input" id="e9b" type="number" value="' + tb + '"></span>' +
          '<span class="ctrl-field"><label for="e9c">c:</label><input class="num-input" id="e9c" type="number" value="' + tc + '"></span>' +
          '<button type="button" class="player-btn" data-e9="3,3,3">3,3,3</button><button type="button" class="player-btn" data-e9="5,5,3">5,5,3</button><button type="button" class="player-btn" data-e9="3,4,5">3,4,5</button><button type="button" class="player-btn" data-e9="1,2,3">1,2,3</button><button type="button" class="player-btn" data-e9="-1,2,2">-1,2,2</button></div>' +
          '<div class="ex-output-box"><span>Classificazione: <strong style="color:' + (validT ? 'var(--ok)' : 'var(--risk)') + ';">' + tName + '</strong></span></div>';
      } else {
        // Es 10: Minore tra Pq e Pc
        var l = Math.max(0, numVal(state.e10l, 4)), r = Math.max(0, numVal(state.e10r, 3));
        var pq = r2(4 * l), pc = r2(2 * 3.14 * r);
        var qMin = pq < pc;
        var minV = qMin ? pq : pc;
        var maxP = Math.max(pq, pc, 1);
        flow = '<svg class="diagram" viewBox="0 0 460 356">' +
          edge('M230 36 V54', true, 'hot') + edge('M230 88 V104', true, 'hot') +
          edge('M230 140 V156', true, 'hot') + edge('M230 192 V208', true, 'hot') +
          edge('M146 234 H112 V270', qMin, 'ok') + edge('M314 234 H348 V270', !qMin, 'ok') +
          edge('M112 306 V330 H182', qMin, 'ok') + edge('M348 306 V330 H278', !qMin, 'ok') +
          termBox(230, 20, 'Inizio', false) +
          ioBox(230, 71, 146, 34, 'Leggi(l=' + l + ', r=' + r + ')', true, 'ok') +
          opBox(230, 122, 174, 36, 'Pq = 4*l = ' + pq, true, 'hot') +
          opBox(230, 174, 174, 36, 'Pc = 2*3.14*r = ' + pc, true, 'hot') +
          hex(230, 234, 84, 26, ['Pq < Pc?'], true, true) +
          ioBox(112, 288, 138, 36, 'Scrivi(Pq=' + pq + ')', qMin, 'ok') +
          ioBox(348, 288, 138, 36, 'Scrivi(Pc=' + pc + ')', !qMin, 'ok') +
          termBox(230, 330, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 10</p><h3>Minore tra perimetro quadrato e circonferenza</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Prima si calcolano entrambi i perimetri (con <code>π ≈ 3.14</code>), poi si confrontano.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e10l">l (quadrato):</label><input class="num-input" id="e10l" type="number" min="0" value="' + l + '"></span>' +
          '<span class="ctrl-field"><label for="e10r">r (cerchio):</label><input class="num-input" id="e10r" type="number" min="0" value="' + r + '"></span>' +
          '<button type="button" class="player-btn" data-e10="4,3">4 e 3</button><button type="button" class="player-btn" data-e10="5,2">5 e 2</button></div>' +
          '<div class="bar-compare">' +
            '<div class="bar-row" style="grid-template-columns:108px minmax(0,1fr) 56px;"><div class="bar-label">Pq = 4·l</div><div class="bar-track"><div class="bar-fill ' + (qMin ? 'is-best' : '') + '" style="width:' + (pq / maxP * 100).toFixed(1) + '%"></div></div><div class="bar-val">' + pq + '</div></div>' +
            '<div class="bar-row" style="grid-template-columns:108px minmax(0,1fr) 56px;"><div class="bar-label">Pc = 2·3.14·r</div><div class="bar-track"><div class="bar-fill ' + (!qMin ? 'is-best' : '') + '" style="width:' + (pc / maxP * 100).toFixed(1) + '%"></div></div><div class="bar-val">' + pc + '</div></div>' +
          '</div>' +
          '<div class="ex-output-box"><span>Minimo: <strong>' + minV + '</strong> (' + (qMin ? 'quadrato' : (pq === pc ? 'uguali' : 'cerchio')) + ')</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">l</th><th class="num">r</th><th class="num">Pq</th><th class="num">Pc</th><th class="num">Minimo</th></tr></thead><tbody>' +
          '<tr class="' + (l === 4 && r === 3 ? 'trace-row-active' : '') + '"><td class="num">4</td><td class="num">3</td><td class="num">16</td><td class="num">18.84</td><td class="num">16</td></tr>' +
          '<tr class="' + (l === 5 && r === 2 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">2</td><td class="num">20</td><td class="num">12.56</td><td class="num">12.56</td></tr></tbody></table></div>';
      }

      panelEl.innerHTML = '<div class="ex-grid is-branch"><div class="ex-pane">' + flow + '</div><div class="ex-pane">' + right + '</div></div>';
      bindInputs();
    }

    function bindInputs() {
      var bind = function (id, key) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', function () { state[key] = el.value; renderPanel(); });
      };
      bind('e1n', 'e1n'); bind('e2n', 'e2n'); bind('e3n', 'e3n');
      bind('e4a', 'e4a'); bind('e4b', 'e4b');
      bind('e5s', 'e5s'); bind('e5l', 'e5l');
      bind('e6a', 'e6a'); bind('e6b', 'e6b');
      bind('e7y', 'e7y');
      bind('e8a', 'e8a'); bind('e8b', 'e8b'); bind('e8c', 'e8c');
      bind('e9a', 'e9a'); bind('e9b', 'e9b'); bind('e9c', 'e9c');
      bind('e10l', 'e10l'); bind('e10r', 'e10r');

      var click1 = function (attr, key) {
        panelEl.querySelectorAll('[' + attr + ']').forEach(function (b) {
          b.addEventListener('click', function () { state[key] = b.getAttribute(attr); renderPanel(); });
        });
      };
      click1('data-e1', 'e1n'); click1('data-e2', 'e2n'); click1('data-e3', 'e3n'); click1('data-e7', 'e7y');

      var clickPair = function (attr, k1, k2) {
        panelEl.querySelectorAll('[' + attr + ']').forEach(function (b) {
          b.addEventListener('click', function () {
            var p = b.getAttribute(attr).split(',');
            state[k1] = p[0]; state[k2] = p[1]; renderPanel();
          });
        });
      };
      clickPair('data-e4', 'e4a', 'e4b'); clickPair('data-e5', 'e5s', 'e5l');
      clickPair('data-e6', 'e6a', 'e6b'); clickPair('data-e10', 'e10l', 'e10r');

      var clickTri = function (attr, k1, k2, k3) {
        panelEl.querySelectorAll('[' + attr + ']').forEach(function (b) {
          b.addEventListener('click', function () {
            var p = b.getAttribute(attr).split(',');
            state[k1] = p[0]; state[k2] = p[1]; state[k3] = p[2]; renderPanel();
          });
        });
      };
      clickTri('data-e8', 'e8a', 'e8b', 'e8c'); clickTri('data-e9', 'e9a', 'e9b', 'e9c');
    }

    tabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-ex]');
      if (!btn) return;
      state.active = parseInt(btn.getAttribute('data-ex'), 10);
      renderTabs();
      renderPanel();
    });
    renderTabs();
    renderPanel();
  }

  /* =========================================================
     Verifica rapida (5 domande)
     ========================================================= */
  function initQuiz() {
    var list = document.getElementById('quiz-list');
    if (!list) return;

    var questions = [
      {
        q: 'Nel classificare un triangolo valido, perché occorre verificare prima se è equilatero e solo dopo se è isoscele?',
        opts: [
          'Perché un triangolo equilatero soddisfa anche la condizione di avere almeno due lati uguali.',
          'Perché i lati devono essere ordinati in senso crescente.',
          'È indifferente: l\'ordine dei controlli non cambia il risultato.'
        ],
        answer: 0,
        why: 'Controllando prima a==b or a==c or b==c, un triangolo (3, 3, 3) entrerebbe erroneamente nel ramo «Isoscele».'
      },
      {
        q: 'Quale di questi anni NON è bisestile secondo la regola delle divisibilità per 4, 100 e 400?',
        opts: [
          '2024',
          '1900',
          '2000'
        ],
        answer: 1,
        why: '1900 è divisibile per 4 e per 100, ma non per 400: non è bisestile (2000 lo è perché divisibile per 400).'
      },
      {
        q: 'Nell\'equazione ax + b = 0, quando la soluzione è indeterminata?',
        opts: [
          'Quando a != 0 e b == 0.',
          'Quando a == 0 e b != 0.',
          'Quando a == 0 e b == 0.'
        ],
        answer: 2,
        why: 'Con a = 0 e b = 0 l\'equazione diventa 0 = 0, vera per qualsiasi x (infinite soluzioni).'
      },
      {
        q: 'In una selezione semplice che verifica n < 0 e assegna n = -n, cosa accade se l\'utente inserisce n = 8?',
        opts: [
          'n diventa -8.',
          'L\'istruzione nel ramo vero viene saltata e n rimane 8.',
          'L\'algoritmo si blocca senza output.'
        ],
        answer: 1,
        why: 'La condizione 8 < 0 è falsa: il ramo vero viene saltato e l\'algoritmo prosegue con n invariato.'
      },
      {
        q: 'Cosa occorre fare quando la specifica di un esercizio non definisce una soglia necessaria (come nell\'Esercizio 5)?',
        opts: [
          'Sceglierla in silenzio senza segnalarlo.',
          'Dichiarare esplicitamente l\'ipotesi didattica adottata o richiedere la condizione mancante.',
          'Omettere anche i controlli di validità dell\'input.'
        ],
        answer: 1,
        why: 'Non bisogna inventare regole non confermate: va sempre resa esplicita l\'ipotesi oppure ottenuta la specifica completa.'
      }
    ];

    if (window.LezioniCore && typeof window.LezioniCore.renderQuiz === 'function') {
      window.LezioniCore.renderQuiz('quiz-list', questions);
      return;
    }
  }

  function init() {
    initTypeSwitcher();
    initCondFigure();
    initExercisesLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
