/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 06.1 Array: numeri di Fibonacci e numeri primi
 */
(function () {
  'use strict';

  function isPrimeNum(n) {
    if (n < 2) return false;
    for (var k = 2; k <= Math.floor(n / 2); k++) {
      if (n % k === 0) return false;
    }
    return true;
  }

  /* ================= FIG. 1: FIBONACCI STEPPER ================= */
  function initFib() {
    var inN = document.getElementById('fib-n');
    var btnPrev = document.getElementById('fib-prev');
    var btnNext = document.getElementById('fib-next');
    var btnAll = document.getElementById('fib-all');
    var badge = document.getElementById('fib-step-badge');
    var convEl = document.getElementById('fib-conv');
    var initSub = document.getElementById('fib-init-sub');
    var opEl = document.getElementById('fib-op');
    var opSub = document.getElementById('fib-op-sub');
    var lastEl = document.getElementById('fib-last');
    var lastSub = document.getElementById('fib-last-sub');
    var strip = document.getElementById('fib-strip');
    var outEl = document.getElementById('fib-out');
    var note = document.getElementById('fib-note');
    if (!inN || !btnPrev || !btnNext || !btnAll || !badge || !convEl || !initSub || !opEl || !opSub || !lastEl || !lastSub || !strip || !outEl || !note) return;

    var mode = '11';
    var curIdx = 14;

    function getN() {
      var n = Math.floor(Number(inN.value));
      if (!isFinite(n) || n < 2) n = 2;
      if (n > 20) n = 20;
      return n;
    }

    function render() {
      var n = getN();
      if (curIdx >= n) curIdx = n - 1;
      if (curIdx < 1) curIdx = 1;

      var f0 = mode === '11' ? 1 : 0;
      var fib = [f0, 1];
      for (var i = 2; i < n; i++) {
        fib.push(fib[i - 2] + fib[i - 1]);
      }

      document.querySelectorAll('button[data-fib-mode]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-fib-mode') === mode);
      });
      document.querySelectorAll('button[data-fib-n]').forEach(function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-fib-n')) === n);
      });

      badge.textContent = 'i = ' + curIdx + ' / ' + (n - 1);
      convEl.textContent = mode === '11' ? '{1, 1} (PDF)' : '{0, 1} (sorgente)';
      initSub.textContent = 'fib[0] = ' + f0 + ', fib[1] = 1';

      if (curIdx <= 1) {
        opEl.textContent = 'Inizializzazione';
        opSub.textContent = 'I primi 2 termini sono noti';
      } else {
        opEl.textContent = 'fib[' + curIdx + '] = ' + fib[curIdx - 2] + ' + ' + fib[curIdx - 1] + ' = ' + fib[curIdx];
        opSub.textContent = (n - 2) + (n - 2 === 1 ? ' iterazione totale' : ' iterazioni totali') + ' (da i = 2)';
      }

      lastEl.textContent = String(fib[n - 1]);
      lastSub.textContent = 'indice ' + (n - 1) + ' · ' + n + '° elemento';

      var cells = [];
      for (var j = 0; j < n; j++) {
        var cls = 'arr-cell';
        var valTxt;
        if (j > curIdx) {
          cls += ' is-zero';
          valTxt = '0';
        } else {
          valTxt = String(fib[j]);
          if (j <= 1) cls += ' is-seed';
          if (curIdx >= 2 && (j === curIdx - 2 || j === curIdx - 1)) cls += ' is-src';
          if (curIdx >= 2 && j === curIdx) cls += ' is-cur';
        }
        cells.push('<div class="' + cls + '"><span class="idx">[' + j + ']</span><span class="val">' + valTxt + '</span></div>');
      }
      strip.innerHTML = cells.join('');

      var shown = fib.slice(0, curIdx + 1);
      outEl.textContent = shown.join(', ');

      btnPrev.disabled = curIdx <= 1;
      btnNext.disabled = curIdx >= n - 1;

      note.textContent = curIdx <= 1
        ? 'Stato iniziale dopo int fib[' + n + '] = {' + f0 + ', 1}: le celle da [2] a [' + (n - 1) + '] partono a 0 e verranno calcolate da sinistra verso destra.'
        : 'Passo i = ' + curIdx + ': legge fib[' + (curIdx - 2) + '] (' + fib[curIdx - 2] + ') e fib[' + (curIdx - 1) + '] (' + fib[curIdx - 1] + ') e scrive ' + fib[curIdx] + ' in fib[' + curIdx + '].';
    }

    document.querySelectorAll('button[data-fib-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-fib-mode');
        render();
      });
    });
    document.querySelectorAll('button[data-fib-n]').forEach(function (b) {
      b.addEventListener('click', function () {
        inN.value = b.getAttribute('data-fib-n');
        curIdx = getN() - 1;
        render();
      });
    });
    inN.addEventListener('input', function () {
      curIdx = getN() - 1;
      render();
    });
    btnPrev.addEventListener('click', function () {
      if (curIdx > 1) curIdx--;
      render();
    });
    btnNext.addEventListener('click', function () {
      if (curIdx < getN() - 1) curIdx++;
      render();
    });
    btnAll.addEventListener('click', function () {
      curIdx = getN() - 1;
      render();
    });

    render();
  }

  /* ================= FIG. 2: VERIFICA PRIMALITA SINGOLO CANDIDATO ================= */
  function initPrimeCheck() {
    var inN = document.getElementById('pr-n');
    var resCard = document.getElementById('pr-res-card');
    var resEl = document.getElementById('pr-res');
    var resSub = document.getElementById('pr-res-sub');
    var limEl = document.getElementById('pr-lim');
    var stepsEl = document.getElementById('pr-steps');
    var sqrtEl = document.getElementById('pr-sqrt');
    var sqrtSub = document.getElementById('pr-sqrt-sub');
    var tbody = document.getElementById('pr-tbody');
    var note = document.getElementById('pr-note');
    if (!inN || !resCard || !resEl || !resSub || !limEl || !stepsEl || !sqrtEl || !sqrtSub || !tbody || !note) return;

    function render() {
      var n = Math.floor(Number(inN.value));
      if (!isFinite(n) || n < 0) n = 0;
      if (n > 99) n = 99;

      document.querySelectorAll('button[data-pr]').forEach(function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-pr')) === n);
      });

      if (n < 2) {
        resCard.className = 'out-card is-risk';
        resEl.className = 'out-big risk-t';
        resEl.textContent = 'Non primo';
        resSub.textContent = n === 0 ? 'Ogni intero > 0 divide 0' : 'Ha un solo divisore positivo (1)';
        limEl.textContent = '—';
        stepsEl.textContent = 'Escluso: il ciclo parte da n = 2';
        sqrtEl.textContent = '—';
        sqrtSub.textContent = 'Nessun test necessario';
        tbody.innerHTML = '<tr><td colspan="4" style="color: var(--text-dim);">Candidato n = ' + n + ' saltato: il ciclo esterno inizia da n = 2.</td></tr>';
        note.textContent = n === 0
          ? '0 non è primo perché è divisibile per qualsiasi intero positivo.'
          : '1 non è primo perché non ha due divisori positivi distinti.';
        return;
      }

      var limit = Math.floor(n / 2);
      var sq = Math.floor(Math.sqrt(n));
      var isPrime = 1;
      var found = -1;
      var rows = [];
      var tested = 0;

      for (var k = 2; k <= limit && isPrime; k++) {
        tested++;
        var rem = n % k;
        if (rem === 0) {
          isPrime = 0;
          found = k;
          rows.push('<tr><td class="num">' + k + '</td><td class="num">0</td><td class="num">0</td><td><span class="chip risk">Divisore! stop anticipato</span></td></tr>');
        } else {
          rows.push('<tr><td class="num">' + k + '</td><td class="num">' + rem + '</td><td class="num">1</td><td>continua</td></tr>');
        }
      }

      resCard.className = isPrime ? 'out-card is-ok' : 'out-card is-risk';
      resEl.className = isPrime ? 'out-big ok-t' : 'out-big risk-t';
      resEl.textContent = isPrime ? '1 (PRIMO)' : '0 (COMPOSTO)';
      resSub.textContent = isPrime ? 'Nessun divisore in 2..' + limit : 'Divisibile per k = ' + found;
      limEl.textContent = String(limit);
      stepsEl.textContent = tested === 0
        ? '0 iterazioni (intervallo vuoto 2..' + limit + ')'
        : tested + (tested === 1 ? ' divisore testato' : ' divisori testati') + ' (da 2 a ' + (1 + tested) + ')';
      sqrtEl.textContent = String(sq);
      sqrtSub.textContent = limit > sq
        ? 'Risparmia ' + (limit - sq) + ' test nel caso primo'
        : 'Coincide con n / 2';

      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="color: var(--text-dim);">Intervallo vuoto (k = 2 &gt; ' + limit + '): il ciclo interno non parte e isPrime resta 1.</td></tr>';
      } else {
        tbody.innerHTML = rows.join('');
      }

      note.textContent = isPrime
        ? (tested === 0
          ? 'Per n = ' + n + ' la divisione intera n / 2 vale ' + limit + ': non esistono candidati k ≥ 2, quindi ' + n + ' è primo.'
          : 'Per n = ' + n + ' tutti i ' + tested + ' resti fino a ' + limit + ' sono diversi da 0: isPrime resta 1.')
        : 'Trovato ' + n + ' % ' + found + ' == 0: isPrime diventa 0 e il ciclo si interrompe senza controllare i valori da ' + (found + 1) + ' a ' + limit + '.';
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-pr]').forEach(function (b) {
      b.addEventListener('click', function () {
        inN.value = b.getAttribute('data-pr');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: RIEMPIMENTO ARRAY prime[DIM] ================= */
  function initPrimeFill() {
    var inLim = document.getElementById('pf-lim');
    var inDim = document.getElementById('pf-dim');
    var badge = document.getElementById('pf-badge');
    var cands = document.getElementById('pf-cands');
    var strip = document.getElementById('pf-strip');
    var outEl = document.getElementById('pf-out');
    var note = document.getElementById('pf-note');
    if (!inLim || !inDim || !badge || !cands || !strip || !outEl || !note) return;

    function render() {
      var lim = Math.floor(Number(inLim.value));
      var dim = Math.floor(Number(inDim.value));
      if (!isFinite(lim) || lim < 3) lim = 3;
      if (lim > 80) lim = 80;
      if (!isFinite(dim) || dim < 1) dim = 1;
      if (dim > 25) dim = 25;

      document.querySelectorAll('button[data-pf]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-pf') === (lim + ',' + dim));
      });

      var primes = [];
      var candHtml = [];
      var overflowAt = -1;

      for (var n = 2; n < lim; n++) {
        if (overflowAt !== -1) {
          candHtml.push('<span class="cand-pill is-skip">' + n + '</span>');
          continue;
        }
        if (isPrimeNum(n)) {
          if (primes.length >= dim) {
            overflowAt = n;
            candHtml.push('<span class="cand-pill is-ovf" title="primePos >= DIM">' + n + '!</span>');
          } else {
            primes.push(n);
            candHtml.push('<span class="cand-pill is-prime">' + n + '</span>');
          }
        } else {
          candHtml.push('<span class="cand-pill">' + n + '</span>');
        }
      }
      cands.innerHTML = candHtml.join('');

      var arrHtml = [];
      for (var i = 0; i < dim; i++) {
        if (i < primes.length) {
          arrHtml.push('<div class="arr-cell is-filled"><span class="idx">[' + i + ']</span><span class="val">' + primes[i] + '</span></div>');
        } else {
          arrHtml.push('<div class="arr-cell is-empty"><span class="idx">[' + i + ']</span><span class="val">?</span></div>');
        }
      }
      strip.innerHTML = arrHtml.join('');

      if (overflowAt !== -1) {
        badge.className = 'chip risk';
        badge.textContent = 'Errore: array pieno (' + primes.length + '/' + dim + ')';
        outEl.textContent = 'Errore: array pieno. (Scrittura bloccata prima di inserire ' + overflowAt + ' in prime[' + dim + '])';
        note.textContent = 'La guardia if (primePos >= DIM) ha intercettato il candidato primo ' + overflowAt + ' evitando una scrittura fuori dai limiti (return 1).';
      } else {
        badge.className = 'chip ok';
        badge.textContent = 'primePos = ' + primes.length + ' / ' + dim;
        outEl.textContent = 'I numeri primi minori di ' + lim + ' sono:\n' + primes.join(' ') + '\nNumero di valori: ' + primes.length;
        var unused = dim - primes.length;
        note.textContent = unused === 0
          ? 'Tutte le ' + dim + ' celle dell\'array sono occupate dai ' + primes.length + ' numeri primi minori di ' + lim + '.'
          : 'Stampando con i < primePos (' + primes.length + ') si evitano le ' + unused + ' celle non inizializzate (?) in coda all\'array.';
      }
    }

    inLim.addEventListener('input', render);
    inDim.addEventListener('input', render);
    document.querySelectorAll('button[data-pf]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-pf').split(',');
        inLim.value = p[0];
        inDim.value = p[1];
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
        q: 'Qual è la differenza tra il PDF e il sorgente originale fibonacci.c?',
        opts: [
          'Il PDF inizializza {1, 1} (15° termine 610); il sorgente {0, 1} (377).',
          'Il sorgente usa una formula di ricorrenza diversa.',
          'Il PDF stampa i termini in ordine inverso.'
        ],
        answer: 0,
        why: 'La relazione Fib(i) = Fib(i-2) + Fib(i-1) è identica; cambiano solo i primi due valori iniziali.'
      },
      {
        q: 'Perché il ciclo di generazione di Fibonacci deve partire da i = 2?',
        opts: [
          'Perché i primi due elementi sono già noti e partire da 0 o 1 leggerebbe indici negativi.',
          'Perché gli array in C iniziano dall’indice 2.',
          'Per evitare la virgola finale nella stampa.'
        ],
        answer: 0,
        why: 'Per i = 0 la formula accederebbe a fib[-2] e fib[-1], comportando un accesso fuori dai limiti.'
      },
      {
        q: 'Cosa succede se calcoliamo Fibonacci da destra verso sinistra (da 14 a 2)?',
        opts: [
          'Si ottiene la stessa sequenza.',
          'Le somme leggerebbero ancora gli zeri dell’inizializzazione parziale.',
          'Il compilatore corregge automaticamente l’ordine.'
        ],
        answer: 1,
        why: 'Ogni termine dipende dai due precedenti, che devono già essere stati calcolati.'
      },
      {
        q: 'Perché primi.c controlla solo i divisori k fino a n / 2?',
        opts: [
          'Perché nessun divisore proprio positivo di n può superare n / 2.',
          'Perché i numeri maggiori di n / 2 sono sempre primi.',
          'Solo per convenzione estetica.'
        ],
        answer: 0,
        why: 'Se n = d · q con q ≥ 2, allora d = n / q ≤ n / 2.'
      },
      {
        q: 'Cosa accade in primi.c se dimentichiamo di reinizializzare isPrime = 1 per ogni n?',
        opts: [
          'Nulla, viene azzerato dal compilatore.',
          'Dopo il primo numero composto (4), isPrime rimane 0 anche per tutti i successivi candidati.',
          'Il programma va in overflow.'
        ],
        answer: 1,
        why: 'Ogni nuovo candidato va verificato in modo indipendente partendo dal presupposto isPrime = 1.'
      },
      {
        q: 'Perché nel ciclo interno per n = 2 e n = 3 non serve un caso speciale?',
        opts: [
          'Perché nella divisione intera n / 2 vale 1, quindi il ciclo da k = 2 non esegue iterazioni e isPrime resta 1.',
          'Perché 2 e 3 vengono inizializzati prima del ciclo esterno.',
          'Perché n % k non è definito per 2 e 3.'
        ],
        answer: 0,
        why: 'L’intervallo 2..1 è vuoto, quindi nessun divisore non banale viene trovato.'
      },
      {
        q: 'Perché non si può scrivere prime[n] = n; in un array di dimensione 15?',
        opts: [
          'Perché n può arrivare fino a 49, superando gli indici validi 0..14.',
          'Perché in C gli indici non possono essere variabili.',
          'Perché n è un valore booleano.'
        ],
        answer: 0,
        why: 'Occorre un indice separato primePos che conta i soli numeri primi trovati.'
      },
      {
        q: 'Con quale limite si deve stampare l’array prime[] al termine di primi.c?',
        opts: ['i < LIMITE (50)', 'i < primePos', 'i <= primePos'],
        answer: 1,
        why: 'Stampare fino a i < primePos mostra esattamente gli elementi memorizzati evitando celle non inizializzate.'
      }
    ]);
  }

  function init() {
    initFib();
    initPrimeCheck();
    initPrimeFill();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
