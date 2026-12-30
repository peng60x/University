/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.3 Quadrato con diagonale e tavola pitagorica
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;

  /* ================= FIG. 1: QUADRATO CON DIAGONALE ================= */
  function initSquare() {
    var modeGroup = document.getElementById('sq-mode-btns');
    var inA = document.getElementById('sq-a');
    var grid = document.getElementById('sq-grid');
    var selEl = document.getElementById('sq-sel');
    var xEl = document.getElementById('sq-xcnt');
    var sEl = document.getElementById('sq-scnt');
    var note = document.getElementById('sq-note');
    if (!modeGroup || !inA || !grid || !selEl || !xEl || !sEl || !note) return;

    var mode = 'main';
    var selI = 2, selJ = 2;

    function updateSel(a) {
      if (selI >= a) selI = a - 1;
      if (selJ >= a) selJ = a - 1;
      var hit = mode === 'main' ? (selI === selJ) : (selI + selJ === a - 1);
      var ch = hit ? 'X' : '*';
      selEl.textContent = '(' + selI + ', ' + selJ + ") → '" + ch + "'";
      if (mode === 'main') {
        note.textContent = hit
          ? 'Su (' + selI + ', ' + selJ + ") vale i == j (" + selI + ' == ' + selJ + "): i != j è falso e il ramo else stampa 'X'."
          : 'Su (' + selI + ', ' + selJ + ') vale i != j (' + selI + ' != ' + selJ + "): stampa '*'.";
      } else {
        note.textContent = 'Confronto diagonale secondaria (NON richiesta dall’Es. 5): su (' + selI + ', ' + selJ + '), i + j = ' + (selI + selJ) + (hit ? ' == ' : ' != ') + 'a - 1 (' + (a - 1) + ').';
      }
      grid.querySelectorAll('.sq-cell').forEach(function (btn) {
        var active = Number(btn.getAttribute('data-i')) === selI && Number(btn.getAttribute('data-j')) === selJ;
        btn.classList.toggle('is-sel', active);
      });
    }

    function render() {
      var a = Math.max(1, Math.min(10, parseInt(inA.value, 10) || 5));
      inA.value = String(a);
      grid.style.gridTemplateColumns = 'repeat(' + a + ', 32px)';

      var html = [];
      for (var i = 0; i < a; i++) {
        for (var j = 0; j < a; j++) {
          var hit = mode === 'main' ? (i === j) : (i + j === a - 1);
          var ch = hit ? 'X' : '*';
          html.push('<button type="button" class="sq-cell ' + (hit ? 'is-x' : 'is-star') + '" data-i="' + i + '" data-j="' + j + '" aria-label="Casella (' + i + ',' + j + '): ' + ch + '">' + ch + '</button>');
        }
      }
      grid.innerHTML = html.join('');
      xEl.textContent = String(a);
      sEl.textContent = String(a * a - a);
      updateSel(a);
    }

    grid.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains('sq-cell')) return;
      selI = Number(t.getAttribute('data-i'));
      selJ = Number(t.getAttribute('data-j'));
      updateSel(parseInt(inA.value, 10) || 5);
    });
    UI.tabs(modeGroup, 'button[data-sm]', function (btn) {
      mode = btn.getAttribute('data-sm');
      render();
    });
    inA.addEventListener('input', render);
    document.querySelectorAll('button[data-sa]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inA.value = btn.getAttribute('data-sa');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: TAVOLA PITAGORICA 10×10 ================= */
  function initPitagora() {
    var grid = document.getElementById('pt-grid');
    var badge = document.getElementById('pt-badge');
    var selEl = document.getElementById('pt-sel');
    var symEl = document.getElementById('pt-sym');
    var note = document.getElementById('pt-note');
    if (!grid || !badge || !selEl || !symEl || !note) return;

    var selI = 3, selJ = 7;

    function render() {
      var html = [];
      for (var i = 1; i <= 10; i++) {
        for (var j = 1; j <= 10; j++) {
          var cls = 'pt-cell';
          if (i === selI && j === selJ) cls += ' is-sel';
          else if (i === selJ && j === selI) cls += ' is-sym';
          else if (i === j) cls += ' is-diag';
          else if (i === selI || j === selJ) cls += ' is-rc';
          html.push('<button type="button" class="' + cls + '" data-pi="' + i + '" data-pj="' + j + '" aria-label="' + i + ' per ' + j + ' uguale ' + (i * j) + '">' + (i * j) + '</button>');
        }
      }
      grid.innerHTML = html.join('');
      var p = selI * selJ;
      badge.textContent = selI + ' × ' + selJ + ' = ' + selJ + ' × ' + selI + ' = ' + p;
      selEl.textContent = '(' + selI + ', ' + selJ + ') → ' + p;
      symEl.textContent = selI === selJ ? '(sulla diagonale: ' + selI + '²)' : '(' + selJ + ', ' + selI + ') → ' + p;
      note.textContent = selI === selJ
        ? 'Posizione sulla diagonale principale (' + selI + ', ' + selI + '): prodotto = ' + selI + '² = ' + p + '.'
        : 'Proprietà commutativa: (' + selI + ', ' + selJ + ') e la sua simmetrica (' + selJ + ', ' + selI + ') contengono entrambe ' + p + '.';
    }

    grid.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains('pt-cell')) return;
      selI = Number(t.getAttribute('data-pi'));
      selJ = Number(t.getAttribute('data-pj'));
      render();
    });
    render();
  }

  /* ================= FIG. 3: ALLINEAMENTO %d vs %4d ================= */
  function initFormatDemo() {
    var group = document.getElementById('fmt-btns');
    var out = document.getElementById('fmt-out');
    var note = document.getElementById('fmt-note');
    if (!group || !out || !note) return;

    function pad4(n) {
      var s = String(n);
      while (s.length < 4) s = ' ' + s;
      return s;
    }

    function render(mode) {
      var lines = [];
      for (var i = 1; i <= 10; i++) {
        var row = [];
        for (var j = 1; j <= 10; j++) {
          row.push(mode === 'w4' ? pad4(i * j) : String(i * j));
        }
        lines.push(mode === 'w4' ? row.join('') : row.join(' '));
      }
      out.textContent = lines.join('\n');
      note.textContent = mode === 'w4'
        ? 'Con %4d ogni numero occupa almeno 4 caratteri (es. "   1", "  20", " 100"): tutte le colonne restano allineate.'
        : 'Con "%d " i numeri a 1, 2 e 3 cifre hanno lunghezze diverse e le colonne si disallineano rapidamente.';
    }

    UI.tabs(group, 'button[data-fmt]', function (btn) {
      render(btn.getAttribute('data-fmt'));
    });
    render('w4');
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Con indici i e j da 0 ad a - 1, quale condizione identifica la diagonale principale di un quadrato?',
        opts: ['i + j == a - 1', 'i == j', 'i == 0 || j == 0'],
        answer: 1,
        why: 'Sulla diagonale principale dall’angolo in alto a sinistra a quello in basso a destra, riga e colonna coincidono.'
      },
      {
        q: 'Quale diagonale individua la condizione i + j == a - 1?',
        opts: ['La diagonale principale.', 'La diagonale secondaria (non richiesta dall’Es. 5).', 'L’intero bordo del quadrato.'],
        answer: 1,
        why: 'Ad esempio per a = 4 identifica (0,3), (1,2), (2,1), (3,0).'
      },
      {
        q: 'Quante X e quanti * contiene un quadrato di lato 5 nell’esercizio 5?',
        opts: ['5 X e 20 *', '10 X e 15 *', '5 X e 25 *'],
        answer: 0,
        why: 'Su a² = 25 posizioni, esattamente a = 5 stanno sulla diagonale e a² - a = 20 fuori.'
      },
      {
        q: 'Perché in rettangolo3.c la forma if (i != j) printf("*"); else printf("X"); è equivalente a controllare i == j?',
        opts: [
          'Perché i rami sono invertiti e ogni casella soddisfa esattamente una delle due condizioni.',
          'Perché in C != e == restituiscono lo stesso risultato.',
          'Solo per quadrati di lato pari.'
        ],
        answer: 0,
        why: 'La scelta tra forma diretta e complementare non modifica la figura prodotta.'
      },
      {
        q: 'Nella tavola pitagorica (Es. 6), perché conviene scrivere for (i = 1; i <= 10; i++)?',
        opts: [
          'Perché in C un for non può partire da 0.',
          'Perché i contatori rappresentano direttamente i fattori da 1 a 10 senza sommare +1 nel prodotto.',
          'Per stampare 9 righe invece di 10.'
        ],
        answer: 1,
        why: 'Con i = 0; i < 10 occorrerebbe scrivere (i + 1) * (j + 1).'
      },
      {
        q: 'Quanti prodotti totali stampa la tavola pitagorica 10 × 10?',
        opts: ['20', '90', '100'],
        answer: 2,
        why: '10 righe × 10 colonne = 100 iterazioni del corpo interno.'
      },
      {
        q: 'A cosa serve lo specificatore %4d in printf("%4d", i * j)?',
        opts: [
          'A troncare i numeri con più di 4 cifre.',
          'A fissare una larghezza minima di 4 caratteri aggiungendo spazi iniziali per allineare le colonne.',
          'A moltiplicare il risultato per 4.'
        ],
        answer: 1,
        why: 'Il valore massimo è 100 (3 cifre), quindi %4d garantisce sempre almeno uno spazio separatore.'
      },
      {
        q: 'Quali valori compaiono sulla diagonale principale della tavola pitagorica 10 × 10?',
        opts: ['I primi dieci numeri pari.', 'I primi dieci quadrati perfetti (1, 4, 9, …, 100).', 'Tutti zeri.'],
        answer: 1,
        why: 'Sulla diagonale principale si ha i == j, quindi ogni cella vale i * i.'
      }
    ]);
  }

  function init() {
    initSquare();
    initPitagora();
    initFormatDemo();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
