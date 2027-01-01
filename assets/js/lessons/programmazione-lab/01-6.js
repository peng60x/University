/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.6 Script Bash ed esercitazioni
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  function renderTree(svg, nodesList, drawMap, activeKeys) {
    var present = {};
    nodesList.forEach(function (k) { present[k] = true; });
    var out = '';
    nodesList.forEach(function (k) {
      var n = drawMap[k];
      if (!n || !n.p || !present[n.p]) return;
      var p = drawMap[n.p];
      out += '<path class="edge-path" d="M ' + p.x + ' ' + (p.y + p.h / 2) + ' C ' + p.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + (n.y - n.h / 2) + '"/>';
    });
    nodesList.forEach(function (k) {
      var n = drawMap[k];
      if (!n) return;
      var isFile = n.type === 'file';
      var isHot = activeKeys && activeKeys.indexOf(k) !== -1;
      var fill = isHot ? 'var(--accent-dim)' : (isFile ? 'var(--ok-dim)' : 'var(--surface)');
      var stroke = isHot ? 'var(--accent)' : (isFile ? 'var(--ok)' : 'var(--border-bright)');
      var txt = isHot ? 'var(--accent)' : (isFile ? 'var(--ok)' : 'var(--text)');
      out +=
        '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="' + (isFile ? 14 : 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isHot ? 2.2 : 1.5) + '"/>' +
        '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.8" font-weight="600" fill="' + txt + '">' + esc(n.label) + '</text>';
    });
    svg.innerHTML = out;
  }

  /* ================= FIG. 2: MODALITÀ DI ESECUZIONE ================= */
  function initExecModes() {
    var group = document.getElementById('exec-btns');
    var reqs = document.getElementById('exec-reqs');
    var chip = document.getElementById('exec-chip');
    var note = document.getElementById('exec-note');
    if (!group || !reqs || !chip || !note) return;

    var data = {
      direct: {
        chip: 'Esecuzione diretta',
        cls: 'chip ok',
        note: 'Dopo chmod u+x hello.sh i permessi passano da -rw-r--r-- a -rwxr--r-- e ./hello.sh stampa "Ciao mondo!".',
        cards: [
          { k: 'Permesso x', v: 'Richiesto (chmod u+x)', yes: true },
          { k: 'Shebang #!/bin/bash', v: 'Importante', yes: true },
          { k: 'Esegue i comandi?', v: 'Sì (prefisso ./)', yes: true }
        ]
      },
      interp: {
        chip: 'Tramite interprete',
        cls: 'chip accent',
        note: 'Avvia esplicitamente Bash sul file: basta il permesso di lettura, il bit x e la shebang non sono indispensabili.',
        cards: [
          { k: 'Permesso x', v: 'Non richiesto (solo r)', yes: false },
          { k: 'Shebang #!/bin/bash', v: 'Non indispensabile', yes: false },
          { k: 'Esegue i comandi?', v: 'Sì (via bash)', yes: true }
        ]
      },
      check: {
        chip: 'Controllo sintassi',
        cls: 'chip warn',
        note: 'bash -n verifica la sintassi senza eseguire i comandi. Non garantisce che i percorsi esistano a runtime.',
        cards: [
          { k: 'Permesso x', v: 'Non richiesto (solo r)', yes: false },
          { k: 'Shebang #!/bin/bash', v: 'Non indispensabile', yes: false },
          { k: 'Esegue i comandi?', v: 'No (solo sintassi)', yes: false }
        ]
      }
    };

    function render(key) {
      var d = data[key];
      if (!d) return;
      reqs.innerHTML = d.cards.map(function (c) {
        return '<div class="req-card ' + (c.yes ? 'is-yes' : 'is-no') + '"><span class="req-k">' + esc(c.k) + '</span><span class="req-v">' + esc(c.v) + '</span></div>';
      }).join('');
      chip.textContent = d.chip;
      chip.className = d.cls;
      note.textContent = d.note;
    }

    UI.tabs(group, 'button[data-ex]', function (btn) {
      render(btn.getAttribute('data-ex'));
    });
    render('direct');
  }

  /* ================= FIG. 5: ESERCIZIO 1 (USER/C-prog) ================= */
  function initEx1() {
    var svg = document.getElementById('ex1-svg');
    var term = document.getElementById('ex1-term');
    var numEl = document.getElementById('ex1-num');
    var capEl = document.getElementById('ex1-cap');
    var prevBtn = document.getElementById('ex1-prev');
    var playBtn = document.getElementById('ex1-play');
    var nextBtn = document.getElementById('ex1-next');
    var scrubEl = document.getElementById('ex1-scrub');
    if (!svg || !term || !numEl || !capEl || !prevBtn) return;

    var drawMap = {
      home: { x: 210, y: 26, w: 96, h: 28, label: '/home/fabio', type: 'dir' },
      cprog_old: { x: 132, y: 84, w: 120, h: 28, label: 'C-programmi/', type: 'dir', p: 'home' },
      proglab_old: { x: 132, y: 144, w: 96, h: 28, label: 'ProgLab/', type: 'dir', p: 'cprog_old' },
      cprog_root: { x: 132, y: 84, w: 88, h: 28, label: 'C-prog/', type: 'dir', p: 'home' },
      proglab_root: { x: 132, y: 144, w: 96, h: 28, label: 'ProgLab/', type: 'dir', p: 'cprog_root' },
      user: { x: 288, y: 84, w: 84, h: 28, label: 'USER/', type: 'dir', p: 'home' },
      cprog_in: { x: 210, y: 140, w: 88, h: 28, label: 'C-prog/', type: 'dir', p: 'user' },
      proglab_in: { x: 140, y: 196, w: 94, h: 26, label: 'ProgLab/', type: 'dir', p: 'cprog_in' },
      stampa_user: { x: 326, y: 140, w: 108, h: 28, label: 'stampa.c', type: 'file', p: 'user' },
      stampa_in: { x: 282, y: 196, w: 108, h: 26, label: 'stampa.c (600)', type: 'file', p: 'cprog_in' }
    };

    var steps = [
      { cmd: 'cd ~', out: '', cap: '1. Partiamo dalla home directory.', nodes: ['home'], hot: ['home'] },
      { cmd: 'mkdir C-programmi', out: '', cap: '2. Creiamo la directory C-programmi.', nodes: ['home', 'cprog_old'], hot: ['cprog_old'] },
      { cmd: 'mkdir C-programmi/ProgLab', out: '', cap: '3. Creiamo la sottodirectory ProgLab.', nodes: ['home', 'cprog_old', 'proglab_old'], hot: ['proglab_old'] },
      { cmd: 'mv C-programmi C-prog', out: '', cap: '4. Rinominiamo C-programmi in C-prog.', nodes: ['home', 'cprog_root', 'proglab_root'], hot: ['cprog_root'] },
      { cmd: 'mkdir USER', out: '', cap: '5. Creiamo la directory USER nella home.', nodes: ['home', 'cprog_root', 'proglab_root', 'user'], hot: ['user'] },
      { cmd: 'mv C-prog USER/', out: '', cap: '6. Spostiamo C-prog (con ProgLab) dentro USER/.', nodes: ['home', 'user', 'cprog_in', 'proglab_in'], hot: ['cprog_in'] },
      { cmd: 'touch USER/stampa.c', out: '', cap: '7. Creiamo il file vuoto stampa.c dentro USER/.', nodes: ['home', 'user', 'cprog_in', 'proglab_in', 'stampa_user'], hot: ['stampa_user'] },
      { cmd: 'chmod 600 USER/stampa.c', out: '<span class="term-dim">(permessi: -rw-------)</span>', cap: '8. Rendiamo stampa.c leggibile e scrivibile solo dal proprietario.', nodes: ['home', 'user', 'cprog_in', 'proglab_in', 'stampa_user'], hot: ['stampa_user'] },
      { cmd: 'mv USER/stampa.c USER/C-prog/', out: '', cap: '9. Spostiamo stampa.c dentro USER/C-prog/ (NON dentro ProgLab).', nodes: ['home', 'user', 'cprog_in', 'proglab_in', 'stampa_in'], hot: ['stampa_in'] },
      { cmd: 'ls -R USER && ls -l USER/C-prog/stampa.c', out: 'USER:\nC-prog\n\nUSER/C-prog:\nProgLab  stampa.c\n\n<span class="term-hi">-rw-------</span> 1 fabio fabio ... USER/C-prog/stampa.c', cap: '10. Verifica finale di struttura e permessi prima di aprire Gedit.', nodes: ['home', 'user', 'cprog_in', 'proglab_in', 'stampa_in'], hot: ['stampa_in'] }
    ];

    function render(idx) {
      var st = steps[idx];
      numEl.textContent = (idx + 1) + ' / ' + steps.length;
      capEl.textContent = st.cap;
      renderTree(svg, st.nodes, drawMap, st.hot);
      var lines = [];
      for (var i = 0; i <= idx; i++) {
        lines.push('<span class="term-prompt">$</span> <span class="term-cmd">' + esc(steps[i].cmd) + '</span>');
        if (steps[i].out) lines.push(steps[i].out);
      }
      term.innerHTML = lines.join('\n');
      term.scrollTop = term.scrollHeight;
    }

    var ctrl = UI.stepper({
      prevBtn: prevBtn,
      playBtn: playBtn,
      nextBtn: nextBtn,
      scrubEl: scrubEl,
      max: steps.length - 1,
      intervalMs: 1300,
      onChange: render
    });
    ctrl.set(0);
  }

  /* ================= FIG. 6: ESERCIZIO 2 (primo.sh) ================= */
  function initEx2() {
    var svg = document.getElementById('ex2-svg');
    var term = document.getElementById('ex2-term');
    var numEl = document.getElementById('ex2-num');
    var capEl = document.getElementById('ex2-cap');
    var prevBtn = document.getElementById('ex2-prev');
    var playBtn = document.getElementById('ex2-play');
    var nextBtn = document.getElementById('ex2-next');
    var scrubEl = document.getElementById('ex2-scrub');
    if (!svg || !term || !numEl || !capEl || !prevBtn) return;

    var drawMap = {
      prova: { x: 210, y: 32, w: 96, h: 30, label: 'prova/', type: 'dir' },
      es1: { x: 108, y: 100, w: 88, h: 28, label: 'es1.txt', type: 'file', p: 'prova' },
      es2: { x: 210, y: 100, w: 88, h: 28, label: 'es2.txt', type: 'file', p: 'prova' },
      p2: { x: 318, y: 100, w: 96, h: 28, label: 'prova2/', type: 'dir', p: 'prova' },
      es1_copy: { x: 318, y: 168, w: 88, h: 28, label: 'es1.txt', type: 'file', p: 'p2' }
    };

    var steps = [
      { cmd: 'mkdir prova', out: '', cap: '1. Crea la directory prova.', nodes: ['prova'], hot: ['prova'] },
      { cmd: 'touch prova/es1.txt prova/es2.txt', out: '', cap: '2. Crea i due file vuoti es1.txt ed es2.txt.', nodes: ['prova', 'es1', 'es2'], hot: ['es1', 'es2'] },
      { cmd: 'ls prova', out: 'es1.txt  es2.txt', cap: '3. Elenca il contenuto iniziale di prova.', nodes: ['prova', 'es1', 'es2'], hot: [] },
      { cmd: 'rm prova/es2.txt', out: '', cap: '4. Elimina es2.txt.', nodes: ['prova', 'es1'], hot: ['es1'] },
      { cmd: 'mkdir prova/prova2', out: '', cap: '5. Crea la sottodirectory prova2.', nodes: ['prova', 'es1', 'p2'], hot: ['p2'] },
      { cmd: 'cp prova/es1.txt prova/prova2/', out: '', cap: '6. Copia es1.txt dentro prova2/ (originale conservato).', nodes: ['prova', 'es1', 'p2', 'es1_copy'], hot: ['es1_copy'] },
      { cmd: 'ls -R prova', out: 'prova:\nes1.txt  prova2\n\nprova/prova2:\nes1.txt', cap: '7. Elenca ricorsivamente prova.', nodes: ['prova', 'es1', 'p2', 'es1_copy'], hot: [] },
      { cmd: 'echo "fine script"', out: '<span class="term-hi">fine script</span>', cap: '8. Stampa il messaggio finale.', nodes: ['prova', 'es1', 'p2', 'es1_copy'], hot: [] }
    ];

    function render(idx) {
      var st = steps[idx];
      numEl.textContent = (idx + 1) + ' / ' + steps.length;
      capEl.textContent = st.cap;
      renderTree(svg, st.nodes, drawMap, st.hot);
      var lines = [];
      for (var i = 0; i <= idx; i++) {
        lines.push('<span class="term-prompt">[passo ' + (i + 1) + ']</span> <span class="term-cmd">' + esc(steps[i].cmd) + '</span>');
        if (steps[i].out) lines.push(steps[i].out);
      }
      term.innerHTML = lines.join('\n');
      term.scrollTop = term.scrollHeight;
    }

    var ctrl = UI.stepper({
      prevBtn: prevBtn,
      playBtn: playBtn,
      nextBtn: nextBtn,
      scrubEl: scrubEl,
      max: steps.length - 1,
      intervalMs: 1200,
      onChange: render
    });
    ctrl.set(0);
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la funzione della prima riga "#!/bin/bash" (shebang) in uno script?',
        opts: [
          'È un commento decorativo obbligatorio solo per la stampa.',
          'Indica al sistema quale interprete usare nell\'esecuzione diretta (./script.sh).',
          'Compila automaticamente lo script in codice macchina.'
        ],
        answer: 1,
        why: 'La shebang individua /bin/bash quando lo script viene avviato direttamente con ./.'
      },
      {
        q: 'Quale modalità di esecuzione richiede il permesso di esecuzione (x) sul file script.sh?',
        opts: ['./script.sh', 'bash script.sh', 'bash -n script.sh'],
        answer: 0,
        why: 'bash script.sh e bash -n script.sh richiedono solo che il file sia leggibile.'
      },
      {
        q: 'Cosa fa il comando "bash -n primo.sh"?',
        opts: [
          'Esegue lo script ignorando tutti i commenti.',
          'Controlla la sintassi dello script senza eseguire normalmente i comandi.',
          'Cancella i file temporanei creati da primo.sh.'
        ],
        answer: 1,
        why: 'Nota che bash -n non verifica che i percorsi esistano a runtime.'
      },
      {
        q: 'Perché nello script "mkdir Laboratorio || exit 1" viene usato "||"?',
        opts: [
          'Per eseguire exit 1 solo se mkdir fallisce (stato di uscita ≠ 0).',
          'Per creare due directory contemporaneamente.',
          'Per stampare un commento a schermo.'
        ],
        answer: 0,
        why: 'Impedisce alle istruzioni successive di proseguire se la creazione fallisce.'
      },
      {
        q: 'Qual è un limite critico della sequenza "mkdir trash; cp * trash; rm -rf trash" delle slide?',
        opts: [
          'Elimina sempre i file originali fuori da trash.',
          'L\'espansione * può includere trash stessa e altre directory, e rm -rf rimuove senza conferma.',
          'cp non può copiare file con estensione .c.'
        ],
        answer: 1,
        why: 'Inoltre i file originali fuori da trash restano intatti, rendendo ambiguo "Deleted all files!".'
      },
      {
        q: 'Perché la chiamata stampa() presente nella slide dell\'esercizio 1 va sostituita in C con printf()?',
        opts: [
          'Perché stampa() non è una funzione standard dichiarata in stdio.h.',
          'Perché printf() funziona solo negli script Bash.',
          'Perché stdio.h non consente di stampare testo.'
        ],
        answer: 0,
        why: 'In C standard si usa printf("il mio primo programma\\n"); con virgolette normali e return 0;.'
      },
      {
        q: 'Se modifichi uno script Bash su Windows, quali terminatori di riga conviene usare?',
        opts: ['CRLF', 'LF', 'Non ha alcuna importanza'],
        answer: 1,
        why: 'CRLF può creare problemi soprattutto nella riga della shebang.'
      },
      {
        q: 'Nell\'esercizio 2 (primo.sh), dopo "cp prova/es1.txt prova/prova2/" dove si trova es1.txt?',
        opts: [
          'Solo dentro prova/prova2/.',
          'Sia in prova/ sia in prova/prova2/.',
          'Viene eliminato.'
        ],
        answer: 1,
        why: 'cp crea una copia mantenendo il file originale nella directory prova/.'
      }
    ]);
  }

  function init() {
    initExecModes();
    initEx1();
    initEx2();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
