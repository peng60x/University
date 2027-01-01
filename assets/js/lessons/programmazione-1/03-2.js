/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.2 Algoritmi iterativi senza array
 */
(function () {
  'use strict';

  function initExercises() {
    var tabs = document.querySelectorAll('#ex-tabs .ex-tab');
    var panels = document.querySelectorAll('#ex-panels .ex-panel');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var id = tab.getAttribute('data-ex');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-ex-panel') !== id;
        });
      });
    });

    // Es. 1: Numeri pari da 0 a n
    var e1n = document.getElementById('e1-n');
    var e1out = document.getElementById('e1-out');
    function r1() {
      var n = parseInt(e1n.value, 10);
      if (isNaN(n) || n <= 0) {
        e1out.className = 'sim-out is-warn';
        e1out.textContent = 'n <= 0 rifiutato dal do-while: inserisci un intero positivo.';
        return;
      }
      if (n > 100) n = 100;
      var ev = [];
      for (var i = 0; i <= n; i += 2) ev.push(i);
      e1out.className = 'sim-out is-ok';
      e1out.textContent = ev.join(' ') + '\n(' + ev.length + ' numeri pari trovati in [0, ' + n + '])';
    }
    e1n.addEventListener('input', r1);
    document.querySelectorAll('[data-e1]').forEach(function (b) {
      b.addEventListener('click', function () { e1n.value = b.getAttribute('data-e1'); r1(); });
    });
    r1();

    // Es. 2: Somma 0..n
    var e2n = document.getElementById('e2-n');
    var e2out = document.getElementById('e2-out');
    function r2() {
      var n = parseInt(e2n.value, 10);
      if (isNaN(n) || n <= 0) {
        e2out.className = 'sim-out is-warn';
        e2out.textContent = 'Inserisci un intero strettamente positivo.';
        return;
      }
      var s = (n * (n + 1)) / 2;
      e2out.className = 'sim-out is-ok';
      e2out.textContent = 'Somma: ' + s + '\nVerifica formula n(n+1)/2 = ' + n + '·' + (n + 1) + '/2 = ' + s;
    }
    e2n.addEventListener('input', r2);
    document.querySelectorAll('[data-e2]').forEach(function (b) {
      b.addEventListener('click', function () { e2n.value = b.getAttribute('data-e2'); r2(); });
    });
    r2();

    // Es. 3: Multipli di 3
    var e3n = document.getElementById('e3-n');
    var e3out = document.getElementById('e3-out');
    function r3() {
      var n = parseInt(e3n.value, 10);
      if (isNaN(n) || n <= 0) {
        e3out.className = 'sim-out is-warn';
        e3out.textContent = 'Inserisci un intero strettamente positivo.';
        return;
      }
      var count = Math.trunc(n / 3) + 1;
      var preview = [];
      for (var i = 0; i <= n && preview.length < 15; i += 3) preview.push(i);
      var listStr = preview.join(', ') + (count > 15 ? ', …' : '');
      e3out.className = 'sim-out is-ok';
      e3out.textContent =
        'Numero di multipli di 3: ' + count + '  (formula: ' + n + ' / 3 + 1)\n' +
        'Valori: ' + listStr;
    }
    e3n.addEventListener('input', r3);
    document.querySelectorAll('[data-e3]').forEach(function (b) {
      b.addEventListener('click', function () { e3n.value = b.getAttribute('data-e3'); r3(); });
    });
    r3();

    // Es. 4: Vocali minuscole fino a #
    var e4txt = document.getElementById('e4-txt');
    var e4out = document.getElementById('e4-out');
    function r4() {
      var s = e4txt.value || '';
      var hashPos = s.indexOf('#');
      if (hashPos === -1) {
        e4out.className = 'sim-out is-risk';
        e4out.textContent = 'Input terminato senza sentinella # (EOF).';
        return;
      }
      var found = [];
      for (var i = 0; i < hashPos; i++) {
        var ch = s.charAt(i);
        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
          found.push(ch);
        }
      }
      e4out.className = 'sim-out is-ok';
      e4out.textContent =
        'Vocali minuscole: ' + found.length +
        (found.length ? '  (' + found.join(', ') + ')' : '') +
        '\nLetti ' + hashPos + ' caratteri prima di \'#\'.';
    }
    e4txt.addEventListener('input', r4);
    document.querySelectorAll('[data-e4]').forEach(function (b) {
      b.addEventListener('click', function () { e4txt.value = b.getAttribute('data-e4'); r4(); });
    });
    r4();

    // Es. 5: Tabellina n x n
    var e5n = document.getElementById('e5-n');
    var e5grid = document.getElementById('e5-grid');
    function r5() {
      var n = parseInt(e5n.value, 10);
      if (isNaN(n) || n < 1) {
        e5grid.innerHTML = '<div class="sim-out is-warn">n &lt;= 0 rifiutato dal do-while: inserisci un intero &gt;= 1 (max 10 per la vista).</div>';
        return;
      }
      var clampedNote = '';
      if (n > 10) {
        clampedNote = '<p style="font-size:0.82rem;color:var(--warn);margin-top:6px;">Mostrata una vista ridotta 10×10 (valore inserito: ' + n + ').</p>';
        n = 10;
      }
      var html = '<table class="mul-table"><tbody>';
      for (var i = 1; i <= n; i++) {
        html += '<tr>';
        for (var j = 1; j <= n; j++) {
          html += '<td' + (i === j ? ' class="is-diag"' : '') + '>' + (i * j) + '</td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table>' + clampedNote;
      e5grid.innerHTML = html;
    }
    e5n.addEventListener('input', r5);
    document.querySelectorAll('[data-e5]').forEach(function (b) {
      b.addEventListener('click', function () { e5n.value = b.getAttribute('data-e5'); r5(); });
    });
    r5();

    // Es. 6: Numero primo
    var e6n = document.getElementById('e6-n');
    var e6out = document.getElementById('e6-out');
    function r6() {
      var n = parseInt(e6n.value, 10);
      if (isNaN(n) || n <= 1) {
        e6out.className = 'sim-out is-warn';
        e6out.textContent = 'n <= 1 rifiutato dal do-while: inserisci un intero > 1.';
        return;
      }
      var tested = [];
      var divisor = -1;
      for (var d = 2; d <= Math.trunc(n / d); d++) {
        tested.push(d);
        if (n % d === 0) {
          divisor = d;
          break;
        }
      }
      if (divisor !== -1) {
        e6out.className = 'sim-out is-risk';
        e6out.textContent =
          n + ' non e\' primo (divisore trovato: ' + divisor + ' → break).\n' +
          'Divisori provati: ' + tested.join(', ');
      } else {
        e6out.className = 'sim-out is-ok';
        e6out.textContent =
          n + ' e\' primo!\n' +
          'Divisori provati (d <= n/d): ' + (tested.length ? tested.join(', ') : 'nessuno (ciclo saltato)');
      }
    }
    e6n.addEventListener('input', r6);
    document.querySelectorAll('[data-e6]').forEach(function (b) {
      b.addEventListener('click', function () { e6n.value = b.getAttribute('data-e6'); r6(); });
    });
    r6();

    // Es. 7: Media fino a 0
    var e7seq = document.getElementById('e7-seq');
    var e7out = document.getElementById('e7-out');
    function r7() {
      var parts = (e7seq.value || '').trim().split(/\s+/).filter(Boolean);
      var sum = 0, count = 0, foundZero = false;
      for (var i = 0; i < parts.length; i++) {
        var tok = parts[i];
        var x = Number(tok);
        if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(tok) || !isFinite(x)) {
          e7out.className = 'sim-out is-risk';
          e7out.textContent = 'Input non valido: "' + tok + '"';
          return;
        }
        if (x === 0) { foundZero = true; break; }
        sum += x;
        count++;
      }
      if (count === 0) {
        e7out.className = 'sim-out is-risk';
        e7out.textContent = 'Errore: sequenza vuota (nessun dato prima di 0).';
        return;
      }
      e7out.className = foundZero ? 'sim-out is-ok' : 'sim-out is-warn';
      e7out.textContent =
        'Valori validi: ' + count + ', somma = ' + Number(sum.toPrecision(10)) +
        '\nMedia: ' + (sum / count).toFixed(2) +
        (foundZero ? '' : '\nAttenzione: sentinella 0 non inserita.');
    }
    e7seq.addEventListener('input', r7);
    document.querySelectorAll('[data-e7]').forEach(function (b) {
      b.addEventListener('click', function () { e7seq.value = b.getAttribute('data-e7'); r7(); });
    });
    r7();

    // Es. 8: Pari e dispari tra 10 positivi
    var e8seq = document.getElementById('e8-seq');
    var e8out = document.getElementById('e8-out');
    function r8() {
      var parts = (e8seq.value || '').trim().split(/\s+/).filter(Boolean);
      var valid = [], skipped = [], pari = 0, dispari = 0;
      for (var i = 0; i < parts.length && valid.length < 10; i++) {
        if (!/^-?\d+$/.test(parts[i])) {
          e8out.className = 'sim-out is-risk';
          e8out.textContent = 'Input non intero rifiutato da scanf("%d"): "' + parts[i] + '"';
          return;
        }
        var n = parseInt(parts[i], 10);
        if (n <= 0) { skipped.push(n); continue; }
        valid.push(n);
        if (n % 2 === 0) pari++; else dispari++;
      }
      e8out.className = valid.length === 10 ? 'sim-out is-ok' : 'sim-out is-warn';
      e8out.textContent =
        'Accettati: ' + valid.length + ' / 10' + (skipped.length ? ' (rifiutati <= 0: ' + skipped.join(', ') + ')' : '') + '\n' +
        'Pari: ' + pari + ', Dispari: ' + dispari;
    }
    e8seq.addEventListener('input', r8);
    r8();

    // Es. 8v: Variante sentinella -1
    var e9seq = document.getElementById('e9-seq');
    var e9out = document.getElementById('e9-out');
    function r9() {
      var parts = (e9seq.value || '').trim().split(/\s+/).filter(Boolean);
      var pari = 0, dispari = 0, skipped = [], foundStop = false;
      for (var i = 0; i < parts.length; i++) {
        if (!/^-?\d+$/.test(parts[i])) {
          e9out.className = 'sim-out is-risk';
          e9out.textContent = 'Input non intero rifiutato da scanf("%d"): "' + parts[i] + '"';
          return;
        }
        var n = parseInt(parts[i], 10);
        if (n === -1) { foundStop = true; break; }
        if (n <= 0) { skipped.push(n); continue; }
        if (n % 2 === 0) pari++; else dispari++;
      }
      e9out.className = foundStop ? 'sim-out is-ok' : 'sim-out is-warn';
      e9out.textContent =
        'Pari: ' + pari + ', Dispari: ' + dispari +
        (skipped.length ? '\nRifiutati con continue: ' + skipped.join(', ') : '') +
        (foundStop ? '' : '\nAttenzione: sentinella -1 non inserita.');
    }
    e9seq.addEventListener('input', r9);
    document.querySelectorAll('[data-e9]').forEach(function (b) {
      b.addEventListener('click', function () { e9seq.value = b.getAttribute('data-e9'); r9(); });
    });
    r9();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Nell\'esercizio 3 (multipli di 3 in [0, n]), perché la formula di controllo è n / 3 + 1?',
        opts: [
          'Per includere anche lo 0, che è multiplo di 3 (0 = 3 × 0).',
          'Perché n / 3 arrotonda per eccesso.',
          'Per contare anche n + 1.'
        ],
        answer: 0,
        why: 'n / 3 (divisione intera) conta i multipli positivi; + 1 aggiunge il multiplo 0.'
      },
      {
        q: 'Nell\'esercizio 4 (vocali fino a #), perché c ha tipo int anziché char?',
        opts: [
          'Perché le vocali sono numeri.',
          'Perché getchar() restituisce int per poter rappresentare anche il valore speciale EOF.',
          'Perché char non funziona in while.'
        ],
        answer: 1,
        why: 'EOF è in genere negativo (es. -1) e distinto da ogni carattere valido restituito come unsigned char convertito a int.'
      },
      {
        q: 'Nell\'esercizio 6 (numero primo), perché usiamo d <= n / d invece di d * d <= n?',
        opts: [
          'Perché è più corto da scrivere.',
          'Per evitare un possibile overflow nella moltiplicazione d * d per valori grandi di n.',
          'Perché / ha precedenza più bassa di *.'
        ],
        answer: 1,
        why: 'Per d e n positivi, d <= n / d è equivalente a d² <= n senza calcolare prodotti potenzialmente troppo grandi.'
      },
      {
        q: 'Nella variante con sentinella -1 (Es. 8v), perché il controllo n == -1 va prima di n <= 0?',
        opts: [
          'Perché -1 è <= 0: se si controllasse prima n <= 0, il programma rifiuterebbe la sentinella e non terminerebbe mai!',
          'Solo per leggibilità.',
          'Perché break funziona solo prima di continue.'
        ],
        answer: 0,
        why: 'La sentinella va sempre riconosciuta prima della validazione o elaborazione del dato.'
      },
      {
        q: 'Nell\'esercizio 7 (media fino a 0), che cosa evita il controllo if (cont == 0)?',
        opts: [
          'Un ciclo infinito.',
          'La divisione per zero quando l\'utente inserisce subito 0 (sequenza vuota).',
          'Il troncamento della divisione intera.'
        ],
        answer: 1,
        why: 'Con sequenza vuota, somma / 0 produrrebbe un risultato non valido.'
      },
      {
        q: 'Qual è la differenza tra break e continue all\'interno di un ciclo?',
        opts: [
          'break termina l\'intero ciclo; continue salta il resto dell\'iterazione corrente e riparte dal ciclo.',
          'Entrambi terminano il programma.',
          'continue termina il ciclo; break salta una sola iterazione.'
        ],
        answer: 0,
        why: 'Nell\'Es. 8v, -1 esegue break (fine), mentre 0 o -3 eseguono continue (rifiuta e riprova).'
      }
    ]);
  }

  function init() {
    initExercises();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
