/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 07.4 Estremi direzionali e navigazione diagonale a zig-zag
 */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var DX_MATS = {
    src: [
      [1, 4, 5, 4, 3],
      [2, 2, 4, 2, 2],
      [6, 4, 2, 3, 1],
      [1, 5, 1, 2, 8]
    ],
    cross: [
      [5, 5, 5],
      [5, 1, 5],
      [5, 5, 5]
    ]
  };

  var ZZ_MAT6 = [
    [1, 2, 3, 4, 4, 5],
    [5, 5, 6, 8, 5, 1],
    [1, 2, 3, 5, 4, 4],
    [1, 2, 5, 4, 4, 4],
    [1, 5, 3, 4, 7, 4],
    [5, 2, 3, 4, 4, 2]
  ];
  var ZZ_MAT3 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    }
    if (text !== undefined) el.textContent = String(text);
    return el;
  }

  /* ================= FIG. 1: ESTREMI DIREZIONALI ================= */
  function initDirExtrema() {
    var grid = document.getElementById('dx-grid');
    var cellsEl = document.getElementById('dx-cells');
    var dirsEl = document.getElementById('dx-dirs');
    var selEl = document.getElementById('dx-sel');
    var selSub = document.getElementById('dx-sel-sub');
    var note = document.getElementById('dx-note');
    if (!grid || !cellsEl || !dirsEl || !selEl || !selSub || !note) return;

    var mode = 'min';
    var matKey = 'src';
    var selR = 2, selC = 3;

    function cmp(a, b) {
      return mode === 'min' ? (a < b) : (a > b);
    }

    function render() {
      var M = DX_MATS[matKey];
      var R = M.length, C = M[0].length;
      if (selR >= R) selR = Math.floor(R / 2);
      if (selC >= C) selC = Math.floor(C / 2);

      document.querySelectorAll('button[data-dx-mode]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-dx-mode') === mode);
      });
      document.querySelectorAll('button[data-dx-mat]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-dx-mat') === matKey);
      });

      var cntC = 0, cntD = 0;
      var html = '<table class="dir-grid"><thead><tr><th></th>';
      for (var c = 0; c < C; c++) html += '<th>c' + c + '</th>';
      html += '</tr></thead><tbody>';

      for (var i = 0; i < R; i++) {
        html += '<tr><th>r' + i + '</th>';
        for (var j = 0; j < C; j++) {
          var canH = j > 0 && j < C - 1;
          var canV = i > 0 && i < R - 1;
          var tag = (canH && canV) ? 'HV' : (canH ? 'H' : (canV ? 'V' : 'A'));
          var isH = canH && cmp(M[i][j], M[i][j - 1]) && cmp(M[i][j], M[i][j + 1]);
          var isV = canV && cmp(M[i][j], M[i - 1][j]) && cmp(M[i][j], M[i + 1][j]);
          if (isH || isV) cntC++;
          if (isH) cntD++;
          if (isV) cntD++;

          var cls = 'dir-btn';
          if (isH && isV) cls += ' is-both';
          else if (isH) cls += ' is-h';
          else if (isV) cls += ' is-v';
          if (i === selR && j === selC) cls += ' is-sel';

          html += '<td><button type="button" class="' + cls + '" data-dx-ij="' + i + ',' + j + '">' +
            '<span class="dv">' + M[i][j] + '</span>' +
            '<span class="dt">' + tag + (isH || isV ? '·' + (isH && isV ? 'HV' : (isH ? 'H' : 'V')) : '') + '</span>' +
            '</button></td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table>';
      grid.innerHTML = html;

      grid.querySelectorAll('button[data-dx-ij]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-dx-ij').split(',');
          selR = Number(p[0]); selC = Number(p[1]);
          render();
        });
      });

      var sv = M[selR][selC];
      var sCanH = selC > 0 && selC < C - 1;
      var sCanV = selR > 0 && selR < R - 1;
      var sTag = (sCanH && sCanV) ? 'HV' : (sCanH ? 'H' : (sCanV ? 'V' : 'A'));
      var hTxt = sCanH ? (M[selR][selC - 1] + ', ' + sv + ', ' + M[selR][selC + 1]) : '—';
      var vTxt = sCanV ? (M[selR - 1][selC] + ', ' + sv + ', ' + M[selR + 1][selC]) : '—';

      cellsEl.textContent = cntC + (cntC === 1 ? ' cella' : ' celle');
      dirsEl.textContent = cntD + (cntD === 1 ? ' direzione' : ' direzioni');
      selEl.textContent = 'M[' + selR + '][' + selC + '] = ' + sv + ' (' + sTag + ')';
      selSub.textContent = 'Orizz: ' + hTxt + ' · Vert: ' + vTxt;

      note.textContent = cntD > cntC
        ? ('Attenzione: countDirezioni (' + cntD + ') supera countCelle (' + cntC + ') perché ' + (cntD - cntC) + ' cella/e soddisfano sia H sia V (ambra)!')
        : ('Modalità ' + (mode === 'min' ? 'minimi (PDF)' : 'massimi (M4.c)') + ': trovate ' + cntC + ' celle distinte e ' + cntD + ' rilevazioni direzionali.');
    }

    document.querySelectorAll('button[data-dx-mode]').forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-dx-mode'); render(); });
    });
    document.querySelectorAll('button[data-dx-mat]').forEach(function (b) {
      b.addEventListener('click', function () {
        matKey = b.getAttribute('data-dx-mat');
        selR = matKey === 'src' ? 2 : 1;
        selC = matKey === 'src' ? 3 : 1;
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: ZIG-ZAG ANIMATOR ================= */
  function initZigZag() {
    var svg = document.getElementById('zz-svg');
    var prevBtn = document.getElementById('zz-prev');
    var nextBtn = document.getElementById('zz-next');
    var playBtn = document.getElementById('zz-play');
    var endBtn = document.getElementById('zz-end');
    var stepEl = document.getElementById('zz-step');
    var ruleEl = document.getElementById('zz-rule');
    var vecEl = document.getElementById('zz-vec');
    if (!svg || !prevBtn || !nextBtn || !playBtn || !endBtn || !stepEl || !ruleEl || !vecEl) return;

    var N = 6;
    var step = 35;
    var timer = null;

    function computePath(n) {
      var M = n === 6 ? ZZ_MAT6 : ZZ_MAT3;
      var path = [];
      var i = 0, j = 0;
      for (var k = 0; k < n * n; k++) {
        var rule = '';
        var isEven = (i + j) % 2 === 0;
        if (k === n * n - 1) {
          rule = 'ultima cella → stop!';
        } else if (isEven) {
          rule = (j === n - 1) ? 'pari, bordo destro → i++' : (i === 0 ? 'pari, bordo sup. → j++' : 'pari → alto-destra ↗');
        } else {
          rule = (i === n - 1) ? 'dispari, bordo inf. → j++' : (j === 0 ? 'dispari, bordo sx → i++' : 'dispari → basso-sinistra ↙');
        }
        path.push({ i: i, j: j, val: M[i][j], s: i + j, even: isEven, rule: rule });
        if (k === n * n - 1) break;
        if (isEven) {
          if (j === n - 1) i++;
          else if (i === 0) j++;
          else { i--; j++; }
        } else {
          if (i === n - 1) j++;
          else if (j === 0) i++;
          else { i++; j--; }
        }
      }
      return path;
    }

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.textContent = 'Play';
      playBtn.classList.remove('is-active');
    }

    function render() {
      var path = computePath(N);
      var maxK = path.length - 1;
      if (step > maxK) step = maxK;
      if (step < 0) step = 0;

      document.querySelectorAll('button[data-zz-n]').forEach(function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-zz-n')) === N);
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      var size = 320, pad = 16;
      var cell = (size - 2 * pad) / N;

      // Posizione di visita per ogni cella
      var visited = {};
      for (var v = 0; v <= step; v++) visited[path[v].i + ',' + path[v].j] = v + 1;

      var M = N === 6 ? ZZ_MAT6 : ZZ_MAT3;
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          var x = pad + c * cell;
          var y = pad + r * cell;
          var ord = visited[r + ',' + c];
          var isCur = path[step].i === r && path[step].j === c;
          var isEven = (r + c) % 2 === 0;
          var fill = isCur ? 'var(--ok-dim)' : (ord ? (isEven ? 'var(--accent-dim)' : 'var(--surface-2)') : 'var(--bg)');
          var stroke = isCur ? 'var(--ok)' : (ord ? 'var(--accent)' : 'var(--border)');
          svg.appendChild(svgEl('rect', {
            x: (x + 2).toFixed(1), y: (y + 2).toFixed(1),
            width: (cell - 4).toFixed(1), height: (cell - 4).toFixed(1),
            rx: 5, fill: fill, stroke: stroke, 'stroke-width': isCur ? 2 : 1
          }));
        }
      }

      // Linea percorso
      if (step > 0) {
        var pts = [];
        for (var p = 0; p <= step; p++) {
          var px = pad + (path[p].j + 0.5) * cell;
          var py = pad + (path[p].i + 0.5) * cell;
          pts.push(px.toFixed(1) + ',' + py.toFixed(1));
        }
        svg.appendChild(svgEl('polyline', {
          points: pts.join(' '), fill: 'none', stroke: 'var(--accent)',
          'stroke-width': 2, 'stroke-opacity': 0.55, 'stroke-linejoin': 'round'
        }));
      }

      // Etichette sopra la linea
      for (var r2 = 0; r2 < N; r2++) {
        for (var c2 = 0; c2 < N; c2++) {
          var x2 = pad + c2 * cell;
          var y2 = pad + r2 * cell;
          var ord2 = visited[r2 + ',' + c2];
          var isCur2 = path[step].i === r2 && path[step].j === c2;
          if (ord2) {
            var oLbl = svgEl('text', {
              x: (x2 + 6).toFixed(1), y: (y2 + 13).toFixed(1), 'font-size': N === 6 ? 8.5 : 10
            }, String(ord2));
            oLbl.setAttribute('class', isCur2 ? 'ok-t' : 'accent-t');
            svg.appendChild(oLbl);
          }
          var vLbl = svgEl('text', {
            x: (x2 + cell / 2).toFixed(1), y: (y2 + cell / 2 + (N === 6 ? 6 : 8)).toFixed(1),
            'text-anchor': 'middle', 'font-size': N === 6 ? 13 : 18, 'font-weight': '700'
          }, String(M[r2][c2]));
          vLbl.setAttribute('class', isCur2 ? 'ok-t' : (ord2 ? 'mono-t' : 'dim-t'));
          svg.appendChild(vLbl);
        }
      }

      var cur = path[step];
      stepEl.textContent = 'k = ' + step + ' / ' + maxK + ' · M[' + cur.i + '][' + cur.j + '] = ' + cur.val;
      ruleEl.textContent = 's = ' + cur.s + ' (' + (cur.even ? 'pari' : 'dispari') + ') · ' + cur.rule;
      vecEl.textContent = path.slice(0, step + 1).map(function (it) { return it.val; }).join('  ');

      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= maxK;
    }

    document.querySelectorAll('button[data-zz-n]').forEach(function (b) {
      b.addEventListener('click', function () {
        stopPlay();
        N = Number(b.getAttribute('data-zz-n'));
        step = N * N - 1;
        render();
      });
    });
    prevBtn.addEventListener('click', function () { stopPlay(); if (step > 0) step--; render(); });
    nextBtn.addEventListener('click', function () { stopPlay(); if (step < N * N - 1) step++; render(); });
    endBtn.addEventListener('click', function () { stopPlay(); step = N * N - 1; render(); });
    playBtn.addEventListener('click', function () {
      if (timer) { stopPlay(); return; }
      if (step >= N * N - 1) step = 0;
      playBtn.textContent = 'Pausa';
      playBtn.classList.add('is-active');
      render();
      timer = setInterval(function () {
        if (step < N * N - 1) {
          step++;
          render();
        } else {
          stopPlay();
        }
      }, 280);
    });

    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la discrepanza principale tra il PDF e il sorgente M4.c?',
        opts: [
          'Il PDF chiede minimi direzionali; M4.c calcola massimi direzionali (e conta le direzioni).',
          'M4.c usa una matrice 3×3 invece di 4×5.',
          'Il PDF chiede la trasposta.'
        ],
        answer: 0,
        why: 'Invertendo i confronti si passa dai massimi ai minimi.'
      },
      {
        q: 'Quale formula esprime correttamente l’adiacenza ortogonale in una matrice?',
        opts: [
          '|i - p| == 1 || |j - q| == 1',
          '|i - p| + |j - q| == 1',
          '|i - p| == |j - q|'
        ],
        answer: 1,
        why: 'La formula con OR del PDF include celle distantissime che differiscono di 1 su un solo indice.'
      },
      {
        q: 'Perché in j > 0 && j < C - 1 && M[i][j] < M[i][j - 1] l’ordine è fondamentale?',
        opts: [
          'Per il cortocircuito di &&: se j == 0 il lato destro non viene valutato, evitando M[i][-1].',
          'Solo per leggibilità estetica.',
          'Perché && valuta da destra verso sinistra.'
        ],
        answer: 0,
        why: 'Invertire i controlli accederebbe fuori dai limiti prima della guardia.'
      },
      {
        q: 'Su M4.c, perché countDirezioni (6) è diverso da countCelle (5) in modalità massimi?',
        opts: [
          'Perché gli angoli vengono contati.',
          'Perché M[2][3] = 3 è massimo sia orizzontale (2<3>1) sia verticale (2<3>2).',
          'Per un bug di overflow.'
        ],
        answer: 1,
        why: 'orizz || vert conta la cella una volta; due if separati contano entrambe le direzioni.'
      },
      {
        q: 'Quante diagonali secondarie parallele ha una matrice quadrata N × N?',
        opts: ['N', '2N - 1 (es. 11 per N = 6)', 'N²'],
        answer: 1,
        why: 'La somma s = i + j varia da 0 fino a 2(N - 1).'
      },
      {
        q: 'In navigazione.c, che direzione segue una diagonale con somma i + j pari?',
        opts: ['Alto-destra (i--, j++)', 'Basso-sinistra (i++, j--)', 'Orizzontale sinistra-destra'],
        answer: 0,
        why: 'Somma dispari scende invece verso basso-sinistra (i++, j--).'
      },
      {
        q: 'Nel ramo pari dello zig-zag, perché va controllato prima j == N - 1 e poi i == 0?',
        opts: [
          'Per gestire correttamente l’angolo in alto a destra (0, N-1), dove bisogna scendere (i++) e non uscire a destra.',
          'Non fa differenza.',
          'Per evitare di leggere M[0][0].'
        ],
        answer: 0,
        why: 'In (0, N-1) entrambe le condizioni sono vere: la priorità evita l’indice fuori limite N.'
      },
      {
        q: 'Qual è la complessità temporale della navigazione a zig-zag (sia con posizione corrente sia per diagonali)?',
        opts: ['O(N)', 'O(N²)', 'O(N³)'],
        answer: 1,
        why: 'Ogni elemento delle N² celle viene visitato e copiato esattamente una volta.'
      }
    ]);
  }

  function init() {
    initDirExtrema();
    initZigZag();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
