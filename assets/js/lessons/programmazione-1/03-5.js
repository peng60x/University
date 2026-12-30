/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.5 Le matrici: dichiarazione, indici, memoria e cicli annidati
 */
(function () {
  'use strict';

  /* Fig. 1 — Mappa 2D <-> memoria linearizzata (row-major) */
  function initMatrixMemory() {
    var m2d = document.getElementById('mat-2d');
    var m1d = document.getElementById('mat-1d');
    var out = document.getElementById('mat-out');
    if (!m2d || !m1d || !out) return;

    var DATASETS = {
      '3x3': {
        R: 3, C: 3,
        vals: [[-45, 6, 0], [72, 1543, -89], [0, 62, -3]]
      },
      '3x4': {
        R: 3, C: 4,
        vals: [[10, 20, 30, 40], [50, 60, 70, 80], [90, 100, 110, 120]]
      }
    };

    var curKey = '3x3';
    var selI = 1, selJ = 2;

    function render() {
      var ds = DATASETS[curKey];
      var R = ds.R, C = ds.C;
      if (selI >= R) selI = 0;
      if (selJ >= C) selJ = 0;

      m2d.style.gridTemplateColumns = 'repeat(' + C + ', minmax(74px, 1fr))';
      var html2d = '';
      var html1d = '';
      for (var i = 0; i < R; i++) {
        for (var j = 0; j < C; j++) {
          var k = i * C + j;
          var active = (i === selI && j === selJ);
          var v = ds.vals[i][j];
          html2d +=
            '<button type="button" class="mat-cell' + (active ? ' is-active' : '') + '" data-ij="' + i + ',' + j + '">' +
              '<span class="mc-coord">[' + i + '][' + j + ']</span>' +
              '<span class="mc-val">' + v + '</span>' +
            '</button>';
          html1d +=
            '<button type="button" class="lin-cell is-row' + i + (active ? ' is-active' : '') + '" data-ij="' + i + ',' + j + '">' +
              '<span class="lc-k">k=' + k + '</span>' +
              '<span class="lc-v">' + v + '</span>' +
            '</button>';
        }
      }
      m2d.innerHTML = html2d;
      m1d.innerHTML = html1d;

      document.querySelectorAll('[data-ij]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-ij').split(',');
          selI = parseInt(p[0], 10);
          selJ = parseInt(p[1], 10);
          render();
        });
      });

      var linK = selI * C + selJ;
      var addr = 1000 + linK * 4;
      var totalB = R * C * 4;
      out.textContent =
        'Elemento: m[' + selI + '][' + selJ + '] = ' + ds.vals[selI][selJ] + '\n' +
        'Posizione lineare: k = i × C + j = ' + selI + ' × ' + C + ' + ' + selJ + ' = ' + linK + '\n' +
        'Indirizzo ipotetico (int = 4B, base 1000): 1000 + ' + linK + ' × 4 = ' + addr +
        '  (totale matrice: ' + totalB + ' byte)';
    }

    document.querySelectorAll('[data-mf]').forEach(function (b) {
      b.addEventListener('click', function () {
        curKey = b.getAttribute('data-mf');
        document.querySelectorAll('[data-mf]').forEach(function (x) { x.classList.toggle('is-playing', x === b); });
        selI = curKey === '3x3' ? 1 : 2;
        selJ = curKey === '3x3' ? 2 : 1;
        render();
      });
    });
    render();
  }

  /* Fig. 2 — Simulatore scansione per righe vs per colonne su m[2][3] */
  function initScanSim() {
    var grid = document.getElementById('scan-grid');
    var out = document.getElementById('scan-out');
    var btnRow = document.getElementById('sc-row');
    var btnCol = document.getElementById('sc-col');
    var btnStep = document.getElementById('sc-step');
    var btnReset = document.getElementById('sc-reset');
    if (!grid || !out || !btnRow || !btnCol) return;

    var vals = [[10, 20, 30], [40, 50, 60]];
    var R = 2, C = 3;
    var mode = 'row';
    var step = 1; // 1..6

    function order() {
      var list = [];
      if (mode === 'row') {
        for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) list.push([i, j]);
      } else {
        for (var c = 0; c < C; c++) for (var r = 0; r < R; r++) list.push([r, c]);
      }
      return list;
    }

    function render() {
      btnRow.classList.toggle('is-playing', mode === 'row');
      btnCol.classList.toggle('is-playing', mode === 'col');
      var seq = order();
      var doneMap = {};
      for (var s = 0; s < step - 1; s++) doneMap[seq[s][0] + ',' + seq[s][1]] = true;
      var cur = seq[step - 1];

      grid.style.gridTemplateColumns = 'repeat(3, minmax(82px, 1fr))';
      var html = '';
      for (var i = 0; i < R; i++) {
        for (var j = 0; j < C; j++) {
          var key = i + ',' + j;
          var cls = 'mat-cell';
          if (cur[0] === i && cur[1] === j) cls += ' is-active';
          else if (doneMap[key]) cls += ' is-done';
          html +=
            '<div class="' + cls + '" style="cursor:default;">' +
              '<span class="mc-coord">m[' + i + '][' + j + ']</span>' +
              '<span class="mc-val">' + vals[i][j] + '</span>' +
            '</div>';
        }
      }
      grid.innerHTML = html;

      var lines = [];
      var lineBuf = [];
      for (var t = 0; t < step; t++) {
        var p = seq[t];
        lineBuf.push(vals[p[0]][p[1]]);
        var groupLen = mode === 'row' ? C : R;
        if ((t + 1) % groupLen === 0 || t === step - 1) {
          lines.push(lineBuf.join(' '));
          lineBuf = [];
        }
      }
      btnStep.disabled = step >= 6;
      out.textContent =
        'Passo ' + step + ' / 6 · visita m[' + cur[0] + '][' + cur[1] + '] = ' + vals[cur[0]][cur[1]] + '\n' +
        'Output:\n' + lines.join('\n');
    }

    btnRow.addEventListener('click', function () { mode = 'row'; step = 1; render(); });
    btnCol.addEventListener('click', function () { mode = 'col'; step = 1; render(); });
    btnStep.addEventListener('click', function () { if (step < 6) { step++; render(); } });
    btnReset.addEventListener('click', function () { step = 1; render(); });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'In una matrice int m[3][4]; (3 righe, 4 colonne), qual è la posizione lineare k di m[2][1] in memoria (row-major)?',
        opts: ['2 × 3 + 1 = 7', '2 × 4 + 1 = 9', '1 × 4 + 2 = 6'],
        answer: 1,
        why: 'Nella formula k = i × C + j si moltiplica sempre i per il numero di colonne C (4), mai per il numero di righe.'
      },
      {
        q: 'Con int m[3][4]; e sizeof(int) == 4, quanto vale sizeof(m[0])?',
        opts: ['4 byte', '16 byte', '48 byte'],
        answer: 1,
        why: 'm[0] è un\'intera riga di 4 interi: 4 × 4 = 16 byte (sizeof(m) vale 48 byte).'
      },
      {
        q: 'Come si accede correttamente all\'elemento di riga i e colonna j in C?',
        opts: ['m[i, j]', 'm[i][j]', 'm(i, j)'],
        answer: 1,
        why: 'm[i, j] in C utilizza l\'operatore virgola e non è un accesso bidimensionale.'
      },
      {
        q: 'In una matrice int m[RIGHE][COLONNE], è valida l\'istruzione a[i] = b[i]; per copiare una riga?',
        opts: ['Sì, perché copia solo una riga.', 'No: anche una singola riga è un array e va copiata elemento per elemento.', 'Solo se la matrice è quadrata.'],
        answer: 1,
        why: 'In C non è possibile assegnare direttamente né intere matrici né singole righe.'
      },
      {
        q: 'Qual è l\'esito di accedere a m[0][4] per int m[3][4]; ?',
        opts: ['Accede al primo elemento della riga 1 in modo sicuro.', 'Comportamento indefinito (colonna fuori dai limiti).', 'Restituisce sempre 0.'],
        answer: 1,
        why: 'Gli indici di colonna validi vanno da 0 a 3; C non controlla automaticamente i limiti.'
      },
      {
        q: 'Dove va collocata printf("\\n"); quando si stampa una matrice per righe?',
        opts: [
          'Dentro il ciclo interno (delle colonne).',
          'Fuori dal ciclo interno e dentro il ciclo esterno (delle righe).',
          'Prima di entrambi i cicli.'
        ],
        answer: 1,
        why: 'Occorre andare a capo dopo aver stampato tutti gli elementi di una riga completa.'
      }
    ]);
  }

  function init() {
    initMatrixMemory();
    initScanSim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
