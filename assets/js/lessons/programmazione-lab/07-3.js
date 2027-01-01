/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 07.3 Somme per righe/colonne e ricerca massimi (concorso.c)
 */
(function () {
  'use strict';

  var BASE_M = [
    [1, 2, 0, 4, 0, 0],
    [1, 4, 3, 4, 4, 4],
    [1, 2, 3, 4, 4, 4],
    [5, 5, 3, 4, 4, 5],
    [1, 1, 3, 1, 1, 4]
  ];

  var PRESETS = {
    src: BASE_M,
    trap: [
      [5, 4],
      [0, 4],
      [0, 4]
    ],
    zero: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0]
    ],
    five: [
      [5, 5, 5, 5, 5, 5],
      [5, 5, 5, 5, 5, 5],
      [5, 5, 5, 5, 5, 5],
      [5, 5, 5, 5, 5, 5],
      [5, 5, 5, 5, 5, 5]
    ]
  };

  function cloneMat(M) {
    return M.map(function (row) { return row.slice(); });
  }

  /* ================= FIG. 1: MATRICE INTERATTIVA ================= */
  function initConcorso() {
    var grid = document.getElementById('cc-grid');
    var tieBtn = document.getElementById('cc-tie-btn');
    var cWinEl = document.getElementById('cc-cwin');
    var cWinSub = document.getElementById('cc-cwin-sub');
    var gWinEl = document.getElementById('cc-gwin');
    var gWinSub = document.getElementById('cc-gwin-sub');
    var totEl = document.getElementById('cc-tot');
    var limEl = document.getElementById('cc-lim');
    var note = document.getElementById('cc-note');
    if (!grid || !tieBtn || !cWinEl || !cWinSub || !gWinEl || !gWinSub || !totEl || !limEl || !note) return;

    var curKey = 'src';
    var M = cloneMat(BASE_M);
    var useGe = false;

    function render() {
      var R = M.length, C = M[0].length;
      var cand = new Array(C).fill(0);
      var giud = new Array(R).fill(0);
      var grand = 0;

      for (var i = 0; i < R; i++) {
        for (var j = 0; j < C; j++) {
          cand[j] += M[i][j];
          giud[i] += M[i][j];
          grand += M[i][j];
        }
      }

      var brutto = 0, cattivo = 0;
      for (var cj = 1; cj < C; cj++) {
        if (useGe ? cand[cj] >= cand[brutto] : cand[cj] > cand[brutto]) brutto = cj;
      }
      for (var ri = 1; ri < R; ri++) {
        if (useGe ? giud[ri] >= giud[cattivo] : giud[ri] > giud[cattivo]) cattivo = ri;
      }

      var cTies = [], gTies = [];
      for (var x = 0; x < C; x++) if (cand[x] === cand[brutto]) cTies.push(x);
      for (var y = 0; y < R; y++) if (giud[y] === giud[cattivo]) gTies.push(y);

      document.querySelectorAll('button[data-cc]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-cc') === curKey);
      });
      tieBtn.classList.toggle('is-active', useGe);
      tieBtn.setAttribute('aria-pressed', useGe ? 'true' : 'false');
      tieBtn.textContent = useGe ? 'Parità: >= (ultimo)' : 'Parità: > (primo)';

      cWinEl.textContent = 'Cand. ' + brutto + ' (' + cand[brutto] + ' punti)';
      cWinSub.textContent = cTies.length > 1 ? ('Parità con: ' + cTies.join(', ')) : 'Unico vincitore';
      gWinEl.textContent = 'Giud. ' + cattivo + ' (' + giud[cattivo] + ' punti)';
      gWinSub.textContent = gTies.length > 1 ? ('Parità con: ' + gTies.join(', ')) : 'Unico vincitore';
      totEl.textContent = '∑Cand = ∑Giud = ' + grand;
      limEl.textContent = '0 ≤ Cand ≤ ' + (5 * R) + ' · 0 ≤ Giud ≤ ' + (5 * C);

      var html = '<table class="cc-grid"><thead><tr><th>G \\ C</th>';
      for (var h = 0; h < C; h++) html += '<th>C' + h + '</th>';
      html += '<th>Giud[i]</th></tr></thead><tbody>';

      for (var r = 0; r < R; r++) {
        html += '<tr><th>G' + r + '</th>';
        for (var c = 0; c < C; c++) {
          var cls = 'cc-cell';
          if (r === cattivo && c === brutto) cls += ' is-both-win';
          else if (r === cattivo) cls += ' is-row-win';
          else if (c === brutto) cls += ' is-col-win';
          html += '<td><button type="button" class="' + cls + '" data-cc-ij="' + r + ',' + c + '" title="Clicca per incrementare voto">' + M[r][c] + '</button></td>';
        }
        var gCls = 'cc-sum' + (r === cattivo ? ' is-gwin' : (giud[r] === giud[cattivo] ? ' is-tie' : ''));
        html += '<td><div class="' + gCls + '">' + giud[r] + '</div></td></tr>';
      }

      html += '<tr><th>Cand[j]</th>';
      for (var k = 0; k < C; k++) {
        var cCls = 'cc-sum' + (k === brutto ? ' is-cwin' : (cand[k] === cand[brutto] ? ' is-tie' : ''));
        html += '<td><div class="' + cCls + '">' + cand[k] + '</div></td>';
      }
      html += '<td><div class="cc-sum is-grand">' + grand + '</div></td></tr></tbody></table>';
      grid.innerHTML = html;

      grid.querySelectorAll('button[data-cc-ij]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-cc-ij').split(',');
          var rr = Number(p[0]), cc = Number(p[1]);
          M[rr][cc] = (M[rr][cc] + 1) % 6;
          curKey = 'custom';
          render();
        });
      });

      var gNote = gTies.length > 1
        ? (' Parità giudici [' + gTies.join(', ') + '] a ' + giud[cattivo] + ' punti (vince ' + cattivo + ').')
        : '';
      note.textContent = (cTies.length > 1
        ? ('Parità tra candidati [' + cTies.join(', ') + '] a ' + cand[brutto] + ' punti: con ' + (useGe ? '>= vince l\'ultimo (' : '> (sorgente) vince il primo (') + brutto + '). Clicca una cella per modificare il voto!')
        : ('Candidato vincitore unico: ' + brutto + ' (' + cand[brutto] + ' punti). Somma righe = somma colonne = ' + grand + '.')) + gNote;
    }

    document.querySelectorAll('button[data-cc]').forEach(function (b) {
      b.addEventListener('click', function () {
        curKey = b.getAttribute('data-cc');
        M = cloneMat(PRESETS[curKey]);
        render();
      });
    });
    tieBtn.addEventListener('click', function () { useGe = !useGe; render(); });
    render();
  }

  /* ================= FIG. 2: TRACCIA RIGA PER RIGA ================= */
  function initTrace() {
    var prevBtn = document.getElementById('tr-prev');
    var nextBtn = document.getElementById('tr-next');
    var allBtn = document.getElementById('tr-all');
    var badge = document.getElementById('tr-badge');
    var candEl = document.getElementById('tr-cand');
    var giudEl = document.getElementById('tr-giud');
    var note = document.getElementById('tr-note');
    if (!prevBtn || !nextBtn || !allBtn || !badge || !candEl || !giudEl || !note) return;

    var step = 4; // -1 = nessuna riga, 0..4 = dopo riga step

    function render() {
      var cand = [0, 0, 0, 0, 0, 0];
      var giud = [0, 0, 0, 0, 0];
      for (var i = 0; i <= step; i++) {
        for (var j = 0; j < 6; j++) {
          cand[j] += BASE_M[i][j];
          giud[i] += BASE_M[i][j];
        }
      }

      badge.textContent = step < 0 ? 'Prima del ciclo' : ('Dopo riga ' + step + ' / 4');
      prevBtn.disabled = step <= -1;
      nextBtn.disabled = step >= 4;

      candEl.innerHTML = cand.map(function (v, idx) {
        return '<div class="cc-slot' + (step === 4 ? ' is-done' : '') + '"><span class="si">[' + idx + ']</span><span class="sv">' + v + '</span></div>';
      }).join('');

      giudEl.innerHTML = giud.map(function (v, idx) {
        var cls = 'cc-slot';
        if (idx === step) cls += ' is-cur';
        else if (idx < step) cls += ' is-done';
        return '<div class="' + cls + '"><span class="si">[' + idx + ']</span><span class="sv">' + v + '</span></div>';
      }).join('');

      note.textContent = step < 0
        ? 'Stato iniziale dopo int Cand[6] = {0}; e int Giud[5] = {0}; — nessun voto ancora elaborato.'
        : (step === 4
          ? 'Scansione completata: Cand = [9, 14, 12, 17, 13, 17] e Giud = [7, 20, 18, 26, 11] sono entrambi definitivi!'
          : ('Riga ' + step + ' conclusa: Giud[' + step + '] = ' + giud[step] + ' è definitivo, mentre Cand[] riceverà ancora i voti delle righe ' + (step + 1) + '..4.'));
    }

    prevBtn.addEventListener('click', function () { if (step > -1) step--; render(); });
    nextBtn.addEventListener('click', function () { if (step < 4) step++; render(); });
    allBtn.addEventListener('click', function () { step = 4; render(); });
    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'In concorso.c, cosa rappresenta l’elemento M[i][j]?',
        opts: [
          'Il voto assegnato dal giudice i al candidato j.',
          'Il totale dei punti del candidato i.',
          'Il voto assegnato dal candidato i al giudice j.'
        ],
        answer: 0,
        why: 'Le righe rappresentano i giudici (i) e le colonne rappresentano i candidati (j).'
      },
      {
        q: 'Quali istruzioni aggiornano correttamente entrambi i vettori nella stessa scansione?',
        opts: [
          'Cand[i] += M[i][j]; Giud[j] += M[i][j];',
          'Cand[j] += M[i][j]; Giud[i] += M[i][j];',
          'Cand[j] = M[i][j]; Giud[i] = M[i][j];'
        ],
        answer: 1,
        why: 'Un voto si somma alla colonna del candidato j e alla riga del giudice i.'
      },
      {
        q: 'Perché Cand[6] e Giud[5] vanno inizializzati con {0}?',
        opts: [
          'Perché += legge il valore precedente e un vettore locale non inizializzato è indeterminato.',
          'Solo per rendere il codice più lungo.',
          'Perché altrimenti scanf fallisce.'
        ],
        answer: 0,
        why: 'Accumulare su valori spazzatura produce comportamento indefinito.'
      },
      {
        q: 'Dopo aver elaborato la riga 0, quali totali sono già definitivi?',
        opts: [
          'Tutti i Cand[j].',
          'Solo Giud[0] (gli altri giudici devono iniziare, i candidati sono ancora parziali).',
          'Nessuno.'
        ],
        answer: 1,
        why: 'Cand[j] diventa definitivo solo al termine di tutte le righe.'
      },
      {
        q: 'Cosa deve sempre valere tra le somme totali di Cand[] e Giud[]?',
        opts: [
          '∑Cand == ∑Giud (nell’esempio entrambi valgono 82).',
          '∑Cand == 6 × ∑Giud.',
          '∑Cand < ∑Giud.'
        ],
        answer: 0,
        why: 'Ogni voto compare una volta nella somma delle righe e una nella somma delle colonne.'
      },
      {
        q: 'Cosa contiene la variabile brutto in concorso.c?',
        opts: [
          'Il punteggio massimo (17).',
          'L’indice del candidato con punteggio massimo (3).',
          'La somma di tutti i voti (82).'
        ],
        answer: 1,
        why: 'Il punteggio associato è Cand[brutto].'
      },
      {
        q: 'Nella matrice originale di concorso.c, cosa accade ai candidati 3 e 5?',
        opts: [
          'Solo il candidato 3 ha 17 punti.',
          'Sono entrambi a 17 punti: con > viene stampato il primo (3).',
          'Vengono stampati entrambi.'
        ],
        answer: 1,
        why: 'Cambiare > in >= selezionerebbe invece il candidato 5.'
      },
      {
        q: 'Perché qui confrontare le somme equivale a confrontare le medie?',
        opts: [
          'Perché tutti i giudici valutano esattamente 6 candidati e tutti i candidati ricevono esattamente 5 voti.',
          'Perché somma e media sono sempre uguali.',
          'Solo quando i voti sono tutti positivi.'
        ],
        answer: 0,
        why: 'Dividere tutti i totali per lo stesso numero positivo non cambia l’ordine.'
      }
    ]);
  }

  function init() {
    initConcorso();
    initTrace();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
