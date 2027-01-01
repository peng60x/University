/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 00.1 Dev-C++: installazione, compilazione ed esecuzione
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  function bindActivate(el, fn) {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    });
  }

  /* ================= FIG. 2: MAPPA IDE DEV-C++ ================= */
  function initIdeMap() {
    var zones = document.querySelectorAll('.ide-zone[data-iz]');
    var titleEl = document.getElementById('iz-title');
    var descEl = document.getElementById('iz-desc');
    if (!zones.length || !titleEl || !descEl) return;

    var info = {
      menu: { title: 'Barra dei menu', desc: 'Contiene comandi come File, Modifica, Cerca, Visualizza, Progetto, Esegui e Strumenti.' },
      toolbar: { title: 'Barra degli strumenti', desc: 'Richiama rapidamente operazioni frequenti tramite icone: Nuovo, Salva, Compila (F9), Esegui (F10), Compila & Esegui (F11).' },
      compiler: { title: 'Selettore del compilatore', desc: 'Mostra la configurazione attiva (nello screenshot della guida: TDM-GCC 4.8.1 32-bit Release).' },
      side: { title: 'Pannello laterale', desc: 'Include le schede per progetti, classi e debug.' },
      editor: { title: "Area centrale dell'editor", desc: "Spazio in cui si scrive il programma. Prima del salvataggio può chiamarsi SenzaTitolo1; l'asterisco (*) indica modifiche non salvate." },
      bottom: { title: 'Pannello inferiore', desc: 'Mostra informazioni del compilatore, Log di Compilazione, debug e altri risultati.' }
    };

    function select(key) {
      var d = info[key];
      if (!d) return;
      zones.forEach(function (z) {
        z.classList.toggle('is-selected', z.getAttribute('data-iz') === key);
      });
      titleEl.textContent = d.title;
      descEl.textContent = d.desc;
    }

    zones.forEach(function (z) {
      bindActivate(z, function () { select(z.getAttribute('data-iz')); });
    });
  }

  /* ================= FIG. 3: ESTENSIONI FILE ================= */
  function initExtCompare() {
    var group = document.getElementById('ext-btns');
    var nameEl = document.getElementById('ext-name');
    var chipEl = document.getElementById('ext-chip');
    var descEl = document.getElementById('ext-desc');
    if (!group || !nameEl || !chipEl || !descEl) return;

    var data = {
      c: { name: 'main.c', chip: 'Corretto per C', cls: 'chip ok', desc: "File sorgente scritto in linguaggio C: viene trattato dall'IDE e dal compilatore come programma C." },
      cpp: { name: 'main.cpp', chip: 'C++', cls: 'chip warn', desc: 'File sorgente destinato normalmente alla compilazione come C++, linguaggio distinto da C.' },
      txt: { name: 'main.txt', chip: 'File di testo', cls: 'chip warn', desc: "Comune file di testo, non identificato come sorgente C dall'estensione." },
      ctxt: { name: 'main.c.txt', chip: 'Errore tipico Windows', cls: 'chip risk', desc: 'Può capitare quando Windows nasconde le estensioni note. Abilita le estensioni in Esplora file per evitarlo.' },
      exe: { name: 'main.exe', chip: 'Eseguibile', cls: 'chip accent', desc: 'Possibile file eseguibile Windows ottenuto dopo la compilazione e il collegamento.' }
    };

    UI.tabs(group, 'button[data-ext]', function (btn) {
      var d = data[btn.getAttribute('data-ext')];
      if (!d) return;
      nameEl.textContent = d.name;
      chipEl.textContent = d.chip;
      chipEl.className = d.cls;
      descEl.textContent = d.desc;
    });
  }

  /* ================= FIG. 4: ISPETTORE HELLO WORLD ================= */
  function initHelloInspect() {
    var list = document.getElementById('hw-lines');
    var chip = document.getElementById('hw-chip');
    var title = document.getElementById('hw-title');
    var desc = document.getElementById('hw-desc');
    if (!list || !chip || !title || !desc) return;

    var rows = [
      { chip: 'Intestazione I/O', cls: 'chip accent', title: '#include <stdio.h>', desc: 'Include le dichiarazioni delle funzioni standard di input e output, tra cui printf. È necessaria in questo programma.' },
      { chip: 'Opzionale qui', cls: 'chip', title: '#include <stdlib.h>', desc: "Presente nell'esempio originale del PDF (memoria dinamica, conversioni), ma non usata qui: può anche essere rimossa." },
      { chip: 'Punto di ingresso', cls: 'chip accent', title: 'int main(int argc, char *argv[]) {', desc: 'int = valore intero restituito; argc = numero argomenti; argv = argomenti come stringhe. In assenza di argomenti si può usare int main(void).' },
      { chip: 'Stampa', cls: 'chip ok', title: 'printf("hello, world!");', desc: 'Stampa il messaggio tra virgolette; il punto e virgola è obbligatorio. Non contiene \\n, quindi non va a capo.' },
      { chip: 'Terminazione', cls: 'chip ok', title: 'return 0;', desc: 'Restituisce 0 al sistema operativo (successo convenzionale). Non garantisce da solo la correttezza logica.' },
      { chip: 'Chiusura blocco', cls: 'chip', title: '}', desc: 'Chiude il corpo della funzione main delimitato dalle parentesi graffe.' }
    ];

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.ci-btn[data-hw]');
      if (!btn) return;
      var i = parseInt(btn.getAttribute('data-hw'), 10);
      var r = rows[i];
      if (!r) return;
      list.querySelectorAll('.ci-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      chip.textContent = r.chip;
      chip.className = r.cls;
      title.textContent = r.title;
      desc.textContent = r.desc;
    });
  }

  /* ================= FIG. 5: DIAGNOSTICA ';' MANCANTE ================= */
  function initErrSim() {
    var group = document.getElementById('err-btns');
    var linesEl = document.getElementById('err-lines');
    var chipEl = document.getElementById('err-chip');
    var titleEl = document.getElementById('err-title');
    var descEl = document.getElementById('err-desc');
    var termEl = document.getElementById('err-term');
    if (!group || !linesEl || !chipEl || !titleEl || !descEl || !termEl) return;

    function render(mode) {
      if (mode === 'bug') {
        linesEl.innerHTML =
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">1</span><code>#include &lt;stdio.h&gt;</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">2</span><code>#include &lt;stdlib.h&gt;</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">3</span><code>int main(int argc, char *argv[]) {</code></div>' +
          '<div class="ci-btn ci-btn--static is-warn-cause"><span class="ci-ln">4</span><code>    printf("hello, world!")   /* manca ; */</code></div>' +
          '<div class="ci-btn ci-btn--static is-err"><span class="ci-ln">5</span><code>    return 0;   /* riga segnalata */</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">6</span><code>}</code></div>';
        chipEl.textContent = 'Errors: 1';
        chipEl.className = 'chip risk';
        titleEl.textContent = 'Riga 5 evidenziata, causa reale alla riga 4';
        descEl.textContent = "Il compilatore si accorge dell'assenza del punto e virgola solo quando incontra return. L'errore sul Makefile è una conseguenza.";
        termEl.innerHTML =
          '<span class="term-err">[Error] expected \';\' before \'return\'</span>\n' +
          '<span class="term-dim">[Build Error] Makefile.win: recipe for target \'main.o\' failed</span>\n' +
          '<span class="term-hi">→ Azione: aggiungi ; alla riga 4, salva e ricompila (F9).</span>';
      } else {
        linesEl.innerHTML =
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">1</span><code>#include &lt;stdio.h&gt;</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">2</span><code>#include &lt;stdlib.h&gt;</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">3</span><code>int main(int argc, char *argv[]) {</code></div>' +
          '<div class="ci-btn ci-btn--static is-active"><span class="ci-ln">4</span><code>    printf("hello, world!");</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">5</span><code>    return 0;</code></div>' +
          '<div class="ci-btn ci-btn--static"><span class="ci-ln">6</span><code>}</code></div>';
        chipEl.textContent = 'Errors: 0 · Warnings: 0';
        chipEl.className = 'chip ok';
        titleEl.textContent = 'Compilazione riuscita';
        descEl.textContent = 'Dopo aver salvato il file corretto e ricompilato, puoi eseguire il programma aggiornato con F10 (oppure usare F11).';
        termEl.innerHTML =
          '<span class="term-ok">Compilation results...</span>\n' +
          'Errors: 0 · Warnings: 0\n' +
          '<span class="term-dim">Output Console (F10):</span>\n' +
          '<span class="term-hi">hello, world!</span>';
      }
    }

    UI.tabs(group, 'button[data-er]', function (btn) {
      render(btn.getAttribute('data-er'));
    });
    render('bug');
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale estensione va scelta quando si salva un nuovo file sorgente C in Dev-C++?',
        opts: ['C++ source files (*.cpp)', 'C source files (*.c)', 'Text files (*.txt)'],
        answer: 1,
        why: 'Salvare con estensione .c permette all\'IDE e al compilatore di trattare il file come codice C.'
      },
      {
        q: 'Che cosa indica l\'asterisco (*) accanto al nome del file nella scheda dell\'editor?',
        opts: [
          'Che il file contiene errori di sintassi.',
          'Che esistono modifiche non ancora salvate.',
          'Che il programma è in esecuzione.'
        ],
        answer: 1,
        why: 'Prima di compilare conviene sempre salvare il file.'
      },
      {
        q: 'Nella guida Dev-C++, quale scorciatoia esegue "Compila & Esegui"?',
        opts: ['F9', 'F10', 'F11'],
        answer: 2,
        why: 'F9 compila, F10 esegue l\'eseguibile già pronto, F11 compila e avvia, F12 riassembla tutto.'
      },
      {
        q: 'Perché dopo aver modificato il codice sorgente non basta premere F10 (Esegui)?',
        opts: [
          'Perché il vecchio eseguibile .exe può ancora esistere e verrebbe lanciata la versione precedente.',
          'Perché F10 cancella il sorgente.',
          'Perché F10 funziona solo con main.cpp.'
        ],
        answer: 0,
        why: 'Modificare non significa ricompilare: occorre salvare e ricompilare (F9 o F11).'
      },
      {
        q: 'Nel messaggio "[Error] expected \';\' before \'return\'", dove si trova normalmente il problema reale?',
        opts: [
          'Dentro il file stdio.h.',
          'Nella riga precedente a return (es. chiamata printf senza ;).',
          'Sempre nell\'ultima parentesi graffa.'
        ],
        answer: 1,
        why: 'Il compilatore rileva il punto e virgola mancante quando incontra l\'istruzione successiva.'
      },
      {
        q: 'Nel programma "hello, world!" del PDF, l\'intestazione #include <stdlib.h> è indispensabile?',
        opts: [
          'Sì, serve per printf.',
          'No, il programma non usa alcuna funzione dichiarata in stdlib.h e può essere rimossa.',
          'Sì, senza di essa return 0 non compila.'
        ],
        answer: 1,
        why: 'Solo <stdio.h> è necessaria in questo esempio per dichiarare printf.'
      },
      {
        q: 'Che differenza c\'è tra un errore e un avviso (warning) di compilazione?',
        opts: [
          'L\'errore impedisce normalmente di ottenere il nuovo eseguibile; il warning segnala un potenziale problema ma spesso permette di terminare la compilazione.',
          'Non esiste alcuna differenza.',
          'I warning indicano sempre errori di battitura nel Makefile.'
        ],
        answer: 0,
        why: 'Inoltre, anche con 0 errori e 0 warning possono esistere errori logici.'
      },
      {
        q: 'Da dove provengono nella console di Dev-C++ il tempo di esecuzione e "Premere un tasto per continuare"?',
        opts: [
          'Dalla nostra chiamata printf("hello, world!").',
          'Dallo strumento di avvio della console dell\'IDE.',
          'Da stdlib.h.'
        ],
        answer: 1,
        why: 'La nostra istruzione stampa esclusivamente "hello, world!" (senza a capo finale).'
      }
    ]);
  }

  function init() {
    initIdeMap();
    initExtCompare();
    initHelloInspect();
    initErrSim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
