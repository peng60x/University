/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.5 Strutture di selezione
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Fig. 4 — Esploratore intervallo [0, 10] e operatori logici */
  function initIntervalExplorer() {
    var inp = document.getElementById('lg-a');
    var marker = document.getElementById('lg-marker');
    var pills = document.getElementById('lg-pills');
    if (!inp || !marker || !pills) return;

    function render() {
      var a = parseInt(inp.value, 10);
      if (isNaN(a)) a = 5;
      var clamped = Math.max(-5, Math.min(15, a));
      var pct = ((clamped + 5) / 20) * 100;
      marker.style.left = pct + '%';
      marker.setAttribute('data-val', 'a = ' + a);

      var c1 = a >= 0;
      var c2 = a <= 10;
      var andRes = c1 && c2;
      var orOut = a < 0 || a > 10;
      var items = [
        { expr: 'a >= 0', val: c1 ? 1 : 0 },
        { expr: 'a <= 10', val: c2 ? 1 : 0 },
        { expr: 'a >= 0 && a <= 10', val: andRes ? 1 : 0 },
        { expr: '!(a>=0 && a<=10) ≡ a<0 || a>10', val: orOut ? 1 : 0 }
      ];
      pills.innerHTML = items.map(function (it) {
        return (
          '<div class="bool-pill ' + (it.val ? 'is-true' : 'is-false') + '">' +
            '<span>' + esc(it.expr) + '</span>' +
            '<strong>' + it.val + ' (' + (it.val ? 'Vero' : 'Falso') + ')</strong>' +
          '</div>'
        );
      }).join('');
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-lga]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-lga'); render(); });
    });
    render();
  }

  /* Demo corto circuito: divisore != 0 && numero % divisore == 0 */
  function initShortCircuit() {
    var nInp = document.getElementById('sc-n');
    var dInp = document.getElementById('sc-d');
    var out = document.getElementById('sc-out');
    if (!nInp || !dInp || !out) return;

    function render() {
      var n = parseInt(nInp.value, 10) || 0;
      var d = parseInt(dInp.value, 10);
      if (isNaN(d)) d = 0;

      if (d === 0) {
        out.className = 'sim-out is-warn';
        out.textContent =
          '1) Valuta: divisore != 0  →  0 (Falso)\n' +
          '2) Corto circuito: ' + n + ' % 0 NON viene valutato! (evita crash)\n' +
          'Risultato condizione: 0 (Falso)';
      } else {
        var rem = n % d;
        var ok = rem === 0;
        out.className = ok ? 'sim-out is-ok' : 'sim-out';
        out.textContent =
          '1) Valuta: divisore != 0  →  1 (Vero)\n' +
          '2) Valuta: ' + n + ' % ' + d + ' == 0  →  resto ' + rem + ' (' + (ok ? 'Vero' : 'Falso') + ')\n' +
          'Risultato condizione: ' + (ok ? '1 → Divisibile' : '0 → Non divisibile');
      }
    }

    nInp.addEventListener('input', render);
    dInp.addEventListener('input', render);
    document.querySelectorAll('[data-scd]').forEach(function (b) {
      b.addEventListener('click', function () { dInp.value = b.getAttribute('data-scd'); render(); });
    });
    render();
  }

  /* Demo confronti concatenati: 0 <= voto <= 30 vs voto >= 0 && voto <= 30 */
  function initChainedCompare() {
    var inp = document.getElementById('ch-v');
    var out = document.getElementById('ch-out');
    if (!inp || !out) return;

    function render() {
      var v = parseInt(inp.value, 10);
      if (isNaN(v)) v = 45;
      var step1 = (0 <= v) ? 1 : 0;
      var bug = (step1 <= 30) ? 1 : 0;
      var right = (v >= 0 && v <= 30) ? 1 : 0;
      out.innerHTML =
        '<div class="chain-card is-risk">' +
          '<span class="chip risk">ERRATO · 0 &lt;= voto &lt;= 30</span>' +
          '<p style="font-family:var(--font-mono);font-size:0.84rem;margin:0;">' +
            '(0 &lt;= ' + v + ') &lt;= 30<br>' +
            '→ ' + step1 + ' &lt;= 30<br>' +
            '→ <strong>' + bug + ' (SEMPRE VERO!)</strong>' +
          '</p>' +
        '</div>' +
        '<div class="chain-card is-ok">' +
          '<span class="chip ok">CORRETTO · voto &gt;= 0 &amp;&amp; voto &lt;= 30</span>' +
          '<p style="font-family:var(--font-mono);font-size:0.84rem;margin:0;">' +
            '(' + v + ' &gt;= 0) &amp;&amp; (' + v + ' &lt;= 30)<br>' +
            '→ ' + (v >= 0 ? 1 : 0) + ' &amp;&amp; ' + (v <= 30 ? 1 : 0) + '<br>' +
            '→ <strong>' + right + ' (' + (right ? 'Valido' : 'Non valido') + ')</strong>' +
          '</p>' +
        '</div>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-chv]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-chv'); render(); });
    });
    render();
  }

  /* Fig. 5 — Classificazione voto: ordine corretto vs ordine errato */
  function initGradeOrder() {
    var inp = document.getElementById('vt-in');
    var out = document.getElementById('vt-out');
    if (!inp || !out) return;

    function render() {
      var v = parseInt(inp.value, 10);
      if (isNaN(v)) v = 28;

      var goodBranch = '';
      var goodLabel = '';
      if (v < 0 || v > 30) {
        goodBranch = 'else esterno (fuori [0, 30])';
        goodLabel = 'Voto non valido';
      } else if (v < 10) {
        goodBranch = 'if (voto < 10)';
        goodLabel = 'grav. insuff.';
      } else if (v <= 17) {
        goodBranch = 'else if (voto <= 17)';
        goodLabel = 'insuff.';
      } else if (v <= 24) {
        goodBranch = 'else if (voto <= 24)';
        goodLabel = 'suff.';
      } else {
        goodBranch = 'else (voto >= 25)';
        goodLabel = 'ottimo';
      }

      var badBranch = '';
      var badLabel = '';
      var isBug = false;
      if (v < 0 || v > 30) {
        badBranch = 'fuori [0, 30]';
        badLabel = 'Voto non valido';
      } else if (v >= 18) {
        badBranch = 'if (voto >= 18) [si ferma qui!]';
        badLabel = 'suff.';
        if (v >= 25) isBug = true;
      } else if (v >= 25) {
        badBranch = 'else if (voto >= 25)';
        badLabel = 'ottimo';
      } else {
        badBranch = 'altro (< 18)';
        badLabel = 'sotto la sufficienza';
      }

      out.innerHTML =
        '<div class="chain-card is-ok">' +
          '<span class="chip ok">Ordine corretto</span>' +
          '<p style="font-family:var(--font-mono);font-size:0.84rem;margin:0;">' +
            'Ramo: ' + esc(goodBranch) + '<br>' +
            'Output: <strong>' + esc(goodLabel) + '</strong>' +
          '</p>' +
        '</div>' +
        '<div class="chain-card ' + (isBug ? 'is-risk' : '') + '">' +
          '<span class="chip ' + (isBug ? 'risk' : 'warn') + '">Ordine errato (&gt;= 18 prima di &gt;= 25)</span>' +
          '<p style="font-family:var(--font-mono);font-size:0.84rem;margin:0;">' +
            'Ramo: ' + esc(badBranch) + '<br>' +
            'Output: <strong>' + esc(badLabel) + (isBug ? ' ← BUG!' : '') + '</strong>' +
          '</p>' +
        '</div>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-vt]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-vt'); render(); });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'In C, come viene interpretato il valore numerico -3 dentro if (-3)?',
        opts: ['Come falso perché è negativo.', 'Come vero perché è diverso da zero.', 'Genera un errore di compilazione.'],
        answer: 1,
        why: 'In C soltanto 0 è falso; qualunque valore numerico diverso da zero (positivo o negativo) è interpretato come vero.'
      },
      {
        q: 'Cosa succede scrivendo: if (a < 0); { a = -a; } con a = 5?',
        opts: [
          'a resta 5 perché 5 non è minore di 0.',
          'a diventa -5: il punto e virgola chiude l\'if con un corpo vuoto e il blocco successivo viene eseguito sempre.',
          'Il compilatore rifiuta sempre la riga.'
        ],
        answer: 1,
        why: 'Il ";" costituisce un\'istruzione vuota controllata dall\'if; il blocco tra graffe è indipendente.'
      },
      {
        q: 'Perché if (0 <= voto <= 30) è sbagliato in C con voto = 45?',
        opts: [
          'Perché il C non ammette <= nei confronti.',
          'Perché (0 <= 45) produce 1 e poi 1 <= 30 è sempre vero (1).',
          'Perché bisognerebbe usare il punto e virgola tra i confronti.'
        ],
        answer: 1,
        why: 'La forma corretta è voto >= 0 && voto <= 30.'
      },
      {
        q: 'Perché in if (divisore != 0 && numero % divisore == 0) non avviene una divisione per zero quando divisore == 0?',
        opts: [
          'Perché % restituisce sempre 0 con divisore 0.',
          'Perché && valuta a corto circuito: se l\'operando sinistro è falso, il destro non viene eseguito.',
          'Perché il compilatore sostituisce lo 0 con 1.'
        ],
        answer: 1,
        why: 'Lo short-circuit garantisce che numero % divisore venga valutato soltanto quando divisore != 0 è vero.'
      },
      {
        q: 'In una catena senza parentesi graffe (dangling else), a quale if si associa l\'else?',
        opts: [
          'All\'if più esterno.',
          'All\'if più vicino che non ha ancora un else.',
          'A quello con l\'indentazione corrispondente.'
        ],
        answer: 1,
        why: 'L\'indentazione non modifica la sintassi C; usare sempre le parentesi graffe per rendere esplicita l\'associazione.'
      },
      {
        q: 'Con n = 30, quale differenza c\'è tra due if indipendenti (n > 0 e n % 2 == 0) e una catena if / else if?',
        opts: [
          'Nessuna differenza: stampano entrambi Positivo e Pari.',
          'Due if indipendenti stampano sia Positivo sia Pari; if / else if stampa soltanto Positivo.',
          'if / else if stampa soltanto Pari.'
        ],
        answer: 1,
        why: 'else if sceglie un solo ramo: appena una condizione è vera, i rami successivi vengono saltati.'
      }
    ]);
  }

  function init() {
    initIntervalExplorer();
    initShortCircuit();
    initChainedCompare();
    initGradeOrder();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
