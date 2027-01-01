/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.6 Esercizi sulle matrici: identità, rotazione e simmetria
 */
(function () {
  'use strict';

  /* Fig. 1 — Verificatore matrice identità (3x3 / 8x8) */
  function initIdentityLab() {
    var grid = document.getElementById('id-grid');
    var out = document.getElementById('id-out');
    if (!grid || !out) return;

    var size = 3;
    var data = [];

    function makeIdentity(n) {
      var m = [];
      for (var i = 0; i < n; i++) {
        var r = [];
        for (var j = 0; j < n; j++) r.push(i === j ? 1 : 0);
        m.push(r);
      }
      return m;
    }

    function applyPreset(kind) {
      data = makeIdentity(size);
      if (kind === 'diag') data[1][1] = 2;
      else if (kind === 'off') data[1][0] = 3;
      else if (kind === 'zero') {
        for (var i = 0; i < size; i++) data[i][i] = 0;
      }
      render();
    }

    function render() {
      var badI = -1, badJ = -1;
      for (var i = 0; i < size && badI < 0; i++) {
        for (var j = 0; j < size; j++) {
          if ((i === j && data[i][j] !== 1) || (i !== j && data[i][j] !== 0)) {
            badI = i; badJ = j;
            break;
          }
        }
      }

      grid.style.gridTemplateColumns = 'repeat(' + size + ', auto)';
      var html = '';
      for (var r = 0; r < size; r++) {
        for (var c = 0; c < size; c++) {
          var cls = 'm-btn' + (size > 5 ? ' is-sm' : '');
          if (r === badI && c === badJ) cls += ' is-bad';
          else if (r === c && data[r][c] === 1) cls += ' is-ok';
          html += '<button type="button" class="' + cls + '" data-rc="' + r + ',' + c + '">' + data[r][c] + '</button>';
        }
      }
      grid.innerHTML = html;
      grid.querySelectorAll('[data-rc]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-rc').split(',');
          var rr = parseInt(p[0], 10), cc = parseInt(p[1], 10);
          data[rr][cc] = data[rr][cc] >= 2 ? 0 : data[rr][cc] + 1;
          render();
        });
      });

      if (badI < 0) {
        out.className = 'sim-out is-ok';
        out.textContent = 'Output: 1  (matrice identità ' + size + '×' + size + ' verificata su tutte le ' + (size * size) + ' celle)';
      } else {
        out.className = 'sim-out is-risk';
        out.textContent =
          'Output: 0  (non identità!)\n' +
          'Prima violazione: m[' + badI + '][' + badJ + '] = ' + data[badI][badJ] +
          ' (atteso: ' + (badI === badJ ? 1 : 0) + ') → break + stop ciclo esterno.';
      }
    }

    document.querySelectorAll('[data-id-sz]').forEach(function (b) {
      b.addEventListener('click', function () {
        size = parseInt(b.getAttribute('data-id-sz'), 10);
        document.querySelectorAll('[data-id-sz]').forEach(function (x) { x.classList.toggle('is-playing', x === b); });
        applyPreset('ok');
      });
    });
    document.querySelectorAll('[data-id-pre]').forEach(function (b) {
      b.addEventListener('click', function () { applyPreset(b.getAttribute('data-id-pre')); });
    });

    applyPreset('ok');
  }

  /* Fig. 2 — Rotazione 90° antioraria / trasposizione / oraria su 5x5 */
  function initRotationLab() {
    var aWrap = document.getElementById('rt-a');
    var bWrap = document.getElementById('rt-b');
    var out = document.getElementById('rt-out');
    var applyBtn = document.getElementById('rt-apply');
    var resetBtn = document.getElementById('rt-reset');
    if (!aWrap || !bWrap || !out) return;

    var N = 5;
    var mode = 'ccw';
    var selI = 0, selJ = 4;
    var A = [];

    function resetMatrix() {
      A = [];
      var k = 1;
      for (var i = 0; i < N; i++) {
        var row = [];
        for (var j = 0; j < N; j++) row.push(k++);
        A.push(row);
      }
    }

    function mapCoords(i, j) {
      if (mode === 'ccw') return [N - 1 - j, i];
      if (mode === 'cw') return [j, N - 1 - i];
      return [j, i];
    }

    function render() {
      var B = [];
      for (var r = 0; r < N; r++) B.push(new Array(N).fill(0));
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
          var dst = mapCoords(i, j);
          B[dst[0]][dst[1]] = A[i][j];
        }
      }
      var target = mapCoords(selI, selJ);

      aWrap.style.gridTemplateColumns = 'repeat(5, auto)';
      bWrap.style.gridTemplateColumns = 'repeat(5, auto)';
      var ha = '', hb = '';
      for (var r2 = 0; r2 < N; r2++) {
        for (var c2 = 0; c2 < N; c2++) {
          var clsA = 'm-btn' + (r2 === selI && c2 === selJ ? ' is-sel' : '');
          var clsB = 'm-btn' + (r2 === target[0] && c2 === target[1] ? ' is-ok' : '');
          ha += '<button type="button" class="' + clsA + '" data-ra="' + r2 + ',' + c2 + '">' + A[r2][c2] + '</button>';
          hb += '<div class="' + clsB + '" style="cursor:default;">' + B[r2][c2] + '</div>';
        }
      }
      aWrap.innerHTML = ha;
      bWrap.innerHTML = hb;

      aWrap.querySelectorAll('[data-ra]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-ra').split(',');
          selI = parseInt(p[0], 10);
          selJ = parseInt(p[1], 10);
          render();
        });
      });

      var formula = mode === 'ccw'
        ? 'b[DIM - 1 - j][i] = a[i][j]'
        : mode === 'cw'
          ? 'b[j][DIM - 1 - i] = a[i][j]'
          : 'b[j][i] = a[i][j]';
      out.textContent =
        'Regola: ' + formula + '\n' +
        'a[' + selI + '][' + selJ + '] (' + A[selI][selJ] + ')  →  b[' + target[0] + '][' + target[1] + ']';
    }

    document.querySelectorAll('[data-rt-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-rt-mode');
        document.querySelectorAll('[data-rt-mode]').forEach(function (x) { x.classList.toggle('is-playing', x === b); });
        render();
      });
    });

    applyBtn.addEventListener('click', function () {
      var next = [];
      for (var r = 0; r < N; r++) next.push(new Array(N).fill(0));
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
          var d = mapCoords(i, j);
          next[d[0]][d[1]] = A[i][j];
        }
      }
      A = next;
      render();
    });

    resetBtn.addEventListener('click', function () { resetMatrix(); render(); });
    resetMatrix();
    render();
  }

  /* Fig. 3 — Verificatore simmetria 5x5 */
  function initSymmetryLab() {
    var grid = document.getElementById('sym-grid');
    var out = document.getElementById('sym-out');
    var btnOk = document.getElementById('sym-ok');
    var btnBad = document.getElementById('sym-bad');
    if (!grid || !out) return;

    var base = [
      [4, 2, 7, 0, -1],
      [2, 9, 3, 5, 6],
      [7, 3, 8, 2, 4],
      [0, 5, 2, 1, 3],
      [-1, 6, 4, 3, 5]
    ];
    var M = [];
    var sel = [0, 4];

    function cloneBase() {
      M = base.map(function (r) { return r.slice(); });
    }

    function render() {
      var badPair = null;
      for (var i = 0; i < 4 && !badPair; i++) {
        for (var j = i + 1; j < 5; j++) {
          if (M[i][j] !== M[j][i]) {
            badPair = [i, j];
            break;
          }
        }
      }

      grid.style.gridTemplateColumns = 'repeat(5, auto)';
      var html = '';
      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 5; c++) {
          var cls = 'm-btn';
          if (r === c) cls += ' is-diag';
          else if (badPair && ((r === badPair[0] && c === badPair[1]) || (r === badPair[1] && c === badPair[0]))) {
            cls += ' is-bad';
          } else if ((r === sel[0] && c === sel[1]) || (r === sel[1] && c === sel[0])) {
            cls += ' is-ok';
          } else if (r < c) {
            cls += ' is-upper';
          }
          html += '<button type="button" class="' + cls + '" data-sc="' + r + ',' + c + '">' + M[r][c] + '</button>';
        }
      }
      grid.innerHTML = html;

      grid.querySelectorAll('[data-sc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-sc').split(',');
          var rr = parseInt(p[0], 10), cc = parseInt(p[1], 10);
          if (rr !== cc) sel = rr < cc ? [rr, cc] : [cc, rr];
          render();
        });
      });

      if (!badPair) {
        out.className = 'sim-out is-ok';
        out.textContent =
          'La matrice e\' simmetrica. (10 / 10 coppie i < j uguali)\n' +
          'Coppia evidenziata: m[' + sel[0] + '][' + sel[1] + '] = ' + M[sel[0]][sel[1]] +
          ' == m[' + sel[1] + '][' + sel[0] + '] = ' + M[sel[1]][sel[0]];
      } else {
        out.className = 'sim-out is-risk';
        out.textContent =
          'La matrice non e\' simmetrica!\n' +
          'Prima disuguaglianza: m[' + badPair[0] + '][' + badPair[1] + '] = ' + M[badPair[0]][badPair[1]] +
          ' ≠ m[' + badPair[1] + '][' + badPair[0] + '] = ' + M[badPair[1]][badPair[0]];
      }
    }

    btnOk.addEventListener('click', function () {
      btnOk.classList.add('is-playing');
      btnBad.classList.remove('is-playing');
      cloneBase();
      render();
    });
    btnBad.addEventListener('click', function () {
      btnBad.classList.add('is-playing');
      btnOk.classList.remove('is-playing');
      cloneBase();
      M[0][4] = 10;
      render();
    });

    cloneBase();
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la formula corretta per la rotazione di 90° in senso antiorario dalla matrice a alla matrice b?',
        opts: ['b[j][i] = a[i][j];', 'b[DIM - 1 - j][i] = a[i][j];', 'b[j][DIM - 1 - i] = a[i][j];'],
        answer: 1,
        why: 'Con i\' = DIM - 1 - j e j\' = i, la prima riga diventa la prima colonna letta dal basso verso l\'alto.'
      },
      {
        q: 'Quanti confronti al massimo servono per verificare se una matrice 5×5 è simmetrica?',
        opts: ['25', '10 (triangolo superiore i < j)', '5'],
        answer: 1,
        why: 'La formula è DIM × (DIM - 1) / 2 = 5 × 4 / 2 = 10; la diagonale non serve e ogni coppia va controllata una volta.'
      },
      {
        q: 'Nell\'esercizio 1 (matrice identità), perché non basta verificare break dentro al ciclo interno?',
        opts: [
          'Perché break interrompe solo il ciclo interno: serve anche identita == 1 nella condizione del ciclo esterno.',
          'Perché break non funziona con gli int.',
          'Perché occorre usare continue.'
        ],
        answer: 0,
        why: 'La condizione i < DIM && identita == 1 evita di proseguire inutilmente sulle righe successive.'
      },
      {
        q: 'In una matrice simmetrica, quale vincolo vale per gli elementi sulla diagonale principale?',
        opts: ['Devono valere tutti 1.', 'Devono valere tutti 0.', 'Nessuno: possono assumere qualsiasi valore.'],
        answer: 2,
        why: 'Ogni elemento m[i][i] è sempre uguale a se stesso: non va confusa la simmetria con la matrice identità.'
      },
      {
        q: 'Che cosa succede applicando 4 volte di fila la rotazione di 90° in senso antiorario?',
        opts: ['Si ottiene la trasposta.', 'Si torna esattamente alla matrice originale.', 'Si azzera la diagonale.'],
        answer: 1,
        why: 'Quattro rotazioni da 90° corrispondono a una rotazione completa di 360°.'
      },
      {
        q: 'In una matrice quadrata 8×8, quanti elementi si trovano fuori dalla diagonale principale?',
        opts: ['8', '56', '64'],
        answer: 1,
        why: 'Su 64 elementi totali, 8 sono sulla diagonale principale (i == j) e 64 - 8 = 56 fuori diagonale.'
      }
    ]);
  }

  function init() {
    initIdentityLab();
    initRotationLab();
    initSymmetryLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
