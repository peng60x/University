/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 01.6 Tracing e verifica degli algoritmi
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

  function hex(cx, cy, hw, hh, label, tone) {
    var pts = (cx - hw + 15) + ',' + (cy - hh) + ' ' +
              (cx + hw - 15) + ',' + (cy - hh) + ' ' +
              (cx + hw) + ',' + cy + ' ' +
              (cx + hw - 15) + ',' + (cy + hh) + ' ' +
              (cx - hw + 15) + ',' + (cy + hh) + ' ' +
              (cx - hw) + ',' + cy;
    var cls = tone === 'key' ? 'is-key' : (tone === 'ok' ? 'is-ok' : (tone === 'risk' ? 'is-risk' : ''));
    var tCls = tone === 'key' ? 'accent-t' : (tone === 'ok' ? 'ok-t' : (tone === 'risk' ? 'risk-t' : ''));
    return '<polygon class="node-box ' + cls + '" points="' + pts + '"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11" font-weight="600">' + esc(label) + '</text>';
  }

  function ioBox(cx, cy, w, h, label, tone) {
    var x0 = cx - w / 2, y0 = cy - h / 2;
    var pts = (x0 + 10) + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + (x0 + w - 10) + ',' + (y0 + h) + ' ' + x0 + ',' + (y0 + h);
    var cls = tone === 'key' ? 'is-key' : (tone === 'ok' ? 'is-ok' : (tone === 'risk' ? 'is-risk' : ''));
    var tCls = tone === 'key' ? 'accent-t' : (tone === 'ok' ? 'ok-t' : (tone === 'risk' ? 'risk-t' : ''));
    return '<polygon class="node-box ' + cls + '" points="' + pts + '"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="10.8" font-weight="600">' + esc(label) + '</text>';
  }

  function opBox(cx, cy, w, h, label, tone) {
    var cls = tone === 'key' ? 'is-key' : (tone === 'ok' ? 'is-ok' : (tone === 'risk' ? 'is-risk' : ''));
    var tCls = tone === 'key' ? 'accent-t' : (tone === 'ok' ? 'ok-t' : (tone === 'risk' ? 'risk-t' : ''));
    return '<rect class="node-box ' + cls + '" x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5"/>' +
           '<text class="mono-t ' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="10.8" font-weight="600">' + esc(label) + '</text>';
  }

  function termBox(cx, cy, label, tone) {
    var cls = tone === 'key' ? 'is-key' : (tone === 'ok' ? 'is-ok' : '');
    var tCls = tone === 'key' ? 'accent-t' : (tone === 'ok' ? 'ok-t' : '');
    return '<rect class="node-box ' + cls + '" x="' + (cx - 48) + '" y="' + (cy - 15) + '" width="96" height="30" rx="15"/>' +
           '<text class="' + tCls + '" x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="11.8" font-weight="600">' + esc(label) + '</text>';
  }

  function edge(d, cls, mk) {
    return '<path class="edge-path ' + (cls || '') + '" d="' + d + '" marker-end="url(#' + (mk || 'ah-main') + ')"/>';
  }

  /* =========================================================
     FIG. 2 — Tracer completo della 1ª soluzione (do...while)
     ========================================================= */
  function buildSol1Trace(W, Y) {
    var steps = [];
    var w = '#', y = '#', sp = '#', ns = '#';
    steps.push({ node: 'start', inst: 'Inizio', w: w, y: y, sp: sp, ns: ns });
    w = W;
    steps.push({ node: 'readW', inst: 'Leggi(W)', w: w, y: y, sp: sp, ns: ns });
    y = Y;
    steps.push({ node: 'readY', inst: 'Leggi(Y)', w: w, y: y, sp: sp, ns: ns });
    sp = 0;
    steps.push({ node: 'initSP', inst: 'SP = 0', w: w, y: y, sp: sp, ns: ns });
    ns = Y;
    steps.push({ node: 'initNS', inst: 'NS = Y', w: w, y: y, sp: sp, ns: ns });

    var guard = 0;
    do {
      sp = sp + W;
      steps.push({ node: 'addSP', inst: 'SP = SP + W', w: w, y: y, sp: sp, ns: ns });
      ns = ns - 1;
      steps.push({ node: 'decNS', inst: 'NS = NS - 1', w: w, y: y, sp: sp, ns: ns });
      var cond = ns > 0;
      steps.push({ node: 'cond', inst: 'NS > 0 → ' + (cond ? 'Vero' : 'Falso'), w: w, y: y, sp: sp, ns: ns });
      guard++;
      if (guard > 12) break;
    } while (ns > 0);

    steps.push({ node: 'out', inst: 'Scrivi(SP)', w: w, y: y, sp: sp, ns: ns });
    return steps;
  }

  function initSol1Tracer() {
    var wInp = document.getElementById('t1-w');
    var yInp = document.getElementById('t1-y');
    var svg = document.getElementById('t1-svg');
    var regsEl = document.getElementById('t1-regs');
    var verdictEl = document.getElementById('t1-verdict');
    var tbody = document.querySelector('#t1-table tbody');
    var badge = document.getElementById('t1-badge');
    var textEl = document.getElementById('t1-text');
    var prevBtn = document.getElementById('t1-prev');
    var playBtn = document.getElementById('t1-play');
    var nextBtn = document.getElementById('t1-next');
    var scrub = document.getElementById('t1-scrub');
    if (!svg || !playBtn) return;

    var steps = [];
    var step = 0;
    var timer = null;

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.classList.remove('is-playing');
      playBtn.textContent = '▶ Play';
    }

    function recompute(jumpToEnd) {
      var W = clampInt(wInp.value, -20, 20, 5);
      var Y = clampInt(yInp.value, -6, 6, 3);
      steps = buildSol1Trace(W, Y);
      scrub.max = String(steps.length - 1);
      if (jumpToEnd || step >= steps.length) step = steps.length - 1;
      render();
    }

    function render() {
      var W = clampInt(wInp.value, -20, 20, 5);
      var Y = clampInt(yInp.value, -6, 6, 3);
      var expected = W * Y;
      var last = steps[steps.length - 1];
      var match = last.sp === expected;
      var cur = steps[step];

      scrub.value = String(step);
      badge.textContent = (step + 1) + ' / ' + steps.length;
      textEl.innerHTML = 'Passo ' + step + ': <code>' + esc(cur.inst) + '</code> — W=' + cur.w + ', Y=' + cur.y + ', SP=' + cur.sp + ', NS=' + cur.ns + '.';
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= steps.length - 1;

      var t = function (id) { return cur.node === id ? 'key' : ''; };

      svg.innerHTML =
        edge('M210 34 V46', '', 'ah-main') +
        edge('M210 78 V90', '', 'ah-main') +
        edge('M210 122 V134', '', 'ah-main') +
        edge('M210 166 V178', '', 'ah-main') +
        edge('M210 210 V222', '', 'ah-main') +
        edge('M210 254 V266', '', 'ah-main') +
        edge('M210 298 V310', '', 'ah-main') +
        edge('M130 332 H54 V238 H134', cur.node === 'cond' && cur.ns > 0 ? 'is-ok flow-dash' : 'is-hot flow-dash', cur.node === 'cond' && cur.ns > 0 ? 'ah-ok' : 'ah-accent') +
        edge('M290 332 H346 V350', cur.node === 'cond' && cur.ns <= 0 ? 'is-ok' : '', cur.node === 'cond' && cur.ns <= 0 ? 'ah-ok' : 'ah-main') +
        '<text class="mono-t halo accent-t" x="88" y="324" text-anchor="middle" font-size="10.2" font-weight="600">Vero</text>' +
        '<text class="mono-t halo ok-t" x="320" y="324" text-anchor="middle" font-size="10.2" font-weight="600">Falso</text>' +
        termBox(210, 19, 'Inizio', t('start')) +
        ioBox(210, 62, 138, 32, 'Leggi(W)', t('readW')) +
        ioBox(210, 106, 138, 32, 'Leggi(Y)', t('readY')) +
        opBox(210, 150, 138, 32, 'SP = 0', t('initSP')) +
        opBox(210, 194, 138, 32, 'NS = Y', t('initNS')) +
        opBox(210, 238, 148, 32, 'SP = SP + W', t('addSP')) +
        opBox(210, 282, 148, 32, 'NS = NS - 1', t('decNS')) +
        hex(210, 332, 80, 22, 'NS > 0?', cur.node === 'cond' ? 'key' : '') +
        ioBox(346, 366, 114, 32, 'Scrivi(SP)', cur.node === 'out' ? (match ? 'ok' : 'risk') : '');

      regsEl.innerHTML =
        '<div><span class="label">W</span><h3 class="num" style="font-size:1.4rem;">' + cur.w + '</h3></div>' +
        '<div><span class="label">Y</span><h3 class="num" style="font-size:1.4rem;">' + cur.y + '</h3></div>' +
        '<div><span class="label">SP</span><h3 class="num" style="font-size:1.4rem;color:var(--accent);">' + cur.sp + '</h3></div>' +
        '<div><span class="label">NS</span><h3 class="num" style="font-size:1.4rem;color:' + (cur.ns < 0 ? 'var(--risk)' : 'var(--text)') + ';">' + cur.ns + '</h3></div>';

      verdictEl.innerHTML =
        '<span>' + (step === steps.length - 1 ? 'Output 1ª sol.: ' : 'Output finale previsto: ') +
        '<strong style="color:' + (match ? 'var(--ok)' : 'var(--risk)') + ';">' + last.sp + '</strong></span>' +
        '<span>Atteso (W·Y): <strong>' + expected + '</strong></span>' +
        '<span class="chip ' + (match ? 'ok' : 'risk') + '">' + (match ? '✓ Corretto' : '✕ Errato!') + '</span>';

      tbody.innerHTML = steps
        .map(function (r, idx) {
          return (
            '<tr class="' + (idx === step ? 'trace-row-active' : '') + '" style="cursor:pointer;" data-t1r="' + idx + '">' +
              '<td class="num">' + idx + '</td>' +
              '<td><code>' + esc(r.inst) + '</code></td>' +
              '<td class="num">' + r.w + '</td>' +
              '<td class="num">' + r.y + '</td>' +
              '<td class="num">' + r.sp + '</td>' +
              '<td class="num">' + r.ns + '</td>' +
            '</tr>'
          );
        })
        .join('');

      var activeRow = tbody.querySelector('.trace-row-active');
      if (activeRow && tbody.parentElement && tbody.parentElement.parentElement) {
        var wrap = tbody.parentElement.parentElement;
        if (wrap.classList && wrap.classList.contains('table-wrap')) {
          var rowTop = activeRow.offsetTop;
          var rowBot = rowTop + activeRow.offsetHeight;
          if (rowTop < wrap.scrollTop) wrap.scrollTop = rowTop;
          else if (rowBot > wrap.scrollTop + wrap.clientHeight) wrap.scrollTop = rowBot - wrap.clientHeight;
        }
      }
    }

    prevBtn.addEventListener('click', function () { stopPlay(); step = Math.max(0, step - 1); render(); });
    nextBtn.addEventListener('click', function () { stopPlay(); step = Math.min(steps.length - 1, step + 1); render(); });
    scrub.addEventListener('input', function () { stopPlay(); step = parseInt(scrub.value, 10); render(); });
    playBtn.addEventListener('click', function () {
      if (timer) { stopPlay(); return; }
      if (step >= steps.length - 1) step = 0;
      render();
      playBtn.classList.add('is-playing');
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        if (step >= steps.length - 1) { stopPlay(); return; }
        step += 1;
        render();
      }, 650);
    });
    tbody.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-t1r]');
      if (!tr) return;
      stopPlay();
      step = parseInt(tr.getAttribute('data-t1r'), 10);
      render();
    });
    wInp.addEventListener('input', function () { stopPlay(); recompute(true); });
    yInp.addEventListener('input', function () { stopPlay(); recompute(true); });
    document.querySelectorAll('[data-t1]').forEach(function (b) {
      b.addEventListener('click', function () {
        stopPlay();
        var p = b.getAttribute('data-t1').split(',');
        wInp.value = p[0];
        yInp.value = p[1];
        recompute(true);
      });
    });

    recompute(true);
  }

  /* =========================================================
     FIG. 5 — Confronto live delle 4 soluzioni + Tracer 4ª soluzione
     ========================================================= */
  function initAllSolutions() {
    var wInp = document.getElementById('all-w');
    var yInp = document.getElementById('all-y');
    var cardsEl = document.getElementById('all-cards');
    var svg = document.getElementById('sol4-svg');
    var titleEl = document.getElementById('sol4-title');
    var sumEl = document.getElementById('sol4-summary');
    var tbody = document.querySelector('#sol4-table tbody');
    if (!cardsEl || !svg || !tbody) return;

    function runSol1(W, Y) {
      var sp = 0, ns = Y, g = 0;
      do { sp += W; ns -= 1; g++; if (g > 20) break; } while (ns > 0);
      return sp;
    }

    function runSol2(W, Y) {
      var sp = 0, ns = Y;
      while (ns > 0) { sp += W; ns -= 1; }
      return sp;
    }

    function render() {
      var W = clampInt(wInp.value, -20, 20, 5);
      var Y = clampInt(yInp.value, -6, 6, -3);
      var expected = W * Y;

      var r1 = runSol1(W, Y);
      var r2 = runSol2(W, Y);
      var r3 = Y >= 0 ? String(r2) : 'Secondo fattore negativo';

      var yPos = Y >= 0;
      var ns = yPos ? Y : -Y;
      var cs = yPos ? 1 : -1;
      var sp = 0;
      var rows = [{ lbl: 'Inizializzazione', sp: 0, ns: ns, cs: cs }];
      var k = 0;
      while (ns > 0) {
        k++;
        sp += W;
        ns -= 1;
        rows.push({ lbl: 'Iterazione ' + k, sp: sp, ns: ns, cs: cs });
      }
      var z = cs === 1 ? sp : -sp;

      cardsEl.innerHTML =
        '<div><span class="label">1ª sol. (do...while)</span><h3 class="num" style="font-size:1.5rem;color:' + (r1 === expected ? 'var(--ok)' : 'var(--risk)') + ';">' + r1 + '</h3><p>' + (r1 === expected ? '✓ Coincide' : '✕ Atteso ' + expected) + '</p></div>' +
        '<div><span class="label">2ª sol. (while)</span><h3 class="num" style="font-size:1.5rem;color:' + (r2 === expected ? 'var(--ok)' : 'var(--risk)') + ';">' + r2 + '</h3><p>' + (r2 === expected ? '✓ Coincide' : '✕ Atteso ' + expected) + '</p></div>' +
        '<div><span class="label">3ª sol. (controllo Y)</span><h3 class="num" style="font-size:1.25rem;color:' + (Y >= 0 ? 'var(--ok)' : 'var(--warn)') + ';">' + r3 + '</h3><p>' + (Y >= 0 ? '✓ Accetta Y ≥ 0' : 'Rifiuta Y &lt; 0') + '</p></div>' +
        '<div><span class="label">4ª sol. (tutto ℤ)</span><h3 class="num" style="font-size:1.5rem;color:var(--ok);">' + z + '</h3><p>✓ Corretta su tutto ℤ</p></div>';

      titleEl.textContent = 'W = ' + W + ', Y = ' + Y;
      sumEl.innerHTML =
        '<span>NS = |Y| = <strong>' + Math.abs(Y) + '</strong></span>' +
        '<span>CS = <strong>' + cs + '</strong></span>' +
        '<span>SP finale = <strong>' + sp + '</strong></span>' +
        '<span>Z = <strong>' + z + '</strong></span>';

      tbody.innerHTML = rows
        .map(function (r) {
          return '<tr><td>' + esc(r.lbl) + '</td><td class="num">' + r.sp + '</td><td class="num">' + r.ns + '</td><td class="num">' + r.cs + '</td><td class="num">—</td></tr>';
        })
        .join('') +
        '<tr class="trace-row-active"><td><code>' + (cs === 1 ? 'Z = SP' : 'Z = -SP') + '</code></td><td class="num">' + sp + '</td><td class="num">0</td><td class="num">' + cs + '</td><td class="num"><strong>' + z + '</strong></td></tr>';

      var loopActive = Math.abs(Y) > 0;
      svg.innerHTML =
        edge('M210 32 V46', 'is-hot', 'ah-accent') +
        edge('M210 76 V90', 'is-hot', 'ah-accent') +
        edge('M128 112 H88 V142', yPos ? 'is-ok' : 'is-dim', yPos ? 'ah-ok' : 'ah-main') +
        edge('M292 112 H332 V142', !yPos ? 'is-ok' : 'is-dim', !yPos ? 'ah-ok' : 'ah-main') +
        edge('M88 174 V194 H154', yPos ? 'is-ok' : 'is-dim', yPos ? 'ah-ok' : 'ah-main') +
        edge('M332 174 V194 H266', !yPos ? 'is-ok' : 'is-dim', !yPos ? 'ah-ok' : 'ah-main') +
        edge('M210 210 V228', 'is-hot', 'ah-accent') +
        // Loop body branch (V -> right -> body -> back to top of NS > 0?)
        edge('M292 252 H326', loopActive ? 'is-hot' : 'is-dim', loopActive ? 'ah-accent' : 'ah-main') +
        edge('M406 232 V216 H210 V228', loopActive ? 'is-hot flow-dash' : 'is-dim', loopActive ? 'ah-accent' : 'ah-main') +
        // Exit loop (F -> down to CS == 1?)
        edge('M210 274 V304', 'is-ok', 'ah-ok') +
        // Sign selection
        edge('M128 326 H88 V358', cs === 1 ? 'is-ok' : 'is-dim', cs === 1 ? 'ah-ok' : 'ah-main') +
        edge('M292 326 H332 V358', cs === -1 ? 'is-ok' : 'is-dim', cs === -1 ? 'ah-ok' : 'ah-main') +
        edge('M88 388 V424 H162', cs === 1 ? 'is-ok' : 'is-dim', cs === 1 ? 'ah-ok' : 'ah-main') +
        edge('M332 388 V424 H258', cs === -1 ? 'is-ok' : 'is-dim', cs === -1 ? 'ah-ok' : 'ah-main') +
        '<text class="mono-t halo ' + (yPos ? 'ok-t' : 'muted-t') + '" x="108" y="104" text-anchor="middle" font-size="10">V</text>' +
        '<text class="mono-t halo ' + (!yPos ? 'ok-t' : 'muted-t') + '" x="312" y="104" text-anchor="middle" font-size="10">F</text>' +
        '<text class="mono-t halo ' + (loopActive ? 'accent-t' : 'muted-t') + '" x="308" y="244" text-anchor="middle" font-size="10">V</text>' +
        '<text class="mono-t halo ok-t" x="196" y="292" text-anchor="middle" font-size="10">F</text>' +
        '<text class="mono-t halo ' + (cs === 1 ? 'ok-t' : 'muted-t') + '" x="108" y="318" text-anchor="middle" font-size="10">V</text>' +
        '<text class="mono-t halo ' + (cs === -1 ? 'ok-t' : 'muted-t') + '" x="312" y="318" text-anchor="middle" font-size="10">F</text>' +
        termBox(210, 17, 'Inizio', '') +
        ioBox(210, 61, 162, 30, 'Leggi(' + W + ', ' + Y + ')', 'key') +
        hex(210, 112, 82, 22, 'Y >= 0?', 'key') +
        opBox(88, 158, 136, 32, 'NS=Y; CS=1', yPos ? 'ok' : '') +
        opBox(332, 158, 140, 32, 'NS=-Y; CS=-1', !yPos ? 'ok' : '') +
        opBox(210, 195, 112, 28, 'SP = 0', '') +
        hex(210, 252, 82, 22, 'NS > 0? (×' + Math.abs(Y) + ')', loopActive ? 'key' : '') +
        opBox(406, 252, 156, 40, 'SP+=W; NS-=1', loopActive ? 'key' : '') +
        hex(210, 326, 82, 22, 'CS == 1?', 'key') +
        opBox(88, 373, 128, 30, 'Z = SP (' + sp + ')', cs === 1 ? 'ok' : '') +
        opBox(332, 373, 136, 30, 'Z = -SP (' + z + ')', cs === -1 ? 'ok' : '') +
        termBox(210, 424, 'Scrivi(' + z + ')', 'ok');
    }

    wInp.addEventListener('input', render);
    yInp.addEventListener('input', render);
    document.querySelectorAll('[data-all]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-all').split(',');
        wInp.value = p[0];
        yInp.value = p[1];
        render();
      });
    });
    render();
  }

  /* =========================================================
     Verifica rapida (core.js renderQuiz)
     ========================================================= */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Perché la prima soluzione (ciclo do...while) restituisce 5 invece di 0 per W = 5 e Y = 0?',
        opts: [
          'Perché SP viene inizializzata a 5.',
          'Perché il ciclo a condizione finale esegue un\'addizione prima di controllare NS > 0.',
          'Perché NS viene incrementata invece che decrementata.'
        ],
        answer: 1,
        why: 'Nel do...while il corpo gira almeno una volta: con SP=0 e NS=0 viene comunque eseguito SP = 0 + 5 = 5 prima della verifica.'
      },
      {
        q: 'Per quale dominio di Y la seconda soluzione (ciclo while) è corretta in generale?',
        opts: [
          'Solo per Y > 0.',
          'Per Y >= 0.',
          'Per tutti i numeri interi Y (positivi, nulli e negativi).'
        ],
        answer: 1,
        why: 'Il ciclo while salta il corpo quando Y = 0, ma per Y < 0 esce subito restituendo 0 anziché un prodotto negativo.'
      },
      {
        q: 'Che cosa indica il simbolo # nelle tabelle di tracing delle slide?',
        opts: [
          'Un valore pari a zero.',
          'Una variabile non ancora inizializzata.',
          'Un errore di sintassi.'
        ],
        answer: 1,
        why: 'All\'inizio dell\'algoritmo le variabili non contengono ancora un valore affidabile e vengono segnate con #.'
      },
      {
        q: 'Nella quarta soluzione, quando W = -5 e Y = -3, quali valori assumono NS, CS, SP finale e Z?',
        opts: [
          'NS = 3, CS = -1, SP = -15, Z = 15.',
          'NS = -3, CS = -1, SP = 15, Z = -15.',
          'NS = 3, CS = 1, SP = -15, Z = -15.'
        ],
        answer: 0,
        why: 'NS = |-3| = 3, CS = -1; sommando -5 per tre volte si ottiene SP = -15 e la negazione finale dà Z = -(-15) = 15.'
      },
      {
        q: 'Cosa significa la relazione invariante SP = k · W e NS = Y - k nella seconda soluzione?',
        opts: [
          'Che l\'algoritmo usa l\'operatore * dentro il ciclo.',
          'Che dopo k iterazioni spiega sia la correttezza del risultato sia la terminazione quando k = Y.',
          'Che funziona soltanto se W è positivo.'
        ],
        answer: 1,
        why: 'Quando k = Y si ha NS = 0 (terminazione) e SP = Y · W (correttezza). La moltiplicazione compare solo nella dimostrazione matematica.'
      }
    ]);
  }

  function init() {
    initSol1Tracer();
    initAllSolutions();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
