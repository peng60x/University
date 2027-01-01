/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 02.3 Calcoli con il denaro
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: PORTAFOGLI ================= */
  function initWallet() {
    var b50 = document.getElementById('b50');
    var b20 = document.getElementById('b20');
    var b10 = document.getElementById('b10');
    var b5 = document.getElementById('b5');
    var s50 = document.getElementById('s50');
    var s20 = document.getElementById('s20');
    var s10 = document.getElementById('s10');
    var s5 = document.getElementById('s5');
    var totEl = document.getElementById('wal-total');
    var eqEl = document.getElementById('wal-eq');
    var tokEl = document.getElementById('wal-tokens');
    if (!b50 || !b20 || !b10 || !b5 || !totEl || !eqEl || !tokEl) return;

    function clampInt(el) {
      var v = parseInt(el.value, 10);
      if (isNaN(v) || v < 0) v = 0;
      if (v > 20) v = 20;
      return v;
    }

    function render() {
      var n50 = clampInt(b50);
      var n20 = clampInt(b20);
      var n10 = clampInt(b10);
      var n5 = clampInt(b5);
      var tot = 50 * n50 + 20 * n20 + 10 * n10 + 5 * n5;

      s50.textContent = '= ' + (50 * n50) + ' €';
      s20.textContent = '= ' + (20 * n20) + ' €';
      s10.textContent = '= ' + (10 * n10) + ' €';
      s5.textContent = '= ' + (5 * n5) + ' €';
      totEl.textContent = 'Totale: ' + tot + ' €';
      eqEl.textContent = 'totale = 50*' + n50 + ' + 20*' + n20 + ' + 10*' + n10 + ' + 5*' + n5 + ' = ' + tot;

      var chips = [];
      function pushBills(val, count) {
        var limit = Math.min(count, 8);
        for (var i = 0; i < limit; i++) chips.push('<span class="note-bill">' + val + '€</span>');
        if (count > 8) chips.push('<span class="chip">+' + (count - 8) + '×' + val + '€</span>');
      }
      pushBills(50, n50);
      pushBills(20, n20);
      pushBills(10, n10);
      pushBills(5, n5);
      tokEl.innerHTML = chips.length ? chips.join('') : '<span class="chip">Nessuna banconota</span>';
    }

    [b50, b20, b10, b5].forEach(function (el) { el.addEventListener('input', render); });
    render();
  }

  /* ================= FIG. 2: CAST & PRECISIONE FLOAT ================= */
  function initCastCompare() {
    var group = document.getElementById('cast-btns');
    var badEl = document.getElementById('ca-bad');
    var fltEl = document.getElementById('ca-flt');
    var fltNote = document.getElementById('ca-flt-note');
    var dblEl = document.getElementById('ca-dbl');
    var dblNote = document.getElementById('ca-dbl-note');
    if (!group || !badEl || !fltEl || !fltNote || !dblEl || !dblNote) return;

    var cases = {
      '1.05': {
        bad: '100',
        flt: '104',
        fltNote: 'GCC float: resto 24 invece di 25!',
        dbl: '105',
        dblNote: 'resto corretto: 25 cent (2 bott.)'
      },
      '1.57': {
        bad: '100',
        flt: '157',
        fltNote: 'esatto in questo caso',
        dbl: '157',
        dblNote: 'resto corretto: 37 cent (3 bott.)'
      },
      '2.37': {
        bad: '200',
        flt: '236',
        fltNote: 'GCC float: resto 36 invece di 37!',
        dbl: '237',
        dblNote: 'resto corretto: 37 cent (5 bott.)'
      }
    };

    function render(k) {
      var c = cases[k];
      if (!c) return;
      badEl.textContent = c.bad;
      fltEl.textContent = c.flt;
      fltNote.textContent = c.fltNote;
      dblEl.textContent = c.dbl;
      dblNote.textContent = c.dblNote;
      var fltCard = fltEl.closest('.out-card');
      if (fltCard) {
        var exact = c.flt === c.dbl;
        fltCard.className = 'out-card ' + (exact ? 'is-ok' : 'is-warn');
        fltEl.className = 'out-big ' + (exact ? 'ok-t' : 'warn-t');
      }
    }

    UI.tabs(group, 'button[data-ca]', function (btn) {
      render(btn.getAttribute('data-ca'));
    });
    render('1.05');
  }

  /* ================= FIG. 3: MACCHINETTA ================= */
  function initVending() {
    var input = document.getElementById('mc-in');
    var centEl = document.getElementById('mc-cent');
    var bottEl = document.getElementById('mc-bott');
    var restoEl = document.getElementById('mc-resto');
    var tbody = document.getElementById('mc-tbody');
    var coinsEl = document.getElementById('mc-coins');
    var eqEl = document.getElementById('mc-eq');
    var chkEl = document.getElementById('mc-check');
    if (!input || !centEl || !bottEl || !restoEl || !tbody || !coinsEl || !eqEl || !chkEl) return;

    function render() {
      var euro = parseFloat(input.value);
      if (isNaN(euro) || euro < 0) euro = 0;
      if (euro > 21474836.47) euro = 21474836.47;
      var cent = Math.floor(euro * 100.0 + 0.5);
      var bott = Math.floor(cent / 40);
      var resto = cent % 40;

      var r1 = resto;
      var n20 = Math.floor(r1 / 20);
      var r2 = r1 % 20;
      var n10 = Math.floor(r2 / 10);
      var r3 = r2 % 10;
      var n5 = Math.floor(r3 / 5);
      var r4 = r3 % 5;
      var n1 = r4;

      centEl.textContent = String(cent);
      bottEl.textContent = String(bott);
      restoEl.textContent = resto + ' cent';

      tbody.innerHTML =
        '<tr><td class="num">20 cent</td><td class="num">' + r1 + '</td><td class="num"><strong>' + n20 + '</strong></td><td class="num">' + r2 + '</td></tr>' +
        '<tr><td class="num">10 cent</td><td class="num">' + r2 + '</td><td class="num"><strong>' + n10 + '</strong></td><td class="num">' + r3 + '</td></tr>' +
        '<tr><td class="num">5 cent</td><td class="num">' + r3 + '</td><td class="num"><strong>' + n5 + '</strong></td><td class="num">' + r4 + '</td></tr>' +
        '<tr><td class="num">1 cent</td><td class="num">' + r4 + '</td><td class="num"><strong>' + n1 + '</strong></td><td class="num">0</td></tr>';

      var chips = [];
      function pushCoins(val, count) {
        for (var i = 0; i < count; i++) chips.push('<span class="note-coin">' + val + '</span>');
      }
      pushCoins(20, n20);
      pushCoins(10, n10);
      pushCoins(5, n5);
      pushCoins(1, n1);
      coinsEl.innerHTML = chips.length ? chips.join('') : '<span class="chip ok">Nessun resto (0 monete)</span>';

      var inv1 = cent === 40 * bott + resto;
      var inv2 = resto === 20 * n20 + 10 * n10 + 5 * n5 + n1;
      chkEl.textContent = inv1 && inv2 ? 'Verifica invarianti OK' : 'Errore invariante';
      chkEl.className = inv1 && inv2 ? 'chip ok' : 'chip risk';
      eqEl.textContent =
        cent + ' = 40*' + bott + ' + ' + resto + '  ·  ' +
        resto + ' = 20*' + n20 + ' + 10*' + n10 + ' + 5*' + n5 + ' + 1*' + n1;
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-mc]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-mc');
        render();
      });
    });
    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Con n50=2, n20=1, n10=3, n5=4, quanto vale totale = 50*n50 + 20*n20 + 10*n10 + 5*n5?',
        opts: ['150 euro', '170 euro', '190 euro'],
        answer: 1,
        why: '100 + 20 + 30 + 20 = 170 euro.'
      },
      {
        q: 'Con cifra = 1.57, cosa produce "(int)cifra * 100"?',
        opts: ['157', '100', '57'],
        answer: 1,
        why: 'Il cast si applica prima della moltiplicazione: (int)1.57 vale 1, quindi 1 * 100 = 100.'
      },
      {
        q: 'Perché in macchinetta.c conviene passare da float a double con (int)(cifra * 100.0 + 0.5)?',
        opts: [
          'Perché alcuni valori come 1.05 e 2.37 in float possono perdere 1 centesimo nel troncamento.',
          'Perché float non può essere usato con scanf.',
          'Perché + 0.5 raddoppia il prezzo delle bottigliette.'
        ],
        answer: 0,
        why: 'Con GCC su 1.05 il sorgente float originale ha restituito 24 centesimi invece di 25.'
      },
      {
        q: 'Disponendo di 0.37 euro (37 cent) con prezzo 40 cent, cosa calcolano cifraCent / 40 e cifraCent % 40?',
        opts: ['0 bottigliette e 37 cent di resto', '1 bottiglietta e 3 cent di resto', '0 bottigliette e 0 cent di resto'],
        answer: 0,
        why: 'La divisione intera dà 0 senza bisogno di un costrutto if.'
      },
      {
        q: 'Con resto = 37 cent, quante monete da 20, 10, 5 e 1 centesimo vengono restituite?',
        opts: ['1, 1, 1, 2', '1, 0, 3, 2', '0, 3, 1, 2'],
        answer: 0,
        why: '37 = 20*1 + 17; 17 = 10*1 + 7; 7 = 5*1 + 2; 2 = 1*2.'
      },
      {
        q: 'Perché occorre aggiornare restoTemp dopo ogni taglio di moneta?',
        opts: [
          'Per non contare più volte la stessa parte di denaro usando il resto iniziale.',
          'Perché l\'operatore % modifica automaticamente la variabile a sinistra.',
          'Per eliminare la variabile nBott.'
        ],
        answer: 0,
        why: 'Ogni taglio lavora solo sui centesimi ancora da restituire.'
      },
      {
        q: 'Quale specificatore scanf va usato per leggere una variabile di tipo double?',
        opts: ['%d', '%f', '%lf'],
        answer: 2,
        why: 'scanf richiede %lf per un puntatore a double.'
      },
      {
        q: 'Quali due uguaglianze permettono di verificare qualsiasi risultato della macchinetta?',
        opts: [
          'cifraCent = 40*nBott + resto  e  resto = 20*nVenti + 10*nDieci + 5*nCinque + nUno',
          'cifraCent = nBott + resto  e  resto = 100 - nBott',
          'nVenti = nDieci = nCinque = nUno'
        ],
        answer: 0,
        why: 'Assicurano la corretta ripartizione sia tra acquisto e resto sia tra le monete.'
      }
    ]);
  }

  function init() {
    initWallet();
    initCastCompare();
    initVending();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
