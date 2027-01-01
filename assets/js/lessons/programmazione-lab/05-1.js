/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 05.1 Array: voti e ricerca delle occorrenze
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: INIZIALIZZAZIONE E LIMITI ================= */
  function initMemDemo() {
    var group = document.getElementById('init-btns');
    var decl = document.getElementById('init-decl');
    var strip = document.getElementById('init-strip');
    var note = document.getElementById('init-note');
    if (!group || !decl || !strip || !note) return;

    var cases = {
      full: {
        d: 'int counters[5] = {1, 2, 3, 4, 5};',
        cells: [
          { v: '1', c: 'is-hit' }, { v: '2', c: 'is-hit' }, { v: '3', c: 'is-hit' }, { v: '4', c: 'is-hit' }, { v: '5', c: 'is-hit' }
        ],
        n: 'Inizializzazione completa: ogni cella da [0] a [4] riceve il rispettivo valore tra graffe.'
      },
      part: {
        d: 'int counters[5] = {1, 2};',
        cells: [
          { v: '1', c: 'is-hit' }, { v: '2', c: 'is-hit' }, { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }
        ],
        n: 'Inizializzazione parziale: gli elementi non specificati ([2], [3], [4]) sono inizializzati automaticamente a 0.'
      },
      zero: {
        d: 'int counters[5] = {0};',
        cells: [
          { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }, { v: '0', c: 'is-zero' }
        ],
        n: 'Idioma classico: tutti gli elementi di counters vengono azzerati in modo garantito.'
      },
      uninit: {
        d: 'int counters[5];  /* locale, NON inizializzato! */',
        cells: [
          { v: '?', c: 'is-uninit' }, { v: '?', c: 'is-uninit' }, { v: '?', c: 'is-uninit' }, { v: '?', c: 'is-uninit' }, { v: '?', c: 'is-uninit' }
        ],
        n: 'Attenzione: senza {0}, un array locale contiene valori indeterminati! Scrivere prima di leggere.'
      },
      chars: {
        d: "char word[] = {'H', 'e', 'l', 'l', 'o'};  /* senza '\\0' */",
        cells: [
          { v: "'H'", c: 'is-hit' }, { v: "'e'", c: 'is-hit' }, { v: "'l'", c: 'is-hit' }, { v: "'l'", c: 'is-hit' }, { v: "'o'", c: 'is-hit' }
        ],
        n: "Dimensione implicita dedotta dal compilatore (5 char). NON termina con '\\0': stampare con ciclo for, mai con %s!"
      }
    };

    function render(key) {
      var c = cases[key];
      if (!c) return;
      decl.textContent = c.d;
      var html = [];
      html.push('<div class="mem-cell is-oob"><span class="mc-i">[-1]</span><span class="mc-v">UB!</span></div>');
      c.cells.forEach(function (cell, i) {
        html.push('<div class="mem-cell ' + cell.c + '"><span class="mc-i">[' + i + ']</span><span class="mc-v">' + esc(cell.v) + '</span></div>');
      });
      html.push('<div class="mem-cell is-oob"><span class="mc-i">[5]</span><span class="mc-v">UB!</span></div>');
      strip.innerHTML = html.join('');
      note.textContent = c.n;
    }

    UI.tabs(group, 'button[data-im]', function (btn) {
      render(btn.getAttribute('data-im'));
    });
    render('full');
  }

  /* ================= FIG. 2: SIMULATORE 10 VOTI ================= */
  function initVotes() {
    var inSeq = document.getElementById('vt-seq');
    var pillsEl = document.getElementById('vt-pills');
    var cntEl = document.getElementById('vt-cnt');
    var maxEl = document.getElementById('vt-max');
    var minEl = document.getElementById('vt-min');
    var avgEl = document.getElementById('vt-avg');
    var note = document.getElementById('vt-note');
    if (!inSeq || !pillsEl || !cntEl || !maxEl || !minEl || !avgEl || !note) return;

    function render() {
      var raw = inSeq.value.trim();
      var tokens = raw ? raw.split(/[\s,;]+/) : [];
      var valid = [];
      var pills = [];
      var rejected = 0;

      for (var k = 0; k < tokens.length; k++) {
        if (valid.length >= 10) break;
        var v = Number(tokens[k]);
        if (!isFinite(v) || Math.floor(v) !== v) {
          pills.push('<span class="tk-pill is-bad">' + esc(tokens[k]) + ' (err)</span>');
          note.textContent = 'Errore di lettura su "' + tokens[k] + '": scanf != 1 termina il programma.';
          pillsEl.innerHTML = pills.join('');
          cntEl.textContent = valid.length + ' / 10';
          maxEl.textContent = '—';
          minEl.textContent = '—';
          avgEl.textContent = '—';
          return;
        }
        if (v < 18 || v > 30) {
          rejected++;
          pills.push('<span class="tk-pill is-bad">' + v + ' (scart.)</span>');
        } else {
          pills.push('<span class="tk-pill is-ok">[' + valid.length + ']=' + v + '</span>');
          valid.push(v);
        }
      }

      pillsEl.innerHTML = pills.length ? pills.join('') : '<span class="dim-t" style="font-size: 0.85rem;">Inserisci almeno 10 voti compresi fra 18 e 30.</span>';
      cntEl.textContent = valid.length + ' / 10';

      if (valid.length < 10) {
        maxEl.textContent = '—';
        minEl.textContent = '—';
        avgEl.textContent = '—';
        note.textContent = 'Servono ancora ' + (10 - valid.length) + ' voti validi (18..30) prima di calcolare max, min e media.';
        return;
      }

      var max = 0, min = 30, sum = 0;
      for (var i = 0; i < 10; i++) {
        sum += valid[i];
        if (valid[i] > max) max = valid[i];
        if (valid[i] < min) min = valid[i];
      }
      var avg = sum / 10.0;
      maxEl.textContent = String(max);
      minEl.textContent = String(min);
      avgEl.textContent = avg.toFixed(2);
      note.textContent = rejected > 0
        ? rejected + (rejected === 1 ? ' voto scartato' : ' voti scartati') + ' senza incrementare i. Somma = ' + sum + ', media = ' + sum + ' / 10.0 = ' + avg.toFixed(2) + '.'
        : 'Tutti i 10 voti sono validi. Somma = ' + sum + ', media = ' + sum + ' / 10.0 = ' + avg.toFixed(2) + '.';
    }

    inSeq.addEventListener('input', render);
    document.querySelectorAll('button[data-vt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inSeq.value = btn.getAttribute('data-vt');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: SCANNER OCCORRENZE ================= */
  function initOccur() {
    var group = document.getElementById('oc-arr-btns');
    var inX = document.getElementById('oc-x');
    var presets = document.getElementById('oc-presets');
    var badge = document.getElementById('oc-badge');
    var strip = document.getElementById('oc-strip');
    var note = document.getElementById('oc-note');
    if (!group || !inX || !presets || !badge || !strip || !note) return;

    var sets = {
      src: { arr: [1, 2, 3, 2, 1, 5, 6, 7, 2, 1], quick: [1, 2, 3, 4, 9] },
      slide: { arr: [1, -3, 1, 4, -3, -4, 2, -3], quick: [1, -3, 5, 4] }
    };
    var curSet = 'src';

    function renderPresets() {
      presets.innerHTML = sets[curSet].quick.map(function (v) {
        return '<button type="button" class="btn" data-qx="' + v + '">x = ' + v + '</button>';
      }).join('');
    }

    function render() {
      var arr = sets[curSet].arr;
      var rawX = inX.value.trim();
      if (!/^[+-]?\d+$/.test(rawX)) {
        strip.innerHTML = arr.map(function (val, idx) {
          return '<div class="mem-cell"><span class="mc-i">[' + idx + ']</span><span class="mc-v">' + val + '</span></div>';
        }).join('');
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        note.textContent = 'Inserisci un valore intero da cercare nell’array.';
        return;
      }
      var x = parseInt(rawX, 10);
      var hits = [];
      var html = arr.map(function (val, idx) {
        var match = val === x;
        if (match) hits.push(idx);
        return '<div class="mem-cell ' + (match ? 'is-hit' : '') + '"><span class="mc-i">[' + idx + ']</span><span class="mc-v">' + val + '</span></div>';
      });
      strip.innerHTML = html.join('');
      var cnt = hits.length;
      badge.className = cnt > 0 ? 'chip ok' : 'chip warn';
      badge.textContent = x + ' occorre ' + cnt + (cnt === 1 ? ' volta' : ' volte');
      note.textContent = cnt > 0
        ? 'Corrispondenze agli indici: ' + hits.join(', ') + '. Il ciclo scorre comunque tutte le ' + arr.length + ' posizioni.'
        : 'Nessuna corrispondenza trovata dopo aver esaminato tutte le ' + arr.length + ' posizioni (count = 0).';
    }

    presets.addEventListener('click', function (ev) {
      var b = ev.target;
      if (!b || !b.getAttribute) return;
      var qx = b.getAttribute('data-qx');
      if (qx !== null) {
        inX.value = qx;
        render();
      }
    });
    UI.tabs(group, 'button[data-arr]', function (btn) {
      curSet = btn.getAttribute('data-arr');
      inX.value = curSet === 'src' ? '2' : '-3';
      renderPresets();
      render();
    });
    inX.addEventListener('input', render);
    renderPresets();
    render();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali sono gli indici validi di un array dichiarato come int voti[10];?',
        opts: ['Da 1 a 10', 'Da 0 a 9', 'Da 0 a 10'],
        answer: 1,
        why: 'In C gli indici iniziano sempre da 0 e terminano a N - 1.'
      },
      {
        q: 'Cosa accade se si accede a voti[10] in un array int voti[10];?',
        opts: [
          'Il C allunga automaticamente l’array di una posizione.',
          'Si verifica un accesso fuori dai limiti con comportamento indefinito (anche se il codice compila).',
          'Restituisce sempre 0.'
        ],
        answer: 1,
        why: 'Il C non effettua controlli automatici sui limiti degli array.'
      },
      {
        q: 'Qual è la differenza tra int counters[5]; e int counters[5] = {0}; all’interno di main?',
        opts: [
          'Nessuna: entrambe azzerano tutti gli elementi.',
          'La seconda inizializza tutti i 5 elementi a 0; la prima li lascia indeterminati.',
          'La prima imposta solo il primo elemento a 0.'
        ],
        answer: 1,
        why: 'Con un’inizializzazione parziale {0}, gli elementi non elencati diventano automaticamente 0.'
      },
      {
        q: 'Perché char word[] = {\'H\', \'e\', \'l\', \'l\', \'o\'}; NON va stampato con printf("%s", word)?',
        opts: [
          'Perché i caratteri devono essere maiuscoli.',
          'Perché non è garantita la presenza del terminatore nullo \'\\0\' necessario alle stringhe C.',
          'Perché manca la dimensione [5] tra parentesi quadre.'
        ],
        answer: 1,
        why: 'Per stamparlo in sicurezza si usa un ciclo for sui 5 indici da 0 a 4 con %c.'
      },
      {
        q: 'Che errore era presente nell’esempio a pagina 8 del PDF?',
        opts: [
          'Array di dimensione 5 ma cicli scritti con i < 10 (accessi fuori dai limiti!).',
          'Mancava l’include di stdio.h.',
          'Gli array erano dichiarati float invece di int.'
        ],
        answer: 0,
        why: 'Occorre usare una costante simbolica #define N 5 sia nella dichiarazione sia nei cicli.'
      },
      {
        q: 'In esercizio_01array.c, perché i++ viene eseguito solo nel ramo else (voto valido)?',
        opts: [
          'Per saltare un elemento ogni volta che il voto è valido.',
          'Per sovrascrivere nella stessa posizione i eventuali voti non compresi tra 18 e 30.',
          'Per limitare la media a 18.'
        ],
        answer: 1,
        why: 'Così si garantiscono esattamente 10 voti validi nell’array.'
      },
      {
        q: 'Perché nella ricerca delle occorrenze (esercizio_03array.c) NON si deve interrompere il ciclo alla prima corrispondenza?',
        opts: [
          'Perché bisogna contare tutte le occorrenze, non solo verificare se il valore è presente almeno una volta.',
          'Perché in C non è permesso interrompere un ciclo for.',
          'Perché il valore cercato potrebbe essere negativo.'
        ],
        answer: 0,
        why: 'Il ciclo deve scorrere sempre tutti gli elementi da 0 a N - 1.'
      },
      {
        q: 'Per leggere un intero direttamente nell’elemento i-esimo di un array A con scanf, cosa si scrive?',
        opts: ['scanf("%d", A[i]);', 'scanf("%d", &A[i]);', 'scanf("%d", &i);'],
        answer: 1,
        why: 'Occorre passare l’indirizzo dell’elemento A[i] con l’operatore &.'
      }
    ]);
  }

  function init() {
    initMemDemo();
    initVotes();
    initOccur();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
