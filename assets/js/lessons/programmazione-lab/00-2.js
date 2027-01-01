/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 00.2 Dev-C++: debugging, breakpoint e variabili
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: SIMULATORE DEBUGGER ================= */
  function initDebugger() {
    var codeEl = document.getElementById('dbg-code');
    var watchEl = document.getElementById('dbg-watch');
    var conEl = document.getElementById('dbg-console');
    var startBtn = document.getElementById('dbg-start');
    var stepBtn = document.getElementById('dbg-step');
    var stopBtn = document.getElementById('dbg-stop');
    var statusEl = document.getElementById('dbg-status');
    var chipEl = document.getElementById('dbg-chip');
    var noteEl = document.getElementById('dbg-note');
    if (!codeEl || !watchEl || !conEl || !startBtn || !stepBtn || !stopBtn) return;

    var src = [
      { ln: 1, text: '#include <stdio.h>', exec: false },
      { ln: 2, text: '#include <stdlib.h>', exec: false },
      { ln: 3, text: 'int main(int argc, char *argv[]) {', exec: false },
      { ln: 4, text: '    int a = 1;', exec: true },
      { ln: 5, text: '    int b = 2;', exec: true },
      { ln: 6, text: '    int result;', exec: true },
      { ln: 7, text: '    result = a + b;', exec: true },
      { ln: 8, text: '    printf("Il risultato di %d + %d fa %d", a, b, result);', exec: true },
      { ln: 9, text: '    return 0;', exec: true },
      { ln: 10, text: '}', exec: false }
    ];

    var execOrder = [4, 5, 6, 7, 8, 9];
    var bpLine = 8; // printf default
    var curIdx = -1; // index into execOrder, -1 = stopped/not started

    function getStateBefore(line) {
      if (line === 4) return { a: '?', b: '?', result: '?', out: '(in attesa...)', msg: 'Sta per eseguire int a = 1; — nessuna variabile ancora inizializzata.' };
      if (line === 5) return { a: '1', b: '?', result: '?', out: '(in attesa...)', msg: 'a = 1 eseguita. Sta per eseguire int b = 2;.' };
      if (line === 6) return { a: '1', b: '2', result: '?', out: '(in attesa...)', msg: 'a = 1 e b = 2 eseguite. Sta per dichiarare result.' };
      if (line === 7) return { a: '1', b: '2', result: 'Non inizializzata', out: '(in attesa...)', msg: 'result è dichiarata ma non inizializzata: non assumerla uguale a 0!' };
      if (line === 8) return { a: '1', b: '2', result: '3', out: '(in attesa di printf)', msg: 'Al breakpoint prima di printf: a = 1, b = 2 e result = 3 sono già pronti, ma la stampa non è ancora avvenuta.' };
      return { a: '1', b: '2', result: '3', out: 'Il risultato di 1 + 2 fa 3', msg: 'printf completata: ora return 0 sta per restituire 0 al sistema operativo.' };
    }

    function render() {
      var curLine = curIdx >= 0 ? execOrder[curIdx] : -1;

      codeEl.innerHTML = src.map(function (r) {
        var isBp = r.ln === bpLine;
        var isCur = r.ln === curLine;
        var cls = 'dbg-row' + (isCur ? ' is-cur' : (isBp ? ' is-bp' : ''));
        return (
          '<div class="' + cls + '">' +
            '<button type="button" class="bp-dot' + (isBp ? ' is-on' : '') + '" data-bp="' + r.ln + '"' + (r.exec ? '' : ' disabled') + ' aria-label="Breakpoint riga ' + r.ln + '"></button>' +
            '<span class="dbg-ln">' + r.ln + '</span>' +
            '<code>' + esc(r.text) + '</code>' +
          '</div>'
        );
      }).join('');

      var running = curIdx >= 0;
      startBtn.disabled = running;
      stepBtn.disabled = !running;
      stopBtn.disabled = !running;

      if (!running) {
        statusEl.textContent = 'Pronto';
        statusEl.className = 'chip accent';
        watchEl.innerHTML =
          '<div class="watch-item"><span>a</span><span>—</span></div>' +
          '<div class="watch-item"><span>b</span><span>—</span></div>' +
          '<div class="watch-item"><span>result</span><span>—</span></div>';
        conEl.innerHTML = '<span class="term-dim">(premi Avvia Debug F5)</span>';
        chipEl.textContent = 'Breakpoint riga ' + bpLine;
        chipEl.className = 'chip';
        return;
      }

      var st = getStateBefore(curLine);
      statusEl.textContent = curLine === bpLine ? 'Sospeso al breakpoint' : 'In debug · riga ' + curLine;
      statusEl.className = curLine === bpLine ? 'chip warn' : 'chip ok';

      function wItem(name, val) {
        var cls = 'watch-item';
        if (val === 'Non inizializzata') cls += ' is-uninit';
        else if (val !== '?') cls += ' is-val';
        return '<div class="' + cls + '"><span>' + name + '</span><span>' + esc(val) + '</span></div>';
      }

      watchEl.innerHTML = wItem('a', st.a) + wItem('b', st.b) + wItem('result', st.result);
      conEl.innerHTML = st.out.indexOf('(') === 0 ? '<span class="term-dim">' + esc(st.out) + '</span>' : '<span class="term-hi">' + esc(st.out) + '</span>';
      chipEl.textContent = 'Prima di eseguire riga ' + curLine;
      chipEl.className = 'chip accent';
      noteEl.textContent = st.msg;
    }

    codeEl.addEventListener('click', function (e) {
      var dot = e.target.closest('.bp-dot[data-bp]');
      if (!dot || dot.disabled) return;
      bpLine = parseInt(dot.getAttribute('data-bp'), 10);
      render();
      if (curIdx >= 0) {
        noteEl.textContent = 'Breakpoint spostato alla riga ' + bpLine + '.';
      }
    });

    startBtn.addEventListener('click', function () {
      var targetIdx = execOrder.indexOf(bpLine);
      curIdx = targetIdx >= 0 ? targetIdx : 0;
      render();
    });

    stepBtn.addEventListener('click', function () {
      if (curIdx < 0) return;
      if (curIdx >= execOrder.length - 1) {
        curIdx = -1;
        noteEl.textContent = 'Programma terminato con codice 0 (output: "Il risultato di 1 + 2 fa 3").';
        render();
        conEl.innerHTML = '<span class="term-hi">Il risultato di 1 + 2 fa 3</span>\n<span class="term-dim">Process exited with return value 0</span>';
        chipEl.textContent = 'Terminato (return 0)';
        chipEl.className = 'chip ok';
        return;
      }
      curIdx += 1;
      render();
    });

    stopBtn.addEventListener('click', function () {
      curIdx = -1;
      noteEl.textContent = 'Sessione di debug interrotta dall\'utente (F6).';
      render();
    });

    render();
  }

  /* ================= FIG. 3: STEP OVER / INTO / OUT ================= */
  function initStepDiagram() {
    var group = document.getElementById('step-btns');
    var svg = document.getElementById('step-svg');
    var chip = document.getElementById('st-chip');
    var desc = document.getElementById('st-desc');
    if (!group || !svg || !chip || !desc) return;

    function box(x, y, w, h, title, sub, cls) {
      return (
        '<rect class="node-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="11" font-weight="700">' + esc(title) + '</text>' +
        (sub ? '<text class="dim-t" x="' + (x + w / 2) + '" y="' + (y + 35) + '" text-anchor="middle" font-size="9.2">' + esc(sub) + '</text>' : '')
      );
    }

    var views = {
      over: {
        chip: 'Step Successivo (Step Over)',
        cls: 'chip accent',
        desc: 'Esegue somma(a, b) per intero senza entrare nel suo corpo e si ferma alla riga successiva di main().',
        svg:
          '<text class="mono-t muted-t" x="24" y="24" font-size="10">main()</text>' +
          box(24, 34, 210, 46, 'result = somma(a, b);', 'posizione iniziale', 'is-key') +
          '<path class="edge-path is-hot flow-dash" d="M234 57 H544" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t" x="389" y="47" text-anchor="middle" font-size="10">salta dentro? NO (la esegue tutta)</text>' +
          box(546, 34, 250, 46, 'printf("...%d", result);', 'prossima fermata', 'is-ok') +
          box(286, 100, 206, 44, 'somma(a, b)', 'eseguita ma non aperta', 'is-dashed')
      },
      into: {
        chip: 'Step Interno (Step Into)',
        cls: 'chip ok',
        desc: 'Entra nel corpo della funzione richiamata somma(a, b) quando il suo codice e le info di debug sono disponibili.',
        svg:
          '<text class="mono-t muted-t" x="24" y="24" font-size="10">main()</text>' +
          box(24, 34, 210, 46, 'result = somma(a, b);', 'posizione iniziale', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M129 80 V122 H284" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="206" y="114" text-anchor="middle" font-size="10">entra in somma</text>' +
          box(286, 98, 224, 46, 'int somma(int x, int y)', 'prossima fermata', 'is-ok') +
          box(546, 34, 250, 46, 'printf("...%d", result);', 'attende il ritorno', 'is-dashed')
      },
      out: {
        chip: 'Step Esterno (Step Out)',
        cls: 'chip warn',
        desc: 'Non salta le istruzioni rimanenti: completa somma(a, b) e si ferma subito dopo il ritorno in main().',
        svg:
          '<text class="mono-t muted-t" x="24" y="24" font-size="10">main()</text>' +
          box(24, 34, 210, 46, 'result = somma(a, b);', 'funzione chiamante', '') +
          box(286, 98, 224, 46, 'return x + y;  (dentro somma)', 'posizione iniziale', 'is-warn') +
          '<path class="edge-path is-ok flow-dash" d="M510 121 H671 V82" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t halo" x="596" y="112" text-anchor="middle" font-size="10">completa &amp; ritorna</text>' +
          box(546, 34, 250, 46, 'printf("...%d", result);', 'prossima fermata', 'is-ok')
      }
    };

    function render(key) {
      var v = views[key];
      if (!v) return;
      svg.innerHTML = v.svg;
      chip.textContent = v.chip;
      chip.className = v.cls;
      desc.textContent = v.desc;
    }

    UI.tabs(group, 'button[data-st]', function (btn) {
      render(btn.getAttribute('data-st'));
    });
    render('over');
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Un programma compila con 0 errori e 0 avvisi ma calcola una sottrazione invece di una somma. Quale strumento aiuta a capire il perché?',
        opts: ['Solo il compilatore', 'Il debugger', 'Il comando rmdir'],
        answer: 1,
        why: 'Il compilatore verifica sintassi e tipi; il debugger consente di sospendere il programma e osservare le variabili.'
      },
      {
        q: 'Quale impostazione in Dev-C++ va impostata su "Yes" se il debugger non parte per mancanza di informazioni di debug?',
        opts: [
          'Genera le informazioni per il debug (scheda Linker), poi ricompila.',
          'Nascondi il pannello inferiore.',
          'Elimina il file main.c.'
        ],
        answer: 0,
        why: 'Da GCC su terminale l\'opzione analoga è -g. Dopo aver cambiato le opzioni occorre sempre ricompilare.'
      },
      {
        q: 'Quando il programma si ferma su un breakpoint posto alla riga printf(...), la chiamata printf è già stata eseguita?',
        opts: [
          'Sì, il testo è già stato stampato.',
          'No, il debugger sospende l\'esecuzione prima di eseguire l\'istruzione evidenziata.',
          'Il breakpoint cancella l\'istruzione.'
        ],
        answer: 1,
        why: 'Per vedere il valore dopo un\'assegnazione conviene mettere il breakpoint sulla prima istruzione successiva.'
      },
      {
        q: 'Nell\'esempio di somma (a = 1, b = 2, result = a + b), qual è lo stato delle variabili al breakpoint prima di printf?',
        opts: [
          'a = 1, b = 2, result non inizializzata',
          'a = 1, b = 2, result = 3',
          'Tutte uguali a 0'
        ],
        answer: 1,
        why: 'Le dichiarazioni e result = a + b sono già state eseguite prima di fermarsi su printf.'
      },
      {
        q: 'Qual è la differenza tra Step Successivo (Over) e Step Interno (Into)?',
        opts: [
          'Step Over esegue la funzione chiamata senza entrarvi; Step Into entra nel suo codice quando disponibile.',
          'Step Over cancella il breakpoint.',
          'Step Into salta l\'istruzione senza eseguirla.'
        ],
        answer: 0,
        why: 'Usa Step Over per non entrare nelle librerie standard come printf.'
      },
      {
        q: 'Cosa fa Step Esterno (Step Out) quando ci si trova dentro una funzione?',
        opts: [
          'Annulla le istruzioni rimanenti della funzione.',
          'Completa normalmente la funzione corrente fino al ritorno al chiamante.',
          'Chiude Dev-C++.'
        ],
        answer: 1,
        why: 'Step Out esegue fino al ritorno al chiamante senza saltare le istruzioni rimaste.'
      },
      {
        q: 'Quale valore ha la variabile locale "int result;" appena dichiarata senza inizializzazione?',
        opts: [
          'È sempre garantito che sia 0.',
          'Non è determinato dal programma (non inizializzata).',
          'È automaticamente uguale ad a + b.'
        ],
        answer: 1,
        why: 'Non bisogna leggere o aspettarsi zero da una variabile locale prima di assegnarle un valore valido.'
      },
      {
        q: 'A cosa serve "Nuova Osservazione" (Watch) nella scheda Debug?',
        opts: [
          'Ad aggiungere un nome di variabile da osservare mentre l\'esecuzione è sospesa.',
          'A salvare il file con estensione .exe.',
          'A cambiare compilatore.'
        ],
        answer: 0,
        why: 'Permette di confrontare i valori attesi e quelli reali passo dopo passo.'
      }
    ]);
  }

  function init() {
    initDebugger();
    initStepDiagram();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
