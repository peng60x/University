/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.4 Coordinate della scacchiera, regina e re
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };
  var N = 8;

  /* ================= FIG. 1: SCACCHIERA INTERATTIVA ================= */
  function initChess() {
    var modeGroup = document.getElementById('cb-mode-btns');
    var inX1 = document.getElementById('cb-x1');
    var inY1 = document.getElementById('cb-y1');
    var inX2 = document.getElementById('cb-x2');
    var inY2 = document.getElementById('cb-y2');
    var svg = document.getElementById('cb-svg');
    var l1Card = document.getElementById('cb-l1-card'), l1V = document.getElementById('cb-l1-v'), l1Sub = document.getElementById('cb-l1-sub');
    var l2Card = document.getElementById('cb-l2-card'), l2V = document.getElementById('cb-l2-v'), l2Sub = document.getElementById('cb-l2-sub');
    var l3Card = document.getElementById('cb-l3-card'), l3V = document.getElementById('cb-l3-v'), l3Sub = document.getElementById('cb-l3-sub');
    var msgCard = document.getElementById('cb-msg-card'), msgEl = document.getElementById('cb-msg');
    var noteEl = document.getElementById('cb-note');
    if (!modeGroup || !inX1 || !inY1 || !inX2 || !inY2 || !svg || !l1Card || !l2Card || !l3Card || !msgEl || !noteEl) return;

    var activePiece = 'q';

    function drawBoard(x1, y1, x2, y2, valid, same, reachable) {
      var padL = 36, padT = 18, cell = 40;
      var qIn = x1 >= 1 && x1 <= N && y1 >= 1 && y1 <= N && Math.floor(x1) === x1 && Math.floor(y1) === y1;
      var kIn = x2 >= 1 && x2 <= N && y2 >= 1 && y2 <= N && Math.floor(x2) === x2 && Math.floor(y2) === y2;

      var parts = [];
      // Board border
      parts.push('<rect x="' + (padL - 1) + '" y="' + (padT - 1) + '" width="' + (cell * N + 2) + '" height="' + (cell * N + 2) + '" fill="none" stroke="var(--border-bright)" stroke-width="1.5"/>');

      for (var y = N; y >= 1; y--) {
        var ry = padT + (N - y) * cell;
        parts.push('<text class="mono-t dim-t" x="' + (padL - 12) + '" y="' + (ry + cell / 2 + 4) + '" text-anchor="middle" font-size="10">' + y + '</text>');
        for (var x = 1; x <= N; x++) {
          var rx = padL + (x - 1) * cell;
          var isLight = (x + y) % 2 === 1;
          var fill = isLight ? 'var(--bg)' : 'var(--surface-2)';

          // Highlight queen attack rays when queen is inside board
          if (qIn && !(x === x1 && y === y1)) {
            var adx = Math.abs(x - x1);
            var ady = Math.abs(y - y1);
            if (x === x1 || y === y1 || adx === ady) {
              fill = 'var(--accent-dim)';
            }
          }
          if (valid && same && x === x1 && y === y1) {
            fill = 'var(--risk-dim)';
          } else if (valid && reachable && x === x2 && y === y2) {
            fill = 'var(--ok-dim)';
          }

          parts.push('<rect class="sq" data-cx="' + x + '" data-cy="' + y + '" x="' + rx + '" y="' + ry + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" stroke="var(--border)" stroke-width="0.6"/>');
        }
      }

      // X axis labels
      for (var xi = 1; xi <= N; xi++) {
        var lx = padL + (xi - 1) * cell + cell / 2;
        parts.push('<text class="mono-t dim-t" x="' + lx + '" y="' + (padT + N * cell + 16) + '" text-anchor="middle" font-size="10">' + xi + '</text>');
      }
      parts.push('<text class="mono-t dim-t" x="' + (padL - 12) + '" y="12" text-anchor="middle" font-size="10" font-weight="700">y</text>');
      parts.push('<text class="mono-t dim-t" x="' + (padL + N * cell + 12) + '" y="' + (padT + N * cell + 16) + '" text-anchor="middle" font-size="10" font-weight="700">x</text>');

      function cxPx(x) { return padL + (x - 1) * cell + cell / 2; }
      function cyPx(y) { return padT + (N - y) * cell + cell / 2; }

      // Path line between Q and K if valid and distinct
      if (valid && !same) {
        var qx = cxPx(x1), qy = cyPx(y1);
        var kx = cxPx(x2), ky = cyPx(y2);
        var dist = Math.hypot(kx - qx, ky - qy);
        var ex = kx - ((kx - qx) / dist) * 16;
        var ey = ky - ((ky - qy) / dist) * 16;
        var lineColor = reachable ? 'url(#ah-ok)' : 'url(#ah-risk)';
        var stroke = reachable ? 'var(--ok)' : 'var(--risk)';
        var dash = reachable ? 'none' : '4 4';
        parts.push('<line x1="' + qx + '" y1="' + qy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="' + stroke + '" stroke-width="2.4" stroke-dasharray="' + dash + '" marker-end="' + lineColor + '"/>');
      }

      // Pieces (Q and K)
      if (valid && same && qIn) {
        var sx = cxPx(x1), sy = cyPx(y1);
        parts.push('<circle cx="' + sx + '" cy="' + sy + '" r="15" fill="var(--risk)" stroke="var(--bg)" stroke-width="2"/>');
        parts.push('<text class="mono-t" x="' + sx + '" y="' + (sy + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" style="fill: #fff;">Q=K</text>');
      } else {
        if (qIn) {
          var qpx = cxPx(x1), qpy = cyPx(y1);
          parts.push('<circle cx="' + qpx + '" cy="' + qpy + '" r="14" fill="var(--text)" stroke="var(--bg)" stroke-width="2"/>');
          parts.push('<text class="mono-t" x="' + qpx + '" y="' + (qpy + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" style="fill: var(--bg);">Q</text>');
        }
        if (kIn) {
          var kpx = cxPx(x2), kpy = cyPx(y2);
          var kFill = (valid && reachable) ? 'var(--ok)' : 'var(--accent)';
          parts.push('<circle cx="' + kpx + '" cy="' + kpy + '" r="14" fill="' + kFill + '" stroke="var(--bg)" stroke-width="2"/>');
          parts.push('<text class="mono-t" x="' + kpx + '" y="' + (kpy + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" style="fill: #fff;">K</text>');
        }
      }

      svg.innerHTML = parts.join('');
    }

    function render() {
      var x1 = Number(inX1.value), y1 = Number(inY1.value);
      var x2 = Number(inX2.value), y2 = Number(inY2.value);
      var isInt = inX1.value.trim() !== '' && inY1.value.trim() !== '' && inX2.value.trim() !== '' && inY2.value.trim() !== '' &&
        Math.floor(x1) === x1 && Math.floor(y1) === y1 && Math.floor(x2) === x2 && Math.floor(y2) === y2;

      if (!isInt) {
        noteEl.textContent = 'Inserisci 4 coordinate intere (x1, y1, x2, y2).';
        return;
      }

      var valid = x1 >= 1 && x1 <= N && y1 >= 1 && y1 <= N && x2 >= 1 && x2 <= N && y2 >= 1 && y2 <= N;
      if (!valid) {
        l1Card.className = 'out-card is-risk';
        l1V.className = 'out-big risk-t';
        l1V.textContent = 'Fuori scacchiera!';
        l1Sub.textContent = 'Q(' + x1 + ',' + y1 + '), K(' + x2 + ',' + y2 + ') — richiesto [1..8]';
        l2Card.className = 'out-card';
        l2V.className = 'out-big dim-t';
        l2V.textContent = '(non valutato)';
        l2Sub.textContent = 'saltato';
        l3Card.className = 'out-card';
        l3V.className = 'out-big dim-t';
        l3V.textContent = '(non valutato)';
        l3Sub.textContent = 'saltato';
        msgCard.className = 'out-card is-risk';
        msgEl.textContent = "Almeno una delle coordinate e' fuori dalla scacchiera";
        noteEl.textContent = 'Stop al livello 1: una o più coordinate escono da [1, 8] (ricorda: 0 non è valido!).';
        drawBoard(x1, y1, x2, y2, false, false, false);
        return;
      }

      l1Card.className = 'out-card is-ok';
      l1V.className = 'out-big ok-t';
      l1V.textContent = 'Valide';
      l1Sub.textContent = 'Q(' + x1 + ',' + y1 + '), K(' + x2 + ',' + y2 + ') ∈ [1, 8]';

      var same = (x1 === x2 && y1 === y2);
      if (same) {
        l2Card.className = 'out-card is-risk';
        l2V.className = 'out-big risk-t';
        l2V.textContent = 'Stessa casella!';
        l2Sub.textContent = 'x1 == x2 && y1 == y2 è vero';
        l3Card.className = 'out-card';
        l3V.className = 'out-big dim-t';
        l3V.textContent = '(non valutato)';
        l3Sub.textContent = 'saltato';
        msgCard.className = 'out-card is-risk';
        msgEl.textContent = 'I due pezzi sono nella stessa posizione';
        noteEl.textContent = 'Stop al livello 2: i due pezzi coincidono, quindi non si analizza nessun movimento.';
        drawBoard(x1, y1, x2, y2, true, true, false);
        return;
      }

      var dx = x2 - x1;
      var dy = y2 - y1;
      l2Card.className = 'out-card is-ok';
      l2V.className = 'out-big ok-t';
      l2V.textContent = 'Caselle diverse';
      l2Sub.textContent = 'dx = ' + dx + ', dy = ' + dy;

      var dir = '', branch = '', d = 0, reachable = true;
      if (dx === 0) {
        d = Math.abs(dy);
        dir = dy > 0 ? 'in alto' : 'in basso';
        branch = 'dx == 0 && dy ' + (dy > 0 ? '> 0' : '< 0');
      } else if (dy === 0) {
        d = Math.abs(dx);
        dir = dx > 0 ? 'a destra' : 'a sinistra';
        branch = 'dy == 0 && dx ' + (dx > 0 ? '> 0' : '< 0');
      } else if (dy === dx) {
        d = Math.abs(dx);
        dir = dx > 0 ? 'in alto a destra' : 'in basso a sinistra';
        branch = 'dy == dx && dx ' + (dx > 0 ? '> 0' : '< 0');
      } else if (dy === -dx) {
        d = Math.abs(dy);
        dir = dy > 0 ? 'in alto a sinistra' : 'in basso a destra';
        branch = 'dy == -dx && dy ' + (dy > 0 ? '> 0' : '< 0');
      } else {
        reachable = false;
      }

      if (reachable) {
        l3Card.className = 'out-card is-accent';
        l3V.className = 'out-big accent-t';
        l3V.textContent = dir.charAt(0).toUpperCase() + dir.slice(1) + ' · ' + d + (d === 1 ? ' casella' : ' caselle');
        l3Sub.textContent = 'ramo: ' + branch;
        msgCard.className = 'out-card is-ok';
        msgEl.textContent = 'La regina deve muoversi ' + d + ' posizioni ' + dir + ' per mangiare il re';
        noteEl.textContent = 'Spostamento valido dalla regina Q(' + x1 + ',' + y1 + ') al re K(' + x2 + ',' + y2 + '): dx=' + dx + ', dy=' + dy + ' → d=' + d + '.';
      } else {
        l3Card.className = 'out-card is-warn';
        l3V.className = 'out-big warn-t';
        l3V.textContent = 'Non raggiungibile';
        l3Sub.textContent = 'ramo else (|dx|=' + Math.abs(dx) + ' ≠ |dy|=' + Math.abs(dy) + ')';
        msgCard.className = 'out-card is-warn';
        msgEl.textContent = "La regina non puo' mangiare il re";
        noteEl.textContent = 'Nessuna delle condizioni di riga, colonna o diagonale è soddisfatta in una sola mossa.';
      }
      drawBoard(x1, y1, x2, y2, true, false, reachable);
    }

    svg.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.getAttribute) return;
      var cx = target.getAttribute('data-cx');
      var cy = target.getAttribute('data-cy');
      if (!cx || !cy) return;
      if (activePiece === 'q') {
        inX1.value = cx;
        inY1.value = cy;
      } else {
        inX2.value = cx;
        inY2.value = cy;
      }
      render();
    });

    UI.tabs(modeGroup, 'button[data-piece]', function (btn) {
      activePiece = btn.getAttribute('data-piece');
    });
    [inX1, inY1, inX2, inY2].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-cb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-cb').split(',');
        inX1.value = p[0];
        inY1.value = p[1];
        inX2.value = p[2];
        inY2.value = p[3];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: PENDENZA FLOAT vs INTERI ================= */
  function initSlope() {
    var inDx = document.getElementById('sl-dx');
    var inDy = document.getElementById('sl-dy');
    var truth = document.getElementById('sl-truth');
    var intCard = document.getElementById('sl-int-card'), intV = document.getElementById('sl-int-v'), intSub = document.getElementById('sl-int-sub');
    var fltCard = document.getElementById('sl-flt-card'), fltV = document.getElementById('sl-flt-v'), fltSub = document.getElementById('sl-flt-sub');
    var eqCard = document.getElementById('sl-eq-card'), eqV = document.getElementById('sl-eq-v'), eqSub = document.getElementById('sl-eq-sub');
    var noteEl = document.getElementById('sl-note');
    if (!inDx || !inDy || !truth || !intCard || !fltCard || !eqCard || !noteEl) return;

    function render() {
      var dx = parseInt(inDx.value, 10);
      var dy = parseInt(inDy.value, 10);
      if (isNaN(dx) || isNaN(dy)) return;

      var isDiag = dx !== 0 && (dy === dx || dy === -dx);
      if (dx === 0 && dy === 0) {
        truth.className = 'chip warn';
        truth.textContent = 'Stessa casella (0, 0)';
      } else if (dx === 0) {
        truth.className = 'chip';
        truth.textContent = 'Verticale (dx = 0)';
      } else if (isDiag) {
        truth.className = 'chip ok';
        truth.textContent = 'Realtà: DIAGONALE';
      } else {
        truth.className = 'chip risk';
        truth.textContent = 'Realtà: NON diagonale';
      }

      if (dx === 0) {
        intCard.className = 'out-card is-risk';
        intV.className = 'out-big risk-t';
        intV.textContent = 'DIV/0 (UB!)';
        intSub.textContent = 'impossibile dividere per dx = 0';
        fltCard.className = 'out-card is-risk';
        fltV.className = 'out-big risk-t';
        fltV.textContent = '±∞ / NaN (evitata da dx==0)';
        fltSub.textContent = 'serve filtro verticale prima';
        eqCard.className = 'out-card is-ok';
        eqV.className = 'out-big ok-t';
        eqV.textContent = 'Nessuna divisione';
        eqSub.textContent = 'sicuro anche senza guardie extra';
        noteEl.textContent = 'Quando dx == 0 non si può dividere; in regina.c il ramo verticale intercetta dx == 0 prima dei confronti diagonali.';
        return;
      }

      var intQ = Math.trunc(dy / dx);
      var intSaysDiag = (intQ === 1 || intQ === -1);
      var fltQ = dy / dx;
      var falsePos = intSaysDiag && !isDiag;

      intCard.className = falsePos ? 'out-card is-risk' : 'out-card is-ok';
      intV.className = falsePos ? 'out-big risk-t' : 'out-big ok-t';
      intV.textContent = dy + ' / ' + dx + ' = ' + intQ + (falsePos ? ' → FALSO POSITIVO!' : (intSaysDiag ? ' → Diag.' : ' → NON diag.'));
      intSub.textContent = falsePos ? 'tronca ' + fltQ.toFixed(2) + ' a ' + intQ + '!' : 'per caso coincide qui';

      fltCard.className = 'out-card is-ok';
      fltV.className = 'out-big ok-t';
      fltV.textContent = fltQ.toFixed(2) + (isDiag ? ' → Diag.' : ' → NON diag.');
      fltSub.textContent = 'richiede cast (float) e dx != 0';

      eqCard.className = 'out-card is-ok';
      eqV.className = 'out-big ok-t';
      eqV.textContent = dy + ' == ±' + Math.abs(dx) + (isDiag ? ' → Diag.' : ' → NON diag.');
      eqSub.textContent = 'nessuna divisione né cast';

      noteEl.textContent = falsePos
        ? 'Trappola catturata! Con (dx=' + dx + ', dy=' + dy + ') la divisione intera tronca ' + fltQ.toFixed(2) + ' a ' + intQ + ' e sbaglia classificazione.'
        : 'Con (dx=' + dx + ', dy=' + dy + ') sia il rapporto float sia il confronto intero danno la risposta esatta.';
    }

    [inDx, inDy].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-sl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-sl').split(',');
        inDx.value = p[0];
        inDy.value = p[1];
        render();
      });
    });
    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale condizione controlla correttamente che due pezzi NON occupino la stessa casella?',
        opts: [
          'x1 != x2 && y1 != y2',
          '!(x1 == x2 && y1 == y2) oppure x1 != x2 || y1 != y2',
          'x1 == x2 || y1 == y2'
        ],
        answer: 1,
        why: 'Per De Morgan, la negazione di (x1 == x2 && y1 == y2) è (x1 != x2 || y1 != y2): basta che almeno una coordinata differisca.'
      },
      {
        q: 'Con origine (1,1) in basso a sinistra, cosa indica x1 == x2 (con y1 != y2)?',
        opts: [
          'Stessa riga (movimento orizzontale).',
          'Stessa colonna (movimento verticale).',
          'Posizione diagonale.'
        ],
        answer: 1,
        why: 'Nel sorgente regina.c i commenti su riga e colonna sono invertiti: x1 == x2 identifica la stessa colonna.'
      },
      {
        q: 'Perché in regina.c si calcola dx = x2 - x1 e dy = y2 - y1 (e non x1 - x2)?',
        opts: [
          'Perché x1 - x2 causerebbe overflow.',
          'Perché il segno di (re − regina) indica direttamente in che direzione deve spostarsi la regina per raggiungere il re.',
          'Non cambia nulla nel segno delle direzioni.'
        ],
        answer: 1,
        why: 'Invertendo la sottrazione si invertirebbero alto/basso e destra/sinistra.'
      },
      {
        q: 'Quale condizione identifica tutte e quattro le direzioni diagonali (escluso dx = dy = 0)?',
        opts: [
          'dy == dx',
          'dy == dx || dy == -dx',
          'dx + dy == 1'
        ],
        answer: 1,
        why: 'Equivale a |dx| == |dy|: copre sia le diagonali con stesso segno sia quelle con segno opposto.'
      },
      {
        q: 'Perché scrivere dy / dx == 1 (senza cast a float) è un bug per regina (2,2) e re (4,5)?',
        opts: [
          'Perché dx vale 0.',
          'Perché dx = 2, dy = 3 e la divisione intera 3 / 2 tronca a 1, scambiandola per diagonale.',
          'Perché in C non si può dividere una variabile negativa.'
        ],
        answer: 1,
        why: 'Il confronto intero dy == dx || dy == -dx evita divisioni e troncamenti.'
      },
      {
        q: 'Quante caselle deve percorrere la regina da (2,2) a (5,5)?',
        opts: ['3 caselle (alto a destra)', '6 caselle (|dx| + |dy|)', '4.24 caselle'],
        answer: 0,
        why: 'In diagonale ogni passo cambia sia x sia y di 1: la distanza in mosse è |dx| = |dy| = 3.'
      },
      {
        q: 'Se dx = -3 e dy = 3, in quale direzione si muove la regina?',
        opts: [
          'Alto a destra',
          'Alto a sinistra',
          'Basso a destra'
        ],
        answer: 1,
        why: 'dx < 0 va a sinistra, dy > 0 va in alto: quindi alto a sinistra di 3 caselle.'
      },
      {
        q: 'Qual è la distanza massima in una singola mossa sulla scacchiera 8×8?',
        opts: ['8', '7', '14'],
        answer: 1,
        why: 'Per esempio da (1,1) a (8,8): dx = 7 e dy = 7, quindi al massimo 7 caselle.'
      }
    ]);
  }

  function init() {
    initChess();
    initSlope();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
