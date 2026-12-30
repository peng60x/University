/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.2 Cicli annidati: rettangoli
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;

  /* ================= FIG. 1: POSIZIONE \n ================= */
  function initNewlineDemo() {
    var group = document.getElementById('nl-btns');
    var inA = document.getElementById('g1-a');
    var inB = document.getElementById('g1-b');
    var badge = document.getElementById('g1-badge');
    var out = document.getElementById('g1-out');
    var note = document.getElementById('g1-note');
    if (!group || !inA || !inB || !badge || !out || !note) return;

    var mode = 'ok';

    function render() {
      var a = Math.max(1, Math.min(5, parseInt(inA.value, 10) || 3));
      var b = Math.max(1, Math.min(6, parseInt(inB.value, 10) || 4));
      inA.value = String(a);
      inB.value = String(b);

      badge.className = mode === 'ok' ? 'chip ok' : 'chip risk';
      badge.textContent = (a * b) + ' iterazioni interne (' + a + ' × ' + b + ')';

      var lines = [];
      if (mode === 'ok') {
        for (var i = 0; i < a; i++) {
          var row = [];
          for (var j = 0; j < b; j++) row.push('(' + i + ',' + j + ')');
          lines.push(row.join(' '));
        }
        out.textContent = lines.join('\n');
        note.textContent = 'Corretto: i resta fisso mentre j scorre da 0 a ' + (b - 1) + '; solo a fine riga si esegue printf("\\n").';
      } else if (mode === 'inner') {
        for (var i2 = 0; i2 < a; i2++) {
          for (var j2 = 0; j2 < b; j2++) lines.push('(' + i2 + ',' + j2 + ')');
        }
        out.textContent = lines.join('\n');
        note.textContent = 'Bug: printf("\\n") dentro il ciclo interno manda a capo dopo ogni singola casella (' + (a * b) + ' righe!).';
      } else {
        for (var i3 = 0; i3 < a; i3++) {
          for (var j3 = 0; j3 < b; j3++) lines.push('(' + i3 + ',' + j3 + ')');
        }
        out.textContent = lines.join(' ');
        note.textContent = 'Bug: printf("\\n") dopo entrambi i cicli stampa tutte le ' + (a * b) + ' caselle su una sola riga.';
      }
    }

    UI.tabs(group, 'button[data-nl]', function (btn) {
      mode = btn.getAttribute('data-nl');
      render();
    });
    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    render();
  }

  /* ================= FIG. 2: TRAPPOLA j = 0 NEL while ================= */
  function initWhileBug() {
    var inA = document.getElementById('wb-a');
    var inB = document.getElementById('wb-b');
    var okEl = document.getElementById('wb-ok');
    var badEl = document.getElementById('wb-bad');
    var note = document.getElementById('wb-note');
    if (!inA || !inB || !okEl || !badEl || !note) return;

    function render() {
      var a = Math.max(2, Math.min(6, parseInt(inA.value, 10) || 3));
      var b = Math.max(2, Math.min(10, parseInt(inB.value, 10) || 5));
      inA.value = String(a);
      inB.value = String(b);

      var okLines = [];
      for (var i = 0; i < a; i++) okLines.push(new Array(b + 1).join('*'));
      okEl.textContent = okLines.join('\n');

      var badLines = [];
      badLines.push(new Array(b + 1).join('*'));
      for (var k = 1; k < a; k++) badLines.push('(riga vuota: j = ' + b + ')');
      badEl.textContent = badLines.join('\n');

      note.textContent = 'Con j = 0 fuori dal while esterno, dopo la riga 0 j vale ' + b + ': nelle ' + (a - 1) + ' righe successive j < b è subito falsa!';
    }

    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    render();
  }

  /* ================= FIG. 3: GENERATORE RETTANGOLO INTERATTIVO ================= */
  function initRectLab() {
    var modeGroup = document.getElementById('rc-mode-btns');
    var inA = document.getElementById('rc-a');
    var inB = document.getElementById('rc-b');
    var grid = document.getElementById('rc-grid');
    var cTop = document.getElementById('c-top'), cTopV = document.getElementById('c-top-v');
    var cBot = document.getElementById('c-bot'), cBotV = document.getElementById('c-bot-v');
    var cLft = document.getElementById('c-lft'), cLftV = document.getElementById('c-lft-v');
    var cRgt = document.getElementById('c-rgt'), cRgtV = document.getElementById('c-rgt-v');
    var selEl = document.getElementById('rc-sel');
    var totEl = document.getElementById('rc-tot');
    var biEl = document.getElementById('rc-bi');
    var note = document.getElementById('rc-note');
    if (!modeGroup || !inA || !inB || !grid || !selEl || !totEl || !biEl || !note) return;

    var mode = 'border';
    var selI = 1, selJ = 2;

    function updateInspector(a, b) {
      if (selI >= a) selI = a - 1;
      if (selJ >= b) selJ = b - 1;
      var t = selI === 0;
      var bo = selI === a - 1;
      var l = selJ === 0;
      var r = selJ === b - 1;
      var isBorder = t || bo || l || r;
      var ch = mode === 'full' ? '*' : (isBorder ? '*' : 'X');

      function apply(el, valEl, on) {
        el.className = 'cond-pill' + (on ? ' is-true' : '');
        valEl.textContent = on ? '1 (V)' : '0 (F)';
      }
      apply(cTop, cTopV, t);
      apply(cBot, cBotV, bo);
      apply(cLft, cLftV, l);
      apply(cRgt, cRgtV, r);

      selEl.textContent = '(' + selI + ', ' + selJ + ") → '" + ch + "'";
      var count = (t ? 1 : 0) + (bo ? 1 : 0) + (l ? 1 : 0) + (r ? 1 : 0);
      if (mode === 'full') {
        note.textContent = 'Es. 3 stampa sempre \'*\' su ogni posizione (i, j) senza verificare condizioni di bordo.';
      } else if (isBorder) {
        note.textContent = 'La casella (' + selI + ', ' + selJ + ') soddisfa ' + count + (count === 1 ? ' condizione' : ' condizioni') + ' di bordo: l’if-else stampa comunque un solo \'*\'.';
      } else {
        note.textContent = 'La casella (' + selI + ', ' + selJ + ') non soddisfa nessuna delle 4 condizioni di bordo: l’else stampa \'X\'.';
      }

      grid.querySelectorAll('.rc-cell').forEach(function (btn) {
        var active = Number(btn.getAttribute('data-i')) === selI && Number(btn.getAttribute('data-j')) === selJ;
        btn.classList.toggle('is-sel', active);
      });
    }

    function render() {
      var a = Math.max(1, Math.min(8, parseInt(inA.value, 10) || 4));
      var b = Math.max(1, Math.min(12, parseInt(inB.value, 10) || 6));
      inA.value = String(a);
      inB.value = String(b);

      grid.style.gridTemplateColumns = 'repeat(' + b + ', 32px)';
      var html = [];
      var borderCnt = 0, innerCnt = 0;

      for (var i = 0; i < a; i++) {
        for (var j = 0; j < b; j++) {
          var isBorder = i === 0 || i === a - 1 || j === 0 || j === b - 1;
          var ch = mode === 'full' ? '*' : (isBorder ? '*' : 'X');
          if (ch === '*') borderCnt++;
          else innerCnt++;
          var cls = 'rc-cell ' + (ch === '*' ? 'is-border' : 'is-inner');
          html.push('<button type="button" class="' + cls + '" data-i="' + i + '" data-j="' + j + '" aria-label="Casella (' + i + ',' + j + '): ' + ch + '">' + ch + '</button>');
        }
      }
      grid.innerHTML = html.join('');
      totEl.textContent = String(a * b);
      biEl.textContent = mode === 'full'
        ? 'B = ' + (a * b) + ' · I = 0'
        : 'B = ' + borderCnt + ' · I = ' + innerCnt;
      updateInspector(a, b);
    }

    grid.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.classList || !target.classList.contains('rc-cell')) return;
      selI = Number(target.getAttribute('data-i'));
      selJ = Number(target.getAttribute('data-j'));
      updateInspector(parseInt(inA.value, 10) || 4, parseInt(inB.value, 10) || 6);
    });

    UI.tabs(modeGroup, 'button[data-mode]', function (btn) {
      mode = btn.getAttribute('data-mode');
      render();
    });
    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-rc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-rc').split(',');
        inA.value = p[0];
        inB.value = p[1];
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
        q: 'In un rettangolo di a righe e b colonne con cicli for (i = 0; i < a; i++) e for (j = 0; j < b; j++), quante volte viene eseguito il corpo interno?',
        opts: ['a + b', 'a · b', '(a - 1) · (b - 1)'],
        answer: 1,
        why: 'Per ciascuna delle a iterazioni esterne, il ciclo interno esegue tutte le b iterazioni.'
      },
      {
        q: 'Dove va posizionata l’istruzione printf("\\n"); per stampare correttamente un rettangolo?',
        opts: [
          'Dentro il ciclo interno.',
          'Fuori dal ciclo interno, ma dentro il ciclo esterno.',
          'Una sola volta dopo entrambi i cicli.'
        ],
        answer: 1,
        why: 'Così si va a capo esattamente una volta dopo aver completato ogni riga.'
      },
      {
        q: 'In rettangolo1while.c, cosa succede se si scrive j = 0; prima del while esterno invece che dentro?',
        opts: [
          'Non cambia nulla.',
          'Solo la prima riga stampa asterischi; dalla seconda riga j vale già b e il ciclo interno viene saltato.',
          'Il programma entra in ciclo infinito.'
        ],
        answer: 1,
        why: 'Bisogna riportare j = 0 all’inizio di ogni singola riga.'
      },
      {
        q: 'Quale condizione identifica correttamente tutte le posizioni sul bordo di un rettangolo a × b (indici da 0)?',
        opts: [
          'i == 0 && i == a - 1 && j == 0 && j == b - 1',
          'i == 0 || i == a - 1 || j == 0 || j == b - 1',
          'i == 0 || i == a || j == 0 || j == b'
        ],
        answer: 1,
        why: 'Una casella appartiene al bordo se sta su almeno uno dei quattro lati; gli ultimi indici validi sono a - 1 e b - 1.'
      },
      {
        q: 'Perché nell’esercizio 4 conviene un solo if-else anziché quattro if indipendenti?',
        opts: [
          'Perché un angolo appartiene a due bordi e con if indipendenti verrebbe stampato due volte.',
          'Perché in C non si possono scrivere più if dentro un ciclo.',
          'Perché altrimenti non si possono stampare X.'
        ],
        answer: 0,
        why: 'Un unico if-else garantisce esattamente un carattere per ogni coppia (i, j).'
      },
      {
        q: 'Quante X interne contiene un rettangolo 4 × 6 secondo l’esercizio 4?',
        opts: ['24', '8', '16'],
        answer: 1,
        why: 'I = (a - 2)(b - 2) = 2 · 4 = 8 caratteri X e B = 24 - 8 = 16 asterischi.'
      },
      {
        q: 'Cosa stampa rettangolo2.c con input 2 5?',
        opts: [
          'Due righe da 5 asterischi (nessuna X).',
          'Una riga di * e una riga di X.',
          'Errore: dimensioni troppo piccole.'
        ],
        answer: 0,
        why: 'Con sole 2 righe, i == 0 e i == a - 1 (1) coprono l’intera figura: non esistono righe interne.'
      },
      {
        q: 'In rettangolo2while.c, dove deve essere collocata l’istruzione j++;?',
        opts: [
          'Solo dentro il ramo if (quando stampa *).',
          'Solo dentro il ramo else (quando stampa X).',
          'Dentro il while interno, subito dopo l’intero if-else.'
        ],
        answer: 2,
        why: 'Si deve avanzare alla colonna successiva in entrambi i casi, altrimenti il ciclo può bloccarsi.'
      }
    ]);
  }

  function init() {
    initNewlineDemo();
    initWhileBug();
    initRectLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
