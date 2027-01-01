/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.1 Gli array: dichiarazione, indici, memoria e operazioni
 */
(function () {
  'use strict';

  /* Fig. 1 — Mappa contigua v[12] con indirizzi */
  function initMemoryStrip() {
    var vals = [-45, 6, 0, 72, 1543, -89, 0, 62, -3, 1, 6453, 78];
    var strip = document.getElementById('mem-strip');
    var out = document.getElementById('mem-out');
    if (!strip || !out) return;

    var elemSize = 4;
    var activeIdx = 0;

    function render() {
      var typeName = elemSize === 1 ? 'char' : (elemSize === 8 ? 'double' : 'int');
      var valsBySize = {
        1: [65, 66, 0, 72, 97, -5, 0, 62, -3, 1, 120, 78],
        4: [-45, 6, 0, 72, 1543, -89, 0, 62, -3, 1, 6453, 78],
        8: [-4.5, 6.0, 0.0, 7.2, 15.4, -8.9, 0.0, 6.2, -3.0, 1.5, 64.5, 7.8]
      };
      var curVals = valsBySize[elemSize] || vals;
      var base = 1000;
      strip.innerHTML = curVals.map(function (v, i) {
        var addr = base + i * elemSize;
        var cls = 'mem-cell' + (i === activeIdx ? ' is-active' : '');
        return (
          '<button type="button" class="' + cls + '" data-mi="' + i + '">' +
            '<span class="mc-idx">v[' + i + ']</span>' +
            '<span class="mc-val">' + v + '</span>' +
            '<span class="mc-addr">@' + addr + '</span>' +
          '</button>'
        );
      }).join('');

      strip.querySelectorAll('[data-mi]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeIdx = parseInt(btn.getAttribute('data-mi'), 10);
          render();
        });
      });

      var totalBytes = curVals.length * elemSize;
      var offset = activeIdx * elemSize;
      out.textContent =
        'Tipo: ' + typeName + ' v[12] (' + elemSize + ' B/elemento) · Elemento selezionato: v[' + activeIdx + '] = ' + curVals[activeIdx] + '\n' +
        'Indirizzo ipotetico: 1000 + ' + activeIdx + ' × ' + elemSize + ' = ' + (base + offset) +
        '  (offset: +' + offset + ' byte)\n' +
        'Occupazione totale array (12 × ' + elemSize + '): ' + totalBytes + ' byte';
    }

    document.querySelectorAll('[data-sz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        elemSize = parseInt(btn.getAttribute('data-sz'), 10);
        document.querySelectorAll('[data-sz]').forEach(function (b) {
          b.classList.toggle('is-playing', b === btn);
        });
        render();
      });
    });
    render();
  }

  /* Fig. 2 — Verifica limiti di temperature[7] */
  function initBoundsChecker() {
    var inp = document.getElementById('bnd-i');
    var row = document.getElementById('bounds-row');
    var out = document.getElementById('bounds-out');
    if (!inp || !row || !out) return;

    var days = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
    var temps = [12, 14, 11, 15, 17, 16, 13];

    function render() {
      var idx = parseInt(inp.value, 10);
      if (isNaN(idx)) idx = 0;
      var slots = '';
      for (var i = -1; i <= 8; i++) {
        var oob = i < 0 || i >= 7;
        var cls = 'bnd-slot';
        if (i === idx) cls += oob ? ' is-sel-bad' : ' is-sel-ok';
        else if (oob) cls += ' is-oob';
        var label = oob ? 'UB!' : days[i] + ' (' + temps[i] + '°)';
        slots += '<div class="' + cls + '"><span>[' + i + ']</span><span>' + label + '</span></div>';
      }
      row.innerHTML = slots;

      if (idx >= 0 && idx < 7) {
        out.className = 'sim-out is-ok';
        out.textContent = 'Valido: 0 <= ' + idx + ' && ' + idx + ' < 7 → temperature[' + idx + '] (' + days[idx] + ') = ' + temps[idx] + '°C';
      } else {
        out.className = 'sim-out is-risk';
        out.textContent = 'FUORI DAI LIMITI: temperature[' + idx + '] → comportamento indefinito!\nCondizione i >= 0 && i < 7 FALSA.';
      }
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-bi]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-bi'); render(); });
    });
    render();
  }

  /* Fig. 3 — Forme di inizializzazione */
  function initInitExplorer() {
    var cells = document.getElementById('init-cells');
    var out = document.getElementById('init-out');
    if (!cells || !out) return;

    var MODES = {
      full: {
        vals: ['4', '7', '2', '9', '1'],
        cls: ['is-ok', 'is-ok', 'is-ok', 'is-ok', 'is-ok'],
        text: 'int v[5] = {4, 7, 2, 9, 1};\nTutti e 5 gli elementi inizializzati esplicitamente.',
        kind: 'is-ok'
      },
      auto: {
        vals: ['4', '7', '2', '9', '1'],
        cls: ['is-ok', 'is-ok', 'is-ok', 'is-ok', 'is-ok'],
        text: 'int v[] = {4, 7, 2, 9, 1};\nDimensione 5 dedotta dal compilatore dalla lista di valori.',
        kind: 'is-ok'
      },
      part: {
        vals: ['4', '7', '0', '0', '0'],
        cls: ['is-ok', 'is-ok', 'is-zero', 'is-zero', 'is-zero'],
        text: 'int v[5] = {4, 7};\nInizializzazione parziale: gli elementi rimanenti diventano 0.',
        kind: 'is-ok'
      },
      zero: {
        vals: ['0', '0', '0', '0', '0'],
        cls: ['is-zero', 'is-zero', 'is-zero', 'is-zero', 'is-zero'],
        text: 'int v[5] = {0};\nInizializza tutti gli elementi a 0.',
        kind: 'is-ok'
      },
      none: {
        vals: ['?', '?', '?', '?', '?'],
        cls: ['is-unk', 'is-unk', 'is-unk', 'is-unk', 'is-unk'],
        text: 'int v[5]; (array locale automatico non inizializzato)\nValori indeterminati: non leggere prima di assegnarli!',
        kind: 'is-warn'
      }
    };

    function render(key) {
      var m = MODES[key];
      cells.innerHTML = m.vals.map(function (v, i) {
        return '<div class="arr-cell ' + m.cls[i] + '"><span class="ac-idx">v[' + i + ']</span><span class="ac-val">' + v + '</span></div>';
      }).join('');
      out.className = 'sim-out ' + m.kind;
      out.textContent = m.text;
      document.querySelectorAll('[data-init]').forEach(function (b) {
        b.classList.toggle('is-playing', b.getAttribute('data-init') === key);
      });
    }

    document.querySelectorAll('[data-init]').forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-init')); });
    });
    render('full');
  }

  /* Fig. 4 — Simulatore copia a[i] = b[i] e mutazione indipendente */
  function initCopySim() {
    var bVals = [9, 3, 5, 1, 7];
    var bWrap = document.getElementById('cp-b');
    var aWrap = document.getElementById('cp-a');
    var out = document.getElementById('cp-out');
    var stepBtn = document.getElementById('cp-step');
    var allBtn = document.getElementById('cp-all');
    var mutBtn = document.getElementById('cp-mut');
    var resetBtn = document.getElementById('cp-reset');
    if (!bWrap || !aWrap || !out) return;

    var copied = 0; // 0..5
    var mutated = false;

    function render() {
      bWrap.innerHTML = bVals.map(function (v, i) {
        var cls = 'arr-cell' + (i === copied - 1 && !mutated ? ' is-hot' : '');
        return '<div class="' + cls + '"><span class="ac-idx">b[' + i + ']</span><span class="ac-val">' + v + '</span></div>';
      }).join('');

      aWrap.innerHTML = bVals.map(function (v, i) {
        var isDone = i < copied;
        var val = (mutated && i === 0) ? 100 : (isDone ? v : '?');
        var cls = 'arr-cell ';
        if (mutated && i === 0) cls += 'is-mut';
        else if (isDone && i === copied - 1 && !mutated) cls += 'is-hot';
        else if (isDone) cls += 'is-ok';
        else cls += 'is-unk';
        return '<div class="' + cls + '"><span class="ac-idx">a[' + i + ']</span><span class="ac-val">' + val + '</span></div>';
      }).join('');

      stepBtn.disabled = copied >= 5;
      allBtn.disabled = copied >= 5;
      mutBtn.disabled = copied < 5 || mutated;

      if (mutated) {
        out.className = 'sim-out is-ok';
        out.textContent = 'a[0] = 100;  →  a[0] = 100, b[0] = 9\nI due array sono indipendenti in memoria!';
      } else if (copied === 0) {
        out.className = 'sim-out';
        out.textContent = 'Pronto: a[5] non ancora copiato. Clicca "Copia passo →" o "Copia tutto".';
      } else if (copied < 5) {
        out.className = 'sim-out';
        out.textContent = 'Eseguito i = ' + (copied - 1) + ': a[' + (copied - 1) + '] = b[' + (copied - 1) + '] (' + bVals[copied - 1] + ')';
      } else {
        out.className = 'sim-out is-ok';
        out.textContent = 'Copia completata (5 / 5 elementi). Ora prova "Esegui a[0] = 100" per verificare l\'indipendenza.';
      }
    }

    stepBtn.addEventListener('click', function () { if (copied < 5) { copied++; render(); } });
    allBtn.addEventListener('click', function () { copied = 5; render(); });
    mutBtn.addEventListener('click', function () { if (copied >= 5) { mutated = true; render(); } });
    resetBtn.addEventListener('click', function () { copied = 0; mutated = false; render(); });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Per un array dichiarato come int v[DIM]; quali sono il primo e l\'ultimo indice validi?',
        opts: ['1 e DIM', '0 e DIM - 1', '0 e DIM'],
        answer: 1,
        why: 'In C gli indici partono da 0: l\'intervallo valido è 0 <= i < DIM.'
      },
      {
        q: 'Che cosa succede se si accede a temperature[7] in int temperature[7]; ?',
        opts: [
          'Il C arresta sempre il programma con un errore chiaro.',
          'Si verifica comportamento indefinito: il C non controlla automaticamente i limiti.',
          'L\'array si allunga automaticamente a 8 elementi.'
        ],
        answer: 1,
        why: 'L\'accesso fuori dai limiti può corrompere dati estranei, apparire funzionante o causare crash.'
      },
      {
        q: 'Qual è lo specificatore corretto di printf per stampare il risultato di sizeof(v)?',
        opts: ['%d', '%f', '%zu'],
        answer: 2,
        why: 'sizeof restituisce un valore di tipo size_t, che si stampa con %zu.'
      },
      {
        q: 'Come si copiano correttamente gli elementi di int b[5] in int a[5]?',
        opts: ['a = b;', 'Con un ciclo: for (int i = 0; i < 5; i++) a[i] = b[i];', 'Con scanf("%d", a);'],
        answer: 1,
        why: 'L\'assegnamento diretto a = b non è valido per gli array in C; occorre copiare elemento per elemento.'
      },
      {
        q: 'Quali valori contiene int v[5] = {4, 7}; ?',
        opts: ['4, 7 e tre valori indeterminati', '4, 7, 0, 0, 0', '4, 7, 4, 7, 4'],
        answer: 1,
        why: 'Un\'inizializzazione parziale imposta automaticamente a zero gli elementi rimanenti.'
      },
      {
        q: 'Perché i VLA (es. int x[n]; con n letto da scanf) sono vietati negli esercizi del corso?',
        opts: [
          'Perché sono facoltativi in C11/C17, non supportati ovunque e rischiosi se n <= 0 o molto grande.',
          'Perché non funzionano con gli interi.',
          'Perché si cancellano dopo la prima iterazione.'
        ],
        answer: 0,
        why: 'Nel corso si definiscono dimensioni costanti con #define DIM ... (in C17 neppure const int n = 10; è una costante intera per la dimensione).'
      }
    ]);
  }

  function init() {
    initMemoryStrip();
    initBoundsChecker();
    initInitExplorer();
    initCopySim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
