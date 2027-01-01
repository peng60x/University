/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.1 Linux e file system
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

  /* ================= FIG. 1: ARCHITETTURA A STRATI ================= */
  function initLayers() {
    var nodes = document.querySelectorAll('.layer-node[data-layer]');
    var titleEl = document.getElementById('layer-title');
    var descEl = document.getElementById('layer-desc');
    if (!nodes.length || !titleEl || !descEl) return;

    var data = {
      user: {
        title: 'Utente',
        desc: 'Interagisce con il computer tramite l\'ambiente grafico (es. GNOME su Ubuntu) o il terminale per avviare comandi e scrivere programmi.'
      },
      apps: {
        title: 'Applicazioni e strumenti di sistema',
        desc: 'Programmi, librerie, strumenti e interfacce che rendono usabile il kernel: editor, compilatore C, shell e utility di file system.'
      },
      kernel: {
        title: 'Kernel Linux',
        desc: 'È la parte centrale del sistema operativo: gestisce processore ed esecuzione dei processi, memoria, comunicazione con i dispositivi hardware e accesso ai file e alle risorse di sistema.'
      },
      hw: {
        title: 'Hardware: CPU, RAM, dischi e dispositivi',
        desc: 'Le risorse fisiche del computer. Le applicazioni non le comandano liberamente da sole: passano attraverso i servizi offerti dal kernel.'
      }
    };

    function select(key) {
      var info = data[key];
      if (!info) return;
      nodes.forEach(function (n) {
        n.classList.toggle('is-selected', n.getAttribute('data-layer') === key);
      });
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
    }

    nodes.forEach(function (n) {
      bindActivate(n, function () {
        select(n.getAttribute('data-layer'));
      });
    });
  }

  /* ================= FIG. 2: DISTRIBUZIONI LINUX ================= */
  function initDistros() {
    var nodes = document.querySelectorAll('.distro-node[data-distro]');
    var nameEl = document.getElementById('distro-name');
    var chipEl = document.getElementById('distro-chip');
    var descEl = document.getElementById('distro-desc');
    if (!nodes.length || !nameEl || !chipEl || !descEl) return;

    var info = {
      debian: { name: 'Debian', tag: 'Base', cls: 'chip accent', desc: 'Distribuzione da cui derivano numerose altre distribuzioni, tra cui Ubuntu e Knoppix.' },
      ubuntu: { name: 'Ubuntu', tag: 'Derivata da Debian', cls: 'chip ok', desc: 'Basata su Debian, orientata alla facilità di utilizzo con desktop GNOME. Le slide citano Ubuntu 22.04.' },
      knoppix: { name: 'Knoppix', tag: 'Live', cls: 'chip', desc: 'Conosciuta per l\'utilizzo come sistema live avviabile senza installazione su disco.' },
      rhel: { name: 'Red Hat Enterprise Linux', tag: 'Ecosistema Red Hat', cls: 'chip', desc: 'Distribuzione orientata all\'uso professionale e aziendale.' },
      fedora: { name: 'Fedora', tag: 'Ecosistema Red Hat', cls: 'chip', desc: 'Distribuzione che adotta spesso tecnologie recenti.' },
      centos: { name: 'CentOS', tag: 'Ecosistema Red Hat', cls: 'chip', desc: 'Famiglia di progetti storicamente legati all\'ecosistema Red Hat.' },
      slackware: { name: 'Slackware', tag: 'Storica', cls: 'chip', desc: 'Distribuzione storica, dall\'impostazione tradizionale.' },
      suse: { name: 'SUSE', tag: 'Famiglia', cls: 'chip', desc: 'Famiglia di distribuzioni Linux.' },
      gentoo: { name: 'Gentoo', tag: 'Avanzata', cls: 'chip', desc: 'Distribuzione orientata alla personalizzazione.' },
      android: { name: 'Android', tag: 'Non GNU/Linux', cls: 'chip warn', desc: 'Sistema basato sul kernel Linux, ma diverso da una normale distribuzione GNU/Linux.' }
    };

    function select(key) {
      var d = info[key];
      if (!d) return;
      nodes.forEach(function (n) {
        n.classList.toggle('is-selected', n.getAttribute('data-distro') === key);
      });
      nameEl.textContent = d.name;
      chipEl.textContent = d.tag;
      chipEl.className = d.cls;
      descEl.textContent = d.desc;
    }

    nodes.forEach(function (n) {
      bindActivate(n, function () {
        select(n.getAttribute('data-distro'));
      });
    });
  }

  /* ================= FIG. 4: TIPI DI FILE ================= */
  function initFileTypes() {
    var grid = document.getElementById('filetype-grid');
    var nameEl = document.getElementById('ft-name');
    var descEl = document.getElementById('ft-desc');
    if (!grid || !nameEl || !descEl) return;

    var info = {
      regular: {
        name: 'File regolare',
        html: 'Può contenere testo, codice sorgente, dati binari o istruzioni eseguibili. Il codice sorgente C è normalmente un file di testo regolare con estensione <code>.c</code>.'
      },
      dir: {
        name: 'Directory',
        html: 'Chiamata anche <em>folder</em> o cartella, associa nomi a file e sottodirectory (per esempio <code>Documenti</code>).'
      },
      link: {
        name: 'Link (alias)',
        html: 'Le slide li introducono come alias: un <strong>link simbolico</strong> rimanda a un altro percorso; un <strong>link fisico</strong> è un altro nome associato allo stesso oggetto del file system.'
      },
      special: {
        name: 'File speciale',
        html: 'Rappresenta un dispositivo o un\'altra risorsa di sistema (ad esempio <code>/dev/sda</code> su alcuni sistemi), esposti tramite un\'interfaccia simile a quella di un file.'
      }
    };

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.ft-card[data-ft]');
      if (!btn) return;
      var key = btn.getAttribute('data-ft');
      var d = info[key];
      if (!d) return;
      grid.querySelectorAll('.ft-card').forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-pressed', sel ? 'true' : 'false');
      });
      nameEl.textContent = d.name;
      descEl.innerHTML = d.html;
    });
  }

  /* ================= FIG. 5: ALBERO DEL FILE SYSTEM ================= */
  function initFsTree() {
    var svg = document.getElementById('fs-tree-svg');
    var filterGroup = document.getElementById('tree-filter');
    var tnName = document.getElementById('tn-name');
    var tnKind = document.getElementById('tn-kind');
    var tnPath = document.getElementById('tn-path');
    var tnParent = document.getElementById('tn-parent');
    var tnChildren = document.getElementById('tn-children');
    var tnDepth = document.getElementById('tn-depth');
    var tnNote = document.getElementById('tn-note');
    if (!svg || !filterGroup) return;

    var nodes = [
      { id: 'root', label: '/', path: '/', x: 300, y: 34, w: 54, h: 32, parent: null, depth: 0, kind: 'root', children: ['A1', 'pippo_r', 'B1', 'pluto'] },
      { id: 'A1', label: 'A', path: '/A', x: 105, y: 106, w: 66, h: 30, parent: 'root', depth: 1, kind: 'internal', children: ['Nodo1', 'pippo_a'] },
      { id: 'pippo_r', label: 'pippo', path: '/pippo', x: 215, y: 106, w: 72, h: 28, parent: 'root', depth: 1, kind: 'leaf', children: [] },
      { id: 'B1', label: 'B', path: '/B', x: 325, y: 106, w: 66, h: 30, parent: 'root', depth: 1, kind: 'internal', children: ['B2'] },
      { id: 'pluto', label: 'pluto', path: '/pluto', x: 465, y: 106, w: 76, h: 30, parent: 'root', depth: 1, kind: 'internal', children: ['C1', 'A2'] },
      { id: 'Nodo1', label: 'Nodo1', path: '/A/Nodo1', x: 58, y: 178, w: 74, h: 28, parent: 'A1', depth: 2, kind: 'leaf', children: [] },
      { id: 'pippo_a', label: 'pippo', path: '/A/pippo', x: 152, y: 178, w: 72, h: 28, parent: 'A1', depth: 2, kind: 'leaf', children: [] },
      { id: 'B2', label: 'B', path: '/B/B', x: 325, y: 178, w: 60, h: 28, parent: 'B1', depth: 2, kind: 'leaf', children: [] },
      { id: 'C1', label: 'C', path: '/pluto/C', x: 430, y: 178, w: 64, h: 30, parent: 'pluto', depth: 2, kind: 'internal', children: ['A3', 'B3'] },
      { id: 'A2', label: 'A', path: '/pluto/A', x: 530, y: 178, w: 60, h: 28, parent: 'pluto', depth: 2, kind: 'leaf', children: [] },
      { id: 'A3', label: 'A', path: '/pluto/C/A', x: 390, y: 246, w: 64, h: 30, parent: 'C1', depth: 3, kind: 'internal', children: ['pippo_c'] },
      { id: 'B3', label: 'B', path: '/pluto/C/B', x: 478, y: 246, w: 60, h: 28, parent: 'C1', depth: 3, kind: 'leaf', children: [] },
      { id: 'pippo_c', label: 'pippo', path: '/pluto/C/A/pippo', x: 390, y: 304, w: 72, h: 28, parent: 'A3', depth: 4, kind: 'leaf', children: [] }
    ];

    var byId = {};
    nodes.forEach(function (n) { byId[n.id] = n; });

    var activeFilter = 'all';
    var selectedId = 'root';

    function renderTree() {
      var out = '';
      // Archi
      nodes.forEach(function (n) {
        if (!n.parent) return;
        var p = byId[n.parent];
        var d = 'M ' + p.x + ' ' + (p.y + p.h / 2) + ' C ' + p.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + ((p.y + n.y) / 2) + ', ' + n.x + ' ' + (n.y - n.h / 2);
        var cls = 'edge-path';
        if (activeFilter === 'pippo' && n.label === 'pippo') cls += ' is-hot';
        out += '<path class="' + cls + '" d="' + d + '"/>';
      });

      // Nodi
      nodes.forEach(function (n) {
        var rx = n.kind === 'root' ? 16 : (n.kind === 'leaf' ? 14 : 5);
        var match =
          activeFilter === 'all' ||
          (activeFilter === 'root' && n.kind === 'root') ||
          (activeFilter === 'internal' && n.kind === 'internal') ||
          (activeFilter === 'leaf' && n.kind === 'leaf') ||
          (activeFilter === 'pippo' && n.label === 'pippo');

        var gCls = 'tree-node';
        if (!match) gCls += ' is-dimmed';
        else if (activeFilter !== 'all') {
          gCls += n.kind === 'leaf' && activeFilter === 'leaf' ? ' is-leaf-match' : ' is-match';
        }
        if (n.id === selectedId) gCls += ' is-selected';

        var boxFill = n.kind === 'root' ? 'var(--accent-dim)' : (n.kind === 'leaf' ? 'var(--ok-dim)' : 'var(--surface)');
        var boxStroke = n.kind === 'root' ? 'var(--accent)' : (n.kind === 'leaf' ? 'var(--ok)' : 'var(--border-bright)');
        var txtColor = n.kind === 'root' ? 'var(--accent)' : (n.kind === 'leaf' ? 'var(--ok)' : 'var(--text)');

        out +=
          '<g class="' + gCls + '" data-nid="' + n.id + '" tabindex="0" role="button" aria-label="Nodo ' + esc(n.path) + '">' +
            '<rect class="t-shape" x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="' + rx + '" fill="' + boxFill + '" stroke="' + boxStroke + '" stroke-width="1.5"/>' +
            '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="' + txtColor + '">' + esc(n.label) + '</text>' +
          '</g>';
      });

      svg.innerHTML = out;
    }

    function updateInspector(id) {
      var n = byId[id];
      if (!n) return;
      tnName.textContent = n.label;
      tnPath.textContent = n.path;
      tnDepth.textContent = String(n.depth);

      if (n.kind === 'root') {
        tnKind.textContent = 'Radice';
        tnKind.className = 'chip accent';
        tnParent.textContent = 'Nessuno (nodo iniziale)';
      } else if (n.kind === 'internal') {
        tnKind.textContent = 'Nodo interno';
        tnKind.className = 'chip';
        tnParent.textContent = byId[n.parent].path;
      } else {
        tnKind.textContent = 'Foglia';
        tnKind.className = 'chip ok';
        tnParent.textContent = byId[n.parent].path;
      }

      if (n.children.length) {
        tnChildren.textContent = n.children.map(function (cid) { return byId[cid].label; }).join(', ');
      } else {
        tnChildren.textContent = 'Nessuno (file regolare o dir vuota)';
      }

      if (n.label === 'pippo') {
        tnNote.innerHTML = 'Omonimia risolta dal percorso completo: questo <code>pippo</code> si trova in <code>' + esc(n.path) + '</code> ed è distinto dagli altri due nodi chiamati <code>pippo</code>.';
      } else if (n.id === 'pluto') {
        tnNote.innerHTML = 'Relazione padre-figlio: <code>pluto</code> è il padre di <code>C</code> e <code>A</code>. In un albero ogni nodo tranne <code>/</code> ha un solo padre.';
      } else if (n.id === 'C1') {
        tnNote.innerHTML = '<code>C</code> è figlio di <code>pluto</code> e padre di <code>A</code> e <code>B</code>.';
      } else {
        tnNote.innerHTML = 'Il nome <code>pippo</code> compare in tre punti distinti dell\'albero, ma ogni percorso completo individua una sola posizione. Due elementi nella stessa directory non possono avere lo stesso nome.';
      }
    }

    svg.addEventListener('click', function (e) {
      var g = e.target.closest('.tree-node[data-nid]');
      if (!g) return;
      selectedId = g.getAttribute('data-nid');
      renderTree();
      updateInspector(selectedId);
    });

    svg.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var g = e.target.closest('.tree-node[data-nid]');
      if (!g) return;
      e.preventDefault();
      selectedId = g.getAttribute('data-nid');
      renderTree();
      updateInspector(selectedId);
    });

    UI.tabs(filterGroup, 'button[data-tfilter]', function (btn) {
      activeFilter = btn.getAttribute('data-tfilter');
      renderTree();
    });

    renderTree();
    updateInspector(selectedId);
  }

  /* ================= FIG. 6: SIMULATORE PATH E SIMBOLI ================= */
  function initPathSim() {
    var svg = document.getElementById('path-sim-svg');
    var cwdGroup = document.getElementById('cwd-switch');
    var exprGroup = document.getElementById('expr-btns');
    var prType = document.getElementById('pr-type');
    var prExpr = document.getElementById('pr-expr');
    var prStart = document.getElementById('pr-start');
    var prResult = document.getElementById('pr-result');
    var prNote = document.getElementById('pr-note');
    if (!svg || !cwdGroup || !exprGroup) return;

    var cwd = '/home/fabio/Documenti';
    var expr = '.';
    var home = '/home/fabio';

    var treeNodes = [
      { path: '/', label: '/', x: 64, y: 124, w: 46, h: 32 },
      { path: '/home', label: 'home', x: 160, y: 124, w: 72, h: 32 },
      { path: '/home/fabio', label: 'fabio (~)', x: 274, y: 124, w: 96, h: 34 },
      { path: '/home/fabio/Documenti', label: 'Documenti', x: 406, y: 74, w: 108, h: 34 },
      { path: '/home/fabio/Documenti/main.c', label: 'main.c', x: 406, y: 178, w: 94, h: 32, leaf: true }
    ];

    function resolve(currentCwd, rawExpr) {
      var trimmed = rawExpr;
      var kind = 'Relativo';
      var start = currentCwd;
      var note = '';

      if (trimmed.charAt(0) === '/') {
        kind = 'Assoluto';
        start = '/';
        note = 'Inizia con /: parte sempre dalla radice, indipendentemente dalla directory corrente.';
      } else if (trimmed === '~' || trimmed.indexOf('~/') === 0) {
        kind = 'Abbreviazione home';
        start = home + ' (~)';
        trimmed = home + trimmed.slice(1);
        note = 'La shell espande ~ nella home directory dell\'utente (' + home + ').';
      } else if (trimmed === '.') {
        note = 'Il simbolo . indica sempre la directory corrente in cui stai lavorando.';
      } else if (trimmed === '..') {
        note = 'Il simbolo .. risale di un livello verso la directory padre.';
      } else if (trimmed === '../..') {
        note = 'Ogni .. risale di un livello: ../.. risale alla directory del nonno.';
      } else {
        note = 'Non inizia con /: viene risolto a partire dalla directory corrente (' + currentCwd + ').';
      }

      var base = trimmed.charAt(0) === '/' ? [] : currentCwd.split('/').filter(Boolean);
      var parts = trimmed.split('/').filter(Boolean);
      parts.forEach(function (p) {
        if (p === '.') return;
        if (p === '..') {
          if (base.length) base.pop();
        } else {
          base.push(p);
        }
      });
      var resolved = '/' + base.join('/');
      if (resolved === '/home/fabio/Documenti/Documenti/main.c') {
        note = 'Attenzione: da /home/fabio/Documenti il percorso relativo Documenti/main.c cercherebbe una sottocartella Documenti doppia! Usa main.c oppure passa a cwd = /home/fabio.';
      }
      return { kind: kind, start: start, resolved: resolved, note: note };
    }

    function render() {
      var r = resolve(cwd, expr);
      prType.textContent = r.kind;
      prType.className = r.kind === 'Assoluto' ? 'chip' : (r.kind === 'Abbreviazione home' ? 'chip warn' : 'chip accent');
      prExpr.textContent = expr;
      prStart.textContent = r.start;
      prResult.textContent = r.resolved;
      var badDouble = r.resolved.indexOf('Documenti/Documenti') !== -1;
      prResult.className = 'pr-v ' + (badDouble ? 'is-risk' : 'is-ok');
      prNote.textContent = r.note;

      var edges = [
        { from: '/', to: '/home', d: 'M 87 124 H 124' },
        { from: '/home', to: '/home/fabio', d: 'M 196 124 H 226' },
        { from: '/home/fabio', to: '/home/fabio/Documenti', d: 'M 322 124 H 338 V 74 H 352' },
        { from: '/home/fabio/Documenti', to: '/home/fabio/Documenti/main.c', d: 'M 406 91 V 162' }
      ];

      var out = '';
      // Etichette in alto per distinguere cwd vs target
      out += '<text class="mono-t muted-t" x="18" y="24" font-size="10">ALBERO DI /home/fabio</text>';
      out += '<text class="mono-t accent-t" x="482" y="24" text-anchor="end" font-size="10">blu = cwd · verde = destinazione</text>';

      edges.forEach(function (ed) {
        var hot = !badDouble && r.resolved.indexOf(ed.to) === 0;
        out += '<path class="edge-path' + (hot ? ' is-ok' : '') + '" d="' + ed.d + '" marker-end="url(#' + (hot ? 'ah-ok' : 'ah-main') + ')"/>';
      });

      treeNodes.forEach(function (n) {
        var isCwd = n.path === cwd;
        var isTarget = n.path === r.resolved;
        var fill = 'var(--surface)';
        var stroke = 'var(--border-bright)';
        var txt = 'var(--text)';
        var sw = 1.5;

        if (isTarget) {
          fill = 'var(--ok-dim)';
          stroke = 'var(--ok)';
          txt = 'var(--ok)';
          sw = 2.4;
        }
        if (isCwd && !isTarget) {
          fill = 'var(--accent-dim)';
          stroke = 'var(--accent)';
          txt = 'var(--accent)';
          sw = 2.2;
        }

        out +=
          '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="' + (n.leaf ? 16 : 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
          '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + txt + '">' + esc(n.label) + '</text>';

        if (isCwd) {
          out += '<text class="mono-t accent-t" x="' + n.x + '" y="' + (n.y - n.h / 2 - 7) + '" text-anchor="middle" font-size="9.5" font-weight="700">cwd (.)</text>';
        }
        if (isTarget) {
          if (n.path === '/home/fabio/Documenti') {
            out += '<text class="mono-t ok-t halo" x="' + (n.x - n.w / 2 - 8) + '" y="' + (n.y + 4) + '" text-anchor="end" font-size="9.5" font-weight="700">destinazione</text>';
          } else {
            out += '<text class="mono-t ok-t halo" x="' + n.x + '" y="' + (n.y + n.h / 2 + 13) + '" text-anchor="middle" font-size="9.5" font-weight="700">destinazione</text>';
          }
        }
      });

      if (badDouble) {
        out += '<rect x="18" y="206" width="464" height="28" rx="5" fill="var(--risk-dim)" stroke="var(--risk)" stroke-width="1.2"/>';
        out += '<text class="mono-t risk-t" x="250" y="224" text-anchor="middle" font-size="10.5" font-weight="600">Percorso inesistente: Documenti/Documenti/main.c</text>';
      }

      svg.innerHTML = out;
    }

    UI.tabs(cwdGroup, 'button[data-cwd]', function (btn) {
      cwd = btn.getAttribute('data-cwd');
      render();
    });

    UI.tabs(exprGroup, 'button[data-expr]', function (btn) {
      expr = btn.getAttribute('data-expr');
      render();
    });

    render();
  }

  /* ================= FIG. 7: DIRECTORY PRINCIPALI ================= */
  function initFhs() {
    var groups = document.getElementById('fhs-groups');
    var nameEl = document.getElementById('fhs-name');
    var tagEl = document.getElementById('fhs-tag');
    var descEl = document.getElementById('fhs-desc');
    if (!groups || !nameEl || !tagEl || !descEl) return;

    var dirs = {
      '/bin': { tag: 'Comandi', cls: 'chip accent', desc: 'Comandi ed eseguibili fondamentali per gli utenti, come ls e cp. In alcune distribuzioni moderne può essere un collegamento alla corrispondente directory sotto /usr.' },
      '/boot': { tag: 'Avvio', cls: 'chip', desc: 'File necessari all\'avvio del sistema.' },
      '/dev': { tag: 'Dispositivi', cls: 'chip', desc: 'File speciali associati ai dispositivi (es. dischi o terminali).' },
      '/etc': { tag: 'Configurazione', cls: 'chip', desc: 'File di configurazione del sistema.' },
      '/home': { tag: 'Utenti', cls: 'chip ok', desc: 'Directory personali degli utenti ordinari (es. /home/fabio). È il posto consigliato per lavorare in laboratorio.' },
      '/lib': { tag: 'Librerie', cls: 'chip', desc: 'Librerie di sistema e, secondo l\'organizzazione adottata, moduli del kernel.' },
      '/media': { tag: 'Montaggio', cls: 'chip', desc: 'Punti di montaggio per supporti rimovibili, come chiavette USB.' },
      '/mnt': { tag: 'Montaggio', cls: 'chip', desc: 'Punto previsto per montaggi temporanei di file system.' },
      '/opt': { tag: 'Software', cls: 'chip', desc: 'Applicazioni e pacchetti software opzionali.' },
      '/proc': { tag: 'Virtuale', cls: 'chip warn', desc: 'File system virtuale con informazioni sui processi e sullo stato del sistema.' },
      '/root': { tag: 'Admin', cls: 'chip warn', desc: 'Home directory dell\'amministratore root. Non va confusa con la radice /.' },
      '/sbin': { tag: 'Admin', cls: 'chip warn', desc: 'Comandi ed eseguibili per l\'amministrazione del sistema. In alcune distribuzioni moderne può collegarsi a /usr.' },
      '/tmp': { tag: 'Temporanei', cls: 'chip', desc: 'File temporanei.' },
      '/sys': { tag: 'Virtuale', cls: 'chip warn', desc: 'File system virtuale con informazioni sul kernel e sui dispositivi.' },
      '/usr': { tag: 'Risorse', cls: 'chip', desc: 'Programmi, librerie e risorse software del sistema.' },
      '/var': { tag: 'Variabili', cls: 'chip', desc: 'Dati variabili, come registri di sistema (log) e database.' }
    };

    groups.addEventListener('click', function (e) {
      var btn = e.target.closest('.fhs-tile[data-dir]');
      if (!btn) return;
      var key = btn.getAttribute('data-dir');
      var d = dirs[key];
      if (!d) return;
      groups.querySelectorAll('.fhs-tile').forEach(function (t) {
        t.classList.toggle('is-active', t === btn);
      });
      nameEl.textContent = key;
      tagEl.textContent = d.tag;
      tagEl.className = d.cls;
      descEl.textContent = d.desc;
    });
  }

  /* ================= FIG. 8: ESEMPIO PRATICO C-prog ================= */
  function initLabTracer() {
    var svg = document.getElementById('lab-tree-svg');
    var group = document.getElementById('lab-cwd-group');
    var cwdVal = document.getElementById('lab-cwd-val');
    var parentVal = document.getElementById('lab-parent-val');
    var relStampa = document.getElementById('lab-rel-stampa');
    var relAppunti = document.getElementById('lab-rel-appunti');
    if (!svg || !group) return;

    var cwd = '/home/fabio/C-prog/ProgLab';

    var map = {
      '/': {
        parent: '/ (la radice non ha un padre superiore)',
        stampa: 'home/fabio/C-prog/ProgLab/stampa.c',
        appunti: 'home/fabio/C-prog/appunti.txt'
      },
      '/home/fabio': {
        parent: '/home',
        stampa: 'C-prog/ProgLab/stampa.c',
        appunti: 'C-prog/appunti.txt'
      },
      '/home/fabio/C-prog': {
        parent: '/home/fabio',
        stampa: 'ProgLab/stampa.c',
        appunti: 'appunti.txt'
      },
      '/home/fabio/C-prog/ProgLab': {
        parent: '/home/fabio/C-prog',
        stampa: 'stampa.c (oppure ./stampa.c)',
        appunti: '../appunti.txt'
      }
    };

    var nodes = [
      { path: '/', label: '/', x: 46, y: 84, w: 42, h: 30 },
      { path: '/home', label: 'home', x: 122, y: 84, w: 62, h: 30 },
      { path: '/home/fabio', label: 'fabio', x: 208, y: 84, w: 66, h: 30 },
      { path: '/home/fabio/C-prog', label: 'C-prog', x: 302, y: 84, w: 72, h: 32 },
      { path: '/home/fabio/C-prog/ProgLab', label: 'ProgLab', x: 416, y: 54, w: 86, h: 32 },
      { path: '/home/fabio/C-prog/ProgLab/stampa.c', label: 'stampa.c', x: 416, y: 124, w: 86, h: 28, leaf: true },
      { path: '/home/fabio/C-prog/appunti.txt', label: 'appunti.txt', x: 302, y: 170, w: 96, h: 28, leaf: true }
    ];

    var edges = [
      'M 67 84 H 91',
      'M 153 84 H 175',
      'M 241 84 H 266',
      'M 338 84 H 356 V 54 H 373',
      'M 416 70 V 110',
      'M 302 100 V 156'
    ];

    function render() {
      var info = map[cwd];
      cwdVal.textContent = cwd;
      parentVal.textContent = info.parent;
      relStampa.textContent = info.stampa;
      relAppunti.textContent = info.appunti;

      var out = '<text class="mono-t muted-t" x="18" y="22" font-size="10">GERARCHIA DEL LABORATORIO</text>';
      edges.forEach(function (d) {
        out += '<path class="edge-path" d="' + d + '"/>';
      });
      nodes.forEach(function (n) {
        var isCwd = n.path === cwd;
        var fill = isCwd ? 'var(--accent-dim)' : (n.leaf ? 'var(--ok-dim)' : 'var(--surface)');
        var stroke = isCwd ? 'var(--accent)' : (n.leaf ? 'var(--ok)' : 'var(--border-bright)');
        var txt = isCwd ? 'var(--accent)' : (n.leaf ? 'var(--ok)' : 'var(--text)');
        out +=
          '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="' + (n.leaf ? 14 : 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isCwd ? 2.4 : 1.5) + '"/>' +
          '<text class="mono-t" x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.8" font-weight="600" fill="' + txt + '">' + esc(n.label) + '</text>';
        if (isCwd) {
          out += '<text class="mono-t accent-t" x="' + n.x + '" y="' + (n.y - n.h / 2 - 7) + '" text-anchor="middle" font-size="9.5" font-weight="700">sei qui (.)</text>';
        }
      });
      svg.innerHTML = out;
    }

    UI.tabs(group, 'button[data-lcwd]', function (btn) {
      cwd = btn.getAttribute('data-lcwd');
      render();
    });

    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza principale tra il kernel Linux e una distribuzione come Ubuntu?',
        opts: [
          'Il kernel è la parte centrale che gestisce risorse hardware; la distribuzione unisce kernel, programmi, librerie e gestione software.',
          'Una distribuzione non contiene il kernel Linux.',
          'Sono due nomi diversi per il desktop grafico GNOME.'
        ],
        answer: 0,
        why: 'Il kernel media tra applicazioni e hardware; la distribuzione combina il kernel con tutto il resto per offrire un ambiente utilizzabile.'
      },
      {
        q: 'Da quale distribuzione deriva Ubuntu?',
        opts: ['Fedora', 'Debian', 'Slackware'],
        answer: 1,
        why: 'Ubuntu deriva da Debian, pur potendo avere strumenti, configurazioni e desktop differenti.'
      },
      {
        q: 'Cosa succede normalmente alle modifiche fatte durante una sessione Ubuntu avviata in modalità live?',
        opts: [
          'Vengono sempre salvate sul disco interno del computer.',
          'Possono andare perse allo spegnimento, a meno che sia stata configurata la persistenza.',
          'Vengono caricate automaticamente su Git.'
        ],
        answer: 1,
        why: 'La modalità live permette di provare il sistema senza installarlo sul disco interno.'
      },
      {
        q: 'Nell\'albero di Fig. 5, quale affermazione è corretta?',
        opts: [
          'Il nome pippo compare in una sola posizione.',
          'La radice / è una foglia dell\'albero.',
          'pluto è il padre di C, e C è padre di A e B.'
        ],
        answer: 2,
        why: 'pippo compare tre volte in percorsi diversi; / è la radice, non una foglia; pluto contiene direttamente C.'
      },
      {
        q: 'Se la directory corrente è /home/fabio/C-prog/ProgLab, quale percorso relativo individua appunti.txt che sta in /home/fabio/C-prog?',
        opts: ['appunti.txt', '../appunti.txt', '/appunti.txt'],
        answer: 1,
        why: '.. risale alla directory padre /home/fabio/C-prog, dove si trova appunti.txt.'
      },
      {
        q: 'Qual è la differenza tra /, /root e /home?',
        opts: [
          'Sono tre alias della stessa cartella personale.',
          '/ è la radice del file system, /root è la home dell\'amministratore root e /home contiene le home degli utenti ordinari.',
          '/home è riservata al kernel e /root contiene i file temporanei.'
        ],
        answer: 1,
        why: 'Non vanno mai confuse: solo /home contiene normalmente le cartelle degli utenti comuni.'
      },
      {
        q: 'Quale affermazione su link simbolico e link fisico è corretta?',
        opts: [
          'Il link simbolico rimanda a un altro percorso; il link fisico è un altro nome associato allo stesso oggetto del file system.',
          'Il link fisico contiene solo una stringa di testo.',
          'I link non fanno parte dei tipi di file introdotti in Linux.'
        ],
        answer: 0,
        why: 'Entrambi agiscono come alias, ma con meccanismi diversi.'
      },
      {
        q: 'Quale directory di sistema raccoglie i file di configurazione del sistema?',
        opts: ['/etc', '/tmp', '/media'],
        answer: 0,
        why: '/etc contiene i file di configurazione; /tmp i file temporanei; /media i punti di montaggio per supporti rimovibili.'
      }
    ]);
  }

  function init() {
    initLayers();
    initDistros();
    initFileTypes();
    initFsTree();
    initPathSim();
    initFhs();
    initLabTracer();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
