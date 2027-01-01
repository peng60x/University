/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.3 Gestione di file e directory
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: ANATOMIA ls -l ================= */
  function initLsl() {
    var lineEl = document.getElementById('lsl-line');
    var sw = document.getElementById('lsl-switch');
    var tokEl = document.getElementById('lsl-tok');
    var roleEl = document.getElementById('lsl-role');
    var descEl = document.getElementById('lsl-desc');
    if (!lineEl || !sw || !tokEl || !roleEl || !descEl) return;

    var sets = {
      file: [
        { t: '-rw-r--r--', role: 'Tipo e permessi', desc: 'Il primo carattere (-) indica un file regolare; i 9 caratteri successivi descrivono i permessi (unità 01.4).' },
        { t: '1', role: 'Link fisici', desc: 'Numero di collegamenti fisici associati a questo file.' },
        { t: 'fabio', role: 'Proprietario', desc: "Nome dell'utente proprietario del file." },
        { t: 'fabio', role: 'Gruppo', desc: 'Nome del gruppo associato al file.' },
        { t: '120', role: 'Dimensione', desc: 'Dimensione in byte (con -lh diventa leggibile, es. 4K o 2M).' },
        { t: 'dic 23 10:30', role: 'Data modifica', desc: 'Data e ora dell\'ultima modifica.' },
        { t: 'main.c', role: 'Nome file', desc: 'Nome del file regolare nel file system.' }
      ],
      dir: [
        { t: 'drwxr-xr-x', role: 'Tipo e permessi', desc: 'Il primo carattere (d) indica una directory; i 9 successivi indicano i permessi.' },
        { t: '2', role: 'Link fisici', desc: 'Numero di collegamenti fisici della directory.' },
        { t: 'fabio', role: 'Proprietario', desc: 'Utente proprietario della directory.' },
        { t: 'fabio', role: 'Gruppo', desc: 'Gruppo associato alla directory.' },
        { t: '4096', role: 'Dimensione', desc: 'Dimensione della voce directory in byte (con -lh appare come 4.0K).' },
        { t: 'dic 23 10:35', role: 'Data modifica', desc: 'Data e ora dell\'ultima modifica.' },
        { t: 'ProgLab', role: 'Nome directory', desc: 'Nome della sottodirectory.' }
      ]
    };

    var cur = 'file';
    var idx = 0;

    function render() {
      var list = sets[cur];
      lineEl.innerHTML = list.map(function (it, i) {
        return '<button type="button" class="lsl-tok' + (i === idx ? ' is-active' : '') + '" data-li="' + i + '">' + esc(it.t) + '</button>';
      }).join('');
      var sel = list[idx];
      tokEl.textContent = sel.t;
      roleEl.textContent = sel.role;
      descEl.textContent = sel.desc;
    }

    lineEl.addEventListener('click', function (e) {
      var b = e.target.closest('.lsl-tok[data-li]');
      if (!b) return;
      idx = parseInt(b.getAttribute('data-li'), 10) || 0;
      render();
    });

    UI.tabs(sw, 'button[data-lsl]', function (btn) {
      cur = btn.getAttribute('data-lsl');
      idx = 0;
      render();
    });

    render();
  }

  /* ================= FIG. 2: NAVIGATORE cd ================= */
  function initCd() {
    var svg = document.getElementById('cd-svg');
    var btns = document.getElementById('cd-btns');
    var cwdEl = document.getElementById('cd-cwd');
    var prevEl = document.getElementById('cd-prev');
    var msgEl = document.getElementById('cd-msg');
    if (!svg || !btns || !cwdEl || !prevEl || !msgEl) return;

    var home = '/home/fabio';
    var valid = {
      '/': 1,
      '/home': 1,
      '/home/fabio': 1,
      '/home/fabio/ProgLab': 1,
      '/home/fabio/Documenti': 1
    };

    var cwd = '/home/fabio';
    var prev = '/home/fabio';

    var nodes = [
      { path: '/', label: '/', x: 56, y: 110, w: 46, h: 32 },
      { path: '/home', label: 'home', x: 146, y: 110, w: 72, h: 32 },
      { path: '/home/fabio', label: 'fabio (~)', x: 256, y: 110, w: 94, h: 34 },
      { path: '/home/fabio/ProgLab', label: 'ProgLab', x: 404, y: 66, w: 96, h: 32 },
      { path: '/home/fabio/Documenti', label: 'Documenti', x: 404, y: 154, w: 108, h: 32 }
    ];

    var edges = [
      'M 79 110 H 110',
      'M 182 110 H 209',
      'M 303 110 H 326 V 66 H 356',
      'M 303 110 H 326 V 154 H 350'
    ];

    function resolve(arg) {
      if (arg === '-') return prev;
      if (arg === '' || arg === '~') return home;
      var raw = arg;
      var base = raw.charAt(0) === '/' ? [] : cwd.split('/').filter(Boolean);
      raw.split('/').filter(Boolean).forEach(function (p) {
        if (p === '.') return;
        if (p === '..') { if (base.length) base.pop(); }
        else base.push(p);
      });
      return '/' + base.join('/');
    }

    function render(msg, isErr) {
      cwdEl.textContent = cwd;
      prevEl.textContent = prev;
      msgEl.textContent = msg;
      msgEl.className = 'sk-v' + (isErr ? ' risk-t' : '');

      var out = '<text class="mono-t muted-t" x="18" y="24" font-size="10">blu = cwd · tratteggio = OLDPWD (cd -)</text>';
      edges.forEach(function (d) { out += '<path class="edge-path" d="' + d + '"/>'; });
      nodes.forEach(function (n) {
        var isCwd = n.path === cwd;
        var isPrev = n.path === prev && !isCwd;
        var fill = isCwd ? 'var(--accent-dim)' : 'var(--surface)';
        var stroke = isCwd ? 'var(--accent)' : (isPrev ? 'var(--ok)' : 'var(--border-bright)');
        var dash = isPrev ? ' stroke-dasharray="4 3"' : '';
        var txt = isCwd ? 'var(--accent)' : (isPrev ? 'var(--ok)' : 'var(--text)');
        out +=
          '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isCwd ? 2.4 : 1.5) + '"' + dash + '/>' +
          '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + txt + '">' + esc(n.label) + '</text>';
        if (isCwd) {
          out += '<text class="mono-t accent-t" x="' + n.x + '" y="' + (n.y - n.h / 2 - 7) + '" text-anchor="middle" font-size="9.5" font-weight="700">cwd</text>';
        } else if (isPrev) {
          out += '<text class="mono-t ok-t" x="' + n.x + '" y="' + (n.y - n.h / 2 - 7) + '" text-anchor="middle" font-size="9.5" font-weight="600">prec.</text>';
        }
      });
      svg.innerHTML = out;
    }

    btns.addEventListener('click', function (e) {
      var btn = e.target.closest('.cmd-btn[data-cd]');
      if (!btn) return;
      var arg = btn.getAttribute('data-cd');
      var target = resolve(arg);
      btns.querySelectorAll('.cmd-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      if (!valid[target]) {
        render('Errore: "' + target + '" non esiste da ' + cwd + '. La directory corrente resta invariata.', true);
        return;
      }
      prev = cwd;
      cwd = target;
      var cmdLabel = arg === '' ? 'cd' : 'cd ' + arg;
      var extra = arg === '-' ? ' (stampa ' + cwd + ')' : '';
      render('Eseguito ' + cmdLabel + ' → ora in ' + cwd + extra, false);
    });

    render('Pronto: scegli un comando cd.', false);
  }

  /* ================= FIG. 3: mkdir ================= */
  function initMkdir() {
    var group = document.getElementById('mkdir-btns');
    var beforeEl = document.getElementById('mk-before');
    var afterEl = document.getElementById('mk-after');
    var chipEl = document.getElementById('mk-chip');
    var noteEl = document.getElementById('mk-note');
    if (!group || !beforeEl || !afterEl || !chipEl || !noteEl) return;

    var data = {
      single: {
        before: '/home/fabio/\n└── (vuota)',
        after: '/home/fabio/\n└── ProgLab/',
        chip: 'Creata 1 directory',
        cls: 'chip ok',
        note: 'Crea la nuova directory ProgLab se non esiste già.'
      },
      multi: {
        before: '/home/fabio/\n└── (vuota)',
        after: '/home/fabio/\n├── Esercizi/\n└── Appunti/',
        chip: 'Create 2 directory',
        cls: 'chip ok',
        note: 'È possibile creare più directory con un unico comando mkdir.'
      },
      p: {
        before: '/home/fabio/\n└── (vuota)',
        after: '/home/fabio/\n└── C-prog/\n    └── ProgLab/\n        └── Lezione1/',
        chip: 'Percorso completo creato',
        cls: 'chip accent',
        note: 'L\'opzione -p crea anche le directory intermedie mancanti (C-prog e ProgLab).'
      },
      err: {
        before: '/home/fabio/\n└── (vuota)',
        after: 'mkdir: impossibile creare la directory\n"C-prog/ProgLab/Lezione1":\nFile o directory non esistente',
        chip: 'Errore senza -p',
        cls: 'chip risk',
        note: 'Senza -p le directory intermedie del percorso devono già esistere.'
      }
    };

    UI.tabs(group, 'button[data-mk]', function (btn) {
      var d = data[btn.getAttribute('data-mk')];
      if (!d) return;
      beforeEl.textContent = d.before;
      afterEl.textContent = d.after;
      chipEl.textContent = d.chip;
      chipEl.className = d.cls;
      noteEl.textContent = d.note;
    });
  }

  /* ================= FIG. 5: FINESTRA DI LETTURA ================= */
  function initSliceViewer() {
    var listEl = document.getElementById('file-lines');
    var group = document.getElementById('slice-btns');
    var badgeEl = document.getElementById('sl-badge');
    var noteEl = document.getElementById('sl-note');
    if (!listEl || !group || !badgeEl || !noteEl) return;

    var sample = [
      '01 · Nota: aprire il terminale con Ctrl+Alt+T',
      '02 · Verificare la posizione con pwd',
      '03 · Elencare il contenuto con ls -l',
      '04 · Mostrare file nascosti con ls -a',
      '05 · Cambiare cartella con cd ProgLab',
      '06 · Creare cartelle annidate con mkdir -p',
      '07 · Creare file vuoti con touch main.c',
      '08 · Copiare mantenendo originale con cp',
      '09 · Spostare o rinominare con mv',
      '10 · Eliminare con cautela usando rm -i',
      '11 · Leggere file lunghi con less',
      '12 · Uscire da less o man premendo q'
    ];

    var modes = {
      cat: { from: 0, to: 11, badge: 'Righe 1–12', note: 'cat mostra tutto il contenuto del file senza modificarlo.' },
      head: { from: 0, to: 9, badge: 'Prime 10 righe', note: 'head senza opzioni mostra normalmente le prime 10 righe.' },
      head3: { from: 0, to: 2, badge: 'Prime 3 righe', note: 'head -n 3 appunti.txt limita la visualizzazione alle prime 3 righe.' },
      tail: { from: 2, to: 11, badge: 'Ultime 10 righe', note: 'tail senza opzioni mostra normalmente le ultime 10 righe.' },
      tail3: { from: 9, to: 11, badge: 'Ultime 3 righe', note: 'tail -n 3 appunti.txt limita la visualizzazione alle ultime 3 righe.' }
    };

    function render(key) {
      var m = modes[key] || modes.cat;
      badgeEl.textContent = m.badge;
      noteEl.textContent = m.note;
      listEl.innerHTML = sample.map(function (txt, i) {
        var shown = i >= m.from && i <= m.to;
        return '<div class="fl-row' + (shown ? ' is-shown' : '') + '"><span class="fl-n">' + (i + 1) + '</span><span>' + esc(txt) + '</span></div>';
      }).join('');
    }

    UI.tabs(group, 'button[data-sl]', function (btn) {
      render(btn.getAttribute('data-sl'));
    });

    render('cat');
  }

  /* ================= FIG. 6: WORKBENCH TESTO ================= */
  function initTextWorkbench() {
    var group = document.getElementById('wb-tabs');
    var inLbl = document.getElementById('wb-in-lbl');
    var inEl = document.getElementById('wb-in');
    var outEl = document.getElementById('wb-out');
    var badgeEl = document.getElementById('wb-badge');
    var noteEl = document.getElementById('wb-note');
    if (!group || !inLbl || !inEl || !outEl || !badgeEl || !noteEl) return;

    var data = {
      'grep-n': {
        lbl: 'File di ingresso: main.c',
        input: '#include <stdio.h>\nint main(void)\n{\n    printf("Ciao\\n");\n    return 0;\n}',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">grep -n "printf" main.c</span>\n4:    <span class="term-warn">printf</span>("Ciao\\n");',
        badge: 'grep -n',
        note: 'L\'opzione -n aggiunge il numero di riga corrispondente. Per cercare una stringa letterale usa grep -F.'
      },
      'grep-i': {
        lbl: 'File di ingresso: appunti.txt',
        input: 'OK: compilazione riuscita\nErrore: parentesi mancante\nerrore: punto e virgola',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">grep -i "errore" appunti.txt</span>\n<span class="term-warn">Errore</span>: parentesi mancante\n<span class="term-warn">errore</span>: punto e virgola',
        badge: 'grep -i',
        note: 'L\'opzione -i ignora la distinzione tra maiuscole e minuscole.'
      },
      'wc': {
        lbl: 'File di ingresso: appunti.txt (UTF-8 con "à")',
        input: 'ciao\ncittà\n',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">wc appunti.txt</span>\n 2  2 12 appunti.txt\n<span class="term-dim">-l = 2 newline · -w = 2 parole · -c = 12 byte · -m = 11 caratteri</span>',
        badge: 'wc -l / -w / -c / -m',
        note: 'Il carattere accentato "à" occupa 2 byte in UTF-8: per questo -c (12 byte) può differire da -m (11 caratteri).'
      },
      'sort': {
        lbl: 'File di ingresso: nomi.txt',
        input: 'Luca\nAnna\nMarco',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">sort nomi.txt</span>\nAnna\nLuca\nMarco',
        badge: 'Ordinamento alfabetico',
        note: 'Il normale comando sort ordina le righe secondo le impostazioni locali senza modificare il file originale.'
      },
      'sort-r': {
        lbl: 'File di ingresso: nomi.txt',
        input: 'Luca\nAnna\nMarco',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">sort -r nomi.txt</span>\nMarco\nLuca\nAnna',
        badge: 'Ordine inverso (-r)',
        note: 'Usa -r per invertire l\'ordine e -n per ordinare in base al valore numerico iniziale.'
      },
      'split': {
        lbl: 'File di ingresso: appunti.txt (5 righe)',
        input: 'riga 1\nriga 2\nriga 3\nriga 4\nriga 5',
        out: '<span class="term-prompt">$</span> <span class="term-cmd">split -l 2 appunti.txt parte_</span>\n<span class="term-dim">Creati senza rimuovere appunti.txt:</span>\nparte_aa  (riga 1, riga 2)\nparte_ab  (riga 3, riga 4)\nparte_ac  (riga 5)',
        badge: 'split -l 2',
        note: 'Divide il file in file di al massimo 2 righe ciascuno mantenendo intatto l\'originale.'
      }
    };

    function render(key) {
      var d = data[key];
      if (!d) return;
      inLbl.textContent = d.lbl;
      inEl.textContent = d.input;
      outEl.innerHTML = d.out;
      badgeEl.textContent = d.badge;
      noteEl.textContent = d.note;
    }

    UI.tabs(group, 'button[data-wb]', function (btn) {
      render(btn.getAttribute('data-wb'));
    });

    render('grep-n');
  }

  /* ================= FIG. 7: cmp vs diff -u ================= */
  function initCmpDiff() {
    var group = document.getElementById('cmp-btns');
    var outEl = document.getElementById('cmp-out');
    if (!group || !outEl) return;

    function render(mode) {
      if (mode === 'diff') {
        outEl.innerHTML =
          '<span class="term-prompt">$</span> <span class="term-cmd">diff -u es1.txt es2.txt</span>\n' +
          '<span class="term-dim">--- es1.txt\n+++ es2.txt\n@@ -1,3 +1,3 @@</span>\n' +
          '<span class="term-del">-int x = 1;</span>\n' +
          '<span class="term-add">+int x = 2;</span>\n' +
          ' printf("Ciao\\n");\n' +
          ' return 0;';
      } else {
        outEl.innerHTML =
          '<span class="term-prompt">$</span> <span class="term-cmd">cmp es1.txt es2.txt</span>\n' +
          'es1.txt es2.txt differ: byte 9, line 1\n' +
          '<span class="term-dim">(Se i due file sono identici, cmp non produce output.)</span>';
      }
    }

    UI.tabs(group, 'button[data-cmp]', function (btn) {
      render(btn.getAttribute('data-cmp'));
    });

    render('diff');
  }

  /* ================= FIG. 8: ESERCIZIO ProvaLab01 ================= */
  function initProvaLab() {
    var svg = document.getElementById('plab-svg');
    var term = document.getElementById('plab-term');
    var numEl = document.getElementById('plab-num');
    var capEl = document.getElementById('plab-cap');
    var prevBtn = document.getElementById('plab-prev');
    var playBtn = document.getElementById('plab-play');
    var nextBtn = document.getElementById('plab-next');
    var scrubEl = document.getElementById('plab-scrub');
    if (!svg || !term || !numEl || !capEl || !prevBtn) return;

    var steps = [
      { cmd: 'cd ~', cap: 'Torniamo nella home directory (/home/fabio).', out: '', cwd: '~', nodes: ['home'] },
      { cmd: 'mkdir ProvaLab01', cap: 'Creiamo la directory ProvaLab01 nella home.', out: '', cwd: '~', nodes: ['home', 'plab'] },
      { cmd: 'cd ProvaLab01', cap: 'Entriamo in ProvaLab01.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab'] },
      { cmd: 'mkdir Lezione1', cap: 'Creiamo la sottodirectory Lezione1.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez'] },
      { cmd: 'touch main.c', cap: 'Creiamo il file vuoto main.c.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main'] },
      { cmd: 'cp main.c copia.c', cap: 'Copiamo main.c in copia.c mantenendo l\'originale.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main', 'copia'] },
      { cmd: 'mv copia.c Lezione1/', cap: 'Spostiamo copia.c dentro la directory Lezione1/.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main', 'copia_in'] },
      { cmd: 'mv Lezione1/copia.c Lezione1/esercizio1.c', cap: 'Rinominiamo copia.c in esercizio1.c dentro Lezione1/.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main', 'es1'] },
      { cmd: 'ls -R', cap: 'Verifichiamo ricorsivamente la struttura creata.', out: '.:\nLezione1  main.c\n\n./Lezione1:\nesercizio1.c', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main', 'es1'] },
      { cmd: 'rm -i Lezione1/esercizio1.c', cap: 'Eliminiamo la copia con conferma (-i); main.c resta presente.', out: "rm: remove regular empty file 'Lezione1/esercizio1.c'? y", cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'lez', 'main'] },
      { cmd: 'rmdir Lezione1', cap: 'Ora Lezione1 è vuota e la rimuoviamo con rmdir.', out: '', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'main'] },
      { cmd: 'ls -l', cap: 'Verifichiamo che in ProvaLab01 rimanga soltanto main.c.', out: 'totale 0\n-rw-r--r-- 1 fabio fabio 0 ... main.c', cwd: '~/ProvaLab01', nodes: ['home', 'plab', 'main'] }
    ];

    var drawMap = {
      home: { x: 210, y: 28, w: 96, h: 28, label: '/home/fabio', type: 'dir' },
      plab: { x: 210, y: 80, w: 112, h: 28, label: 'ProvaLab01/', type: 'dir', p: 'home' },
      main: { x: 112, y: 140, w: 88, h: 28, label: 'main.c', type: 'file', p: 'plab' },
      copia: { x: 210, y: 140, w: 84, h: 28, label: 'copia.c', type: 'file', p: 'plab' },
      lez: { x: 312, y: 140, w: 102, h: 28, label: 'Lezione1/', type: 'dir', p: 'plab' },
      copia_in: { x: 312, y: 194, w: 92, h: 26, label: 'copia.c', type: 'file', p: 'lez' },
      es1: { x: 312, y: 194, w: 114, h: 26, label: 'esercizio1.c', type: 'file', p: 'lez' }
    };

    function render(idx) {
      var st = steps[idx];
      numEl.textContent = (idx + 1) + ' / ' + steps.length;
      capEl.textContent = st.cap;

      var present = {};
      st.nodes.forEach(function (k) { present[k] = true; });

      var out = '';
      st.nodes.forEach(function (k) {
        var n = drawMap[k];
        if (!n.p || !present[n.p]) return;
        var p = drawMap[n.p];
        out += '<path class="edge-path" d="M ' + p.x + ' ' + (p.y + p.h / 2) + ' C ' + p.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + (n.y - n.h / 2) + '"/>';
      });
      st.nodes.forEach(function (k) {
        var n = drawMap[k];
        var isFile = n.type === 'file';
        var fill = isFile ? 'var(--ok-dim)' : ((k === 'plab' && st.cwd === '~/ProvaLab01') || (k === 'home' && st.cwd === '~') ? 'var(--accent-dim)' : 'var(--surface)');
        var stroke = isFile ? 'var(--ok)' : ((k === 'plab' && st.cwd === '~/ProvaLab01') || (k === 'home' && st.cwd === '~') ? 'var(--accent)' : 'var(--border-bright)');
        var txt = isFile ? 'var(--ok)' : ((k === 'plab' && st.cwd === '~/ProvaLab01') || (k === 'home' && st.cwd === '~') ? 'var(--accent)' : 'var(--text)');
        out +=
          '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="' + (isFile ? 14 : 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.8" font-weight="600" fill="' + txt + '">' + esc(n.label) + '</text>';
      });
      svg.innerHTML = out;

      var history = [];
      for (var i = 0; i <= idx; i++) {
        var s = steps[i];
        var pDir = i === 0 ? '~' : steps[i - 1].cwd;
        history.push('<span class="term-prompt">fabio@ubuntu</span>:<span class="term-path">' + esc(pDir) + '</span>$ <span class="term-cmd">' + esc(s.cmd) + '</span>');
        if (s.out) history.push(esc(s.out));
      }
      term.innerHTML = history.join('\n');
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

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza tra le opzioni -l e -1 di ls?',
        opts: [
          '-l (elle) mostra un elenco dettagliato; -1 (uno) mostra un elemento per riga.',
          'Sono esattamente equivalenti.',
          '-1 mostra solo i file nascosti.'
        ],
        answer: 0,
        why: 'Attenzione a non confondere la lettera elle minuscola (-l) con la cifra uno (-1).'
      },
      {
        q: 'Cosa fa il comando "cd -"?',
        opts: [
          'Ritorna alla directory di lavoro precedente.',
          'Elimina la directory corrente.',
          'Va sempre alla radice /.'
        ],
        answer: 0,
        why: 'cd - alterna rapidamente alla directory in cui ci si trovava prima dell\'ultimo cd.'
      },
      {
        q: 'A cosa serve l\'opzione -p in "mkdir -p C-prog/ProgLab/Lezione1"?',
        opts: [
          'A rendere la directory nascosta.',
          'A creare anche le directory intermedie mancanti.',
          'A proteggere la directory con password.'
        ],
        answer: 1,
        why: 'Senza -p le directory intermedie devono già esistere.'
      },
      {
        q: 'Cosa succede se esegui "touch main.c" su un file main.c già esistente?',
        opts: [
          'Cancella tutto il contenuto del file.',
          'Aggiorna normalmente le date di ultimo accesso e modifica senza cancellarne il contenuto.',
          'Compila il programma C.'
        ],
        answer: 1,
        why: 'touch crea un file vuoto solo se non esiste ancora.'
      },
      {
        q: 'Quale affermazione distingue correttamente cp, mv e rm?',
        opts: [
          'cp mantiene l\'originale e crea una copia; mv sposta o rinomina; rm elimina il file.',
          'mv duplica il file; cp lo elimina.',
          'rm sposta sempre i file nel cestino grafico.'
        ],
        answer: 0,
        why: 'Ricorda inoltre che i file rimossi con rm non finiscono generalmente nel cestino grafico.'
      },
      {
        q: 'Quale comando è preferibile se vuoi eliminare soltanto una directory vuota?',
        opts: ['rm -rf cartella', 'rmdir cartella', 'touch cartella'],
        answer: 1,
        why: 'rmdir elimina solo directory vuote; se contiene ancora file si rifiuta normalmente di rimuoverla.'
      },
      {
        q: 'Perché in wc le opzioni -c e -m possono restituire numeri diversi?',
        opts: [
          'Perché un carattere accentato può occupare più byte in UTF-8.',
          'Perché -m conta solo i numeri.',
          'Perché -c ignora gli spazi.'
        ],
        answer: 0,
        why: '-c conta i byte, mentre -m conta i caratteri.'
      },
      {
        q: 'Quale comando confronta due file di testo mostrando differenze riga per riga con segni - e +?',
        opts: ['cmp', 'diff -u', 'sort -r'],
        answer: 1,
        why: 'diff -u produce il formato unificato; cmp confronta invece byte per byte.'
      }
    ]);
  }

  function init() {
    initLsl();
    initCd();
    initMkdir();
    initSliceViewer();
    initTextWorkbench();
    initCmpDiff();
    initProvaLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
