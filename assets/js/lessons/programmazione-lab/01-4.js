/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 01.4 Proprietà e permessi dei file in Linux
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  function bitsToStr(b) {
    return (b & 4 ? 'r' : '-') + (b & 2 ? 'w' : '-') + (b & 1 ? 'x' : '-');
  }

  function bitsToSym(b) {
    return (b & 4 ? 'r' : '') + (b & 2 ? 'w' : '') + (b & 1 ? 'x' : '');
  }

  function bitsToCalc(b) {
    var parts = [];
    if (b & 4) parts.push('4');
    if (b & 2) parts.push('2');
    if (b & 1) parts.push('1');
    return parts.length ? parts.join('+') + '=' + b : '0';
  }

  /* ================= FIG. 1: ANATOMIA 10 CARATTERI ================= */
  function initModePresets() {
    var cells = document.getElementById('mode-cells');
    var group = document.getElementById('mode-presets');
    var chip = document.getElementById('mp-chip');
    var desc = document.getElementById('mp-desc');
    if (!cells || !group || !chip || !desc) return;

    var presets = {
      '644': { t: '-', tLbl: 'file reg.', u: 6, g: 4, o: 4, chip: 'File regolare · 644', desc: 'Posizione 1: - (file regolare). User: rw- (6). Group: r-- (4). Others: r-- (4).' },
      '754': { t: '-', tLbl: 'file reg.', u: 7, g: 5, o: 4, chip: 'File regolare · 754', desc: 'Esempio delle slide: -rwxr-xr-- (proprietario rwx=7, gruppo r-x=5, altri r--=4).' },
      '755d': { t: 'd', tLbl: 'directory', u: 7, g: 5, o: 5, chip: 'Directory · 755', desc: 'Posizione 1: d (directory). User: rwx (7). Group: r-x (5). Others: r-x (5).' },
      '600': { t: '-', tLbl: 'file reg.', u: 6, g: 0, o: 0, chip: 'File privato · 600', desc: 'Leggibile e scrivibile solo dal proprietario: nessun permesso per gruppo e altri.' },
      'link': { t: 'l', tLbl: 'symlink', u: 7, g: 7, o: 7, chip: 'Link simbolico · l', desc: 'Posizione 1: l indica un collegamento simbolico. Su Linux i suoi bit rwxrwxrwx sono ignorati: l\'accesso effettivo dipende dai permessi del file di destinazione.' }
    };

    function render(key) {
      var p = presets[key];
      if (!p) return;
      cells.innerHTML =
        '<div class="mode-group is-type"><span class="mg-label">Tipo [1]</span><span class="mg-bits">' + esc(p.t) + '</span><span class="mg-oct">' + esc(p.tLbl) + '</span></div>' +
        '<div class="mode-group is-u"><span class="mg-label">User [2–4]</span><span class="mg-bits">' + bitsToStr(p.u) + '</span><span class="mg-oct">' + p.u + ' (' + bitsToCalc(p.u) + ')</span></div>' +
        '<div class="mode-group is-g"><span class="mg-label">Group [5–7]</span><span class="mg-bits">' + bitsToStr(p.g) + '</span><span class="mg-oct">' + p.g + ' (' + bitsToCalc(p.g) + ')</span></div>' +
        '<div class="mode-group is-o"><span class="mg-label">Others [8–10]</span><span class="mg-bits">' + bitsToStr(p.o) + '</span><span class="mg-oct">' + p.o + ' (' + bitsToCalc(p.o) + ')</span></div>';
      chip.textContent = p.chip;
      desc.textContent = p.desc;
    }

    UI.tabs(group, 'button[data-mp]', function (btn) {
      render(btn.getAttribute('data-mp'));
    });
    render('644');
  }

  /* ================= FIG. 2: FLOWCHART SELEZIONE u/g/o ================= */
  function initActorFlow() {
    var group = document.getElementById('actor-switch');
    var chip = document.getElementById('actor-chip');
    var desc = document.getElementById('actor-desc');
    var fbD1 = document.getElementById('fb-d1');
    var fbD2 = document.getElementById('fb-d2');
    var fbU = document.getElementById('fb-u');
    var fbG = document.getElementById('fb-g');
    var fbO = document.getElementById('fb-o');
    var feU = document.getElementById('fe-u');
    var feNo1 = document.getElementById('fe-no1');
    var feG = document.getElementById('fe-g');
    var feO = document.getElementById('fe-o');
    var lblU = document.getElementById('lbl-fb-u');
    var lblG = document.getElementById('lbl-fb-g');
    var lblO = document.getElementById('lbl-fb-o');
    if (!group || !chip || !desc || !fbD1) return;

    function setState(mode) {
      var uTxt = mode === 'trap' ? 'u: ---' : 'u: rwx';
      var gTxt = mode === 'trap' ? 'g: rwx' : 'g: r-x';
      var oTxt = mode === 'trap' ? 'o: r--' : 'o: r--';
      lblU.textContent = uTxt;
      lblG.textContent = gTxt;
      lblO.textContent = oTxt;

      var isU = mode === 'u' || mode === 'trap';
      var isG = mode === 'g';
      var isO = mode === 'o';

      var fbTitle = document.getElementById('fb-title');
      if (fbTitle) {
        fbTitle.textContent = mode === 'trap'
          ? 'Simulazione accesso su ----rwxr-- (fabio : studenti)'
          : 'Simulazione accesso su -rwxr-xr-- (fabio : studenti)';
      }

      fbD1.setAttribute('class', 'flow-branch is-lit');
      fbD2.setAttribute('class', 'flow-branch ' + (isU ? 'is-dim' : 'is-lit'));
      fbU.setAttribute('class', 'flow-branch ' + (mode === 'trap' ? 'is-risk' : (isU ? 'is-win' : 'is-dim')));
      fbG.setAttribute('class', 'flow-branch ' + (isG ? 'is-win' : 'is-dim'));
      fbO.setAttribute('class', 'flow-branch ' + (isO ? 'is-win' : 'is-dim'));

      feU.setAttribute('class', 'edge-path' + (mode === 'trap' ? ' is-risk' : (isU ? ' is-ok' : ' is-dim')));
      feU.setAttribute('marker-end', mode === 'trap' ? 'url(#ah-risk)' : (isU ? 'url(#ah-ok)' : 'url(#ah-main)'));
      feNo1.setAttribute('class', 'edge-path' + (!isU ? ' is-hot' : ' is-dim'));
      feNo1.setAttribute('marker-end', !isU ? 'url(#ah-accent)' : 'url(#ah-main)');
      feG.setAttribute('class', 'edge-path' + (isG ? ' is-ok' : ' is-dim'));
      feG.setAttribute('marker-end', isG ? 'url(#ah-ok)' : 'url(#ah-main)');
      feO.setAttribute('class', 'edge-path' + (isO ? ' is-ok' : ' is-dim'));
      feO.setAttribute('marker-end', isO ? 'url(#ah-ok)' : 'url(#ah-main)');

      if (mode === 'u') {
        chip.textContent = 'Applicato: u (rwx)';
        chip.className = 'chip ok';
        desc.textContent = 'fabio è il proprietario: Linux si ferma al primo controllo e applica rwx.';
      } else if (mode === 'g') {
        chip.textContent = 'Applicato: g (r-x)';
        chip.className = 'chip ok';
        desc.textContent = 'anna non è proprietaria ma appartiene al gruppo studenti: applica r-x (nessuna scrittura).';
      } else if (mode === 'o') {
        chip.textContent = 'Applicato: o (r--)';
        chip.className = 'chip warn';
        desc.textContent = 'marco non è né proprietario né nel gruppo studenti: applica r-- (sola lettura).';
      } else {
        chip.textContent = 'Bloccato: u (---)';
        chip.className = 'chip risk';
        desc.textContent = 'Trappola classica: anche se fabio fosse nel gruppo (rwx), Linux controlla prima u (---) e NON somma i permessi di g.';
      }
    }

    UI.tabs(group, 'button[data-actor]', function (btn) {
      setState(btn.getAttribute('data-actor'));
    });
    setState('u');
  }

  /* ================= FIG. 4: chmod SIMBOLICO ================= */
  function initSymDiff() {
    var group = document.getElementById('sym-btns');
    var beforeEl = document.getElementById('sd-before');
    var afterEl = document.getElementById('sd-after');
    var cmdEl = document.getElementById('sd-cmd');
    var effEl = document.getElementById('sd-effect');
    var chipEl = document.getElementById('sd-chip');
    var descEl = document.getElementById('sd-desc');
    if (!group || !beforeEl || !afterEl || !cmdEl || !effEl || !chipEl || !descEl) return;

    var data = {
      'u+x': { before: '-rw-r--r--', after: '-rwxr--r--', cmd: 'chmod u+x programma', eff: 'Aggiunge x al proprietario', chip: 'Operatore +', desc: 'Aggiunge il permesso di esecuzione a u senza alterare g e o.' },
      'g-w': { before: '-rw-rw-r--', after: '-rw-r--r--', cmd: 'chmod g-w main.c', eff: 'Rimuove w al gruppo', chip: 'Operatore -', desc: 'Rimuove la scrittura dal gruppo lasciando intatti proprietario e altri.' },
      'o-r': { before: '-rw-r--r--', after: '-rw-r-----', cmd: 'chmod o-r main.c', eff: 'Rimuove r agli altri', chip: 'Operatore -', desc: 'Impedisce la lettura agli utenti esterni al gruppo.' },
      'u=rwx': { before: '-rw-r--r--', after: '-rwxr--r--', cmd: 'chmod u=rwx miofile.txt', eff: 'Imposta esattamente rwx per u', chip: 'Operatore =', desc: 'Imposta lettura, scrittura ed esecuzione per u; nell\'esempio delle slide g e o non cambiano.' },
      'combo': { before: '-rw-rw-rw-', after: '-rw-r-----', cmd: 'chmod u=rw,g=r,o= main.c', eff: 'Assegna u, g e o insieme', chip: 'Combinato', desc: 'Proprietario rw, gruppo r, altri nessun permesso (o= rimuove tutto).' },
      'a+r': { before: '-rw-------', after: '-rw-r--r--', cmd: 'chmod a+r main.c', eff: 'Leggibile da tutte le categorie', chip: 'Categoria a (all)', desc: 'Aggiunge lettura a u, g e o senza alterare gli altri permessi.' }
    };

    function render(key) {
      var d = data[key];
      if (!d) return;
      beforeEl.textContent = d.before;
      afterEl.textContent = d.after;
      cmdEl.textContent = d.cmd;
      effEl.textContent = d.eff;
      chipEl.textContent = d.chip;
      descEl.textContent = d.desc;
    }

    UI.tabs(group, 'button[data-sym]', function (btn) {
      render(btn.getAttribute('data-sym'));
    });
    render('u+x');
  }

  /* ================= FIG. 5: CALCOLATORE OTTALE 3x3 ================= */
  function initChmodCalc() {
    var tbody = document.getElementById('chmod-matrix');
    var presets = document.getElementById('oct-presets');
    var crOct = document.getElementById('cr-oct');
    var crStr = document.getElementById('cr-str');
    var crSym = document.getElementById('cr-sym');
    var secChip = document.getElementById('cr-sec-chip');
    var secNote = document.getElementById('cr-sec-note');
    if (!tbody || !presets || !crOct || !crStr || !crSym || !secChip || !secNote) return;

    var state = { u: 7, g: 5, o: 4 };
    var cats = [
      { key: 'u', lbl: 'User (u)' },
      { key: 'g', lbl: 'Group (g)' },
      { key: 'o', lbl: 'Others (o)' }
    ];
    var bits = [
      { val: 4, sym: 'r' },
      { val: 2, sym: 'w' },
      { val: 1, sym: 'x' }
    ];

    function render() {
      tbody.innerHTML = cats.map(function (c) {
        var v = state[c.key];
        var cells = bits.map(function (b) {
          var on = (v & b.val) !== 0;
          return '<td><button type="button" class="perm-bit-btn' + (on ? ' is-on' : '') + '" data-cat="' + c.key + '" data-bit="' + b.val + '" aria-pressed="' + String(on) + '">' + (on ? b.sym + ' (' + b.val + ')' : '– (0)') + '</button></td>';
        }).join('');
        return '<tr><td class="row-lbl">' + esc(c.lbl) + '</td>' + cells + '<td class="num"><strong>' + v + '</strong> <span style="color:var(--text-muted);font-size:0.78rem;">(' + bitsToStr(v) + ')</span></td></tr>';
      }).join('');

      var oct = String(state.u) + String(state.g) + String(state.o);
      crOct.textContent = 'chmod ' + oct + ' programma';
      crStr.textContent = '-' + bitsToStr(state.u) + bitsToStr(state.g) + bitsToStr(state.o);
      crSym.textContent = 'chmod u=' + bitsToSym(state.u) + ',g=' + bitsToSym(state.g) + ',o=' + bitsToSym(state.o) + ' programma';

      secNote.textContent =
        'Proprietario: ' + bitsToStr(state.u) + ' (' + bitsToCalc(state.u) + '). ' +
        'Gruppo: ' + bitsToStr(state.g) + ' (' + bitsToCalc(state.g) + '). ' +
        'Altri: ' + bitsToStr(state.o) + ' (' + bitsToCalc(state.o) + ').';

      if (oct === '777') {
        secChip.textContent = 'Troppo permissivo (777)';
        secChip.className = 'chip risk';
      } else if (oct === '000') {
        secChip.textContent = 'Nessun permesso (000)';
        secChip.className = 'chip warn';
      } else if ((state.o & 2) !== 0) {
        secChip.textContent = 'Attenzione: scrittura per altri';
        secChip.className = 'chip warn';
      } else if (oct === '600' || oct === '700') {
        secChip.textContent = 'Privato (solo proprietario)';
        secChip.className = 'chip ok';
      } else {
        secChip.textContent = 'Configurazione selettiva';
        secChip.className = 'chip ok';
      }

      presets.querySelectorAll('button[data-oct]').forEach(function (b) {
        var hit = b.getAttribute('data-oct') === oct;
        b.classList.toggle('is-active', hit);
        b.setAttribute('aria-pressed', String(hit));
      });
    }

    tbody.addEventListener('click', function (e) {
      var btn = e.target.closest('.perm-bit-btn');
      if (!btn) return;
      var k = btn.getAttribute('data-cat');
      var b = parseInt(btn.getAttribute('data-bit'), 10);
      state[k] ^= b;
      render();
    });

    presets.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-oct]');
      if (!btn) return;
      var oct = btn.getAttribute('data-oct');
      state.u = parseInt(oct.charAt(0), 10);
      state.g = parseInt(oct.charAt(1), 10);
      state.o = parseInt(oct.charAt(2), 10);
      render();
    });

    render();
  }

  /* ================= FIG. 7: ProvaPermessi01 ================= */
  function initProvaPermessi() {
    var term = document.getElementById('pp-term');
    var numEl = document.getElementById('pp-num');
    var capEl = document.getElementById('pp-cap');
    var prevBtn = document.getElementById('pp-prev');
    var playBtn = document.getElementById('pp-play');
    var nextBtn = document.getElementById('pp-next');
    var scrubEl = document.getElementById('pp-scrub');
    if (!term || !numEl || !capEl || !prevBtn) return;

    var steps = [
      {
        cmd: 'cd ~ && mkdir ProvaPermessi01 && cd ProvaPermessi01 && touch stampa.c',
        out: '(creato stampa.c vuoto dentro ~/ProvaPermessi01)',
        cap: 'Creiamo la directory nuova e il file vuoto stampa.c.'
      },
      {
        cmd: 'chmod 600 stampa.c && ls -l stampa.c',
        out: '<span class="term-hi">-rw-------</span> 1 fabio studenti 0 ... stampa.c',
        cap: '600 assegna lettura e scrittura solo al proprietario (u=rw, g=---, o=---).'
      },
      {
        cmd: 'chmod g+r stampa.c && ls -l stampa.c',
        out: '<span class="term-hi">-rw-r-----</span> 1 fabio studenti 0 ... stampa.c',
        cap: 'g+r aggiunge la sola lettura al gruppo senza toccare user e others.'
      },
      {
        cmd: 'chmod u=rw,g=,o= stampa.c && ls -l stampa.c',
        out: '<span class="term-hi">-rw-------</span> 1 fabio studenti 0 ... stampa.c',
        cap: 'Ripristiniamo i permessi privati con notazione simbolica equivalente a 600.'
      }
    ];

    function render(idx) {
      numEl.textContent = (idx + 1) + ' / ' + steps.length;
      capEl.textContent = steps[idx].cap;
      var lines = [];
      for (var i = 0; i <= idx; i++) {
        lines.push('<span class="term-prompt">$</span> <span class="term-cmd">' + esc(steps[i].cmd) + '</span>');
        lines.push(steps[i].out);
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
      intervalMs: 1400,
      onChange: render
    });
    ctrl.set(0);
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale modalità ottale corrisponde a -rwxr-x---?',
        opts: ['640', '750', '755'],
        answer: 1,
        why: 'rwx = 4+2+1 = 7, r-x = 4+1 = 5, --- = 0 → 750.'
      },
      {
        q: 'Cosa indica il primo carattere "d" in drwxr-xr-x?',
        opts: ['File eliminato', 'Directory', 'Link simbolico'],
        answer: 1,
        why: 'd indica una directory, - un file regolare e l un link simbolico.'
      },
      {
        q: 'Se un file ha permessi ----rwx--- e tu sei il proprietario (anche se appartieni al gruppo), puoi leggerlo?',
        opts: [
          'Sì, perché Linux somma i permessi di gruppo e proprietario.',
          'No, perché Linux seleziona soltanto il campo user (---) per il proprietario.',
          'Solo usando ls -a.'
        ],
        answer: 1,
        why: 'Le tre categorie u, g, o non vengono sommate nel modello ordinario Linux.'
      },
      {
        q: 'A cosa serve il permesso x applicato a una directory?',
        opts: [
          'A eseguirla come un programma C.',
          'Ad attraversarla e accedere alle voci note nei percorsi.',
          'A cambiare automaticamente proprietario.'
        ],
        answer: 1,
        why: 'Per una directory r elenca i nomi, mentre x consente l\'attraversamento.'
      },
      {
        q: 'Quale comando è equivalente (per i 9 permessi ordinari) a "chmod 600 main.c"?',
        opts: [
          'chmod u=rw,g=,o= main.c',
          'chmod a+rwx main.c',
          'chmod g+w main.c'
        ],
        answer: 0,
        why: '6 = rw-, 0 = ---, 0 = ---.'
      },
      {
        q: 'Quale comando cambia il proprietario (e opzionalmente il gruppo) di un file?',
        opts: ['chmod', 'chown', 'ls -ld'],
        answer: 1,
        why: 'chown modifica il proprietario (es. chown nuovo_utente:studenti main.c), chgrp modifica solo il gruppo.'
      },
      {
        q: 'Da cosa dipende principalmente la possibilità di eliminare un file?',
        opts: [
          'Solo dal permesso x sul file.',
          'Dai permessi di scrittura (w) ed esecuzione (x) sulla directory padre.',
          'Dalla dimensione del file in byte.'
        ],
        answer: 1,
        why: 'Eliminare un file rimuove la sua voce dalla directory padre (salvo restrizioni come lo sticky bit).'
      },
      {
        q: 'Quale comando mostra l\'identità e i gruppi dell\'utente corrente?',
        opts: ['id', 'chmod -l', 'rmdir'],
        answer: 0,
        why: 'id visualizza UID, GID e i gruppi di appartenenza.'
      }
    ]);
  }

  function init() {
    initModePresets();
    initActorFlow();
    initSymDiff();
    initChmodCalc();
    initProvaPermessi();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
