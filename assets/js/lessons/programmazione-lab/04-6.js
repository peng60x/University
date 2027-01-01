/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.6 Stato, debugging e introduzione a GDB
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: EVOLUZIONE DELLO STATO ================= */
  function initStateDemo() {
    var btnReset = document.getElementById('st-reset');
    var btnStep = document.getElementById('st-step');
    var btnAll = document.getElementById('st-all');
    var okV = document.getElementById('st-ok-v');
    var okSub = document.getElementById('st-ok-sub');
    var bugCard = document.getElementById('st-bug-card');
    var bugV = document.getElementById('st-bug-v');
    var bugSub = document.getElementById('st-bug-sub');
    var tbody = document.getElementById('st-tbody');
    var note = document.getElementById('st-note');
    if (!btnReset || !btnStep || !btnAll || !okV || !bugV || !tbody || !note) return;

    var step = 0;
    var okSums = [0, 1, 3, 6, 10];
    var bugSums = [0, 1, 2, 3, 4];

    function render() {
      var curI = step + 1;
      okV.textContent = 'i = ' + curI + ' · somma = ' + okSums[step];
      bugV.textContent = 'i = ' + curI + ' · somma = ' + bugSums[step];
      okSub.textContent = step === 0 ? 'stato iniziale prima del ciclo' : 'dopo somma += ' + step + '; i++;';
      bugSub.textContent = step === 0 ? 'stato iniziale prima del ciclo' : 'dopo somma = ' + step + '; i++;';
      bugCard.className = step >= 2 ? 'out-card is-risk' : 'out-card is-ok';

      var rows = [];
      for (var k = 1; k <= step; k++) {
        var same = okSums[k] === bugSums[k];
        rows.push(
          '<tr><td class="num">' + k + '</td><td class="num">' + (k + 1) + '</td><td class="num">' + okSums[k] +
          '</td><td class="num">' + bugSums[k] + '</td><td>' +
          (same ? '<span class="chip ok">coincidono!</span>' : '<span class="chip risk">divergono!</span>') + '</td></tr>'
        );
      }
      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="5" style="color: var(--text-dim);">Nessuna iterazione eseguita (stato iniziale: i = 1, somma = 0).</td></tr>';

      if (step === 0) {
        note.textContent = 'Premi "Iterazione successiva": nota che alla 1ª iterazione i due programmi coincidono (somma = 1) e divergono solo dalla 2ª!';
      } else if (step === 1) {
        note.textContent = 'Dopo la 1ª iterazione entrambi danno somma = 1! Fermarsi alla prima iterazione nasconderebbe il bug.';
      } else {
        note.textContent = 'Alla iterazione ' + step + ' il bug è evidente: somma += i dà ' + okSums[step] + ', mentre somma = i sovrascrive con ' + bugSums[step] + '.';
      }
    }

    btnReset.addEventListener('click', function () { step = 0; render(); });
    btnStep.addEventListener('click', function () { if (step < 4) step++; render(); });
    btnAll.addEventListener('click', function () { step = 4; render(); });
    render();
  }

  /* ================= FIG. 2: 3 MANIFESTAZIONI DI ERRORE ================= */
  function initErrorModes() {
    var group = document.getElementById('err-btns');
    var badCode = document.getElementById('err-bad-code');
    var symptom = document.getElementById('err-symptom');
    var fixCode = document.getElementById('err-fix-code');
    var fixNote = document.getElementById('err-fix-note');
    if (!group || !badCode || !symptom || !fixCode || !fixNote) return;

    var data = {
      crash: {
        bad: 'int a = 20, b = 0;\nint r = a / b;  /* UB! */',
        sym: 'Sintomo: interruzione inaspettata (comportamento indefinito)',
        fix: 'if (b == 0) {\n    printf("Errore: divisione per zero\\n");\n    return 1;\n}\nprintf("Risultato: %d\\n", a / b);',
        note: 'Stato chiave: a = 20, b = 0 → manca il controllo preventivo sul divisore.'
      },
      inf: {
        bad: 'int i = 1;\nwhile (i <= 5) {\n    printf("%d\\n", i);\n    /* manca i++! */\n}',
        sym: 'Sintomo: esecuzione che non termina (stampa 1 all’infinito)',
        fix: 'int i = 1;\nwhile (i <= 5) {\n    printf("%d\\n", i);\n    i++;\n}',
        note: 'Stato chiave: i resta bloccato a 1 → la condizione i <= 5 non diventa mai falsa.'
      },
      logic: {
        bad: 'for (i = 1; i < 4; i++) {\n    somma += i;\n}\n/* stampa 6 invece di 10! */',
        sym: 'Sintomo: termina normalmente ma produce risultato errato (6)',
        fix: 'for (i = 1; i <= 4; i++) {\n    somma += i;\n}\n/* stampa 10 */',
        note: 'Stato chiave: alla 4ª iterazione i < 4 è falsa prima di aggiungere il termine 4.'
      }
    };

    function render(key) {
      var d = data[key];
      if (!d) return;
      badCode.textContent = d.bad;
      symptom.textContent = d.sym;
      fixCode.textContent = d.fix;
      fixNote.textContent = d.note;
    }

    UI.tabs(group, 'button[data-err]', function (btn) {
      render(btn.getAttribute('data-err'));
    });
    render('crash');
  }

  /* ================= FIG. 3: SIMULATORE SESSIONE GDB ================= */
  function initGdbSim() {
    var modeGroup = document.getElementById('gdb-mode-btns');
    var btnReset = document.getElementById('gdb-reset');
    var btnNext = document.getElementById('gdb-next');
    var srcEl = document.getElementById('gdb-src');
    var iEl = document.getElementById('gdb-i');
    var sEl = document.getElementById('gdb-s');
    var termEl = document.getElementById('gdb-term');
    var noteEl = document.getElementById('gdb-note');
    if (!modeGroup || !btnReset || !btnNext || !srcEl || !iEl || !sEl || !termEl || !noteEl) return;

    var mode = 'bug';
    var idx = 0;

    function getSteps(m) {
      if (m === 'bug') {
        return [
          { line: 0, i: '—', s: '—', cmd: '(gdb) break test.c:8\nBreakpoint 1 at test.c, line 8.\n(gdb) break test.c:11\nBreakpoint 2 at test.c, line 11.', note: 'Breakpoint impostati prima di somma += i; (riga 8) e prima del printf finale (riga 11).' },
          { line: 8, i: '1', s: '0', cmd: '(gdb) run\nBreakpoint 1, main () at test.c:8\n8       somma += i;\n(gdb) print i -> 1\n(gdb) print somma -> 0', note: '1° arresto alla riga 8 (prima della somma): i = 1, somma = 0.' },
          { line: 8, i: '2', s: '1', cmd: '(gdb) continue\nBreakpoint 1, main () at test.c:8\n(gdb) print i -> 2\n(gdb) print somma -> 1', note: '2° arresto alla riga 8: i = 2, somma = 1.' },
          { line: 8, i: '3', s: '3', cmd: '(gdb) continue\nBreakpoint 1, main () at test.c:8\n(gdb) print i -> 3\n(gdb) print somma -> 3', note: '3° arresto alla riga 8: i = 3, somma = 3. Ora somma diventa 6 e i diventa 4.' },
          { line: 11, i: '4', s: '6', cmd: '(gdb) continue\nBreakpoint 2, main () at test.c:11\n11  printf("Somma: %d\\n", somma);\n(gdb) print i -> 4\n(gdb) print somma -> 6', note: 'Bug trovato! Quando i = 4 la condizione i < 4 è falsa: la 4ª iterazione viene saltata e si stampa 6 invece di 10!' },
          { line: 12, i: '4', s: '6', cmd: '(gdb) next\nSomma: 6\n(gdb) quit', note: 'Output errato: "Somma: 6". Correggi riga 7 in i <= 4 e ricompila con gcc -g!' }
        ];
      }
      return [
        { line: 0, i: '—', s: '—', cmd: '(gdb) break test.c:8\n(gdb) break test.c:11', note: 'Stessi breakpoint dopo la correzione i <= 4 e la ricompilazione con gcc -g.' },
        { line: 8, i: '1', s: '0', cmd: '(gdb) run\nBreakpoint 1, main () at test.c:8', note: '1° arresto alla riga 8: i = 1, somma = 0.' },
        { line: 8, i: '2', s: '1', cmd: '(gdb) continue\nBreakpoint 1, main () at test.c:8', note: '2° arresto alla riga 8: i = 2, somma = 1.' },
        { line: 8, i: '3', s: '3', cmd: '(gdb) continue\nBreakpoint 1, main () at test.c:8', note: '3° arresto alla riga 8: i = 3, somma = 3.' },
        { line: 8, i: '4', s: '6', cmd: '(gdb) continue\nBreakpoint 1, main () at test.c:8', note: '4° arresto raggiunto! Con i <= 4 anche il termine 4 viene aggiunto.' },
        { line: 11, i: '5', s: '10', cmd: '(gdb) continue\nBreakpoint 2, main () at test.c:11', note: '5° arresto alla riga 11: il ciclo è terminato con somma = 10.' },
        { line: 12, i: '5', s: '10', cmd: '(gdb) next\nSomma: 10\n(gdb) quit', note: 'Corretto! La specifica è rispettata: Somma: 10.' }
      ];
    }

    function renderSource(activeLine) {
      var cond = mode === 'bug' ? 'i < 4' : 'i <= 4';
      var lines = [
        '#include <stdio.h>',
        '',
        'int main(void)',
        '{',
        '    int i, somma = 0;',
        '',
        '    for (i = 1; ' + cond + '; i++) {',
        '        somma += i;',
        '    }',
        '',
        '    printf("Somma: %d\\n", somma);',
        '    return 0;',
        '}'
      ];
      srcEl.innerHTML = lines.map(function (txt, k) {
        var ln = k + 1;
        var hasBp = ln === 8 || ln === 11;
        var cls = 'gdb-line' + (ln === activeLine ? ' is-pc' : '');
        return '<div class="' + cls + '"><span class="ln">' + ln + '</span><span class="bp">' + (hasBp ? '●' : '') + '</span><span>' + esc(txt) + '</span></div>';
      }).join('');
    }

    function render() {
      var steps = getSteps(mode);
      var st = steps[idx];
      renderSource(st.line);
      iEl.textContent = st.i;
      sEl.textContent = st.s;
      var log = [];
      for (var k = 0; k <= idx; k++) log.push(steps[k].cmd);
      termEl.textContent = log.join('\n\n');
      termEl.scrollTop = termEl.scrollHeight;
      noteEl.textContent = st.note;
      btnNext.disabled = idx >= steps.length - 1;
    }

    UI.tabs(modeGroup, 'button[data-gm]', function (btn) {
      mode = btn.getAttribute('data-gm');
      idx = 0;
      render();
    });
    btnReset.addEventListener('click', function () { idx = 0; render(); });
    btnNext.addEventListener('click', function () {
      var max = getSteps(mode).length - 1;
      if (idx < max) idx++;
      render();
    });
    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Se un programma C compila senza errori, significa che è corretto?',
        opts: [
          'Sì, il compilatore controlla anche tutta la logica dell’algoritmo.',
          'No: può ancora interrompersi, non terminare oppure produrre un risultato errato rispetto alla specifica.',
          'Sì, se si usa -Wall.'
        ],
        answer: 1,
        why: 'La compilazione verifica soprattutto la sintassi e i tipi, non la conformità alla specifica.'
      },
      {
        q: 'Come viene definito lo «stato di un programma» nel materiale del corso?',
        opts: [
          'Il numero totale di righe del file sorgente.',
          'L’insieme dei valori di tutte le variabili in un determinato istante dell’esecuzione.',
          'La versione del compilatore GCC.'
        ],
        answer: 1,
        why: 'Confrontare lo stato atteso con quello osservato permette di scoprire dove nasce un bug.'
      },
      {
        q: 'Nel confronto tra somma += i e somma = i (con i da 1 a 4), da quale iterazione si nota la divergenza?',
        opts: ['Già alla 1ª iterazione.', 'Dalla 2ª iterazione (3 contro 2).', 'Solo alla 4ª iterazione.'],
        answer: 1,
        why: 'Alla 1ª iterazione entrambe danno 1; dalla 2ª somma = i sovrascrive il totale precedente.'
      },
      {
        q: 'Qual è la differenza tra GCC e GDB?',
        opts: [
          'Nessuna: sono due nomi dello stesso strumento.',
          'GCC compila il sorgente C in eseguibile; GDB analizza e controlla l’esecuzione dell’eseguibile.',
          'GDB serve solo per scrivere codice C.'
        ],
        answer: 1,
        why: 'Dopo una correzione nel sorgente occorre ricompilare con GCC prima di riavviare GDB.'
      },
      {
        q: 'A cosa serve l’opzione -g in gcc test.c -o test -g?',
        opts: [
          'A correggere automaticamente i bug del programma.',
          'A generare le informazioni di debug (nomi variabili e righe) usate da GDB.',
          'A eseguire subito GDB dopo la compilazione.'
        ],
        answer: 1,
        why: 'Conviene usare anche -O0 in fase di studio per mantenere una corrispondenza diretta tra righe ed esecuzione.'
      },
      {
        q: 'Quando si arresta un normale breakpoint impostato su una riga (es. break test.c:8)?',
        opts: [
          'Dopo aver eseguito la riga 8.',
          'Prima dell’esecuzione della riga 8.',
          'Alla fine dell’intero programma.'
        ],
        answer: 1,
        why: 'Così si possono ispezionare i valori delle variabili proprio in ingresso all’istruzione sospetta.'
      },
      {
        q: 'Quale comando GDB mostra il valore corrente di una variabile accessibile?',
        opts: ['list variabile', 'print variabile', 'quit variabile'],
        answer: 1,
        why: 'info locals mostra invece tutte le variabili locali del contesto corrente.'
      },
      {
        q: 'Dopo aver corretto un bug nel file test.c e chiuso GDB, quale passaggio è indispensabile prima di ritestare con GDB?',
        opts: [
          'Nessuno: GDB aggiorna automaticamente il binario.',
          'Ricompilare il file sorgente modificato con gcc -g.',
          'Rinominare il file in test.gdb.'
        ],
        answer: 1,
        why: 'GDB analizza l’eseguibile prodotto da GCC, non direttamente il file sorgente.'
      }
    ]);
  }

  function init() {
    initStateDemo();
    initErrorModes();
    initGdbSim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
