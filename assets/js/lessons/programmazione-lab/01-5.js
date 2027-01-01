/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.5 Funzionalità della shell Bash
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 2: REDIREZIONE FLUSSI ================= */
  function initRedir() {
    var group = document.getElementById('redir-btns');
    var svg = document.getElementById('redir-svg');
    var term = document.getElementById('redir-term');
    var chip = document.getElementById('redir-chip');
    var note = document.getElementById('redir-note');
    if (!group || !svg || !term || !chip || !note) return;

    function box(x, y, w, h, title, sub, cls) {
      return (
        '<rect class="node-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(title) + '</text>' +
        (sub ? '<text class="dim-t" x="' + (x + w / 2) + '" y="' + (y + 39) + '" text-anchor="middle" font-size="9.5">' + esc(sub) + '</text>' : '')
      );
    }

    var modes = {
      gt: {
        chip: '> (sovrascrive)',
        chipCls: 'chip accent',
        note: 'Se f.txt esiste già, il contenuto precedente viene cancellato prima di scrivere "hello".',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">echo "hello" &gt; f.txt</span>\n<span class="term-dim">f.txt → "hello" (stdout non compare nel terminale)</span>',
        svg:
          box(28, 52, 160, 52, 'echo "hello"', 'processo', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M188 78 H346" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="267" y="68" text-anchor="middle" font-size="10">stdout (1) &gt;</text>' +
          box(348, 52, 170, 52, 'f.txt', 'creato o sovrascritto', 'is-ok') +
          box(588, 52, 200, 52, 'Terminale', 'stderr (2) resta qui', '')
      },
      gtgt: {
        chip: '>> (aggiunge)',
        chipCls: 'chip ok',
        note: 'Crea f.txt se non esiste; altrimenti conserva il contenuto precedente e aggiunge la nuova riga alla fine.',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">echo "world" &gt;&gt; f.txt</span>\n<span class="term-dim">f.txt → "hello\\nworld"</span>',
        svg:
          box(28, 52, 160, 52, 'echo "world"', 'processo', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M188 78 H346" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="267" y="68" text-anchor="middle" font-size="10">stdout (1) &gt;&gt;</text>' +
          box(348, 52, 210, 52, 'f.txt (append)', 'hello + world in coda', 'is-ok') +
          box(610, 52, 180, 52, 'Terminale', 'stderr (2) resta qui', '')
      },
      lt: {
        chip: '< (input da file)',
        chipCls: 'chip accent',
        note: 'Il programma legge stdin (0) dal file anziché dalla tastiera.',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">./programma &lt; input.txt</span>\nInserisci un numero: Numero: 42',
        svg:
          box(28, 52, 176, 52, 'input.txt', 'contiene: 42', 'is-key') +
          '<path class="edge-path is-hot flow-dash" d="M204 78 H320" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t" x="262" y="68" text-anchor="middle" font-size="10">stdin (0) &lt;</text>' +
          box(322, 52, 170, 52, './programma', 'scanf()', '') +
          '<path class="edge-path is-ok flow-dash" d="M492 78 H608" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="550" y="68" text-anchor="middle" font-size="10">stdout (1)</text>' +
          box(610, 52, 180, 52, 'Terminale', 'Numero: 42', 'is-ok')
      },
      err: {
        chip: '2> (solo errori)',
        chipCls: 'chip warn',
        note: 'Il numero 2 deve essere attaccato a >. stdout e stderr possono andare in file distinti.',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">ls esistente.txt inesistente.txt &gt; risultati.txt 2&gt; errori.txt</span>\n<span class="term-dim">risultati.txt → esistente.txt · errori.txt → messaggio di errore</span>',
        svg:
          box(32, 52, 166, 52, 'ls ...', 'processo', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M198 66 H450 V40 H548" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t halo" x="352" y="38" text-anchor="middle" font-size="10">stdout (1) &gt;</text>' +
          '<path class="edge-path is-risk flow-dash" d="M198 92 H450 V116 H548" marker-end="url(#ah-risk)"/>' +
          '<text class="mono-t risk-t halo" x="352" y="132" text-anchor="middle" font-size="10">stderr (2) 2&gt;</text>' +
          box(550, 14, 224, 52, 'risultati.txt', 'esistente.txt', 'is-ok') +
          box(550, 90, 224, 52, 'errori.txt', 'File non esistente', 'is-risk')
      },
      'both-ok': {
        chip: 'Ordine corretto',
        chipCls: 'chip ok',
        note: 'Prima stdout va in registro.txt, poi stderr (2) copia la destinazione attuale di stdout (registro.txt).',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">ls esistente.txt inesistente.txt &gt; registro.txt 2&gt;&amp;1</span>\n<span class="term-dim">registro.txt contiene SIA stdout SIA stderr</span>',
        svg:
          box(32, 52, 206, 52, 'ls ...', '1: > file · 2: 2>&1', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M238 66 H460 V62 H548" marker-end="url(#ah-ok)"/>' +
          '<path class="edge-path is-ok flow-dash" d="M238 90 H460 V86 H548" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="386" y="54" text-anchor="middle" font-size="10">stdout (1) + stderr (2)</text>' +
          box(550, 48, 226, 60, 'registro.txt', 'output + errori uniti', 'is-ok')
      },
      'both-bad': {
        chip: 'Ordine invertito!',
        chipCls: 'chip risk',
        note: 'Qui stderr viene collegato al terminale PRIMA che stdout venga deviato in registro.txt.',
        term: '<span class="term-prompt">$</span> <span class="term-cmd">ls esistente.txt inesistente.txt 2&gt;&amp;1 &gt; registro.txt</span>\n<span class="term-err">ls: impossibile accedere a inesistente.txt (rimane sul terminale!)</span>',
        svg:
          box(32, 52, 206, 52, 'ls ...', '1: 2>&1 · 2: > file', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M238 66 H450 V40 H548" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t halo" x="364" y="38" text-anchor="middle" font-size="10">stdout (1)</text>' +
          '<path class="edge-path is-risk flow-dash" d="M218 92 H450 V116 H548" marker-end="url(#ah-risk)"/>' +
          '<text class="mono-t risk-t halo" x="364" y="132" text-anchor="middle" font-size="10">stderr (2) resta qui!</text>' +
          box(550, 14, 224, 52, 'registro.txt', 'solo stdout', 'is-ok') +
          box(550, 90, 224, 52, 'Terminale', 'errori non salvati', 'is-risk')
      }
    };

    function render(key) {
      var m = modes[key];
      if (!m) return;
      svg.innerHTML = m.svg;
      term.innerHTML = m.term;
      chip.textContent = m.chip;
      chip.className = m.chipCls;
      note.textContent = m.note;
    }

    UI.tabs(group, 'button[data-rd]', function (btn) {
      render(btn.getAttribute('data-rd'));
    });
    render('gt');
  }

  /* ================= FIG. 3: PIPE ================= */
  function initPipes() {
    var group = document.getElementById('pipe-btns');
    var svg = document.getElementById('pipe-svg');
    if (!group || !svg) return;

    function render(key) {
      if (key === 'ls') {
        svg.innerHTML =
          '<rect class="node-box is-key" x="28" y="30" width="180" height="60" rx="6"/>' +
          '<text class="mono-t accent-t" x="118" y="56" text-anchor="middle" font-size="12.5" font-weight="700">ls -1</text>' +
          '<text class="dim-t" x="118" y="74" text-anchor="middle" font-size="10">1 voce per riga</text>' +
          '<path class="edge-path is-hot flow-dash" d="M208 60 H314" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t" x="261" y="49" text-anchor="middle" font-size="10">pipe |</text>' +
          '<rect class="node-box" x="316" y="30" width="170" height="60" rx="6"/>' +
          '<text class="mono-t" x="401" y="56" text-anchor="middle" font-size="12.5" font-weight="700">wc -l</text>' +
          '<text class="dim-t" x="401" y="74" text-anchor="middle" font-size="10">conta le righe</text>' +
          '<path class="edge-path is-ok flow-dash" d="M486 60 H592" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="539" y="49" text-anchor="middle" font-size="10">stdout</text>' +
          '<rect class="node-box is-ok" x="594" y="30" width="194" height="60" rx="6"/>' +
          '<text class="ok-t" x="691" y="56" text-anchor="middle" font-size="12" font-weight="700">Numero di righe</text>' +
          '<text class="dim-t" x="691" y="74" text-anchor="middle" font-size="9.5">nel terminale</text>';
      } else if (key === 'grep') {
        svg.innerHTML =
          '<rect class="node-box is-key" x="28" y="30" width="214" height="60" rx="6"/>' +
          '<text class="mono-t accent-t" x="135" y="56" text-anchor="middle" font-size="11.5" font-weight="700">grep "printf" main.c</text>' +
          '<text class="dim-t" x="135" y="74" text-anchor="middle" font-size="10">righe con corrispondenza</text>' +
          '<path class="edge-path is-hot flow-dash" d="M242 60 H332" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t" x="287" y="49" text-anchor="middle" font-size="10">pipe |</text>' +
          '<rect class="node-box" x="334" y="30" width="154" height="60" rx="6"/>' +
          '<text class="mono-t" x="411" y="56" text-anchor="middle" font-size="12.5" font-weight="700">wc -l</text>' +
          '<text class="dim-t" x="411" y="74" text-anchor="middle" font-size="10">conta righe ricevute</text>' +
          '<path class="edge-path is-ok flow-dash" d="M488 60 H582" marker-end="url(#ah-ok)"/>' +
          '<rect class="node-box is-ok" x="584" y="30" width="204" height="60" rx="6"/>' +
          '<text class="ok-t" x="686" y="56" text-anchor="middle" font-size="11.5" font-weight="700">Righe con "printf"</text>' +
          '<text class="dim-t" x="686" y="74" text-anchor="middle" font-size="9.5">(non occorrenze totali)</text>';
      } else {
        svg.innerHTML =
          '<rect class="node-box is-key" x="22" y="30" width="206" height="60" rx="6"/>' +
          '<text class="mono-t accent-t" x="125" y="56" text-anchor="middle" font-size="11" font-weight="700">grep "printf" main.c</text>' +
          '<text class="dim-t" x="125" y="74" text-anchor="middle" font-size="9.5">stdout</text>' +
          '<path class="edge-path is-hot flow-dash" d="M228 60 H298" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t" x="263" y="49" text-anchor="middle" font-size="10">|</text>' +
          '<rect class="node-box" x="300" y="30" width="144" height="60" rx="6"/>' +
          '<text class="mono-t" x="372" y="56" text-anchor="middle" font-size="12" font-weight="700">wc -l</text>' +
          '<text class="dim-t" x="372" y="74" text-anchor="middle" font-size="9.5">stdin → stdout</text>' +
          '<path class="edge-path is-ok flow-dash" d="M444 60 H530" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t" x="487" y="49" text-anchor="middle" font-size="10">&gt;</text>' +
          '<rect class="node-box is-ok" x="532" y="30" width="256" height="60" rx="6"/>' +
          '<text class="mono-t ok-t" x="660" y="56" text-anchor="middle" font-size="12" font-weight="700">conteggio.txt</text>' +
          '<text class="dim-t" x="660" y="74" text-anchor="middle" font-size="9.5">pipe + redirezione combinate</text>';
      }
    }

    UI.tabs(group, 'button[data-pb]', function (btn) {
      render(btn.getAttribute('data-pb'));
    });
    render('ls');
  }

  /* ================= FIG. 4: GLOBBING MATCHER ================= */
  function initGlobbing() {
    var input = document.getElementById('glob-input');
    var presets = document.getElementById('glob-presets');
    var filesEl = document.getElementById('glob-files');
    var countEl = document.getElementById('glob-count');
    var chipEl = document.getElementById('glob-chip');
    var noteEl = document.getElementById('glob-note');
    if (!input || !presets || !filesEl || !countEl || !chipEl || !noteEl) return;

    var files = [
      { name: 'gino', note: 'prefisso: g' },
      { name: 'pino', note: 'prefisso: p' },
      { name: 'trino', note: 'prefisso: tr' },
      { name: '.nascosto', note: 'inizia con .' , hidden: true }
    ];

    function globToRegex(pat) {
      var re = '^';
      for (var i = 0; i < pat.length; i++) {
        var ch = pat.charAt(i);
        if (ch === '*') {
          re += '.*';
        } else if (ch === '?') {
          re += '.';
        } else if (ch === '[') {
          var j = i + 1;
          var cls = '';
          if (j < pat.length && (pat.charAt(j) === '!' || pat.charAt(j) === '^')) {
            cls += '^';
            j++;
          }
          var classStart = j;
          var closed = false;
          for (; j < pat.length; j++) {
            if (pat.charAt(j) === ']' && j > classStart) { closed = true; break; }
            cls += pat.charAt(j) === '\\' ? '\\\\' : pat.charAt(j);
          }
          if (closed) {
            re += '[' + cls + ']';
            i = j;
          } else {
            re += '\\[';
          }
        } else if ('.+^${}()|\\'.indexOf(ch) !== -1) {
          re += '\\' + ch;
        } else {
          re += ch;
        }
      }
      re += '$';
      try {
        return new RegExp(re);
      } catch (e) {
        return null;
      }
    }

    var notes = {
      '*ino': ['*', 'L\'asterisco corrisponde a qualsiasi sequenza di caratteri, anche vuota.'],
      '?ino': ['?', 'Il punto interrogativo corrisponde esattamente a 1 carattere: trino (tr) è escluso.'],
      '[a-m]ino': ['[a-m]', 'Un singolo carattere tra a e m seguito da ino: con ASCII seleziona gino.'],
      '[gp]ino': ['[gp]', 'Un singolo carattere tra g oppure p seguito da ino: gino e pino.'],
      '[!a-m]ino': ['[!a-m]', 'Un singolo carattere NON in a–m seguito da ino: seleziona pino (tr ha 2 caratteri).'],
      '[^a-m]ino': ['[^a-m]', 'Equivalente a [!a-m] in Bash: seleziona pino.'],
      '[^a-m]': ['slide 55', 'Attenzione: senza il suffisso ino, [^a-m] può corrispondere solo a nomi di 1 singolo carattere (0 match qui).'],
      '*.xyz': ['0 match', 'Se non ci sono corrispondenze, Bash lascia il modello letterale e ls *.xyz può segnalare errore.']
    };

    function render() {
      var pat = input.value;
      var rx = globToRegex(pat);
      var allowDot = pat.charAt(0) === '.';
      var matched = 0;

      filesEl.innerHTML = files.map(function (f) {
        var isHit = Boolean(rx) && rx.test(f.name) && (!f.hidden || allowDot);
        if (isHit) matched += 1;
        return '<div class="gf-card' + (isHit ? ' is-match' : '') + '"><span>' + esc(f.name) + '</span><span class="gf-note">' + (isHit ? 'MATCH' : esc(f.note)) + '</span></div>';
      }).join('');

      countEl.textContent = matched + (matched === 1 ? ' corrispondenza' : ' corrispondenze');
      countEl.className = matched ? 'chip ok' : 'chip warn';

      if (notes[pat]) {
        chipEl.textContent = notes[pat][0];
        noteEl.textContent = notes[pat][1];
      } else {
        chipEl.textContent = 'Modello libero';
        noteEl.textContent = rx ? 'I nomi che iniziano con "." non vengono selezionati da * o ? senza punto esplicito.' : 'Modello non valido.';
      }
    }

    input.addEventListener('input', render);
    presets.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-gp]');
      if (!btn) return;
      input.value = btn.getAttribute('data-gp');
      render();
    });

    render();
  }

  /* ================= FIG. 5: QUOTING ================= */
  function initQuoting() {
    var group = document.getElementById('quote-btns');
    var argsEl = document.getElementById('quote-args');
    var chipEl = document.getElementById('quote-chip');
    var noteEl = document.getElementById('quote-note');
    if (!group || !argsEl || !chipEl || !noteEl) return;

    var cases = {
      unq: {
        args: ['ubuntu', '12'],
        chip: '2 argomenti',
        cls: 'chip warn',
        note: 'Senza virgolette, lo spazio divide ubuntu e 12 in due nomi di file distinti.'
      },
      'dq-space': {
        args: ['ubuntu 12'],
        chip: '1 argomento',
        cls: 'chip ok',
        note: 'Le virgolette doppie mantengono lo spazio dentro un unico argomento.'
      },
      'dq-var': {
        args: ['Ciao Fabio'],
        chip: 'Espansione attiva',
        cls: 'chip accent',
        note: 'Con "..." lo spazio è protetto ma $NOME viene espanso in Fabio.'
      },
      'sq-var': {
        args: ['Ciao $NOME'],
        chip: 'Letterale',
        cls: 'chip',
        note: 'Con \'...\' non avviene alcuna espansione: $NOME rimane testo letterale.'
      },
      bs: {
        args: ['ubuntu 12'],
        chip: '1 argomento (\\)',
        cls: 'chip ok',
        note: 'Il backslash protegge lo spazio immediatamente successivo fuori dalle virgolette.'
      }
    };

    function render(key) {
      var c = cases[key];
      if (!c) return;
      argsEl.innerHTML = c.args.map(function (a, i) {
        return '<span class="arg-pill' + (c.args.length === 1 ? ' is-lit' : '') + '">arg[' + (i + 1) + ']: ' + esc(a) + '</span>';
      }).join('');
      chipEl.textContent = c.chip;
      chipEl.className = c.cls;
      noteEl.textContent = c.note;
    }

    UI.tabs(group, 'button[data-qt]', function (btn) {
      render(btn.getAttribute('data-qt'));
    });
    render('unq');
  }

  /* ================= FIG. 7: ProvaShell01 ================= */
  function initProvaShell() {
    var term = document.getElementById('ps-term');
    var numEl = document.getElementById('ps-num');
    var capEl = document.getElementById('ps-cap');
    var prevBtn = document.getElementById('ps-prev');
    var playBtn = document.getElementById('ps-play');
    var nextBtn = document.getElementById('ps-next');
    var scrubEl = document.getElementById('ps-scrub');
    if (!term || !numEl || !capEl || !prevBtn) return;

    var steps = [
      { cmd: 'cd ~ && mkdir ProvaShell01 && cd ProvaShell01', out: '', cap: 'Creiamo ProvaShell01 nella home ed entriamoci.' },
      { cmd: 'touch {g,p,tr}ino', out: '<span class="term-dim">(creati: gino, pino, trino)</span>', cap: 'Brace expansion: crea tre file in un solo comando.' },
      { cmd: 'ls ?ino', out: 'gino  pino', cap: '? corrisponde a un solo carattere (trino escluso).' },
      { cmd: 'ls *ino', out: 'gino  pino  trino', cap: '* corrisponde a qualsiasi sequenza prima di ino.' },
      { cmd: 'echo "hello" > f.txt', out: '', cap: '> crea o sovrascrive f.txt con "hello".' },
      { cmd: 'echo "world" >> f.txt', out: '', cap: '>> aggiunge "world" in coda senza cancellare "hello".' },
      { cmd: 'cat < f.txt', out: 'hello\nworld', cap: '< collega f.txt allo stdin di cat.' },
      { cmd: 'cat f.txt | wc -l', out: '2', cap: 'La pipe invia stdout di cat allo stdin di wc -l.' },
      { cmd: 'export CORSO="Programmazione I" && printenv CORSO', out: '<span class="term-hi">Programmazione I</span>', cap: 'export rende CORSO visibile al processo figlio printenv.' },
      { cmd: 'unset CORSO', out: '<span class="term-dim">(variabile CORSO rimossa)</span>', cap: 'unset elimina la variabile dall\'ambiente.' }
    ];

    function render(idx) {
      numEl.textContent = (idx + 1) + ' / ' + steps.length;
      capEl.textContent = steps[idx].cap;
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

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali sono i descrittori numerici di stdin, stdout e stderr?',
        opts: ['1, 2, 3', '0, 1, 2', '2, 1, 0'],
        answer: 1,
        why: 'stdin è 0, stdout è 1 e stderr è 2.'
      },
      {
        q: 'Quale operatore aggiunge stdout alla fine di un file senza cancellare il contenuto precedente?',
        opts: ['>', '>>', '<'],
        answer: 1,
        why: '> sovrascrive, mentre >> aggiunge in coda.'
      },
      {
        q: 'Perché "2>&1 > registro.txt" NON equivale a "> registro.txt 2>&1"?',
        opts: [
          'Perché 2>&1 collega stderr alla destinazione attuale di stdout: se viene prima di >, stderr resta nel terminale.',
          'Perché non è possibile redirigere stderr.',
          'Perché l\'ordine degli operatori non conta mai.'
        ],
        answer: 0,
        why: 'Bisogna prima cambiare stdout con > registro.txt e poi collegare stderr con 2>&1.'
      },
      {
        q: 'Cosa collega normalmente la pipe "|"?',
        opts: [
          'stderr del primo comando a stdout del secondo.',
          'stdout del primo comando a stdin del secondo.',
          'Due file in ordine alfabetico.'
        ],
        answer: 1,
        why: 'La pipe ordinaria trasporta stdout, non stderr.'
      },
      {
        q: 'Con i file gino, pino e trino, cosa seleziona "ls ?ino"?',
        opts: ['Solo trino', 'gino e pino', 'gino, pino e trino'],
        answer: 1,
        why: '? corrisponde a un solo carattere, quindi trino (prefisso tr) non corrisponde.'
      },
      {
        q: 'Se NOME=Fabio, cosa stampa "echo \'Ciao $NOME\'"?',
        opts: ['Ciao Fabio', 'Ciao $NOME', 'Errore di sintassi'],
        answer: 1,
        why: 'Le virgolette singole impediscono qualsiasi espansione al loro interno.'
      },
      {
        q: 'Quale comando rende una variabile disponibile ai processi figli in Bash?',
        opts: ['setenv', 'export', 'alias'],
        answer: 1,
        why: 'export appartiene a Bash; setenv appartiene alla famiglia C shell (csh/tcsh).'
      },
      {
        q: 'Perché è pericoloso eseguire "cat es1.txt es2.txt > es1.txt"?',
        opts: [
          'Perché la redirezione può svuotare es1.txt prima che cat inizi a leggerlo.',
          'Perché cat accetta solo un file alla volta.',
          'Perché > aggiunge sempre due volte.'
        ],
        answer: 0,
        why: 'Occorre usare un file di destinazione diverso, come unione.txt.'
      }
    ]);
  }

  function init() {
    initRedir();
    initPipes();
    initGlobbing();
    initQuoting();
    initProvaShell();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
