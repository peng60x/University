/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.2 Ambiente di lavoro e shell Bash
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

  /* ================= FIG. 1: STEPPER FLUSSO ls ================= */
  function initCmdFlow() {
    var prevBtn = document.getElementById('ls-prev');
    var playBtn = document.getElementById('ls-play');
    var nextBtn = document.getElementById('ls-next');
    var scrubEl = document.getElementById('ls-scrub');
    var stepNum = document.getElementById('ls-step-num');
    var stepText = document.getElementById('ls-step-text');
    if (!prevBtn || !stepNum || !stepText) return;

    var steps = [
      {
        text: "L'utente digita ls nel terminale e preme Invio; il terminale trasmette il comando alla shell.",
        active: ['fn-user', 'fn-term'],
        done: [],
        edges: ['fe-1', 'fe-2']
      },
      {
        text: "La shell Bash interpreta il comando ls, verifica sintassi e argomenti e riconosce che è un programma esterno.",
        active: ['fn-shell'],
        done: ['fn-user', 'fn-term'],
        edges: ['fe-2', 'fe-3b']
      },
      {
        text: "Viene eseguito il programma esterno ls, che interroga il sistema operativo per leggere i nomi nella directory corrente.",
        active: ['fn-ext', 'fn-os'],
        done: ['fn-user', 'fn-term', 'fn-shell'],
        edges: ['fe-3b', 'fe-4b']
      },
      {
        text: "Le informazioni risultanti vengono restituite e visualizzate come testo nel terminale.",
        active: ['fn-term'],
        done: ['fn-user', 'fn-shell', 'fn-ext', 'fn-os'],
        edges: ['fe-ret']
      }
    ];

    var allNodes = ['fn-user', 'fn-term', 'fn-shell', 'fn-builtin', 'fn-ext', 'fn-os'];
    var allEdges = ['fe-1', 'fe-2', 'fe-3a', 'fe-3b', 'fe-4a', 'fe-4b', 'fe-ret'];

    function render(idx) {
      var st = steps[idx] || steps[0];
      stepNum.textContent = (idx + 1) + ' / ' + steps.length;
      stepText.textContent = st.text;

      allNodes.forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('is-active', st.active.indexOf(id) !== -1);
        el.classList.toggle('is-done', st.done.indexOf(id) !== -1);
        el.classList.toggle('is-dim', st.active.indexOf(id) === -1 && st.done.indexOf(id) === -1);
      });

      allEdges.forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var hot = st.edges.indexOf(id) !== -1;
        el.classList.toggle('is-hot', hot && id !== 'fe-ret');
        el.classList.toggle('is-ok', hot && id === 'fe-ret');
        if (id !== 'fe-ret') {
          el.setAttribute('marker-end', hot ? 'url(#ah-accent)' : 'url(#ah-main)');
        }
      });
    }

    var ctrl = UI.stepper({
      prevBtn: prevBtn,
      playBtn: playBtn,
      nextBtn: nextBtn,
      scrubEl: scrubEl,
      max: steps.length - 1,
      intervalMs: 1600,
      onChange: render
    });
    ctrl.set(0);
  }

  /* ================= FIG. 2: GUI vs CLI ================= */
  function initGuiCli() {
    var group = document.getElementById('mode-switch');
    var cardGui = document.getElementById('card-gui');
    var cardCli = document.getElementById('card-cli');
    var effectEl = document.getElementById('mode-effect');
    if (!group || !cardGui || !cardCli || !effectEl) return;

    UI.tabs(group, 'button[data-mode]', function (btn) {
      var mode = btn.getAttribute('data-mode');
      var isGui = mode === 'gui';
      cardGui.classList.toggle('is-active', isGui);
      cardCli.classList.toggle('is-active', !isGui);
      effectEl.textContent = isGui
        ? 'il file manager apre la stessa directory reale del terminale.'
        : 'cd Documenti sposta la directory corrente della shell sulla stessa cartella aperta dalla GUI.';
    });
  }

  /* ================= FIG. 3: ANATOMIA DEL PROMPT ================= */
  function initPrompt() {
    var lineEl = document.getElementById('prompt-line');
    var presetGroup = document.getElementById('prompt-preset');
    var pdTok = document.getElementById('pd-tok');
    var pdRole = document.getElementById('pd-role');
    var pdDesc = document.getElementById('pd-desc');
    if (!lineEl || !presetGroup || !pdTok || !pdRole || !pdDesc) return;

    var presets = {
      home: [
        { t: 'fabio', cls: 'is-user', role: 'Nome utente', chip: 'chip ok', desc: "Indica il nome dell'utente con cui è aperta la sessione nella shell." },
        { t: '@', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa il nome dell\'utente dal nome del computer (hostname).' },
        { t: 'ubuntu', cls: 'is-user', role: 'Hostname', chip: 'chip ok', desc: 'Nome del computer su cui è in esecuzione la shell.' },
        { t: ':', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa utente@macchina dalla directory corrente.' },
        { t: '~', cls: 'is-path', role: 'Posizione corrente', chip: 'chip accent', desc: 'Directory corrente: qui ~ indica la home dell\'utente (/home/fabio).' },
        { t: '$', cls: 'is-sym', role: 'Utente ordinario', chip: 'chip warn', desc: 'Convenzionalmente indica un utente non amministratore. Non va digitato nei comandi.' }
      ],
      docs: [
        { t: 'fabio', cls: 'is-user', role: 'Nome utente', chip: 'chip ok', desc: "Nome dell'utente collegato." },
        { t: '@', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa utente e nome del computer.' },
        { t: 'ubuntu', cls: 'is-user', role: 'Hostname', chip: 'chip ok', desc: 'Nome del computer.' },
        { t: ':', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa l\'identità dal percorso.' },
        { t: '~/Documenti', cls: 'is-path', role: 'Posizione corrente', chip: 'chip accent', desc: 'Dopo essere entrati in Documenti, il prompt aggiorna il percorso corrente.' },
        { t: '$', cls: 'is-sym', role: 'Utente ordinario', chip: 'chip warn', desc: 'Prompt di un utente non amministratore. Viene mostrato automaticamente.' }
      ],
      root: [
        { t: 'root', cls: 'is-root', role: 'Amministratore', chip: 'chip risk', desc: 'Utente amministratore del sistema con privilegi elevati.' },
        { t: '@', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa utente e nome del computer.' },
        { t: 'ubuntu', cls: 'is-user', role: 'Hostname', chip: 'chip ok', desc: 'Nome del computer.' },
        { t: ':', cls: '', role: 'Separatore', chip: 'chip', desc: 'Separa l\'identità dal percorso.' },
        { t: '/etc', cls: 'is-path', role: 'Posizione corrente', chip: 'chip accent', desc: 'Percorso corrente della sessione amministrativa.' },
        { t: '#', cls: 'is-root', role: 'Prompt root', chip: 'chip risk', desc: 'Il simbolo # è convenzionalmente usato nel prompt dell\'utente root.' }
      ]
    };

    var currentPreset = 'home';
    var activeIdx = 0;

    function render() {
      var list = presets[currentPreset];
      if (activeIdx >= list.length) activeIdx = 0;
      lineEl.innerHTML = list.map(function (tok, i) {
        return '<button type="button" class="p-tok ' + tok.cls + (i === activeIdx ? ' is-active' : '') + '" data-pidx="' + i + '">' + esc(tok.t) + '</button>';
      }).join('') + '<span class="p-cursor" aria-hidden="true"></span>';

      var sel = list[activeIdx];
      pdTok.textContent = sel.t;
      pdRole.textContent = sel.role;
      pdRole.className = sel.chip;
      pdDesc.textContent = sel.desc;
    }

    lineEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.p-tok[data-pidx]');
      if (!btn) return;
      activeIdx = parseInt(btn.getAttribute('data-pidx'), 10) || 0;
      render();
    });

    UI.tabs(presetGroup, 'button[data-pp]', function (btn) {
      currentPreset = btn.getAttribute('data-pp');
      activeIdx = currentPreset === 'root' ? 5 : (currentPreset === 'docs' ? 4 : 0);
      render();
    });

    render();
  }

  /* ================= FIG. 4: SINTASSI COMANDI ================= */
  function initSyntax() {
    var group = document.getElementById('cmd-presets');
    var slotsEl = document.getElementById('cmd-slots');
    var badgeEl = document.getElementById('cs-badge');
    var noteEl = document.getElementById('cs-note');
    if (!group || !slotsEl || !badgeEl || !noteEl) return;

    var specs = {
      'ls-l-doc': {
        badge: 'Sintassi valida',
        cls: 'chip ok',
        note: "ls elenca in formato dettagliato (-l) il contenuto della directory Documenti.",
        slots: [
          { role: 'Comando', val: 'ls', hint: 'operazione: elenca', cls: 'is-cmd' },
          { role: 'Opzione breve', val: '-l', hint: 'elenco dettagliato', cls: 'is-opt' },
          { role: 'Argomento', val: 'Documenti', hint: 'directory bersaglio', cls: 'is-arg' }
        ]
      },
      'ls': {
        badge: 'Senza opzioni né argomenti',
        cls: 'chip ok',
        note: 'Nelle condizioni ordinarie elenca il contenuto non nascosto della directory corrente.',
        slots: [
          { role: 'Comando', val: 'ls', hint: 'operazione: elenca', cls: 'is-cmd' },
          { role: 'Opzioni', val: '(nessuna)', hint: 'facoltativo', cls: 'is-empty' },
          { role: 'Argomenti', val: '(nessuno)', hint: 'usa directory corrente', cls: 'is-empty' }
        ]
      },
      'ls-a': {
        badge: 'Opzione breve',
        cls: 'chip accent',
        note: 'Con GNU ls, -a mostra anche i file nascosti (quelli che iniziano con un punto).',
        slots: [
          { role: 'Comando', val: 'ls', hint: 'operazione: elenca', cls: 'is-cmd' },
          { role: 'Opzione breve', val: '-a', hint: 'trattino singolo', cls: 'is-opt' },
          { role: 'Argomenti', val: '(nessuno)', hint: 'directory corrente', cls: 'is-empty' }
        ]
      },
      'ls-all': {
        badge: 'Opzione lunga',
        cls: 'chip accent',
        note: 'Equivalente a ls -a in GNU ls: le opzioni lunghe usano due trattini (--).',
        slots: [
          { role: 'Comando', val: 'ls', hint: 'operazione: elenca', cls: 'is-cmd' },
          { role: 'Opzione lunga', val: '--all', hint: 'doppio trattino', cls: 'is-opt' },
          { role: 'Argomenti', val: '(nessuno)', hint: 'directory corrente', cls: 'is-empty' }
        ]
      },
      'pwd': {
        badge: 'Case-sensitive: valido',
        cls: 'chip ok',
        note: 'Scritto in minuscolo, pwd mostra il percorso assoluto della directory corrente.',
        slots: [
          { role: 'Comando', val: 'pwd', hint: 'minuscolo riconosciuto', cls: 'is-cmd' }
        ]
      },
      'PWD': {
        badge: 'command not found',
        cls: 'chip risk',
        note: 'Bash distingue maiuscole e minuscole: PWD non è riconosciuto come il comando pwd (esiste però la variabile d\'ambiente $PWD).',
        slots: [
          { role: 'Non valido', val: 'PWD', hint: 'maiuscole ≠ minuscole', cls: 'is-err' }
        ]
      }
    };

    function render(key) {
      var sp = specs[key];
      if (!sp) return;
      badgeEl.textContent = sp.badge;
      badgeEl.className = sp.cls;
      noteEl.textContent = sp.note;
      slotsEl.innerHTML = sp.slots.map(function (s) {
        return (
          '<div class="cmd-slot ' + s.cls + '">' +
            '<span class="cs-role">' + esc(s.role) + '</span>' +
            '<span class="cs-val">' + esc(s.val) + '</span>' +
            '<span class="cs-hint">' + esc(s.hint) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    UI.tabs(group, 'button[data-cmd]', function (btn) {
      render(btn.getAttribute('data-cmd'));
    });

    render('ls-l-doc');
  }

  /* ================= FIG. 6: SIMULATORE TAB ================= */
  function initTabSim() {
    var term = document.getElementById('tab-term');
    var group = document.getElementById('tab-scenarios');
    var pressBtn = document.getElementById('tab-press-btn');
    var resetBtn = document.getElementById('tab-reset-btn');
    var statusEl = document.getElementById('tab-status');
    if (!term || !group || !pressBtn || !resetBtn || !statusEl) return;

    var scenario = 'unique';
    var presses = 0;

    function promptPrefix() {
      return '<span class="term-prompt">fabio@ubuntu</span>:<span class="term-path">~</span>$ ';
    }

    function render() {
      statusEl.textContent = presses + (presses === 1 ? ' pressione di TAB' : ' pressioni di TAB');
      if (scenario === 'unique') {
        if (presses === 0) {
          term.innerHTML = promptPrefix() + '<span class="term-cmd">cd Doc</span><span class="term-dim">▮</span>\n<span class="term-dim">Contenuto home: Documenti/  Scaricati/  Scrivania/  Immagini/</span>';
        } else {
          term.innerHTML = promptPrefix() + '<span class="term-cmd">cd Documenti/</span><span class="term-dim">▮</span>\n<span class="term-warn">Corrispondenza univoca: completamento automatico al primo TAB.</span>';
        }
      } else {
        if (presses === 0) {
          term.innerHTML = promptPrefix() + '<span class="term-cmd">cd S</span><span class="term-dim">▮</span>\n<span class="term-dim">Contenuto home: Documenti/  Scaricati/  Scrivania/  Immagini/</span>';
        } else if (presses === 1) {
          term.innerHTML = promptPrefix() + '<span class="term-cmd">cd Sc</span><span class="term-dim">▮</span>\n<span class="term-warn">Primo TAB: Bash completa il prefisso comune "Sc". Premi TAB una seconda volta per elencare le alternative.</span>';
        } else {
          term.innerHTML =
            promptPrefix() + '<span class="term-cmd">cd Sc</span>\n' +
            'Scaricati/  Scrivania/\n' +
            promptPrefix() + '<span class="term-cmd">cd Sc</span><span class="term-dim">▮</span>';
        }
      }
    }

    pressBtn.addEventListener('click', function () {
      var max = scenario === 'unique' ? 1 : 2;
      presses = Math.min(max, presses + 1);
      render();
    });

    resetBtn.addEventListener('click', function () {
      presses = 0;
      render();
    });

    UI.tabs(group, 'button[data-tsc]', function (btn) {
      scenario = btn.getAttribute('data-tsc');
      presses = 0;
      render();
    });

    render();
  }

  /* ================= FIG. 7: PIPELINE EDITOR -> COMPILATORE ================= */
  function initPipeline() {
    var nodes = document.querySelectorAll('.pipe-node[data-pipe]');
    var titleEl = document.getElementById('pipe-title');
    var descEl = document.getElementById('pipe-desc');
    if (!nodes.length || !titleEl || !descEl) return;

    var info = {
      editor: {
        title: 'Editor di testo (Gedit o altro)',
        desc: 'Scrive e modifica il codice sorgente C salvandolo come file di testo .c. Non compila né esegue il programma.'
      },
      source: {
        title: 'main.c (codice sorgente)',
        desc: 'File di testo contenente le istruzioni C scritte dall\'utente, salvato nella directory desiderata.'
      },
      compiler: {
        title: 'Compilatore C',
        desc: 'Traduce il codice sorgente in un programma eseguibile, quando la compilazione e il collegamento riescono.'
      },
      exe: {
        title: 'File eseguibile',
        desc: 'Risultato della compilazione pronto per essere eseguito dal sistema operativo.'
      },
      run: {
        title: 'Esecuzione nel terminale',
        desc: 'La shell interpreta il comando di avvio e il terminale mostra l\'output testuale del programma.'
      }
    };

    function select(key) {
      var d = info[key];
      if (!d) return;
      nodes.forEach(function (n) {
        n.classList.toggle('is-selected', n.getAttribute('data-pipe') === key);
      });
      titleEl.textContent = d.title;
      descEl.textContent = d.desc;
    }

    nodes.forEach(function (n) {
      bindActivate(n, function () {
        select(n.getAttribute('data-pipe'));
      });
    });
  }

  /* ================= FIG. 8: PRIMA SESSIONE PRATICA ================= */
  function initPracticeTerm() {
    var term = document.getElementById('prac-term');
    var clearBtn = document.getElementById('prac-clear-btn');
    var quitManBtn = document.getElementById('man-quit-btn');
    var runBtns = document.querySelectorAll('[data-run]');
    if (!term || !clearBtn || !quitManBtn) return;

    var lines = [];
    var inMan = false;

    function promptLine(cmd) {
      return '<span class="term-prompt">fabio@ubuntu</span>:<span class="term-path">~</span>$ <span class="term-cmd">' + esc(cmd) + '</span>';
    }

    function render() {
      if (inMan) {
        term.innerHTML =
          '<span class="term-warn">LS(1)                       User Commands                       LS(1)</span>\n\n' +
          '<span class="term-cmd">NAME</span>\n    ls - list directory contents\n\n' +
          '<span class="term-cmd">SYNOPSIS</span>\n    ls [OPTION]... [FILE]...\n\n' +
          '<span class="term-cmd">DESCRIPTION</span>\n    Elenca le informazioni sui file (la directory corrente per default).\n\n' +
          '<span class="term-dim">-- Frecce o Spazio per scorrere · premi q per uscire --</span>';
      } else {
        term.innerHTML = lines.join('\n') + (lines.length ? '\n' : '') + '<span class="term-prompt">fabio@ubuntu</span>:<span class="term-path">~</span>$ <span class="term-dim">▮</span>';
      }
      quitManBtn.hidden = !inMan;
      runBtns.forEach(function (b) { b.disabled = inMan; });
      term.scrollTop = term.scrollHeight;
    }

    runBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cmd = btn.getAttribute('data-run');
        if (cmd === 'pwd') {
          lines.push(promptLine(cmd));
          lines.push('/home/fabio');
        } else if (cmd === 'ls') {
          lines.push(promptLine(cmd));
          lines.push('Documenti  Immagini  Scaricati');
        } else if (cmd === 'ls -l') {
          lines.push(promptLine(cmd));
          lines.push(
            'totale 12\n' +
            'drwxr-xr-x 2 fabio fabio 4096 ott 10 09:15 Documenti\n' +
            'drwxr-xr-x 2 fabio fabio 4096 ott 10 09:15 Immagini\n' +
            'drwxr-xr-x 2 fabio fabio 4096 ott 10 09:15 Scaricati'
          );
        } else if (cmd === 'man ls') {
          lines.push(promptLine(cmd));
          inMan = true;
        }
        render();
      });
    });

    quitManBtn.addEventListener('click', function () {
      inMan = false;
      lines.push('<span class="term-dim">(uscito dalla pagina man ls con q)</span>');
      render();
    });

    clearBtn.addEventListener('click', function () {
      inMan = false;
      lines = [];
      render();
    });

    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza fondamentale tra terminale e shell?',
        opts: [
          'Il terminale fornisce l\'interfaccia testuale di comunicazione; la shell interpreta i comandi.',
          'La shell è il monitor e il terminale è il compilatore C.',
          'Non c\'è nessuna differenza.'
        ],
        answer: 0,
        why: 'Il terminale trasmette i comandi digitati alla shell Bash e mostra l\'output restituito.'
      },
      {
        q: 'La GUI e la CLI di Ubuntu lavorano su file system diversi?',
        opts: [
          'Sì, i file creati da terminale non compaiono nel file manager.',
          'No, sono due modalità di interazione che agiscono sugli stessi file e directory.',
          'Solo quando si usa Ubuntu in modalità live.'
        ],
        answer: 1,
        why: 'Aprire Documenti con doppio clic o con cd Documenti porta alla stessa cartella reale.'
      },
      {
        q: 'In un esempio come "$ pwd", cosa bisogna digitare nel terminale?',
        opts: ['$ pwd', 'pwd', 'PWD'],
        answer: 1,
        why: 'Il simbolo $ fa parte del prompt visualizzato automaticamente; inoltre Bash distingue maiuscole e minuscole.'
      },
      {
        q: 'Nella notazione generale "comando [opzioni] [argomenti]", cosa indicano le parentesi quadre?',
        opts: [
          'Vanno sempre digitate attorno a ogni argomento.',
          'Indicano elementi facoltativi nella notazione didattica e non vanno digitate.',
          'Indicano solo i file nascosti.'
        ],
        answer: 1,
        why: 'Un comando come ls può funzionare anche senza opzioni né argomenti.'
      },
      {
        q: 'Perché PWD non equivale a pwd in una tipica configurazione Bash?',
        opts: [
          'Perché i nomi dei comandi distinguono maiuscole e minuscole.',
          'Perché pwd funziona solo con l\'utente root.',
          'Perché manca l\'opzione -l.'
        ],
        answer: 0,
        why: 'In condizioni ordinarie PWD produce un errore del tipo command not found.'
      },
      {
        q: 'Quale comando è specifico per consultare la guida dei comandi interni di Bash come cd?',
        opts: ['man cd --all', 'help cd', 'cd --edit'],
        answer: 1,
        why: 'Bash mette a disposizione help per i propri comandi interni; man consulta le pagine di manuale e molti programmi GNU offrono --help.'
      },
      {
        q: 'Come si esce normalmente dalla pagina di manuale aperta con "man ls"?',
        opts: ['Premendo TAB', 'Premendo q', 'Digitando main.c'],
        answer: 1,
        why: 'Nel visualizzatore più comune di man si scorre con frecce o spazio e si esce con q.'
      },
      {
        q: 'Quale ruolo svolge Gedit rispetto al compilatore C?',
        opts: [
          'Gedit scrive e modifica il codice sorgente (.c), mentre il compilatore lo traduce in un file eseguibile.',
          'Gedit compila automaticamente il programma senza bisogno del compilatore.',
          'Gedit sostituisce il kernel Linux.'
        ],
        answer: 0,
        why: 'Editor, compilatore, shell e terminale hanno ruoli distinti e complementari.'
      }
    ]);
  }

  function init() {
    initCmdFlow();
    initGuiCli();
    initPrompt();
    initSyntax();
    initTabSim();
    initPipeline();
    initPracticeTerm();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
