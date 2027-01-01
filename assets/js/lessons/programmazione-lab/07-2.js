/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 07.2 Valori con almeno due occorrenze e carattere più frequente
 */
(function () {
  'use strict';

  var A2_PRESETS = {
    src: [
      [1, 4, 5, 4, 3],
      [2, 2, 4, 2, 2],
      [6, 4, 2, 3, 1],
      [2, 5, 1, 2, 8]
    ],
    ex23: [
      [4, 2, 4],
      [7, 2, 4]
    ],
    all7: [
      [7, 7],
      [7, 7]
    ]
  };

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ================= FIG. 1: almeno2.c ================= */
  function initA2() {
    var grid = document.getElementById('a2-grid');
    var penBtn = document.getElementById('a2-pen-btn');
    var curEl = document.getElementById('a2-cur');
    var curSub = document.getElementById('a2-cur-sub');
    var cntCard = document.getElementById('a2-cnt-card');
    var cntEl = document.getElementById('a2-cnt');
    var seqEl = document.getElementById('a2-seq');
    var globEl = document.getElementById('a2-glob');
    var orderEl = document.getElementById('a2-order');
    var note = document.getElementById('a2-note');
    if (!grid || !penBtn || !curEl || !curSub || !cntCard || !cntEl || !seqEl || !globEl || !orderEl || !note) return;

    var key = 'src';
    var selR = 1, selC = 2;
    var showAllPenult = false;

    function forwardCount(M, r, c) {
      var R = M.length, C = M[0].length, v = M[r][c], cont = 1;
      for (var k = c + 1; k < C; k++) if (M[r][k] === v) cont++;
      for (var y = r + 1; y < R; y++) for (var k2 = 0; k2 < C; k2++) if (M[y][k2] === v) cont++;
      return cont;
    }

    function render() {
      var M = A2_PRESETS[key];
      var R = M.length, C = M[0].length;
      if (selR >= R) selR = 0;
      if (selC >= C) selC = 0;

      document.querySelectorAll('button[data-a2]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-a2') === key);
      });
      penBtn.classList.toggle('is-active', showAllPenult);
      penBtn.setAttribute('aria-pressed', showAllPenult ? 'true' : 'false');
      penBtn.textContent = showAllPenult ? 'Nascondi penultime' : 'Mostra tutte le penultime';

      var penults = [];
      var penMap = {};
      for (var r0 = 0; r0 < R; r0++) {
        for (var c0 = 0; c0 < C; c0++) {
          if (forwardCount(M, r0, c0) === 2) {
            penults.push(M[r0][c0]);
            penMap[r0 + ',' + c0] = true;
          }
        }
      }

      var curVal = M[selR][selC];
      var curCont = forwardCount(M, selR, selC);
      var valSeq = [];
      for (var r1 = 0; r1 < R; r1++) {
        for (var c1 = 0; c1 < C; c1++) {
          if (M[r1][c1] === curVal) valSeq.push(forwardCount(M, r1, c1));
        }
      }

      var html = '<table class="a2-grid"><thead><tr><th></th>';
      for (var cc = 0; cc < C; cc++) html += '<th>c' + cc + '</th>';
      html += '</tr></thead><tbody>';

      var selPos = selR * C + selC;
      for (var i = 0; i < R; i++) {
        html += '<tr><th>r' + i + '</th>';
        for (var j = 0; j < C; j++) {
          var pos = i * C + j;
          var cls = 'a2-btn';
          if (showAllPenult) {
            if (penMap[i + ',' + j]) cls += ' is-penult';
            else cls += ' is-before';
          } else {
            if (i === selR && j === selC) cls += ' is-cur';
            else if (pos < selPos) cls += ' is-before';
            else if (M[i][j] === curVal) cls += ' is-match';
            else cls += ' is-after';
          }
          html += '<td><button type="button" class="' + cls + '" data-a2-ij="' + i + ',' + j + '">' + M[i][j] + '</button></td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table>';
      grid.innerHTML = html;

      grid.querySelectorAll('button[data-a2-ij]').forEach(function (b) {
        b.addEventListener('click', function () {
          showAllPenult = false;
          var p = b.getAttribute('data-a2-ij').split(',');
          selR = Number(p[0]); selC = Number(p[1]);
          render();
        });
      });

      curEl.textContent = 'm[' + selR + '][' + selC + '] = ' + curVal;
      curSub.textContent = showAllPenult ? 'Modalità panoramica penultime (cont == 2)' : 'Prima: tratteggiato · Dopo: bordo ambra';
      cntCard.className = curCont === 2 ? 'out-card is-ok' : (curCont > 2 ? 'out-card is-warn' : 'out-card');
      cntEl.className = curCont === 2 ? 'out-big ok-t' : (curCont > 2 ? 'out-big warn-t' : 'out-big');
      cntEl.textContent = curCont === 2 ? '2 (PENULTIMA → +1!)' : (curCont === 1 ? '1 (ultima o unico)' : (curCont + ' (non ancora penultima)'));
      seqEl.textContent = 'Valore ' + curVal + ': conteggi ' + valSeq.join(', ');
      globEl.textContent = penults.length + (penults.length === 1 ? ' valore' : ' valori');
      orderEl.textContent = penults.length ? ('Ordine stampa: ' + penults.join(', ')) : 'Nessun valore ripetuto';

      note.textContent = showAllPenult
        ? ('Evidenziate le esattamente ' + penults.length + ' celle penultime in cui cont == 2 fa incrementare globalcont.')
        : (curCont === 2
          ? ('A m[' + selR + '][' + selC + '] restano esattamente 2 occorrenze di ' + curVal + ' (inclusa questa): globalcont viene incrementato una sola volta!')
          : ('A m[' + selR + '][' + selC + '] il conteggio in avanti vale ' + curCont + ' (≠ 2): nessun incremento di globalcont qui.'));
    }

    document.querySelectorAll('button[data-a2]').forEach(function (b) {
      b.addEventListener('click', function () {
        key = b.getAttribute('data-a2');
        selR = key === 'src' ? 1 : 0;
        selC = key === 'src' ? 2 : 0;
        showAllPenult = false;
        render();
      });
    });
    penBtn.addEventListener('click', function () {
      showAllPenult = !showAllPenult;
      render();
    });
    render();
  }

  /* ================= FIG. 2: occorrenze.c ================= */
  function initOcc() {
    var input = document.getElementById('oc-in');
    var tieBtn = document.getElementById('oc-tie-btn');
    var srcEl = document.getElementById('oc-src');
    var dstEl = document.getElementById('oc-dst');
    var freqsEl = document.getElementById('oc-freqs');
    var note = document.getElementById('oc-note');
    if (!input || !tieBtn || !srcEl || !dstEl || !freqsEl || !note) return;

    var useGe = false;

    function render() {
      var rawChars = input.value.replace(/\s+/g, '').split('');
      var shortWarn = rawChars.length < 9;
      var truncWarn = rawChars.length > 9;
      var chars = rawChars.slice(0, 9);
      while (chars.length < 9) chars.push('?');

      tieBtn.classList.toggle('is-active', useGe);
      tieBtn.setAttribute('aria-pressed', useGe ? 'true' : 'false');
      tieBtn.textContent = useGe ? 'Parità: >= (ultimo)' : 'Parità: > (primo)';

      var normKey = input.value.replace(/\s+/g, '');
      document.querySelectorAll('button[data-oc]').forEach(function (b) {
        var tk = b.getAttribute('data-oc').split('|')[0];
        b.classList.toggle('is-active', tk === normKey);
      });

      var freqMap = {};
      var order = [];
      for (var i = 0; i < 9; i++) {
        var ch = chars[i];
        if (!Object.prototype.hasOwnProperty.call(freqMap, ch)) {
          freqMap[ch] = 0;
          order.push(ch);
        }
        freqMap[ch]++;
      }

      var maxConto = 0;
      var maxC = chars[0];
      for (var j = 0; j < 9; j++) {
        var c = chars[j];
        var cnt = freqMap[c];
        if (useGe ? (cnt >= maxConto) : (cnt > maxConto)) {
          maxConto = cnt;
          maxC = c;
        }
      }

      srcEl.innerHTML = chars.map(function (c) {
        return '<div class="oc-cell' + (c === maxC ? ' is-max' : '') + '">' + escHtml(c) + '</div>';
      }).join('');
      dstEl.innerHTML = chars.map(function (c) {
        return '<div class="oc-cell' + (c === maxC ? ' is-star' : '') + '">' + (c === maxC ? '*' : escHtml(c)) + '</div>';
      }).join('');

      var tied = order.filter(function (k) { return freqMap[k] === maxConto; });
      freqsEl.innerHTML = order.map(function (k) {
        return '<span class="chip' + (k === maxC ? ' ok' : '') + '">\'' + escHtml(k) + '\': ' + freqMap[k] + '</span>';
      }).join('');

      var padNote = shortWarn
        ? (' Attenzione: inseriti solo ' + rawChars.length + '/9 caratteri (celle mancanti riempite con \'?\').')
        : (truncWarn ? ' Nota: inseriti più di 9 caratteri (considerati solo i primi 9).' : '');
      note.textContent = (tied.length > 1
        ? ('Parità a frequenza ' + maxConto + ' tra [' + tied.join(', ') + ']: con ' + (useGe ? '>= si seleziona l\'ultima cella in ordine per righe (' : '> (occorrenze.c) resta il primo (') + '\'' + maxC + '\').')
        : ('MAX: \'' + maxC + '\' con frequenza ' + maxConto + '. La matrice originale non viene modificata: l\'asterisco compare solo in stampa.')) + padNote;
    }

    input.addEventListener('input', render);
    tieBtn.addEventListener('click', function () { useGe = !useGe; render(); });
    document.querySelectorAll('button[data-oc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-oc').split('|');
        var raw = parts[1] || parts[0];
        if (raw.length === 9 && raw.indexOf(' ') === -1) {
          input.value = raw.slice(0, 3) + ' ' + raw.slice(3, 6) + ' ' + raw.slice(6, 9);
        } else {
          input.value = raw;
        }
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
        q: 'In 4 2 4 / 7 2 4, qual è il risultato di almeno2.c?',
        opts: ['5 (numero di posizioni ripetute)', '2 (i valori distinti 4 e 2)', '3 (copie extra)'],
        answer: 1,
        why: 'almeno2.c conta ogni valore distinto con frequenza ≥ 2 una sola volta.'
      },
      {
        q: 'Perché almeno2.c controlla if (cont == 2) invece di if (cont >= 2)?',
        opts: [
          'Perché cerca solo valori con frequenza esatta 2.',
          'Perché cont conta in avanti: per un valore di frequenza f ≥ 2, il conteggio 2 compare esattamente una volta (alla penultima occorrenza).',
          'Per evitare overflow.'
        ],
        answer: 1,
        why: 'Con cont >= 2 un valore ripetuto 4 volte verrebbe contato 3 volte (cont = 4, 3, 2).'
      },
      {
        q: 'Perché cont parte da 1 in almeno2.c?',
        opts: [
          'Perché la cella corrente m[i][j] è già una occorrenza e i cicli successivi guardano solo dopo di essa.',
          'Perché in C i contatori partono da 1.',
          'Per includere la riga 0.'
        ],
        answer: 0,
        why: 'Diversamente, in occorrenze.c conto parte da 0 perché la scansione visita anche la cella del candidato.'
      },
      {
        q: 'Nel secondo blocco di ricerca di almeno2.c (righe y > i), da quale colonna parte k?',
        opts: ['k = j + 1', 'k = 0', 'k = j'],
        answer: 1,
        why: 'Nelle righe successive vanno visitate tutte le colonne, incluse quelle a sinistra di j.'
      },
      {
        q: 'Quanti confronti esegue almeno2.c su una matrice 4 × 5 (P = 20)?',
        opts: ['400', '190 (P(P - 1) / 2)', '20'],
        answer: 1,
        why: 'Ogni cella si confronta solo con le celle successive.'
      },
      {
        q: 'In occorrenze.c, se tre caratteri hanno tutti frequenza massima 3 (b, a, c), quale stampa con >?',
        opts: ['Tutti e tre', 'b (il primo incontrato in ordine per righe)', 'c (l’ultimo incontrato)'],
        answer: 1,
        why: 'Con conto > maxconto stretto, un pareggio non aggiorna maxc.'
      },
      {
        q: 'La stampa degli asterischi in occorrenze.c modifica la matrice matr[][] in memoria?',
        opts: [
          'Sì, sostituisce maxc con \'*\'.',
          'No, decide se stampare \'*\' o matr[i][j] solo durante printf.',
          'Solo sulla prima riga.'
        ],
        answer: 1,
        why: 'I dati originali restano invariati in memoria.'
      },
      {
        q: 'Perché occorrenze.c inizializza conto = 0 mentre almeno2.c usa cont = 1?',
        opts: [
          'Perché occorrenze.c scansiona tutta la matrice (inclusa la cella del candidato), almeno2.c solo in avanti.',
          'Perché occorrenze.c usa char invece di int.',
          'Nessuna ragione.'
        ],
        answer: 0,
        why: 'La zona di scansione determina il valore iniziale del contatore locale.'
      }
    ]);
  }

  function init() {
    initA2();
    initOcc();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
