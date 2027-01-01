/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 07.1 Matrici: occorrenze, trasposta e vettore
 */
(function () {
  'use strict';

  var M1_DATA = [
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4]
  ];

  var M2_PDF = [
    [1, 3, 2, -1],
    [4, 1, 5, 5],
    [2, 1, 0, 7],
    [2, 4, 1, 5]
  ];
  var M2_SRC = [
    [1, 2, 3, 4, 4, 4],
    [5, 5, 6, 8, 9, 10],
    [11, 12, 13, 14, 15, 16],
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4]
  ];

  var M3_PDF = [
    [1, 4, 5, 2, 3, 6],
    [4, 5, 4, 1, 1, 1],
    [7, 3, 2, 3, 4, 5],
    [2, 2, 6, 6, 0, 1]
  ];
  var M3_SRC = [
    [1, 2, 3, 4, 5, 6],
    [7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24]
  ];

  /* ================= FIG. 1: OCCORRENZE M1.c ================= */
  function initM1() {
    var inX = document.getElementById('m1-x');
    var badge = document.getElementById('m1-badge');
    var grid = document.getElementById('m1-grid');
    var note = document.getElementById('m1-note');
    if (!inX || !badge || !grid || !note) return;

    function render() {
      var x = Number(inX.value);
      var valid = inX.value.trim() !== '' && isFinite(x) && Math.floor(x) === x;
      document.querySelectorAll('button[data-m1]').forEach(function (b) {
        b.classList.toggle('is-active', valid && Number(b.getAttribute('data-m1')) === x);
      });

      var count = 0;
      var html = '<table class="mx-grid"><thead><tr><th></th>';
      for (var c = 0; c < 6; c++) html += '<th>c' + c + '</th>';
      html += '<th>rig</th></tr></thead><tbody>';

      for (var i = 0; i < 5; i++) {
        var rCnt = 0;
        html += '<tr><th>r' + i + '</th>';
        for (var j = 0; j < 6; j++) {
          var v = M1_DATA[i][j];
          var hit = valid && v === x;
          if (hit) { count++; rCnt++; }
          html += '<td><button type="button" class="mx-btn' + (hit ? ' is-hit' : '') + '" data-m1-ij="' + i + ',' + j + '">' + v + '</button></td>';
        }
        html += '<th style="color:' + (rCnt > 0 ? 'var(--ok)' : 'var(--text-dim)') + ';">' + rCnt + '</th></tr>';
      }
      html += '</tbody></table>';
      grid.innerHTML = html;

      grid.querySelectorAll('button[data-m1-ij]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-m1-ij').split(',');
          var r = Number(p[0]), col = Number(p[1]);
          note.textContent = 'Cella M[' + r + '][' + col + '] = ' + M1_DATA[r][col] + ' · offset row-major = ' + r + ' × 6 + ' + col + ' = ' + (r * 6 + col) + '.';
        });
      });

      badge.className = count > 0 ? 'chip ok' : 'chip';
      badge.textContent = valid ? ('count = ' + count + ' su 30 celle') : 'Inserisci un intero';
    }

    inX.addEventListener('input', render);
    document.querySelectorAll('button[data-m1]').forEach(function (b) {
      b.addEventListener('click', function () {
        inX.value = b.getAttribute('data-m1');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: TRASPOSTA M2.c ================= */
  function initM2() {
    var srcEl = document.getElementById('m2-src');
    var dstEl = document.getElementById('m2-dst');
    var note = document.getElementById('m2-note');
    if (!srcEl || !dstEl || !note) return;

    var mode = 'pdf';
    var selR = 0, selC = 3;

    function render() {
      var M = mode === 'pdf' ? M2_PDF : M2_SRC;
      var n = M.length;
      if (selR >= n) selR = 0;
      if (selC >= n) selC = 0;

      document.querySelectorAll('button[data-m2]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-m2') === mode);
      });

      var hSrc = '<table class="mx-grid"><thead><tr><th></th>';
      var hDst = '<table class="mx-grid"><thead><tr><th></th>';
      for (var c = 0; c < n; c++) { hSrc += '<th>c' + c + '</th>'; hDst += '<th>c' + c + '</th>'; }
      hSrc += '</tr></thead><tbody>';
      hDst += '</tr></thead><tbody>';

      for (var i = 0; i < n; i++) {
        hSrc += '<tr><th>r' + i + '</th>';
        hDst += '<tr><th>r' + i + '</th>';
        for (var j = 0; j < n; j++) {
          var sCls = 'mx-btn' + (i === j ? ' is-diag' : '') + (i === selR && j === selC ? ' is-src' : '');
          hSrc += '<td><button type="button" class="' + sCls + '" data-m2-ij="' + i + ',' + j + '">' + M[i][j] + '</button></td>';
          var dCls = 'mx-btn' + (i === j ? ' is-diag' : '') + (i === selC && j === selR ? ' is-dst' : '');
          hDst += '<td><button type="button" class="' + dCls + '" data-m2-dst="' + i + ',' + j + '">' + M[j][i] + '</button></td>';
        }
        hSrc += '</tr>';
        hDst += '</tr>';
      }
      hSrc += '</tbody></table>';
      hDst += '</tbody></table>';
      srcEl.innerHTML = hSrc;
      dstEl.innerHTML = hDst;

      srcEl.querySelectorAll('button[data-m2-ij]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-m2-ij').split(',');
          selR = Number(p[0]); selC = Number(p[1]);
          render();
        });
      });
      dstEl.querySelectorAll('button[data-m2-dst]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-m2-dst').split(',');
          selC = Number(p[0]); selR = Number(p[1]);
          render();
        });
      });

      note.textContent = selR === selC
        ? ('Diagonale principale: M[' + selR + '][' + selC + '] = ' + M[selR][selC] + ' resta in T[' + selC + '][' + selR + '].')
        : ('Scambio indici: M[' + selR + '][' + selC + '] = ' + M[selR][selC] + ' → T[' + selC + '][' + selR + '] = ' + M[selR][selC] + '.');
    }

    document.querySelectorAll('button[data-m2]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-m2');
        selR = 0; selC = mode === 'pdf' ? 3 : 5;
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: CONVERSIONE 4x6 -> V[24] ================= */
  function initM3() {
    var srcEl = document.getElementById('m3-src');
    var dstEl = document.getElementById('m3-dst');
    var note = document.getElementById('m3-note');
    if (!srcEl || !dstEl || !note) return;

    var mode = 'pdf';
    var selK = 15; // M[2][3]

    function render() {
      var M = mode === 'pdf' ? M3_PDF : M3_SRC;
      var selR = Math.floor(selK / 6), selC = selK % 6;

      document.querySelectorAll('button[data-m3]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-m3') === mode);
      });

      var hSrc = '<table class="mx-grid"><thead><tr><th></th>';
      for (var c = 0; c < 6; c++) hSrc += '<th>c' + c + '</th>';
      hSrc += '</tr></thead><tbody>';

      var hDst = '';
      for (var i = 0; i < 4; i++) {
        hSrc += '<tr><th>r' + i + '</th>';
        for (var j = 0; j < 6; j++) {
          var k = i * 6 + j;
          var cls = 'mx-btn is-r' + i + (k === selK ? ' is-dst' : '');
          hSrc += '<td><button type="button" class="' + cls + '" data-m3-k="' + k + '">' + M[i][j] + '</button></td>';
          hDst += '<button type="button" class="mx-vcell is-r' + i + (k === selK ? ' is-dst' : '') + '" data-m3-k="' + k + '">' +
            '<span class="vi">[' + k + ']</span><span class="vv">' + M[i][j] + '</span></button>';
        }
        hSrc += '</tr>';
      }
      hSrc += '</tbody></table>';
      srcEl.innerHTML = hSrc;
      dstEl.innerHTML = hDst;

      [srcEl, dstEl].forEach(function (wrap) {
        wrap.querySelectorAll('button[data-m3-k]').forEach(function (b) {
          b.addEventListener('click', function () {
            selK = Number(b.getAttribute('data-m3-k'));
            render();
          });
        });
      });

      note.textContent = 'M[' + selR + '][' + selC + '] = ' + M[selR][selC] + ' → V[' + selK + '] (formula diretta: k = ' + selR + ' × 6 + ' + selC + ' = ' + selK + ').';
    }

    document.querySelectorAll('button[data-m3]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-m3');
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
        q: 'In int M[3][4], quali sono gli indici validi di riga e colonna?',
        opts: ['Righe 1..3, colonne 1..4', 'Righe 0..2, colonne 0..3', 'Righe 0..3, colonne 0..4'],
        answer: 1,
        why: 'In C gli indici partono sempre da 0 e arrivano alla dimensione meno 1.'
      },
      {
        q: 'Come sono disposti in memoria gli elementi di int M[D1][D2]?',
        opts: ['Per colonne (column-major)', 'Per righe (row-major): offset i * D2 + j', 'In ordine casuale'],
        answer: 1,
        why: 'Ogni riga è un array contiguo di D2 interi seguito dalla riga successiva.'
      },
      {
        q: 'Cosa accade in M1.c se azzeriamo count = 0 all’inizio di ogni riga?',
        opts: [
          'Si ottiene il totale corretto.',
          'Al termine count conterrebbe solo le occorrenze dell’ultima riga.',
          'Il programma non compila.'
        ],
        answer: 1,
        why: 'Il contatore riguarda l’intera matrice e va inizializzato una sola volta prima dei due cicli.'
      },
      {
        q: 'Quale assegnazione calcola correttamente la trasposta in M2.c?',
        opts: ['T[i][j] = M[i][j];', 'T[j][i] = M[i][j];', 'M[j][i] = M[i][j];'],
        answer: 1,
        why: 'Si scambiano gli indici scrivendo in una seconda matrice per non sovrascrivere dati ancora da leggere.'
      },
      {
        q: 'Quali elementi restano nella stessa posizione trasponendo una matrice quadrata?',
        opts: ['La prima riga', 'La diagonale principale (i == j)', 'Nessun elemento'],
        answer: 1,
        why: 'Scambiando due indici uguali la posizione rimane invariata.'
      },
      {
        q: 'Che dimensione deve avere il vettore risultato per linearizzare M[4][6]?',
        opts: ['4 + 6 = 10', '4 * 6 = 24', '6'],
        answer: 1,
        why: 'Una matrice D1 × D2 contiene D1 * D2 elementi complessivi.'
      },
      {
        q: 'In M3.c, in quale posizione del vettore V[] finisce M[2][3]?',
        opts: ['V[5]', 'V[15] (2 * 6 + 3)', 'V[14] (3 * 4 + 2)'],
        answer: 1,
        why: 'Prima della riga 2 ci sono 2 × 6 = 12 elementi, più l’indice di colonna 3 = 15.'
      },
      {
        q: 'Quale avviso segnala il compilatore sul sorgente originale M3.c?',
        opts: [
          'Overflow intero.',
          'Indentazione fuorviante (-Wmisleading-indentation) per il return dopo il for senza graffe.',
          'Variabile M non dichiarata.'
        ],
        answer: 1,
        why: 'Aggiungere sempre parentesi graffe esplicite attorno al corpo dei cicli.'
      }
    ]);
  }

  function init() {
    initM1();
    initM2();
    initM3();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
