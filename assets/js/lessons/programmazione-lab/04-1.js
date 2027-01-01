/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.1 Cicli, divisori e media con sentinella
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: RICERCA DIVISORI ================= */
  function initDivisors() {
    var inN = document.getElementById('dv-in');
    var badge = document.getElementById('dv-badge');
    var grid = document.getElementById('dv-grid');
    var out = document.getElementById('dv-out');
    var pairsEl = document.getElementById('dv-pairs');
    var note = document.getElementById('dv-note');
    if (!inN || !badge || !grid || !out || !pairsEl || !note) return;

    function render() {
      var n = parseInt(inN.value, 10);
      if (isNaN(n) || n <= 0) {
        badge.className = 'chip risk';
        badge.textContent = 'Non valido (<= 0)';
        grid.innerHTML = '<span class="chip risk">do-while richiede un intero positivo</span>';
        out.textContent = 'Richiesta ripetuta...';
        pairsEl.textContent = '—';
        note.textContent = 'La condizione num <= 0 è vera: il do-while di validazione chiede un nuovo valore.';
        return;
      }
      if (n > 60) n = 60;
      var divs = [];
      var pills = [];
      for (var d = 1; d < n; d++) {
        var isDiv = n % d === 0;
        if (isDiv) divs.push(d);
        pills.push('<span class="cand-pill' + (isDiv ? ' is-div' : '') + '">' + d + '</span>');
      }
      divs.push(n);
      pills.push('<span class="cand-pill is-self" title="stampato dopo il ciclo">' + n + '</span>');

      var pairs = [];
      for (var k = 1; k * k <= n; k++) {
        if (n % k === 0) pairs.push(k + '×' + (n / k));
      }

      grid.innerHTML = pills.join('');
      badge.className = 'chip ok';
      badge.textContent = divs.length + (divs.length === 1 ? ' divisore positivo' : ' divisori positivi');
      out.textContent = 'Divisori: ' + divs.join(' ');
      pairsEl.textContent = 'Coppie: ' + pairs.join(', ');

      if (n === 1) {
        note.textContent = 'Per num = 1 il ciclo while (d < num) non esegue iterazioni e si stampa direttamente 1 dopo il ciclo (non è primo).';
      } else if (divs.length === 2) {
        note.textContent = n + ' ha esattamente 2 divisori positivi (1 e ' + n + '): è un numero primo.';
      } else {
        note.textContent = 'In verde i candidati con ' + n + ' % d == 0; il riquadro tratteggiato indica ' + n + ' stesso, stampato fuori dal ciclo per evitare overflow di d++ su INT_MAX.';
      }
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-dv]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-dv');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: SEQUENZA CON SENTINELLA ================= */
  function initSentinel() {
    var inSeq = document.getElementById('sq-in');
    var pillsEl = document.getElementById('sq-pills');
    var sumEl = document.getElementById('sq-sum');
    var cntEl = document.getElementById('sq-cnt');
    var avgCard = document.getElementById('sq-avg-card');
    var avgEl = document.getElementById('sq-avg');
    var note = document.getElementById('sq-note');
    if (!inSeq || !pillsEl || !sumEl || !cntEl || !avgCard || !avgEl || !note) return;

    function render() {
      var raw = inSeq.value.trim();
      var tokens = raw ? raw.split(/[\s,;]+/) : [];
      var pills = [];
      var sum = 0, cnt = 0;
      var stopped = false;
      var invalidTok = null;

      for (var i = 0; i < tokens.length; i++) {
        var tk = tokens[i];
        if (stopped) {
          pills.push('<span class="cand-pill is-after">' + esc(tk) + '</span>');
          continue;
        }
        var isIntTok = /^[+-]?\d+$/.test(tk);
        var v = isIntTok ? Number(tk) : NaN;
        if (!isIntTok || !isFinite(v) || v < -2147483648 || v > 2147483647) {
          invalidTok = tk;
          pills.push('<span class="cand-pill" style="border-color: var(--risk); color: var(--risk);">' + esc(tk) + ' (err)</span>');
          break;
        }
        if (v === -1) {
          stopped = true;
          pills.push('<span class="cand-pill is-sent">-1 (stop)</span>');
        } else if (v > 0) {
          sum += v;
          cnt++;
          pills.push('<span class="cand-pill is-div">' + v + '</span>');
        } else {
          pills.push('<span class="cand-pill">' + v + ' (ign.)</span>');
        }
      }

      pillsEl.innerHTML = pills.length ? pills.join('') : '<span class="dim-t" style="font-size: 0.85rem;">Inserisci interi separati da spazi (es. 5 7 3 9 -1)</span>';

      if (invalidTok !== null) {
        sumEl.textContent = String(sum);
        cntEl.textContent = String(cnt);
        avgCard.className = 'out-card is-risk';
        avgEl.className = 'out-big risk-t';
        avgEl.textContent = 'Errore di lettura';
        note.textContent = 'Token non intero "' + invalidTok + '": scanf("%d", &num) restituirebbe != 1 e il programma terminerebbe con return 1.';
        return;
      }

      if (!stopped) {
        sumEl.textContent = String(sum);
        cntEl.textContent = String(cnt);
        avgCard.className = 'out-card is-warn';
        avgEl.className = 'out-big warn-t';
        avgEl.textContent = 'Incompleta (manca -1)';
        note.textContent = 'La sentinella -1 non è stata ancora raggiunta: nel programma reale scanf != 1 segnalerebbe sequenza non terminata.';
        return;
      }

      sumEl.textContent = String(sum);
      cntEl.textContent = String(cnt);
      if (cnt === 0) {
        avgCard.className = 'out-card is-risk';
        avgEl.className = 'out-big risk-t';
        avgEl.textContent = 'Non definita';
        note.textContent = 'Sequenza vuota (0 valori positivi prima di -1): si evita la divisione per zero e si stampa "Media non definita".';
      } else {
        var avg = sum / cnt;
        avgCard.className = 'out-card is-ok';
        avgEl.className = 'out-big ok-t';
        avgEl.textContent = avg.toFixed(2);
        note.textContent = 'Calcolata sui soli ' + cnt + ' valori positivi (' + sum + ' / ' + cnt + ' = ' + avg.toFixed(2) + '). La sentinella -1 e i valori <= 0 sono esclusi.';
      }
    }

    inSeq.addEventListener('input', render);
    document.querySelectorAll('button[data-sq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inSeq.value = btn.getAttribute('data-sq');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: CAST NELLA MEDIA ================= */
  function initCastDemo() {
    var inS = document.getElementById('mc-s');
    var inC = document.getElementById('mc-cont');
    var aCard = document.getElementById('mc-a-card'), aV = document.getElementById('mc-a'), aSub = document.getElementById('mc-a-sub');
    var bCard = document.getElementById('mc-b-card'), bV = document.getElementById('mc-b'), bSub = document.getElementById('mc-b-sub');
    var cCard = document.getElementById('mc-c-card'), cV = document.getElementById('mc-c'), cSub = document.getElementById('mc-c-sub');
    var note = document.getElementById('mc-note');
    if (!inS || !inC || !aCard || !bCard || !cCard || !note) return;

    function render() {
      var s = parseInt(inS.value, 10);
      var c = parseInt(inC.value, 10);
      if (isNaN(s) || isNaN(c)) return;

      if (c < 0) {
        [aCard, bCard, cCard].forEach(function (el) { el.className = 'out-card is-warn'; });
        [aV, bV, cV].forEach(function (el) { el.className = 'out-big warn-t'; });
        aV.textContent = 'cont < 0';
        bV.textContent = 'cont < 0';
        cV.textContent = 'Non valido';
        aSub.textContent = 'il conteggio non può essere negativo';
        bSub.textContent = 'inserisci cont >= 0';
        cSub.textContent = 'conteggio >= 0';
        note.textContent = 'Il numero di elementi cont non può essere negativo.';
        return;
      }
      if (c === 0) {
        [aCard, bCard, cCard].forEach(function (el) { el.className = 'out-card is-risk'; });
        [aV, bV, cV].forEach(function (el) { el.className = 'out-big risk-t'; });
        aV.textContent = 'DIV/0 (UB!)';
        bV.textContent = 'DIV/0 (UB!)';
        cV.textContent = 'Bloccata da if (cont == 0)';
        aSub.textContent = 'errore a runtime';
        bSub.textContent = 'errore a runtime';
        cSub.textContent = 'Media non definita';
        note.textContent = 'Con cont == 0 la divisione non deve mai essere eseguita: la guardia if (cont == 0) risolve il caso di sequenza vuota.';
        return;
      }

      var intDiv = Math.trunc(s / c);
      var realDiv = s / c;
      var lostFrac = intDiv !== realDiv;

      aCard.className = lostFrac ? 'out-card is-risk' : 'out-card is-ok';
      aV.className = lostFrac ? 'out-big risk-t' : 'out-big ok-t';
      aV.textContent = intDiv.toFixed(2);
      aSub.textContent = lostFrac ? 'divisione intera (tronca parte decimale!)' : 'esatta solo per caso';

      bCard.className = lostFrac ? 'out-card is-risk' : 'out-card is-ok';
      bV.className = lostFrac ? 'out-big risk-t' : 'out-big ok-t';
      bV.textContent = intDiv.toFixed(2);
      bSub.textContent = lostFrac ? 'cast eseguito dopo il troncamento!' : 'esatta solo per caso';

      cCard.className = 'out-card is-ok';
      cV.className = 'out-big ok-t';
      cV.textContent = realDiv.toFixed(2);
      cSub.textContent = 'cast prima della divisione';

      note.textContent = lostFrac
        ? 'Con somma = ' + s + ' e cont = ' + c + ', solo (double)somma / cont conserva la parte frazionaria (' + realDiv.toFixed(2) + ').'
        : 'Con somma = ' + s + ' e cont = ' + c + ' la divisione è esatta (' + intDiv + '), ma in generale serve sempre (double)somma / cont.';
    }

    [inS, inC].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-mc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-mc').split(',');
        inS.value = p[0];
        inC.value = p[1];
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
        q: 'In un ciclo do-while di validazione per leggere un intero positivo, quale condizione va scritta?',
        opts: ['while (num > 0);', 'while (num <= 0);', 'while (num != 0)'],
        answer: 1,
        why: 'La condizione del do-while è di continuazione (si ripete finché il dato è non valido) e termina con ;.'
      },
      {
        q: 'Come si verifica se un intero positivo d è divisore di num in C?',
        opts: ['num / d == 0', 'num % d == 0', 'd % num == 0'],
        answer: 1,
        why: 'd divide num se e solo se il resto della divisione di num per d è zero.'
      },
      {
        q: 'Perché nella nostra versione di div.c conviene usare while (d < num) e stampare num dopo il ciclo?',
        opts: [
          'Perché num non è un divisore di se stesso.',
          'Perché evita di eseguire d++ oltre INT_MAX quando num == INT_MAX, stampando comunque num.',
          'Perché num % num causa divisione per zero.'
        ],
        answer: 1,
        why: 'Inoltre gestisce naturalmente il caso num == 1.'
      },
      {
        q: 'Cosa accade in div.c se d++ viene messo dentro l’if (num % d == 0)?',
        opts: [
          'Funziona più velocemente.',
          'Al primo candidato che non divide num, d smette di crescere e il ciclo diventa infinito.',
          'Stampa solo i numeri primi.'
        ],
        answer: 1,
        why: 'd deve avanzare a ogni iterazione, sia quando d divide num sia quando non lo divide.'
      },
      {
        q: 'Nell’esercizio 2 (sentinella -1), cosa deve fare il programma quando legge 0 oppure -3?',
        opts: [
          'Terminare subito la sequenza.',
          'Sommarli e contarli come dati validi.',
          'Ignorarli e continuare a leggere finché non compare -1.'
        ],
        answer: 2,
        why: 'Solo -1 è la sentinella; l’if (num > 0) esclude 0 e gli altri negativi dal conteggio e dalla somma.'
      },
      {
        q: 'Quale espressione calcola correttamente la media decimale di due variabili intere somma = 7 e cont = 2?',
        opts: [
          'somma / cont',
          '(double)(somma / cont)',
          '(double)somma / cont'
        ],
        answer: 2,
        why: 'Il cast deve avvenire prima della divisione; altrimenti 7 / 2 tronca a 3 prima di convertirsi a double.'
      },
      {
        q: 'Cosa succede se l’utente inserisce subito -1 (sequenza vuota) senza controllo cont == 0?',
        opts: [
          'Viene stampata correttamente la media 0.',
          'Si esegue una divisione per zero (cont == 0), mentre la media non è definita.',
          'Il ciclo si ripete all’infinito.'
        ],
        answer: 1,
        why: 'Occorre gestire esplicitamente if (cont == 0) stampando che la media non è definita.'
      },
      {
        q: 'A cosa serve la condizione preventiva somma > LLONG_MAX - num?',
        opts: [
          'A evitare overflow di somma senza eseguire un’addizione che supererebbe LLONG_MAX.',
          'A trasformare somma in double.',
          'A verificare che num sia negativo.'
        ],
        answer: 0,
        why: 'Sottraendo num da LLONG_MAX il confronto resta sempre entro i limiti rappresentabili di long long.'
      }
    ]);
  }

  function init() {
    initDivisors();
    initSentinel();
    initCastDemo();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
