/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.6 Conteggio cifre e monotonia decrescente
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: ESTRATTORE CIFRE ================= */
  function initExtractor() {
    var inN = document.getElementById('dg-in');
    var badge = document.getElementById('dg-badge');
    var tbody = document.getElementById('dg-tbody');
    var note = document.getElementById('dg-note');
    if (!inN || !badge || !tbody || !note) return;

    function render() {
      var n = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(n) || Math.floor(n) !== n) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        tbody.innerHTML = '';
        return;
      }
      if (n === 0) {
        badge.className = 'chip ok';
        badge.textContent = 'caso speciale 0';
        tbody.innerHTML = '<tr><td class="num">—</td><td class="num">0</td><td class="num">0</td><td class="num">0</td></tr>';
        note.textContent = 'Con n = 0 il ciclo while (n != 0) non partirebbe: 0 ha però 1 cifra decimale.';
        return;
      }

      var cur = n;
      var rows = [];
      var digits = [];
      var step = 0;
      while (cur !== 0 && step < 20) {
        step++;
        var rem = cur % 10;
        var next = Math.trunc(cur / 10);
        rows.push('<tr><td class="num">' + step + '</td><td class="num">' + cur + '</td><td class="num">' + rem + '</td><td class="num">' + next + '</td></tr>');
        digits.push(Math.abs(rem));
        cur = next;
      }
      tbody.innerHTML = rows.join('');
      badge.className = 'chip ok';
      badge.textContent = step + (step === 1 ? ' passo' : ' passi');
      note.textContent = 'Cifre estratte da destra verso sinistra: ' + digits.join(', ') + '. Quando il residuo diventa 0 non rimangono altre cifre.';
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-dg]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-dg');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: CONFRONTO CONTEGGIO CIFRE ================= */
  function initCounter() {
    var inN = document.getElementById('cn-in');
    var wCard = document.getElementById('cn-w-card'), wV = document.getElementById('cn-w-v'), wSub = document.getElementById('cn-w-sub');
    var dwCard = document.getElementById('cn-dw-card'), dwV = document.getElementById('cn-dw-v'), dwSub = document.getElementById('cn-dw-sub');
    var bCard = document.getElementById('cn-bug-card'), bV = document.getElementById('cn-bug-v'), bSub = document.getElementById('cn-bug-sub');
    var note = document.getElementById('cn-note');
    if (!inN || !wCard || !dwCard || !bCard || !note) return;

    function countWhile(n) {
      var c = 0, cur = n;
      while (cur !== 0) { cur = Math.trunc(cur / 10); c++; }
      return c;
    }

    function countPosOnly(n) {
      var c = 0, cur = n;
      while (cur > 0) { cur = Math.trunc(cur / 10); c++; }
      return c;
    }

    function lbl(c) { return c + (c === 1 ? ' cifra' : ' cifre'); }

    function render() {
      var n = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(n) || Math.floor(n) !== n) {
        note.textContent = 'Inserisci un numero intero (es. 0, −345, 2147483647 o −2147483648).';
        return;
      }

      var cW = n === 0 ? 1 : countWhile(n);
      var cDW = n === 0 ? 1 : countWhile(n);
      var cBug = countPosOnly(n);
      var bugWrong = cBug !== cW;

      wCard.className = 'out-card is-ok';
      wV.className = 'out-big ok-t';
      wV.textContent = lbl(cW);
      wSub.textContent = n === 0 ? 'ramo speciale n == 0' : cW + ' divisioni per 10';

      dwCard.className = 'out-card is-ok';
      dwV.className = 'out-big ok-t';
      dwV.textContent = lbl(cDW);
      dwSub.textContent = n === 0 ? '1 iterazione naturale' : cDW + ' iterazioni do-while';

      bCard.className = bugWrong ? 'out-card is-risk' : 'out-card is-ok';
      bV.className = bugWrong ? 'out-big risk-t' : 'out-big ok-t';
      bV.textContent = lbl(cBug) + (bugWrong ? ' (ERRATO!)' : '');
      bSub.textContent = bugWrong ? 'salta il ciclo su 0 e negativi' : 'coincide solo perché n > 0';

      if (n === 0) {
        note.textContent = 'Per n = 0 il do-while esegue una volta (0 / 10 = 0, cont = 1) e termina; while (n > 0) darebbe erroneamente 0 cifre.';
      } else if (n < 0) {
        note.textContent = 'Con n = ' + n + ' la divisione tronca verso zero senza calcolare -n (sicuro anche su INT_MIN!). while (n > 0) fallisce.';
      } else {
        note.textContent = 'Con n positivo (' + n + ') tutti e tre i cicli forniscono ' + lbl(cW) + '.';
      }
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-cn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-cn');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: TRACCIATORE MONOTONIA ================= */
  function initMonotonic() {
    var inN = document.getElementById('mn-in');
    var badge = document.getElementById('mn-badge');
    var chain = document.getElementById('mn-chain');
    var tbody = document.getElementById('mn-tbody');
    var note = document.getElementById('mn-note');
    if (!inN || !badge || !chain || !tbody || !note) return;

    function render() {
      var num0 = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(num0) || Math.floor(num0) !== num0 || !Number.isSafeInteger(num0)) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero positivo sicuro';
        chain.innerHTML = '';
        tbody.innerHTML = '';
        note.textContent = 'Inserisci un numero intero positivo (entro il limite di precisione esatta JS).';
        return;
      }
      if (num0 <= 0) {
        badge.className = 'chip risk';
        badge.textContent = 'Rifiutato (num <= 0)';
        chain.innerHTML = '<span class="chip risk">while (num &lt;= 0) richiede un nuovo input positivo</span>';
        tbody.innerHTML = '';
        note.textContent = 'Diversamente dall’esercizio 10, l’esercizio 12 accetta soltanto interi strettamente positivi.';
        return;
      }

      var str = String(num0);
      var ucifra = num0 % 10;
      var num = Math.trunc(num0 / 10);
      var monotono = 1;
      var rows = [];
      var checkedCount = 0;
      var badPairIdx = -1; // index from right where violation occurred

      while (num > 0 && monotono) {
        checkedCount++;
        var before = num;
        var pcifra = num % 10;
        var bad = pcifra <= ucifra;
        if (bad) {
          monotono = 0;
          badPairIdx = checkedCount;
        }
        var after = Math.trunc(num / 10);
        rows.push(
          '<tr>' +
          '<td class="num">' + checkedCount + '</td>' +
          '<td class="num">' + before + '</td>' +
          '<td class="num">' + ucifra + '</td>' +
          '<td class="num">' + pcifra + '</td>' +
          '<td>' + (bad ? '<span class="chip risk">Vero (violazione!)</span>' : '<span class="chip ok">Falso</span>') + '</td>' +
          '<td class="num">' + monotono + '</td>' +
          '<td class="num">' + after + '</td>' +
          '</tr>'
        );
        num = after;
        ucifra = pcifra;
      }

      // Visual digit chain left->right
      var len = str.length;
      var chainParts = [];
      for (var i = 0; i < len; i++) {
        var fromRight = len - 1 - i; // 0 is rightmost
        var cls = 'd-box';
        if (fromRight === 0) {
          cls += ' is-ok';
        } else if (fromRight <= checkedCount) {
          cls += (fromRight === badPairIdx) ? ' is-bad' : ' is-ok';
        } else {
          cls += ' is-skip';
        }
        chainParts.push('<span class="' + cls + '">' + esc(str.charAt(i)) + '</span>');

        if (i < len - 1) {
          var leftD = parseInt(str.charAt(i), 10);
          var rightD = parseInt(str.charAt(i + 1), 10);
          var pairFromRight = len - 1 - i; // same as pcifra index
          if (pairFromRight <= checkedCount) {
            var sym = leftD > rightD ? '&gt;' : (leftD === rightD ? '=' : '&lt;');
            chainParts.push('<span class="d-op ' + (leftD > rightD ? 'is-ok' : 'is-bad') + '">' + sym + '</span>');
          } else {
            chainParts.push('<span class="d-op">?</span>');
          }
        }
      }
      chain.innerHTML = chainParts.join('');
      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="7" style="color: var(--text-dim);">Numero di una sola cifra: il ciclo while (num &gt; 0 &amp;&amp; monotono) esegue 0 confronti e il flag resta 1.</td></tr>';

      badge.className = monotono ? 'chip ok' : 'chip risk';
      badge.textContent = monotono ? 'Monotono decrescente (1)' : 'NON monotono decrescente (0)';

      if (len === 1) {
        note.textContent = 'Dopo la prima estrazione num diventa 0: nessuna coppia viola la proprietà, quindi ' + num0 + ' è strettamente monotono decrescente.';
      } else if (monotono) {
        note.textContent = 'Tutte le ' + checkedCount + ' coppie adiacenti sono strettamente decrescenti da sinistra a destra: il flag resta 1.';
      } else if (num > 0) {
        note.textContent = 'Terminazione anticipata! Il flag diventa 0 alla iterazione ' + checkedCount + ' e il ciclo esce con num = ' + num + ' ancora da esplorare.';
      } else {
        note.textContent = 'Violazione rilevata alla iterazione ' + checkedCount + ' (cifra ' + (parseInt(str.charAt(0), 10)) + ' ≤ ' + (parseInt(str.charAt(1), 10)) + '): il flag è 0.';
      }
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-mn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-mn');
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
        q: 'Qual è la differenza tra n % 10 e n / 10 (per un intero positivo n)?',
        opts: [
          'Nessuna: restituiscono entrambi l’ultima cifra.',
          'n % 10 estrae l’ultima cifra senza modificare n; n / 10 elimina l’ultima cifra.',
          'n % 10 elimina l’ultima cifra; n / 10 estrae la prima.'
        ],
        answer: 1,
        why: 'Per 345: 345 % 10 vale 5, mentre 345 / 10 vale 34.'
      },
      {
        q: 'Perché nell’esercizio 10 si usa while (n != 0) anziché convertire i negativi con n = -n?',
        opts: [
          'Perché il segno meno non è permesso in C.',
          'Perché in complemento a due INT_MIN non ha un opposto positivo rappresentabile, mentre dividere direttamente per 10 tronca verso zero.',
          'Perché while (n != 0) conta anche il segno meno.'
        ],
        answer: 1,
        why: 'Dividendo direttamente per 10, -2147483648 converge in 10 passi a 0 senza overflow.'
      },
      {
        q: 'Perché un ciclo do-while è particolarmente adatto al conteggio delle cifre di n = 0?',
        opts: [
          'Perché il corpo viene eseguito almeno una volta, contando correttamente 1 cifra per lo zero senza un if separato.',
          'Perché salta il valore 0 automaticamente.',
          'Perché evita di dichiarare la variabile cont.'
        ],
        answer: 0,
        why: 'Con n = 0, un semplice while (n != 0) eseguirebbe 0 iterazioni dando 0 cifre.'
      },
      {
        q: 'Quante cifre restituisce l’esercizio 10 per l’input 000345?',
        opts: ['6', '3 (gli zeri iniziali non vengono conservati in un int)', '4'],
        answer: 1,
        why: 'scanf("%d", &n) legge il valore numerico 345, che ha 3 cifre decimali.'
      },
      {
        q: 'Quale dei seguenti numeri è strettamente monotono decrescente (Es. 12)?',
        opts: ['44', '6501', '9540'],
        answer: 2,
        why: '9 > 5 > 4 > 0 è strettamente decrescente da sinistra verso destra (crescente da destra verso sinistra).'
      },
      {
        q: 'Perché la violazione in nummonotono.c si scrive if (pcifra <= ucifra) e non if (pcifra < ucifra)?',
        opts: [
          'Perché la proprietà è stretta: due cifre uguali (come in 44) devono violarla.',
          'Perché < non funziona con valori da 0 a 9.',
          'Perché ucifra è sempre negativa.'
        ],
        answer: 0,
        why: 'Con < verrebbe erroneamente accettato 44 o 4322.'
      },
      {
        q: 'A cosa serve la condizione && monotono nel ciclo while (num > 0 && monotono)?',
        opts: [
          'A contare quante coppie sono valide.',
          'A interrompere il ciclo appena si trova la prima violazione (terminazione anticipata).',
          'A riportare monotono a 1 se le cifre successive tornano valide.'
        ],
        answer: 1,
        why: 'Trovata una violazione il risultato è già deciso: non serve controllare il resto del numero.'
      },
      {
        q: 'Quale imprecisione era presente nel file originale nummonotono.c?',
        opts: [
          'Calcolava i confronti al contrario.',
          'Eseguiva i confronti giusti ma stampava per errore «monotono crescente» nei messaggi finali.',
          'Non accettava numeri di una sola cifra.'
        ],
        answer: 1,
        why: 'La versione corretta stampa «strettamente monotono decrescente» e controlla anche scanf != 1.'
      }
    ]);
  }

  function init() {
    initExtractor();
    initCounter();
    initMonotonic();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
