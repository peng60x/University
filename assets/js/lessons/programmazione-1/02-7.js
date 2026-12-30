/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.7 Strutture di iterazione
 */
(function () {
  'use strict';

  /* Fig. 2 — Tracciamento passo-passo del fattoriale (con controllo overflow 64 bit) */
  function initFactorialTracer() {
    var inp = document.getElementById('fac-n');
    var tbody = document.getElementById('fac-tbody');
    var out = document.getElementById('fac-out');
    var status = document.getElementById('fac-status');
    var prevBtn = document.getElementById('fac-prev');
    var nextBtn = document.getElementById('fac-next');
    var allBtn = document.getElementById('fac-all');
    if (!inp || !tbody || !out || !status) return;

    var ULLONG_MAX = BigInt('18446744073709551615');
    var rows = [];
    var step = 0;
    var overflowAt = -1;
    var overflowN = 0;
    var finalVal = BigInt(1);

    function compute() {
      var n = parseInt(inp.value, 10);
      if (isNaN(n) || n < 0) n = 0;
      if (n > 21) n = 21;
      inp.value = String(n);

      rows = [];
      overflowAt = -1;
      overflowN = 0;
      var f = BigInt(1);
      var cur = n;
      var iter = 1;
      while (cur > 0) {
        var bn = BigInt(cur);
        if (f > ULLONG_MAX / bn) {
          overflowAt = iter;
          overflowN = cur;
          break;
        }
        var nextF = f * bn;
        rows.push({ iter: iter, nIn: cur, op: f.toString() + ' × ' + cur, fOut: nextF.toString(), nOut: cur - 1 });
        f = nextF;
        cur -= 1;
        iter += 1;
      }
      finalVal = f;
      step = rows.length;
      render();
    }

    function render() {
      if (rows.length === 0 && overflowAt < 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-dim);">Condizione <code>n &gt; 0</code> subito falsa: 0 iterazioni eseguite.</td></tr>';
        status.textContent = '0 / 0 iterazioni';
        out.className = 'sim-out is-ok';
        out.textContent = 'Fattoriale: 1 (0! = 1, accumulatore f invariato)';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
      }

      var shown = rows.slice(0, step);
      tbody.innerHTML = shown.map(function (r, idx) {
        var active = idx === step - 1 ? ' class="is-active-row"' : '';
        return '<tr' + active + '><td class="num">' + r.iter + '</td><td class="num">' + r.nIn + '</td><td><code>' + r.op + '</code></td><td class="num">' + r.fOut + '</td><td class="num">' + r.nOut + '</td></tr>';
      }).join('');

      status.textContent = step + ' / ' + rows.length + ' iterazioni';
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= rows.length;

      if (overflowAt > 0 && step >= rows.length) {
        out.className = 'sim-out is-risk';
        out.textContent = 'Controllo anti-overflow attivato all\'iterazione ' + overflowAt + ' (f > ULLONG_MAX / ' + overflowN + '): ' + inp.value + '! non e\' rappresentabile in unsigned long long (64 bit).';
      } else if (step >= rows.length) {
        out.className = 'sim-out is-ok';
        out.textContent = inp.value + '! = ' + finalVal.toString() + '  (condizione n > 0 falsa → ciclo terminato)';
      } else {
        out.className = 'sim-out';
        var curRow = step > 0 ? rows[step - 1] : null;
        out.textContent = curRow
          ? 'Stato parziale: f = ' + curRow.fOut + ', n = ' + curRow.nOut
          : 'Stato iniziale: f = 1, n = ' + inp.value;
      }
    }

    inp.addEventListener('change', compute);
    prevBtn.addEventListener('click', function () { if (step > 0) { step--; render(); } });
    nextBtn.addEventListener('click', function () { if (step < rows.length) { step++; render(); } });
    allBtn.addEventListener('click', function () { step = rows.length; render(); });
    document.querySelectorAll('[data-fac]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-fac'); compute(); });
    });
    compute();
  }

  /* Fig. 3 — Prefisso vs postfisso (da a = 5) */
  function initIncExplorer() {
    var cards = document.querySelectorAll('#inc-cards .inc-card');
    var out = document.getElementById('inc-out');
    if (!cards.length || !out) return;

    var DATA = {
      postinc: { text: 'Inizio: a = 5\n1) Restituisce il valore precedente (5) → b = 5\n2) Incrementa a → a = 6\nFinale: a = 6, b = 5' },
      preinc: { text: 'Inizio: a = 5\n1) Incrementa a → a = 6\n2) Restituisce il nuovo valore (6) → b = 6\nFinale: a = 6, b = 6' },
      postdec: { text: 'Inizio: a = 5\n1) Restituisce il valore precedente (5) → b = 5\n2) Decrementa a → a = 4\nFinale: a = 4, b = 5' },
      predec: { text: 'Inizio: a = 5\n1) Decrementa a → a = 4\n2) Restituisce il nuovo valore (4) → b = 4\nFinale: a = 4, b = 4' }
    };

    function select(key) {
      cards.forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('data-inc') === key); });
      out.textContent = DATA[key].text;
    }
    cards.forEach(function (c) {
      c.addEventListener('click', function () { select(c.getAttribute('data-inc')); });
    });
    select('postinc');
  }

  /* Sec. 08 — Simulatore do-while */
  function initDoWhileSim() {
    var out = document.getElementById('dw-out');
    var resetBtn = document.getElementById('dw-reset');
    if (!out || !resetBtn) return;

    var log = [];
    var done = false;

    function render() {
      if (log.length === 0) {
        out.className = 'sim-out';
        out.textContent = 'Pronto: clicca un valore di test (-3, 0, 5) per simulare scanf nel ciclo do-while.';
        return;
      }
      out.className = done ? 'sim-out is-ok' : 'sim-out is-warn';
      out.textContent = log.join('\n');
    }

    document.querySelectorAll('[data-dw]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (done) { log = []; done = false; }
        var v = parseInt(b.getAttribute('data-dw'), 10);
        if (v <= 0) {
          log.push('Input ' + v + ' → condizione (n <= 0) VERA → ripete il ciclo');
        } else {
          log.push('Input ' + v + ' → condizione (n <= 0) FALSA → esce!\nNumero valido: ' + v);
          done = true;
        }
        render();
      });
    });
    resetBtn.addEventListener('click', function () { log = []; done = false; render(); });
    render();
  }

  /* Fig. 4 — Griglia interattiva cicli annidati */
  function initNestedGrid() {
    var grid = document.getElementById('nest-grid');
    var status = document.getElementById('ns-status');
    var prevBtn = document.getElementById('ns-prev');
    var nextBtn = document.getElementById('ns-next');
    var resetBtn = document.getElementById('ns-reset');
    if (!grid || !status) return;

    var size = 3;
    var step = 1; // 1 .. size*size

    function render() {
      grid.style.gridTemplateColumns = 'repeat(' + size + ', 68px)';
      var html = '';
      var total = size * size;
      var curI = 1, curJ = 1;
      for (var i = 1; i <= size; i++) {
        for (var j = 1; j <= size; j++) {
          var idx = (i - 1) * size + j;
          var cls = 'nest-cell';
          if (idx < step) cls += ' is-done';
          else if (idx === step) { cls += ' is-cur'; curI = i; curJ = j; }
          html += '<div class="' + cls + '">(' + i + ',' + j + ')</div>';
        }
      }
      grid.innerHTML = html;
      prevBtn.disabled = step <= 1;
      nextBtn.disabled = step >= total;
      status.textContent = 'Passo ' + step + ' / ' + total + ' · i = ' + curI + ', j = ' + curJ + ' → stampa (' + curI + ',' + curJ + ')';
    }

    prevBtn.addEventListener('click', function () { if (step > 1) { step--; render(); } });
    nextBtn.addEventListener('click', function () { if (step < size * size) { step++; render(); } });
    resetBtn.addEventListener('click', function () { step = 1; render(); });
    document.querySelectorAll('[data-ns]').forEach(function (b) {
      b.addEventListener('click', function () {
        size = parseInt(b.getAttribute('data-ns'), 10);
        step = 1;
        render();
      });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale ciclo garantisce che il corpo venga eseguito almeno una volta anche se la condizione è inizialmente falsa?',
        opts: ['while', 'for', 'do-while'],
        answer: 2,
        why: 'do-while verifica la condizione dopo il corpo del ciclo (e richiede il punto e virgola finale).'
      },
      {
        q: 'Nel calcolo del fattoriale con while, quale valore deve avere inizialmente l\'accumulatore f?',
        opts: ['0', '1', '-1'],
        answer: 1,
        why: '1 è l\'elemento neutro della moltiplicazione e assicura che 0! = 1; partendo da 0 il prodotto resterebbe sempre 0.'
      },
      {
        q: 'Con int a = 5; int b = a++; quali sono i valori finali di a e b?',
        opts: ['a = 6, b = 5', 'a = 6, b = 6', 'a = 5, b = 6'],
        answer: 0,
        why: 'Il postincremento a++ restituisce il vecchio valore (5) e poi incrementa a a 6.'
      },
      {
        q: 'Per ripetere l\'acquisizione di un intero finché l\'utente non inserisce un numero positivo, quale condizione va scritta nel do-while?',
        opts: ['while (n > 0);', 'while (n <= 0);', 'while (n == 0)'],
        answer: 1,
        why: 'Nel do-while si esprime la condizione di permanenza (ripetere se non positivo: n <= 0) chiusa dal punto e virgola.'
      },
      {
        q: 'Quante iterazioni esegue il ciclo for (int c = 0; c <= n; c++) con n = 4?',
        opts: ['4', '5', '6'],
        answer: 1,
        why: 'Stampa 0, 1, 2, 3, 4: cioè n + 1 = 5 iterazioni.'
      },
      {
        q: 'Qual è l\'effetto di scrivere while (i < 5); { i++; } con i = 0?',
        opts: [
          'Incrementa i fino a 5 normalmente.',
          'Il punto e virgola crea un corpo vuoto e il ciclo non termina mai.',
          'Non entra nemmeno una volta nel blocco.'
        ],
        answer: 1,
        why: 'Solo il do-while richiede il punto e virgola dopo while (...); in while e for il ";" separa la condizione dal blocco.'
      }
    ]);
  }

  function init() {
    initFactorialTracer();
    initIncExplorer();
    initDoWhileSim();
    initNestedGrid();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
