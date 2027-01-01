/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.5 Inversione, palindromi e numeri affiatati
 */
(function () {
  'use strict';

  var INT32_MAX = 2147483647;
  var INT32_MIN = -2147483648;

  /* ================= FIG. 1: INVERSIONE E PALINDROMO ================= */
  function initReverse() {
    var inN = document.getElementById('rv-in');
    var badge = document.getElementById('rv-badge');
    var origEl = document.getElementById('rv-orig');
    var revCard = document.getElementById('rv-rev-card');
    var revEl = document.getElementById('rv-rev');
    var intWarn = document.getElementById('rv-int-warn');
    var palCard = document.getElementById('rv-pal-card');
    var palEl = document.getElementById('rv-pal');
    var tbody = document.getElementById('rv-tbody');
    var note = document.getElementById('rv-note');
    if (!inN || !badge || !origEl || !revCard || !revEl || !intWarn || !palCard || !palEl || !tbody || !note) return;

    function render() {
      var n = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(n) || Math.floor(n) !== n) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        tbody.innerHTML = '';
        return;
      }

      var num = n;
      var rev = 0;
      var iter = 0;
      var rows = [];
      while (num !== 0 && iter < 18) {
        iter++;
        var rem = num % 10;
        var prevRev = rev;
        rev = rev * 10 + rem;
        var nextNum = Math.trunc(num / 10);
        rows.push(
          '<tr><td class="num">' + iter + '</td><td class="num">' + num + '</td><td class="num">' + rem +
          '</td><td class="num">' + prevRev + '</td><td class="num">' + rev + '</td><td class="num">' + nextNum + '</td></tr>'
        );
        num = nextNum;
      }

      var isPal = rev === n;
      var overflowsInt32 = rev > INT32_MAX || rev < INT32_MIN;

      origEl.textContent = String(n);
      revEl.textContent = String(rev);
      revCard.className = overflowsInt32 ? 'out-card is-warn' : 'out-card is-accent';
      revEl.className = overflowsInt32 ? 'out-big warn-t' : 'out-big accent-t';
      intWarn.textContent = overflowsInt32
        ? 'supera int 32 bit! Serve long long'
        : 'rientra anche in int 32 bit';

      palCard.className = isPal ? 'out-card is-ok' : 'out-card is-risk';
      palEl.className = isPal ? 'out-big ok-t' : 'out-big risk-t';
      palEl.textContent = isPal ? 'Palindromo' : 'Non palindromo';
      badge.className = isPal ? 'chip ok' : 'chip risk';
      badge.textContent = isPal ? 'Palindromo' : 'Non palindromo';

      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="6" style="color: var(--text-dim);">n = 0: il ciclo while (num != 0) esegue 0 iterazioni e rev resta 0 (Palindromo).</td></tr>';

      if (n === 0) {
        note.textContent = 'Con n = 0 il ciclo non parte ma rev vale 0: 0 == 0 → Palindromo.';
      } else if (overflowsInt32) {
        note.textContent = 'Attenzione! ' + n + ' entra in int 32 bit, ma il suo inverso ' + rev + ' supera INT_MAX: usare long long evita overflow.';
      } else if (n < 0) {
        note.textContent = 'Convenzione adottata: in C11 il resto conserva il segno del dividendo, quindi le cifre si invertono mantenendo il segno meno.';
      } else if (n % 10 === 0) {
        note.textContent = 'Gli zeri finali di ' + n + ' diventano zeri iniziali nell’inversione e non sono conservati nel valore intero ' + rev + '.';
      } else {
        note.textContent = 'Al termine num è sceso a 0: il confronto finale rev == n (' + rev + ' == ' + n + ') è ' + (isPal ? 'vero.' : 'falso.');
      }
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-rv]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-rv');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: NUMERI AFFIATATI ================= */
  function initAffiatati() {
    var inA = document.getElementById('af-a');
    var inB = document.getElementById('af-b');
    var badge = document.getElementById('af-badge');
    var diffEl = document.getElementById('af-diff');
    var sumEl = document.getElementById('af-sum');
    var prodCard = document.getElementById('af-prod-card');
    var prodEl = document.getElementById('af-prod');
    var prodSub = document.getElementById('af-prod-sub');
    var tbody = document.getElementById('af-tbody');
    var note = document.getElementById('af-note');
    if (!inA || !inB || !badge || !diffEl || !sumEl || !prodCard || !prodEl || !prodSub || !tbody || !note) return;

    function render() {
      var a = Number(inA.value);
      var b = Number(inB.value);
      if (inA.value.trim() === '' || inB.value.trim() === '' || !isFinite(a) || !isFinite(b) || Math.floor(a) !== a || Math.floor(b) !== b) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci 2 interi';
        tbody.innerHTML = '';
        return;
      }
      if (a <= 0 || b <= 0) {
        badge.className = 'chip risk';
        badge.textContent = 'Input non valido (<= 0)';
        diffEl.textContent = '—';
        sumEl.textContent = '—';
        prodCard.className = 'out-card is-risk';
        prodEl.className = 'out-big risk-t';
        prodEl.textContent = '—';
        prodSub.textContent = 'richiesti entrambi > 0';
        tbody.innerHTML = '<tr><td colspan="5" style="color: var(--risk);">Entrambi i numeri devono essere strettamente positivi.</td></tr>';
        note.textContent = 'Controllo preliminare: num1 <= 0 || num2 <= 0 rifiuta la coppia prima di elaborare le cifre.';
        return;
      }

      var somma = a + b;
      var prodotto = 1;
      var possibile = 1;
      var rows = [];

      function process(label, startVal) {
        var resto = startVal;
        while (resto > 0 && possibile) {
          var cifra = resto % 10;
          var ctrlHtml = '';
          if (cifra === 0) {
            possibile = 0;
            ctrlHtml = '<span class="chip risk">cifra == 0 → stop</span>';
          } else if (prodotto > Math.floor(somma / cifra)) {
            possibile = 0;
            ctrlHtml = '<span class="chip risk">' + prodotto + ' &gt; ⌊' + somma + '/' + cifra + '⌋=' + Math.floor(somma / cifra) + ' → stop</span>';
          } else {
            prodotto *= cifra;
            ctrlHtml = '<span class="chip ok">OK (≤ ' + somma + ')</span>';
          }
          rows.push(
            '<tr><td><code>' + label + '</code></td><td class="num">' + resto + '</td><td class="num">' + cifra +
            '</td><td class="num">' + (possibile ? prodotto : '—') + '</td><td>' + ctrlHtml + '</td></tr>'
          );
          resto = Math.trunc(resto / 10);
        }
      }

      process('num1', a);
      process('num2', b);

      var diff = a !== b;
      var ok = diff && possibile === 1 && prodotto === somma;

      diffEl.textContent = a + (diff ? ' != ' : ' == ') + b + (diff ? ' (VERO)' : ' (FALSO!)');
      sumEl.textContent = String(somma);
      prodCard.className = (possibile && prodotto === somma) ? 'out-card is-ok' : 'out-card is-risk';
      prodEl.className = (possibile && prodotto === somma) ? 'out-big ok-t' : 'out-big risk-t';
      prodEl.textContent = possibile ? String(prodotto) : 'Escluso (stop)';
      prodSub.textContent = 'possibile = ' + possibile;
      tbody.innerHTML = rows.join('');

      badge.className = ok ? 'chip ok' : 'chip risk';
      badge.textContent = ok ? a + ' ' + b + ' affiatati' : a + ' ' + b + ' non affiatati';

      if (ok) {
        note.textContent = 'Entrambe le condizioni sono vere: ' + a + ' != ' + b + ' e somma (' + somma + ') == prodotto cifre (' + prodotto + ').';
      } else if (!diff && possibile && prodotto === somma) {
        note.textContent = 'Attenzione! Somma e prodotto coincidono (' + somma + '), ma num1 == num2: la definizione richiede due numeri diversi!';
      } else if (!diff) {
        note.textContent = 'num1 == num2 (la definizione richiede due numeri diversi) e inoltre somma/prodotto non coincidono.';
      } else if (!possibile) {
        note.textContent = 'Terminazione anticipata: possibile è sceso a 0 prima di calcolare il prodotto completo (nessun overflow!).';
      } else {
        note.textContent = 'I numeri sono diversi ma prodotto cifre (' + prodotto + ') ≠ somma (' + somma + '): coppia non affiatata.';
      }
    }

    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-af]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-af').split(',');
        inA.value = p[0];
        inB.value = p[1];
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
        q: 'Quale istruzione aggiunge la cifra estratta rem alla destra dell’inverso parziale rev?',
        opts: ['rev += rem;', 'rev = rev * 10 + rem;', 'rev = rev + rem * 10;'],
        answer: 1,
        why: 'Moltiplicare rev per 10 sposta a sinistra le cifre già costruite liberando il posto delle unità.'
      },
      {
        q: 'Perché in invpalindromo.c occorre lavorare su una copia num = n anziché modificare direttamente n?',
        opts: [
          'Perché al termine del ciclo num vale 0 e non si potrebbe più confrontare rev == n.',
          'Perché in C non si può dividere una variabile letta con scanf.',
          'Per risparmiare memoria.'
        ],
        answer: 0,
        why: 'La variabile originale n deve restare intatta per verificare se è palindromo.'
      },
      {
        q: 'Che valore intero produce l’inversione numerica di 1200?',
        opts: ['0021', '21', '1200'],
        answer: 1,
        why: 'Un normale intero non conserva gli zeri iniziali della propria rappresentazione testuale.'
      },
      {
        q: 'Perché conviene salvare rev in long long anziché int?',
        opts: [
          'Perché un int valido (es. 1534236469) può avere un inverso (9646324351) che supera INT_MAX.',
          'Perché % 10 restituisce un long long.',
          'Perché int non ammette numeri palindromi.'
        ],
        answer: 0,
        why: 'L’inversione di un numero rappresentabile in int può facilmente andare in overflow in int.'
      },
      {
        q: 'Perché la coppia (2, 2) NON è affiatata secondo la consegna dell’esercizio 10?',
        opts: [
          'Perché 2 + 2 è diverso da 2 × 2.',
          'Perché la definizione richiede esplicitamente che i due numeri siano diversi tra loro (num1 != num2).',
          'Perché i numeri pari non possono essere affiatati.'
        ],
        answer: 1,
        why: 'Anche se somma = prodotto = 4, manca il requisito di diversità.'
      },
      {
        q: 'In numeriaffiatati.c, cosa si deve fare alla variabile prodotto tra il ciclo di num1 e quello di num2?',
        opts: [
          'Riportarla a 1.',
          'Azzerarla a 0.',
          'Non reinizializzarla: deve conservare il prodotto delle cifre di num1 e moltiplicarvi quelle di num2.'
        ],
        answer: 2,
        why: 'Reinizializzarla farebbe perdere il contributo del primo numero.'
      },
      {
        q: 'Perché una coppia di interi positivi contenente almeno una cifra 0 non può mai essere affiatata?',
        opts: [
          'Perché il prodotto delle cifre diventa 0 mentre la somma di due positivi è sempre > 0.',
          'Perché 0 non può essere letto da scanf.',
          'Perché % 10 dà errore su 0.'
        ],
        answer: 0,
        why: 'Per questo possiamo impostare possibile = 0 appena incontriamo cifra == 0.'
      },
      {
        q: 'Perché nella condizione cifra == 0 || prodotto > somma / cifra non si rischia la divisione per zero?',
        opts: [
          'Perché somma non è mai zero.',
          'Per la valutazione in cortocircuito dell’operatore ||: se cifra == 0 è vera, il secondo operando non viene valutato.',
          'Perché il compilatore sostituisce / con *.'
        ],
        answer: 1,
        why: 'Il cortocircuito di || protegge sempre l’espressione a destra.'
      }
    ]);
  }

  function init() {
    initReverse();
    initAffiatati();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
