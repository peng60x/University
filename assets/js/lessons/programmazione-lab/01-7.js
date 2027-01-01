/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.7 Altri strumenti UNIX
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 3: MACCHINA A STATI JOB CONTROL ================= */
  function initJobControl() {
    var badge = document.getElementById('jc-badge');
    var term = document.getElementById('jc-term');
    var btns = document.getElementById('jc-btns');
    var resetBtn = document.getElementById('jc-reset');
    var elFg = document.getElementById('jc-fg');
    var elStop = document.getElementById('jc-stop');
    var elBg = document.getElementById('jc-bg');
    var elEnd = document.getElementById('jc-end');
    if (!badge || !term || !btns || !resetBtn || !elFg) return;

    var state = 'fg'; // fg | stop | bg | end
    var log = [];

    function setSvgState(s) {
      elFg.setAttribute('class', 'jc-state' + (s === 'fg' ? ' is-cur' : ''));
      elStop.setAttribute('class', 'jc-state' + (s === 'stop' ? ' is-cur-warn' : ''));
      elBg.setAttribute('class', 'jc-state' + (s === 'bg' ? ' is-cur-ok' : ''));
      elEnd.setAttribute('class', 'jc-state' + (s === 'end' ? ' is-cur-risk' : ''));
    }

    function render() {
      setSvgState(state);
      var labels = {
        fg: ['Foreground', 'chip accent'],
        stop: ['Sospeso (Stopped)', 'chip warn'],
        bg: ['Background (Running)', 'chip ok'],
        end: ['Terminato', 'chip risk']
      };
      badge.textContent = labels[state][0];
      badge.className = labels[state][1];

      btns.querySelectorAll('button[data-jc]').forEach(function (b) {
        var ev = b.getAttribute('data-jc');
        var enabled = false;
        if (state === 'fg') enabled = (ev === 'ctrlz' || ev === 'ctrlc');
        else if (state === 'stop') enabled = (ev === 'bg' || ev === 'fg' || ev === 'kill');
        else if (state === 'bg') enabled = (ev === 'fg' || ev === 'kill');
        b.disabled = !enabled;
      });

      term.innerHTML = log.join('\n');
      term.scrollTop = term.scrollHeight;
    }

    function reset() {
      state = 'fg';
      log = [
        '<span class="term-prompt">$</span> <span class="term-cmd">sleep 60</span>',
        '<span class="term-dim">(in esecuzione in foreground · PID 1250 · usa Ctrl+Z o Ctrl+C)</span>'
      ];
      render();
    }

    btns.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-jc]');
      if (!b || b.disabled) return;
      var ev = b.getAttribute('data-jc');
      if (ev === 'ctrlz' && state === 'fg') {
        state = 'stop';
        log.push('^Z');
        log.push('<span class="term-hi">[1]+  Stopped                 sleep 60</span>');
        log.push('<span class="term-prompt">$</span> <span class="term-cmd">jobs -l</span>');
        log.push('[1]+  1250 Stopped                 sleep 60');
      } else if (ev === 'bg' && state === 'stop') {
        state = 'bg';
        log.push('<span class="term-prompt">$</span> <span class="term-cmd">bg %1</span>');
        log.push('[1]+ sleep 60 &');
      } else if (ev === 'fg' && (state === 'stop' || state === 'bg')) {
        state = 'fg';
        log.push('<span class="term-prompt">$</span> <span class="term-cmd">fg %1</span>');
        log.push('sleep 60 <span class="term-dim">(tornato in foreground)</span>');
      } else if (ev === 'ctrlc' && state === 'fg') {
        state = 'end';
        log.push('^C <span class="term-err">(SIGINT inviato al foreground)</span>');
        log.push('<span class="term-dim">Processo 1250 terminato. Prompt libero.</span>');
      } else if (ev === 'kill' && state === 'bg') {
        state = 'end';
        log.push('<span class="term-prompt">$</span> <span class="term-cmd">kill %1</span>');
        log.push('<span class="term-err">[1]+  Terminated              sleep 60</span>');
      } else if (ev === 'kill' && state === 'stop') {
        state = 'end';
        log.push('<span class="term-prompt">$</span> <span class="term-cmd">kill -9 %1</span>');
        log.push('<span class="term-err">[1]+  Killed                  sleep 60</span>');
        log.push('<span class="term-dim">(Su un job sospeso SIGTERM resta in attesa fino a SIGCONT; per terminarlo subito serve SIGKILL: kill -9 %1.)</span>');
      }
      render();
    });

    resetBtn.addEventListener('click', reset);
    reset();
  }

  /* ================= FIG. 4: SEGNALI kill ================= */
  function initSignals() {
    var group = document.getElementById('sig-btns');
    var cmdEl = document.getElementById('sig-cmd');
    var chipEl = document.getElementById('sig-chip');
    var descEl = document.getElementById('sig-desc');
    if (!group || !cmdEl || !chipEl || !descEl) return;

    var data = {
      term: { cmd: 'kill 1250', chip: 'Intercettabile', cls: 'chip ok', desc: 'Invia SIGTERM (uguale a kill -TERM 1250): richiesta cortese di terminazione che permette al programma di salvare dati o chiudersi in modo ordinato.' },
      stop: { cmd: 'kill -STOP 1250', chip: 'Sospende', cls: 'chip warn', desc: 'Sospende temporaneamente il processo. In Bash sostituisce il comando storico csh "stop %n" (es. kill -STOP %1).' },
      cont: { cmd: 'kill -CONT 1250', chip: 'Riprende', cls: 'chip accent', desc: 'Richiede al sistema di riprendere l\'esecuzione di un processo sospeso.' },
      kill: { cmd: 'kill -9 1250', chip: 'Non intercettabile', cls: 'chip risk', desc: 'Invia SIGKILL (terminazione forzata): il programma non può salvare dati né effettuare pulizia. Usare solo se SIGTERM non basta.' }
    };

    UI.tabs(group, 'button[data-sig]', function (btn) {
      var d = data[btn.getAttribute('data-sig')];
      if (!d) return;
      cmdEl.textContent = d.cmd;
      chipEl.textContent = d.chip;
      chipEl.className = d.cls;
      descEl.textContent = d.desc;
    });
  }

  /* ================= FIG. 5: COMPILAZIONE C (cc) ================= */
  function initCcPipeline() {
    var group = document.getElementById('cc-btns');
    var svg = document.getElementById('cc-svg');
    var term = document.getElementById('cc-term');
    if (!group || !svg || !term) return;

    function box(x, y, w, h, title, sub, cls) {
      return (
        '<rect class="node-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(title) + '</text>' +
        '<text class="dim-t" x="' + (x + w / 2) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="9.5">' + esc(sub) + '</text>'
      );
    }

    var views = {
      std: {
        svg:
          box(18, 30, 146, 58, 'stampa.c', 'sorgente C', '') +
          '<path class="edge-path is-hot" d="M164 59 H216" marker-end="url(#ah-accent)"/>' +
          box(218, 30, 186, 58, 'Compilatore', 'c17 · Wall · Wextra · pedantic', 'is-key') +
          '<path class="edge-path is-hot" d="M404 59 H456" marker-end="url(#ah-accent)"/>' +
          box(458, 30, 152, 58, 'Linker', 'file oggetto → exe', '') +
          '<path class="edge-path is-ok" d="M610 59 H662" marker-end="url(#ah-ok)"/>' +
          box(664, 30, 156, 58, './stampa', 'eseguibile pronto', 'is-ok'),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">cc -std=c17 -Wall -Wextra -pedantic stampa.c -o stampa && ./stampa</span>\nil mio primo programma'
      },
      out: {
        svg:
          box(18, 30, 156, 58, 'stampa.c', 'sorgente C', '') +
          '<path class="edge-path is-hot" d="M174 59 H248" marker-end="url(#ah-accent)"/>' +
          box(250, 30, 198, 58, 'cc -o stampa', 'compila + collega', 'is-key') +
          '<path class="edge-path is-ok" d="M448 59 H522" marker-end="url(#ah-ok)"/>' +
          box(524, 30, 140, 58, 'stampa', 'nome scelto', 'is-ok') +
          '<path class="edge-path is-ok" d="M664 59 H700" marker-end="url(#ah-ok)"/>' +
          box(702, 30, 118, 58, './stampa', 'esecuzione', ''),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">cc stampa.c -o stampa && ./stampa</span>\nil mio primo programma'
      },
      aout: {
        svg:
          box(18, 30, 166, 58, 'stampa.c', 'sorgente C', '') +
          '<path class="edge-path is-hot" d="M184 59 H266" marker-end="url(#ah-accent)"/>' +
          box(268, 30, 186, 58, 'cc stampa.c', 'senza opzione -o', 'is-key') +
          '<path class="edge-path is-ok" d="M454 59 H536" marker-end="url(#ah-ok)"/>' +
          box(538, 30, 280, 58, 'a.out (nome predefinito)', 'avvia con ./a.out', 'is-ok'),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">cc stampa.c && ./a.out</span>\nil mio primo programma'
      },
      sep: {
        svg:
          box(18, 30, 136, 58, 'stampa.c', 'sorgente C', '') +
          '<path class="edge-path is-hot" d="M154 59 H214" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t dim-t" x="184" y="48" text-anchor="middle" font-size="9">cc -c</text>' +
          box(216, 30, 152, 58, 'stampa.o', 'file oggetto (no link)', 'is-warn') +
          '<path class="edge-path is-hot" d="M368 59 H444" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t dim-t" x="406" y="48" text-anchor="middle" font-size="9">linking</text>' +
          box(446, 30, 162, 58, 'cc stampa.o', '-o stampa', 'is-key') +
          '<path class="edge-path is-ok" d="M608 59 H666" marker-end="url(#ah-ok)"/>' +
          box(668, 30, 150, 58, 'stampa', 'eseguibile finale', 'is-ok'),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">cc -c stampa.c -o stampa.o</span>   <span class="term-dim"># solo compilazione → file oggetto</span>\n<span class="term-prompt">$</span> <span class="term-cmd">cc stampa.o -o stampa</span>      <span class="term-dim"># collegamento → eseguibile</span>'
      }
    };

    function render(key) {
      var v = views[key];
      if (!v) return;
      svg.innerHTML = v.svg;
      term.innerHTML = v.term;
    }

    UI.tabs(group, 'button[data-cc]', function (btn) {
      render(btn.getAttribute('data-cc'));
    });
    render('std');
  }

  /* ================= FIG. 6: ESERCIZIO FINALE ================= */
  function initFinalEx() {
    var group = document.getElementById('fin-btns');
    var term = document.getElementById('fin-term');
    if (!group || !term) return;

    function render(part) {
      if (part === 'a') {
        term.innerHTML =
          '<span class="term-prompt">$</span> <span class="term-cmd">cc -std=c17 -Wall -Wextra -pedantic main.c -o programma</span>\n' +
          '<span class="term-prompt">$</span> <span class="term-cmd">./programma</span>\n' +
          '<span class="term-hi">Laboratorio di Programmazione I</span>\n' +
          '<span class="term-prompt">$</span> <span class="term-cmd">./programma &gt; risultato.txt && cat risultato.txt</span>\n' +
          'Laboratorio di Programmazione I';
      } else {
        term.innerHTML =
          '<span class="term-prompt">$</span> <span class="term-cmd">sleep 60 &amp;</span>\n' +
          '[1] 1250\n' +
          '<span class="term-prompt">$</span> <span class="term-cmd">jobs -l</span>\n' +
          '[1]+  1250 Running                 sleep 60 &amp;\n' +
          '<span class="term-prompt">$</span> <span class="term-cmd">kill %1</span>\n' +
          '<span class="term-err">[1]+  Terminated              sleep 60</span>\n' +
          '<span class="term-prompt">$</span> <span class="term-cmd">jobs</span>\n' +
          '<span class="term-dim">(nessun job attivo)</span>';
      }
    }

    UI.tabs(group, 'button[data-fin]', function (btn) {
      render(btn.getAttribute('data-fin'));
    });
    render('a');
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza tra un programma e un processo?',
        opts: [
          'Il programma è il file di istruzioni memorizzato; il processo è un\'istanza in esecuzione identificata da un PID.',
          'Un processo non può essere eseguito più di una volta.',
          'Sono due nomi identici per la directory /proc.'
        ],
        answer: 0,
        why: 'Lo stesso programma può generare più processi contemporanei, ciascuno con il proprio PID.'
      },
      {
        q: 'Nell\'output "[1] 1250" dopo "sleep 60 &", cosa rappresentano 1 e 1250?',
        opts: [
          '1 è il PID e 1250 sono i secondi rimasti.',
          '1 è il numero del job nella shell corrente e 1250 è il PID del processo.',
          'Sono entrambi permessi ottali.'
        ],
        answer: 1,
        why: 'Numero del job (locale alla shell) e PID non coincidono necessariamente.'
      },
      {
        q: 'Qual è la differenza tra Ctrl+C e Ctrl+Z nel terminale?',
        opts: [
          'Ctrl+C invia SIGINT (normalmente interrompe); Ctrl+Z invia SIGTSTP (normalmente sospende il job).',
          'Ctrl+Z elimina i file correnti; Ctrl+C li salva.',
          'Sono scorciatoie identiche.'
        ],
        answer: 0,
        why: 'Un job sospeso con Ctrl+Z può essere ripreso con bg %n o fg %n.'
      },
      {
        q: 'Perché conviene usare SIGTERM (kill PID) prima di SIGKILL (kill -9 PID)?',
        opts: [
          'Perché SIGTERM consente al programma di intercettare la richiesta, salvare dati e chiudersi in modo ordinato, mentre SIGKILL forza la terminazione senza pulizia.',
          'Perché kill -9 funziona solo sui file .txt.',
          'Perché SIGTERM non termina mai il processo.'
        ],
        answer: 0,
        why: 'SIGKILL non può essere intercettato dal processo.'
      },
      {
        q: 'Quale nome predefinito assume l\'eseguibile prodotto da "cc stampa.c" senza opzione -o?',
        opts: ['stampa.o', 'a.out', 'main.sh'],
        answer: 1,
        why: 'Tradizionalmente cc senza -o produce a.out, avviabile con ./a.out.'
      },
      {
        q: 'Cosa produce il comando "cc -c stampa.c -o stampa.o"?',
        opts: [
          'Il file oggetto senza il collegamento finale.',
          'Un file di testo con i commenti estratti.',
          'L\'eseguibile finale pronto al lancio.'
        ],
        answer: 0,
        why: 'Per ottenere l\'eseguibile bisogna poi collegare il file oggetto con cc stampa.o -o stampa.'
      },
      {
        q: 'Quale strumento è consigliato oggi al posto del protocollo storico rlogin?',
        opts: ['biff', 'SSH', 'finger'],
        answer: 1,
        why: 'rlogin non cifra normalmente la sessione; SSH è l\'alternativa moderna cifrata.'
      },
      {
        q: 'Cosa fa il comando "lint file.c" citato nella scheda UNIX?',
        opts: [
          'Esegue un\'analisi statica del codice C senza produrre un eseguibile.',
          'Compila file.c in Fortran 77.',
          'Registra la sessione del terminale.'
        ],
        answer: 0,
        why: 'lint segnala potenziali problemi nel codice; per compilare C si usa cc.'
      }
    ]);
  }

  function init() {
    initJobControl();
    initSignals();
    initCcPipeline();
    initFinalEx();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
