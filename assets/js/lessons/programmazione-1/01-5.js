/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 01.5 Iterazione e programmazione strutturata
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function clampInt(val, min, max, fb) {
    var n = parseInt(val, 10);
    if (isNaN(n)) return fb;
    return Math.min(max, Math.max(min, n));
  }

  function hex(cx, cy, hw, hh, line1, line2, hot) {
    var pts = (cx - hw + 15) + ',' + (cy - hh) + ' ' +
              (cx + hw - 15) + ',' + (cy - hh) + ' ' +
              (cx + hw) + ',' + cy + ' ' +
              (cx + hw - 15) + ',' + (cy + hh) + ' ' +
              (cx - hw + 15) + ',' + (cy + hh) + ' ' +
              (cx - hw) + ',' + cy;
    var txt = line2
      ? '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-size="10.2" font-weight="600">' + esc(line1) + '</text>' +
        '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy + 11) + '" text-anchor="middle" font-size="10.2" font-weight="600">' + esc(line2) + '</text>'
      : '<text class="mono-t ' + (hot ? 'accent-t' : '') + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11.2" font-weight="600">' + esc(line1) + '</text>';
    return '<polygon class="node-box ' + (hot ? 'is-key' : '') + '" points="' + pts + '"/>' + txt;
  }

  function ioBox(cx, cy, w, h, label, tone) {
    var x0 = cx - w / 2, y0 = cy - h / 2;
    var pts = (x0 + 10) + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + (x0 + w - 10) + ',' + (y0 + h) + ' ' + x0 + ',' + (y0 + h);
    var cls = tone === 'ok' ? 'is-ok' : (tone === 'risk' ? 'is-risk' : (tone === 'key' ? 'is-key' : ''));
    var tCls = tone === 'ok' ? 'ok-t' : (tone === 'risk' ? 'risk-t' : (tone === 'key' ? 'accent-t' : ''));
    return '<polygon class="node-box ' + cls + '" points="' + pts + '"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="10.8" font-weight="600">' + esc(label) + '</text>';
  }

  function opBox(cx, cy, w, h, label, tone) {
    var cls = tone === 'ok' ? 'is-ok' : (tone === 'key' ? 'is-key' : (tone === 'risk' ? 'is-risk' : ''));
    var tCls = tone === 'ok' ? 'ok-t' : (tone === 'key' ? 'accent-t' : (tone === 'risk' ? 'risk-t' : ''));
    return '<rect class="node-box ' + cls + '" x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="10.8" font-weight="600">' + esc(label) + '</text>';
  }

  function termBox(cx, cy, label, isEnd) {
    return '<rect class="node-box ' + (isEnd ? 'is-ok' : '') + '" x="' + (cx - 48) + '" y="' + (cy - 16) + '" width="96" height="32" rx="16"/>' +
           '<text ' + (isEnd ? 'class="ok-t"' : '') + ' x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="600">' + esc(label) + '</text>';
  }

  function edge(d, cls, mk) {
    return '<path class="edge-path ' + (cls || '') + '" d="' + d + '" marker-end="url(#' + (mk || 'ah-main') + ')"/>';
  }

  /* =========================================================
     FIG. 2 — Confronto while vs do...while
     ========================================================= */
  function initLoopCompare() {
    var svg = document.getElementById('loop-cmp-svg');
    var group = document.getElementById('loop-cmp-mode');
    if (!svg || !group) return;

    var startsTrue = false;

    function render() {
      var wRuns = startsTrue ? '3 esecuzioni (x = 0, 1, 2)' : '0 esecuzioni (salta il corpo!)';
      var dRuns = startsTrue ? '3 esecuzioni (x = 0, 1, 2)' : '1 esecuzione (prima della verifica!)';
      var wCls = startsTrue ? 'is-ok' : 'is-dim';
      var wCol = startsTrue ? 'ok-t' : 'risk-t';
      var dCls = 'is-ok';

      svg.innerHTML =
        // Left zone: WHILE
        '<rect class="bnd-rect" x="22" y="16" width="402" height="232" rx="8"/>' +
        '<text class="mono-t accent-t" x="38" y="36" font-size="11" font-weight="600" letter-spacing="0.06em">CONDIZIONE INIZIALE (WHILE)</text>' +
        edge('M223 50 V66', 'is-hot', 'ah-accent') +
        edge('M223 114 V140', wCls, startsTrue ? 'ah-ok' : 'ah-main') +
        edge('M140 160 H92 V90 H136', wCls, startsTrue ? 'ah-ok' : 'ah-main') +
        edge('M310 90 H366 V206 H274', startsTrue ? '' : 'is-hot', startsTrue ? 'ah-main' : 'ah-accent') +
        '<text class="mono-t halo ' + (startsTrue ? 'ok-t' : 'muted-t') + '" x="242" y="130" font-size="10.2" font-weight="600">V</text>' +
        '<text class="mono-t halo ' + (!startsTrue ? 'accent-t' : 'muted-t') + '" x="336" y="81" font-size="10.2" font-weight="600">F</text>' +
        hex(223, 90, 86, 24, startsTrue ? 'x < 3? (0<3)' : 'x < 3? (5<3)', null, true) +
        opBox(223, 160, 166, 38, 'Operazione; x = x + 1', startsTrue ? 'ok' : '') +
        termBox(223, 206, 'Fine ciclo', true) +
        '<text class="mono-t ' + wCol + '" x="223" y="238" text-anchor="middle" font-size="11.5" font-weight="600">' + wRuns + '</text>' +

        // Right zone: DO...WHILE
        '<rect class="bnd-rect" x="456" y="16" width="402" height="232" rx="8"/>' +
        '<text class="mono-t accent-t" x="472" y="36" font-size="11" font-weight="600" letter-spacing="0.06em">CONDIZIONE FINALE (DO...WHILE)</text>' +
        edge('M657 50 V66', 'is-hot', 'ah-accent') +
        edge('M657 104 V130', 'is-ok', 'ah-ok') +
        edge('M571 154 H524 V85 H574', startsTrue ? 'is-ok' : 'is-dim', startsTrue ? 'ah-ok' : 'ah-main') +
        edge('M657 178 V192', !startsTrue ? 'is-hot' : '', !startsTrue ? 'ah-accent' : 'ah-main') +
        '<text class="mono-t halo ' + (startsTrue ? 'ok-t' : 'muted-t') + '" x="546" y="146" font-size="10.2" font-weight="600">V</text>' +
        '<text class="mono-t halo ' + (!startsTrue ? 'accent-t' : 'muted-t') + '" x="676" y="189" font-size="10.2" font-weight="600">F</text>' +
        opBox(657, 85, 166, 38, 'Operazione; x = x + 1', 'ok') +
        hex(657, 154, 86, 24, startsTrue ? 'x < 3? (1<3)' : 'x < 3? (6<3)', null, true) +
        termBox(657, 206, 'Fine ciclo', true) +
        '<text class="mono-t ok-t" x="657" y="238" text-anchor="middle" font-size="11.5" font-weight="600">' + dRuns + '</text>';
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lcmp]');
      if (!btn) return;
      startsTrue = btn.getAttribute('data-lcmp') === 'true';
      group.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 3 — Elementi di un ciclo (Scene Player i=1..3)
     ========================================================= */
  function initLoopElementsPlayer() {
    var tbody = document.querySelector('#el-table tbody');
    var chip = document.getElementById('el-out-chip');
    var badge = document.getElementById('el-badge');
    var textEl = document.getElementById('el-text');
    var prevBtn = document.getElementById('el-prev');
    var playBtn = document.getElementById('el-play');
    var nextBtn = document.getElementById('el-next');
    var scrub = document.getElementById('el-scrub');
    if (!tbody || !playBtn) return;

    var rows = [
      { i: 1, cond: true, out: '1', next: '2', text: '<code>i = 1</code>: <code>1 &lt;= 3</code> è Vera → stampa <code>1</code>, poi aggiorna <code>i = 2</code>.' },
      { i: 2, cond: true, out: '2', next: '3', text: '<code>i = 2</code>: <code>2 &lt;= 3</code> è Vera → stampa <code>2</code>, poi aggiorna <code>i = 3</code>.' },
      { i: 3, cond: true, out: '3', next: '4', text: '<code>i = 3</code>: <code>3 &lt;= 3</code> è Vera → stampa <code>3</code>, poi aggiorna <code>i = 4</code>.' },
      { i: 4, cond: false, out: '—', next: '—', text: '<code>i = 4</code>: <code>4 &lt;= 3</code> è <strong>Falsa</strong> → il ciclo termina.' }
    ];

    var step = 3;
    var timer = null;

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.classList.remove('is-playing');
      playBtn.textContent = '▶ Play';
    }

    function render() {
      var outs = rows.slice(0, step + 1).filter(function (r) { return r.out !== '—'; }).map(function (r) { return r.out; });
      chip.textContent = 'Output: ' + (outs.length ? outs.join(' ') : '(nessuno)');
      badge.textContent = (step + 1) + ' / 4';
      scrub.value = String(step);
      textEl.innerHTML = rows[step].text;
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= 3;

      tbody.innerHTML = rows
        .map(function (r, idx) {
          var cls = idx === step ? 'trace-row-active' : (idx > step ? 'dim-t' : '');
          return (
            '<tr class="' + cls + '" style="cursor:pointer; opacity:' + (idx > step ? '0.45' : '1') + ';" data-erow="' + idx + '">' +
              '<td class="num">' + r.i + '</td>' +
              '<td><span class="chip ' + (r.cond ? 'ok' : 'risk') + '">' + (r.cond ? 'Vero' : 'Falso') + '</span></td>' +
              '<td class="num">' + r.out + '</td>' +
              '<td class="num">' + r.next + '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    prevBtn.addEventListener('click', function () { stopPlay(); step = Math.max(0, step - 1); render(); });
    nextBtn.addEventListener('click', function () { stopPlay(); step = Math.min(3, step + 1); render(); });
    scrub.addEventListener('input', function () { stopPlay(); step = parseInt(scrub.value, 10); render(); });
    playBtn.addEventListener('click', function () {
      if (timer) { stopPlay(); return; }
      if (step >= 3) step = 0;
      render();
      playBtn.classList.add('is-playing');
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        if (step >= 3) { stopPlay(); return; }
        step += 1;
        render();
      }, 1150);
    });
    tbody.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-erow]');
      if (!tr) return;
      stopPlay();
      step = parseInt(tr.getAttribute('data-erow'), 10);
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 4 — Sandbox Contatore, Somma e Prodotto
     ========================================================= */
  function initAccumulatorSandbox() {
    var nInp = document.getElementById('acc-n');
    var addBtn = document.getElementById('acc-add');
    var bugBtn = document.getElementById('acc-bug');
    var resetBtn = document.getElementById('acc-reset');
    var cardsEl = document.getElementById('acc-cards');
    var seqEl = document.getElementById('acc-seq');
    if (!cardsEl || !addBtn) return;

    var seq = [2, 3, 4];
    var badProdInit = false;

    function render() {
      var cont = seq.length;
      var somma = seq.reduce(function (acc, v) { return acc + v; }, 0);
      var prodInit = badProdInit ? 0 : 1;
      var prod = seq.reduce(function (acc, v) { return acc * v; }, prodInit);

      bugBtn.setAttribute('aria-pressed', String(badProdInit));
      bugBtn.classList.toggle('is-playing', badProdInit);
      bugBtn.textContent = badProdInit ? 'Errore attivo: prodotto = 0' : 'Errore: prodotto = 0';

      cardsEl.innerHTML =
        '<div><span class="label">Contatore (parte da 0)</span><h3 class="num" style="font-size:1.7rem;color:var(--accent);">' + cont + '</h3><p><code>cont = cont + 1</code></p></div>' +
        '<div><span class="label">Somma (parte da 0)</span><h3 class="num" style="font-size:1.7rem;color:var(--ok);">' + somma + '</h3><p><code>somma = somma + n</code></p></div>' +
        '<div><span class="label">Prodotto (parte da ' + prodInit + ')</span><h3 class="num" style="font-size:1.7rem;color:' + (badProdInit ? 'var(--risk)' : 'var(--text)') + ';">' + prod + '</h3><p><code>prodotto = prodotto * n</code></p></div>';

      seqEl.textContent = seq.length
        ? 'Valori inseriti: [ ' + seq.join(', ') + ' ]  →  ' + cont + ' iterazioni'
        : 'Nessun numero inserito: solo valori iniziali (elementi neutri).';
    }

    addBtn.addEventListener('click', function () {
      var v = clampInt(nInp.value, -20, 20, 3);
      seq.push(v);
      render();
    });
    bugBtn.addEventListener('click', function () {
      badProdInit = !badProdInit;
      render();
    });
    resetBtn.addEventListener('click', function () {
      seq = [];
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 6 — Teorema di Böhm-Jacopini (3 modi)
     ========================================================= */
  function initBohmJacopini() {
    var svg = document.getElementById('bj-svg');
    var tabs = document.getElementById('bj-tabs');
    var detail = document.getElementById('bj-detail');
    if (!svg || !tabs) return;

    var mode = 'concat';

    function render() {
      if (mode === 'concat') {
        svg.innerHTML =
          '<rect class="bnd-rect" x="34" y="22" width="332" height="206" rx="8"/>' +
          '<text class="mono-t muted-t" x="48" y="40" font-size="10.5" letter-spacing="0.06em">BLOCCO 1 · SELEZIONE</text>' +
          '<rect class="bnd-rect" x="410" y="22" width="416" height="206" rx="8"/>' +
          '<text class="mono-t muted-t" x="424" y="40" font-size="10.5" letter-spacing="0.06em">BLOCCO 2 · ITERAZIONE (INIZIA DOPO LA FINE DEL 1°)</text>' +
          edge('M140 124 H182', 'is-hot', 'ah-accent') +
          edge('M352 124 H438', 'is-ok', 'ah-ok') +
          edge('M590 124 H630', 'is-hot', 'ah-accent') +
          edge('M722 152 V190 H514 V152', 'is-hot flow-dash', 'ah-accent') +
          ioBox(94, 124, 92, 38, 'Leggi(n)', '') +
          hex(266, 124, 84, 24, 'n < 0? → n=-n', null, true) +
          hex(514, 124, 76, 24, 'i < n?', null, true) +
          opBox(722, 124, 182, 46, 'Scrivi(i); i = i + 1', 'ok');
        detail.innerHTML = '<h4>Concatenazione <span class="chip ok">Strutturata</span></h4><p>La selezione termina completamente prima che inizi il ciclo: un solo ingresso e una sola uscita per ciascun blocco.</p>';
      } else if (mode === 'nest') {
        svg.innerHTML =
          '<rect class="bnd-rect" x="58" y="18" width="668" height="222" rx="8"/>' +
          '<text class="mono-t muted-t" x="74" y="36" font-size="10.5" letter-spacing="0.06em">CICLO ESTERNO (i = 1..5)</text>' +
          '<rect class="bnd-rect" x="292" y="50" width="380" height="122" rx="6" style="stroke:var(--ok);"/>' +
          '<text class="mono-t ok-t" x="306" y="68" font-size="10">SELEZIONE INTERNA (INTERAMENTE CONTENUTA)</text>' +
          edge('M130 124 H158', 'is-hot', 'ah-accent') +
          edge('M266 124 H312', 'is-ok', 'ah-ok') +
          edge('M478 124 H514', 'is-ok', 'ah-ok') +
          edge('M646 124 H696 V206 H543', 'is-hot flow-dash', 'ah-accent') +
          edge('M413 206 H212 V150', 'is-hot flow-dash', 'ah-accent') +
          edge('M395 148 V166 H678 V206', '', 'ah-main') +
          edge('M212 98 V78 H794 V106', '', 'ah-main') +
          opBox(99, 124, 62, 36, 'i=1', '') +
          hex(212, 124, 54, 24, 'i<=5?', null, true) +
          hex(395, 124, 82, 24, 'i%2==0?', null, true) +
          ioBox(580, 124, 130, 38, 'Scrivi(i)', 'ok') +
          opBox(478, 206, 130, 34, 'i = i + 1', '') +
          termBox(794, 124, 'Fine', true) +
          '<text class="mono-t ok-t halo" x="494" y="116" text-anchor="middle" font-size="10">V</text>' +
          '<text class="mono-t muted-t halo" x="412" y="160" text-anchor="middle" font-size="10">F</text>' +
          '<text class="mono-t muted-t halo" x="234" y="72" font-size="10">F</text>' +
          '<text class="mono-t muted-t" x="794" y="162" text-anchor="middle" font-size="10.2">stampa: 2, 4</text>';
        detail.innerHTML = '<h4>Annidamento <span class="chip ok">Strutturata</span></h4><p>La selezione <code>i % 2 == 0?</code> è interamente contenuta dentro il ciclo <code>i &lt;= 5</code>. Il ciclo esamina 1, 2, 3, 4, 5 ma stampa soltanto i numeri pari: <code>2</code> e <code>4</code>.</p>';
      } else {
        svg.innerHTML =
          edge('M140 122 H182', '', 'ah-main') +
          edge('M324 122 H368', '', 'ah-main') +
          edge('M510 122 H552', '', 'ah-main') +
          // Loop 1 (crosses A & B)
          edge('M618 96 V42 H253 V98', 'is-risk flow-dash', 'ah-risk') +
          // Loop 2 (starts at B, shares B with loop 1!)
          edge('M686 122 H722', 'is-risk', 'ah-risk') +
          edge('M780 148 V212 H439 V146', 'is-risk flow-dash', 'ah-risk') +
          '<text class="mono-t risk-t halo" x="435" y="34" text-anchor="middle" font-size="11" font-weight="600">Ciclo 1: comprende A e B (Vero → torna ad A)</text>' +
          '<text class="mono-t risk-t halo" x="610" y="232" text-anchor="middle" font-size="11" font-weight="600">Ciclo 2: comprende B e Cond. 2 (Vero → torna a B)</text>' +
          termBox(92, 122, 'Inizio', false) +
          opBox(253, 122, 142, 46, 'Operazione A', '') +
          opBox(439, 122, 142, 46, 'Operazione B', 'risk') +
          hex(619, 122, 66, 26, 'Cond. 1', null, true) +
          hex(780, 122, 64, 26, 'Cond. 2', null, true);
        detail.innerHTML = '<h4>Strutture intrecciate <span class="chip risk">Non strutturata</span></h4><p>I due cicli condividono <strong>Operazione B</strong> senza che l\'uno sia contenuto nell\'altro: violano la regola di composizione regolare di Böhm-Jacopini.</p>';
      }
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-bj]');
      if (!btn) return;
      mode = btn.getAttribute('data-bj');
      tabs.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     SEZIONE 7 — Laboratorio: 6 esercizi svolti sull'iterazione
     ========================================================= */
  function initExercisesLab() {
    var tabsEl = document.getElementById('it-ex-tabs');
    var panelEl = document.getElementById('it-ex-panel');
    if (!tabsEl || !panelEl) return;

    var state = {
      active: 0,
      e1err: true,
      e1seq: '-3, 0, 5',
      e2n: 5,
      e2strict: false, // false => i <= n (corretto)
      e3n: 5,
      e4step: 10,
      e5n: 4,
      e6n: 4,
      e6swap: false
    };

    var e4Vals = [0, -3, -2, 0, 5, 6, 7, -8, -4, 9];

    var meta = [
      { code: 'Es. 1', short: 'Positivo' },
      { code: 'Es. 2', short: 'Da 0 a n' },
      { code: 'Es. 3', short: 'n asterischi' },
      { code: 'Es. 4', short: 'Conta 10' },
      { code: 'Es. 5', short: 'Fattoriale' },
      { code: 'Es. 6', short: 'Somma 1..n' }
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
        // Es 1: Acquisire numero positivo (do...while)
        var parsed = state.e1seq.split(/[\s,;]+/).map(function (s) { return parseInt(s, 10); }).filter(function (v) { return !isNaN(v); });
        if (!parsed.length) parsed = [-3, 0, 5];
        var rowsHtml = '';
        var accepted = null;
        for (var k = 0; k < parsed.length; k++) {
          var v = parsed[k];
          var bad = v <= 0;
          rowsHtml += '<tr class="' + (!bad ? 'trace-row-active' : '') + '"><td class="num">' + v + '</td><td><span class="chip ' + (bad ? 'risk' : 'ok') + '">' + (bad ? 'Vero' : 'Falso') + '</span></td><td>' + (bad ? (state.e1err ? 'Errore e nuova lettura' : 'Ripete lettura') : 'Visualizza ' + v + ' e termina') + '</td></tr>';
          if (!bad) { accepted = v; break; }
        }

        flow = '<svg class="diagram" viewBox="0 0 420 310">' +
          edge('M210 38 V62', 'is-hot', 'ah-accent') +
          edge('M210 98 V126', 'is-hot', 'ah-accent') +
          (state.e1err
            ? edge('M298 152 H356 V196 H344', 'is-risk', 'ah-risk') +
              edge('M212 196 H66 V80 H144', 'is-risk flow-dash', 'ah-risk') +
              ioBox(278, 196, 132, 34, 'non valido', 'risk')
            : edge('M298 152 H346 V80 H276', 'is-risk flow-dash', 'ah-risk')) +
          edge('M210 178 V226', 'is-ok', 'ah-ok') +
          edge('M210 262 V276', 'is-ok', 'ah-ok') +
          '<text class="mono-t halo risk-t" x="322" y="142" font-size="10.2" font-weight="600">Vero</text>' +
          '<text class="mono-t halo ok-t" x="190" y="210" font-size="10.2" font-weight="600">Falso</text>' +
          termBox(210, 22, 'Inizio', false) +
          ioBox(210, 80, 132, 36, 'Leggi(n)', 'key') +
          hex(210, 152, 88, 26, 'n <= 0?', null, true) +
          ioBox(210, 244, 132, 36, 'Scrivi(n)', 'ok') +
          termBox(210, 292, 'Fine', true) + '</svg>';

        right =
          '<div><p class="label">Esercizio 1</p><h3>Acquisire un numero positivo</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Dobbiamo leggere almeno una volta: il ciclo a condizione finale (<code>do...while</code>) è ideale.</p></div>' +
          '<div class="seg-group"><button type="button" class="seg-btn ' + (!state.e1err ? 'is-active' : '') + '" data-e1mode="0">Versione base</button><button type="button" class="seg-btn ' + (state.e1err ? 'is-active' : '') + '" data-e1mode="1">Con messaggio d\'errore</button></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e1seq">Sequenza input:</label><input class="num-input" style="width:140px;" id="e1seq" type="text" value="' + esc(state.e1seq) + '"></span>' +
          '<button type="button" class="player-btn" id="e1run">Simula</button></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Valore</th><th>n &lt;= 0</th><th>Azione</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
          (accepted === null ? '<span class="chip risk">Attenzione: nessun valore positivo nella sequenza (attende ancora input)</span>' : '<div class="ex-output-box"><span>Valore accettato: <strong>' + accepted + '</strong></span></div>');
      } else if (i === 1) {
        // Es 2: Da 0 a n
        var n2 = clampInt(state.e2n, 0, 12, 5);
        var lim = state.e2strict ? n2 : n2 + 1;
        var out2 = [];
        for (var k2 = 0; k2 < lim; k2++) out2.push(k2);
        flow = '<svg class="diagram" viewBox="0 0 420 334">' +
          edge('M210 36 V54', 'is-hot', 'ah-accent') + edge('M210 88 V104', 'is-hot', 'ah-accent') +
          edge('M210 138 V154', 'is-hot', 'ah-accent') + edge('M210 202 V218', 'is-ok', 'ah-ok') +
          edge('M210 252 V264', 'is-ok', 'ah-ok') +
          edge('M140 282 H88 V178 H134', 'is-hot flow-dash', 'ah-accent') +
          edge('M286 178 H344 V308 H258', 'is-ok', 'ah-ok') +
          '<text class="mono-t halo ok-t" x="192" y="213" font-size="10">V</text>' +
          '<text class="mono-t halo muted-t" x="316" y="169" font-size="10">F</text>' +
          termBox(210, 20, 'Inizio', false) + ioBox(210, 71, 128, 34, 'Leggi(n=' + n2 + ')', 'key') +
          opBox(210, 121, 128, 34, 'i = 0', '') +
          hex(210, 178, 76, 24, state.e2strict ? 'i < n?' : 'i <= n?', null, true) +
          ioBox(210, 235, 128, 34, 'Scrivi(i)', 'ok') +
          opBox(210, 282, 138, 34, 'i = i + 1', '') +
          termBox(210, 316, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 2</p><h3>Visualizzare i numeri da 0 a n</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Con <code>i &lt;= n</code> esegue <strong>n + 1</strong> iterazioni (include lo zero e n). Prova <code>i &lt; n</code> per vedere l\'errore off-by-one.</p></div>' +
          '<div class="seg-group"><button type="button" class="seg-btn ' + (!state.e2strict ? 'is-active' : '') + '" data-e2op="0">Corretto: i &lt;= n</button><button type="button" class="seg-btn ' + (state.e2strict ? 'is-active' : '') + '" data-e2op="1">Sbagliato: i &lt; n</button></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e2n">n:</label><input class="num-input" id="e2n" type="number" min="0" max="12" value="' + n2 + '"></span>' +
          '<button type="button" class="player-btn" data-e2n="1">1</button><button type="button" class="player-btn" data-e2n="3">3</button><button type="button" class="player-btn" data-e2n="5">5</button></div>' +
          '<div class="ex-output-box"><span>Output: <strong>' + (out2.length ? out2.join(' ') : '(vuoto)') + '</strong></span><span class="chip ' + (state.e2strict ? 'risk' : 'ok') + '">' + out2.length + ' iterazioni</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n</th><th>Output corretto</th><th class="num">Iterazioni</th></tr></thead><tbody>' +
          '<tr class="' + (n2 === 1 ? 'trace-row-active' : '') + '"><td class="num">1</td><td><code>0 1</code></td><td class="num">2</td></tr>' +
          '<tr class="' + (n2 === 3 ? 'trace-row-active' : '') + '"><td class="num">3</td><td><code>0 1 2 3</code></td><td class="num">4</td></tr>' +
          '<tr class="' + (n2 === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td><code>0 1 2 3 4 5</code></td><td class="num">6</td></tr></tbody></table></div>';
      } else if (i === 2) {
        // Es 3: n asterischi
        var n3 = clampInt(state.e3n, 0, 20, 5);
        var stars = new Array(n3 + 1).join('*');
        flow = '<svg class="diagram" viewBox="0 0 420 334">' +
          edge('M210 36 V54', 'is-hot', 'ah-accent') + edge('M210 88 V104', 'is-hot', 'ah-accent') +
          edge('M210 138 V154', 'is-hot', 'ah-accent') + edge('M210 202 V218', 'is-ok', 'ah-ok') +
          edge('M210 252 V264', 'is-ok', 'ah-ok') +
          edge('M140 282 H88 V178 H134', 'is-hot flow-dash', 'ah-accent') +
          edge('M286 178 H344 V308 H258', 'is-ok', 'ah-ok') +
          termBox(210, 20, 'Inizio', false) + ioBox(210, 71, 128, 34, 'Leggi(n=' + n3 + ')', 'key') +
          opBox(210, 121, 128, 34, 'i = 0', '') +
          hex(210, 178, 76, 24, 'i < n?', null, true) +
          ioBox(210, 235, 134, 34, "Scrivi('*')", 'ok') +
          opBox(210, 282, 138, 34, 'i = i + 1', '') +
          termBox(210, 316, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 3</p><h3>Visualizzare n asterischi</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Qui vogliamo esattamente <code>n</code> iterazioni (0 se <code>n = 0</code>), quindi usiamo <code>i &lt; n</code>.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e3n">n:</label><input class="num-input" id="e3n" type="number" min="0" max="20" value="' + n3 + '"></span>' +
          '<button type="button" class="player-btn" data-e3n="0">0</button><button type="button" class="player-btn" data-e3n="1">1</button><button type="button" class="player-btn" data-e3n="5">5</button></div>' +
          '<div class="ex-output-box"><span>Output: <strong style="letter-spacing:0.18em;">' + (stars || '(nessun simbolo)') + '</strong></span><span class="chip ok">' + n3 + ' iterazioni</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n</th><th>Output</th><th class="num">Iterazioni</th></tr></thead><tbody>' +
          '<tr class="' + (n3 === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td>Nessun simbolo</td><td class="num">0</td></tr>' +
          '<tr class="' + (n3 === 1 ? 'trace-row-active' : '') + '"><td class="num">1</td><td><code>*</code></td><td class="num">1</td></tr>' +
          '<tr class="' + (n3 === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td><code>*****</code></td><td class="num">5</td></tr></tbody></table></div>';
      } else if (i === 3) {
        // Es 4: Contare 10 numeri (stepper)
        var step4 = clampInt(state.e4step, 0, 10, 10);
        var pos = 0, neg = 0, zer = 0;
        var tRows = '<tr class="' + (step4 === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">—</td><td class="num">0</td><td class="num">0</td><td class="num">0</td></tr>';
        for (var idx4 = 0; idx4 < 10; idx4++) {
          var val4 = e4Vals[idx4];
          if (idx4 < step4) {
            if (val4 > 0) pos++; else if (val4 < 0) neg++; else zer++;
            tRows += '<tr class="' + (idx4 + 1 === step4 ? 'trace-row-active' : '') + '"><td class="num">' + (idx4 + 1) + '</td><td class="num">' + val4 + '</td><td class="num">' + pos + '</td><td class="num">' + neg + '</td><td class="num">' + zer + '</td></tr>';
          }
        }
        flow = '<svg class="diagram" viewBox="0 0 480 390">' +
          edge('M220 34 V50', 'is-hot', 'ah-accent') + edge('M220 84 V100', 'is-hot', 'ah-accent') +
          edge('M220 148 V164', 'is-ok', 'ah-ok') + edge('M220 198 V212', 'is-ok', 'ah-ok') +
          edge('M132 236 H124 V268', 'is-ok', 'ah-ok') +
          edge('M308 236 H330 V268', 'is-hot', 'ah-accent') +
          edge('M124 302 V328 H158', 'is-ok', 'ah-ok') +
          edge('M330 302 V328 H284', 'is-hot', 'ah-accent') +
          edge('M220 344 V360 H26 V124 H138', 'is-hot flow-dash', 'ah-accent') +
          edge('M300 124 H422 V202', 'is-ok', 'ah-ok') +
          edge('M422 238 V352', 'is-ok', 'ah-ok') +
          '<text class="mono-t halo muted-t" x="358" y="115" text-anchor="middle" font-size="10">F</text>' +
          '<text class="mono-t halo ok-t" x="236" y="159" font-size="10">V</text>' +
          termBox(220, 18, 'Inizio', false) +
          opBox(220, 67, 250, 34, 'i=0; pos=0; neg=0; zer=0', '') +
          hex(220, 124, 80, 24, 'i < 10?', null, true) +
          ioBox(220, 181, 134, 34, 'Leggi(n)', 'key') +
          hex(220, 236, 88, 24, 'n>0 / n<0 / 0', null, true) +
          opBox(124, 285, 118, 34, 'pos++', 'ok') +
          opBox(330, 285, 138, 34, 'neg++ / zer++', '') +
          opBox(220, 328, 126, 32, 'i = i + 1', '') +
          ioBox(422, 220, 96, 34, 'Scrivi', 'ok') +
          termBox(422, 368, 'Fine', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 4</p><h3>Contare positivi, negativi e nulli (10 numeri)</h3><p style="font-size:0.86rem;color:var(--text-dim);margin-top:4px;">Sequenza PDF: <code>0 -3 -2 0 5 6 7 -8 -4 9</code></p></div>' +
          '<div class="ctrl-row"><span class="ctrl-field"><label for="e4step">Passo: <strong>' + step4 + ' / 10</strong></label><input class="ve-range" id="e4step" type="range" min="0" max="10" value="' + step4 + '"></span>' +
          '<button type="button" class="player-btn" id="e4prev">←</button><button type="button" class="player-btn" id="e4next">→</button></div>' +
          '<div class="ex-output-box"><span>pos: <strong>' + pos + '</strong></span><span>neg: <strong>' + neg + '</strong></span><span>zeri: <strong>' + zer + '</strong></span><span class="chip ok">somma = ' + (pos + neg + zer) + ' / ' + step4 + '</span></div>' +
          '<div class="table-wrap" style="max-height:260px;overflow-y:auto;"><table class="data-table"><thead><tr><th class="num">Letti</th><th class="num">Valore</th><th class="num">Pos</th><th class="num">Neg</th><th class="num">Zeri</th></tr></thead><tbody>' + tRows + '</tbody></table></div>';
      } else if (i === 4) {
        // Es 5: Fattoriale
        var n5 = clampInt(state.e5n, 0, 10, 4);
        var fatt = 1;
        var fRows = '';
        for (var k5 = 1; k5 <= n5; k5++) {
          var prevF = fatt;
          fatt = fatt * k5;
          fRows += '<tr><td class="num">' + k5 + '</td><td class="num">' + prevF + '</td><td><code>' + prevF + ' * ' + k5 + '</code></td><td class="num">' + fatt + '</td></tr>';
        }
        if (!fRows) {
          fRows = '<tr class="trace-row-active"><td colspan="4"><code>1 &lt;= 0</code> è Falsa: il corpo non viene mai eseguito e <code>fatt</code> resta <strong>1</strong> (0! = 1).</td></tr>';
        }
        flow = '<svg class="diagram" viewBox="0 0 420 334">' +
          edge('M210 36 V54', 'is-hot', 'ah-accent') + edge('M210 88 V104', 'is-hot', 'ah-accent') +
          edge('M210 138 V154', 'is-hot', 'ah-accent') + edge('M210 202 V218', 'is-ok', 'ah-ok') +
          edge('M210 252 V264', 'is-ok', 'ah-ok') +
          edge('M130 282 H82 V178 H134', 'is-hot flow-dash', 'ah-accent') +
          edge('M286 178 H344 V308 H258', 'is-ok', 'ah-ok') +
          termBox(210, 20, 'Inizio', false) + ioBox(210, 71, 128, 34, 'Leggi(n=' + n5 + ')', 'key') +
          opBox(210, 121, 152, 34, 'fatt = 1; i = 1', '') +
          hex(210, 178, 76, 24, 'i <= n?', null, true) +
          opBox(210, 235, 152, 34, 'fatt = fatt * i', 'ok') +
          opBox(210, 282, 138, 34, 'i = i + 1', '') +
          termBox(210, 316, 'Fine (' + fatt + ')', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 5</p><h3>Calcolare il fattoriale (n!)</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Con il ciclo a condizione iniziale, <code>0! = 1</code> risulta naturalmente senza casi speciali.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e5n">n:</label><input class="num-input" id="e5n" type="number" min="0" max="10" value="' + n5 + '"></span>' +
          '<button type="button" class="player-btn" data-e5n="0">0</button><button type="button" class="player-btn" data-e5n="1">1</button><button type="button" class="player-btn" data-e5n="4">4</button><button type="button" class="player-btn" data-e5n="5">5</button></div>' +
          '<div class="ex-output-box"><span>' + n5 + '! = <strong>' + fatt + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">i</th><th class="num">fatt prima</th><th>Operazione</th><th class="num">fatt dopo</th></tr></thead><tbody>' + fRows + '</tbody></table></div>';
      } else {
        // Es 6: Somma da 1 a n
        var n6 = clampInt(state.e6n, 0, 12, 4);
        var sAcc = 0;
        var sRows = '<tr class="' + (n6 === 0 ? 'trace-row-active' : '') + '"><td class="num">0 (inizio)</td><td class="num">0</td><td class="num">0</td></tr>';
        for (var k6 = 1; k6 <= n6; k6++) {
          if (state.e6swap) {
            sAcc += (k6 - 1);
            sRows += '<tr><td class="num">' + k6 + '</td><td class="num">' + (k6 - 1) + '</td><td class="num">' + sAcc + '</td></tr>';
          } else {
            sAcc += k6;
            sRows += '<tr><td class="num">' + k6 + '</td><td class="num">' + k6 + '</td><td class="num">' + sAcc + '</td></tr>';
          }
        }
        flow = '<svg class="diagram" viewBox="0 0 420 334">' +
          edge('M210 36 V54', 'is-hot', 'ah-accent') + edge('M210 88 V104', 'is-hot', 'ah-accent') +
          edge('M210 138 V154', 'is-hot', 'ah-accent') + edge('M210 202 V218', 'is-ok', 'ah-ok') +
          edge('M210 252 V264', 'is-ok', 'ah-ok') +
          edge('M120 282 H74 V178 H134', 'is-hot flow-dash', 'ah-accent') +
          edge('M286 178 H346 V308 H258', 'is-ok', 'ah-ok') +
          termBox(210, 20, 'Inizio', false) + ioBox(210, 71, 128, 34, 'Leggi(n=' + n6 + ')', 'key') +
          opBox(210, 121, 172, 34, 'cont = 0; somma = 0', '') +
          hex(210, 178, 76, 24, 'cont < n?', null, true) +
          opBox(210, 235, 172, 34, state.e6swap ? 'somma = somma + cont' : 'cont = cont + 1', state.e6swap ? 'risk' : 'ok') +
          opBox(210, 282, 172, 34, state.e6swap ? 'cont = cont + 1' : 'somma = somma + cont', state.e6swap ? 'risk' : '') +
          termBox(210, 316, 'Fine (' + sAcc + ')', true) + '</svg>';
        right =
          '<div><p class="label">Esercizio 6</p><h3>Somma dei numeri da 1 a n</h3><p style="font-size:0.89rem;color:var(--text-dim);margin-top:4px;">Senza la formula diretta <code>n(n+1)/2</code>. Prova a invertire le due righe nel corpo per osservare l\'errore (somma <code>0..n-1</code>).</p></div>' +
          '<div class="seg-group"><button type="button" class="seg-btn ' + (!state.e6swap ? 'is-active' : '') + '" data-e6sw="0">Corretto: prima incrementa</button><button type="button" class="seg-btn ' + (state.e6swap ? 'is-active' : '') + '" data-e6sw="1">Invertito: prima somma</button></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="e6n">n:</label><input class="num-input" id="e6n" type="number" min="0" max="12" value="' + n6 + '"></span>' +
          '<button type="button" class="player-btn" data-e6n="0">0</button><button type="button" class="player-btn" data-e6n="4">4</button><button type="button" class="player-btn" data-e6n="5">5</button></div>' +
          '<div class="ex-output-box"><span>somma = <strong style="color:' + (state.e6swap ? 'var(--risk)' : 'var(--ok)') + ';">' + sAcc + '</strong></span>' + (state.e6swap && n6 > 0 ? '<span class="chip risk">ha sommato 0..' + (n6 - 1) + ' invece di 1..' + n6 + '!</span>' : '') + '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Iterazione</th><th class="num">Valore sommato</th><th class="num">somma</th></tr></thead><tbody>' + sRows + '</tbody></table></div>';
      }

      panelEl.innerHTML = '<div class="ex-grid is-branch"><div class="ex-pane">' + flow + '</div><div class="ex-pane">' + right + '</div></div>';
      bindPanel();
    }

    function bindPanel() {
      panelEl.querySelectorAll('[data-e1mode]').forEach(function (b) {
        b.addEventListener('click', function () { state.e1err = b.getAttribute('data-e1mode') === '1'; renderPanel(); });
      });
      var e1run = document.getElementById('e1run');
      var e1seq = document.getElementById('e1seq');
      if (e1run && e1seq) {
        e1run.addEventListener('click', function () { state.e1seq = e1seq.value; renderPanel(); });
        e1seq.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { state.e1seq = e1seq.value; renderPanel(); } });
      }

      panelEl.querySelectorAll('[data-e2op]').forEach(function (b) {
        b.addEventListener('click', function () { state.e2strict = b.getAttribute('data-e2op') === '1'; renderPanel(); });
      });
      var bindInp = function (id, key) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('change', function () { state[key] = el.value; renderPanel(); });
      };
      bindInp('e2n', 'e2n'); bindInp('e3n', 'e3n'); bindInp('e5n', 'e5n'); bindInp('e6n', 'e6n');
      panelEl.querySelectorAll('[data-e2n]').forEach(function (b) { b.addEventListener('click', function () { state.e2n = b.getAttribute('data-e2n'); renderPanel(); }); });
      panelEl.querySelectorAll('[data-e3n]').forEach(function (b) { b.addEventListener('click', function () { state.e3n = b.getAttribute('data-e3n'); renderPanel(); }); });
      panelEl.querySelectorAll('[data-e5n]').forEach(function (b) { b.addEventListener('click', function () { state.e5n = b.getAttribute('data-e5n'); renderPanel(); }); });
      panelEl.querySelectorAll('[data-e6n]').forEach(function (b) { b.addEventListener('click', function () { state.e6n = b.getAttribute('data-e6n'); renderPanel(); }); });
      panelEl.querySelectorAll('[data-e6sw]').forEach(function (b) { b.addEventListener('click', function () { state.e6swap = b.getAttribute('data-e6sw') === '1'; renderPanel(); }); });

      var e4s = document.getElementById('e4step');
      var e4p = document.getElementById('e4prev');
      var e4n = document.getElementById('e4next');
      if (e4s) e4s.addEventListener('input', function () { state.e4step = e4s.value; renderPanel(); });
      if (e4p) e4p.addEventListener('click', function () { state.e4step = Math.max(0, parseInt(state.e4step, 10) - 1); renderPanel(); });
      if (e4n) e4n.addEventListener('click', function () { state.e4step = Math.min(10, parseInt(state.e4step, 10) + 1); renderPanel(); });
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
     Verifica rapida (riusa helper di core.js con punteggio e reset)
     ========================================================= */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il numero minimo di esecuzioni del corpo per un ciclo while (condizione iniziale) e un ciclo do...while (condizione finale)?',
        opts: [
          '1 per while e 0 per do...while.',
          '0 per while e 1 per do...while.',
          'Entrambi eseguono il corpo almeno 1 volta.'
        ],
        answer: 1,
        why: 'while verifica la condizione prima del corpo (0 o più esecuzioni), mentre do...while verifica dopo il corpo (almeno 1 esecuzione).'
      },
      {
        q: 'A quale valore vanno inizializzati tipicamente un accumulatore per una somma e uno per un prodotto?',
        opts: [
          '0 per la somma e 1 per il prodotto.',
          'Entrambi a 0.',
          '1 per la somma e 0 per il prodotto.'
        ],
        answer: 0,
        why: '0 e 1 sono gli elementi neutri di addizione e moltiplicazione: partendo da 0 un prodotto resterebbe sempre 0.'
      },
      {
        q: 'Partendo da i = 0 con n = 5, quante iterazioni esegue la condizione i <= n rispetto a i < n?',
        opts: [
          'Entrambe 5 iterazioni.',
          '6 iterazioni con i <= n e 5 iterazioni con i < n.',
          '5 iterazioni con i <= n e 6 iterazioni con i < n.'
        ],
        answer: 1,
        why: 'Con i <= n si includono tutti i numeri da 0 a n (n + 1 iterazioni = 6); con i < n ci si ferma a n - 1 (n iterazioni = 5).'
      },
      {
        q: 'Secondo il teorema di Böhm-Jacopini, quali strutture sono sufficienti per esprimere qualsiasi algoritmo?',
        opts: [
          'Sequenza, selezione e iterazione (concatenate o annidate).',
          'Sequenza, iterazione e strutture intrecciate.',
          'Solo cicli annidati e funzioni ricorsive.'
        ],
        answer: 0,
        why: 'Le tre strutture fondamentali possono essere concatenate o annidate, mai intrecciate in modo irregolare.'
      },
      {
        q: 'Nell\'Esercizio 6 (somma da 1 a n con cont = 0, somma = 0 e cont < n), cosa succede se si somma cont prima di incrementarlo?',
        opts: [
          'Il risultato resta identico.',
          'Vengono sommati i numeri da 0 a n - 1 invece di 1 a n.',
          'Il ciclo diventa infinito.'
        ],
        answer: 1,
        why: 'L\'ordine è fondamentale: sommando prima dell\'incremento si aggiunge 0 al primo giro e si esclude n all\'ultimo.'
      }
    ]);
  }

  function init() {
    initLoopCompare();
    initLoopElementsPlayer();
    initAccumulatorSandbox();
    initBohmJacopini();
    initExercisesLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
