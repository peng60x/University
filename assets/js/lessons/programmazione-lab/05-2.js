/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 05.2 Array di caratteri e combinazioni di colori
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: INVERSIONE E VOCALI ================= */
  function initCharArray() {
    var loopGroup = document.getElementById('rv-loop-btns');
    var input = document.getElementById('ch-in');
    var nEl = document.getElementById('ch-n');
    var swapsEl = document.getElementById('ch-swaps');
    var origEl = document.getElementById('ch-orig');
    var revEl = document.getElementById('ch-rev');
    var finEl = document.getElementById('ch-fin');
    var note = document.getElementById('ch-note');
    if (!loopGroup || !input || !nEl || !swapsEl || !origEl || !revEl || !finEl || !note) return;

    var limitMode = 'half';

    function isLowerVowel(ch) {
      return ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u';
    }

    function stripHtml(arr, clsFn) {
      return arr.map(function (c, i) {
        return '<div class="ch-cell ' + clsFn(c, i) + '"><span class="ci">[' + i + ']</span><span class="cv">' + esc(c === ' ' ? '␣' : c) + '</span></div>';
      }).join('');
    }

    function render() {
      var chars = input.value.split('');
      var n = chars.length;
      nEl.textContent = String(n);
      if (n === 0) {
        origEl.innerHTML = '';
        revEl.innerHTML = '';
        finEl.innerHTML = '';
        swapsEl.textContent = '0 scambi';
        return;
      }

      var rev = chars.slice();
      var limit = limitMode === 'half' ? Math.floor(n / 2) : n;
      for (var i = 0; i < limit; i++) {
        var j = n - 1 - i;
        var tmp = rev[i];
        rev[i] = rev[j];
        rev[j] = tmp;
      }
      swapsEl.textContent = limit + (limit === 1 ? ' scambio' : ' scambi');

      var fin = rev.map(function (c) { return isLowerVowel(c) ? '*' : c; });

      origEl.innerHTML = stripHtml(chars, function () { return ''; });
      revEl.innerHTML = stripHtml(rev, function (c, i) {
        if (limitMode === 'full') return 'is-bad';
        return rev[i] !== chars[i] ? 'is-swap' : '';
      });
      finEl.innerHTML = stripHtml(fin, function (c, i) {
        return isLowerVowel(rev[i]) ? 'is-vowel' : '';
      });

      if (limitMode === 'full') {
        note.textContent = 'Bug i < N: dopo i primi ' + Math.floor(n / 2) + ' scambi la seconda metà scambia di nuovo tutto, ripristinando "' + rev.join('') + '"!';
      } else {
        note.textContent = 'Con i < N/2 (' + limit + ' scambi), "' + chars.join('') + '" diventa "' + rev.join('') + '" e infine "' + fin.join('') + '". Le vocali maiuscole restano invariate.';
      }
    }

    UI.tabs(loopGroup, 'button[data-lim]', function (btn) {
      limitMode = btn.getAttribute('data-lim');
      render();
    });
    input.addEventListener('input', render);
    document.querySelectorAll('button[data-cs]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-cs');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: MASTERMIND SEMPLIFICATO ================= */
  function initMastermind() {
    var inSec = document.getElementById('mm-sec');
    var inTry = document.getElementById('mm-try');
    var btnSub = document.getElementById('mm-submit');
    var btnReset = document.getElementById('mm-reset');
    var slotsEl = document.getElementById('mm-slots');
    var giusteEl = document.getElementById('mm-giuste');
    var failsEl = document.getElementById('mm-fails');
    var statCard = document.getElementById('mm-stat-card');
    var statEl = document.getElementById('mm-stat');
    var note = document.getElementById('mm-note');
    if (!inSec || !inTry || !btnSub || !btnReset || !slotsEl || !giusteEl || !failsEl || !statCard || !statEl || !note) return;

    var fails = 0;
    var totalTries = 0;
    var lastGiuste = 0;
    var colorNames = { r: 'rosso', g: 'giallo', v: 'verde', b: 'blu', n: 'nero' };

    function clean4(s) {
      return (s || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 4);
    }

    function peg(ch) {
      var ok = colorNames[ch];
      return ok ? '<span class="mm-peg mm-' + ch + '" title="' + ok + '"></span> ' : '';
    }

    function evaluate() {
      var sec = clean4(inSec.value);
      var att = clean4(inTry.value);
      var slots = [];
      var giuste = 4;
      for (var i = 0; i < 4; i++) {
        var c = sec.charAt(i) || '?';
        var t = att.charAt(i) || '?';
        var match = sec.length === 4 && att.length === 4 && c === t;
        if (!match) giuste--;
        slots.push(
          '<div class="out-card ' + (match ? 'is-ok' : 'is-risk') + '" style="padding: 8px; text-align: center;">' +
          '<span class="label case-keep">Pos. ' + (i + 1) + '</span>' +
          '<div style="font-family: var(--font-mono); font-size: 0.92rem; font-weight: 700;">' + peg(c) + esc(c) + ' vs ' + peg(t) + esc(t) + '</div>' +
          '<span class="out-sub ' + (match ? 'ok-t' : 'risk-t') + '">' + (match ? 'uguali (0)' : 'diversi (−1)') + '</span>' +
          '</div>'
        );
      }
      slotsEl.innerHTML = slots.join('');
      giusteEl.textContent = (sec.length === 4 && att.length === 4 ? giuste : '—') + ' / 4';
      return { sec: sec, att: att, giuste: giuste };
    }

    function updateStatus() {
      failsEl.textContent = fails + ' / 10';
      btnSub.disabled = lastGiuste === 4 || fails >= 10;
      if (lastGiuste === 4) {
        statCard.className = 'out-card is-ok';
        statEl.className = 'out-big ok-t';
        statEl.textContent = 'Player 2 vince!';
        note.textContent = 'Vittoria in ' + totalTries + ' prove effettive, ma tentativi vale ' + fails + ' (non incrementato sull’ultimo successo!).';
      } else if (fails >= 10) {
        statCard.className = 'out-card is-risk';
        statEl.className = 'out-big risk-t';
        statEl.textContent = 'Player 1 vince!';
        note.textContent = 'Raggiunti 10 insuccessi: il ciclo termina e rivela la sequenza corretta (' + clean4(inSec.value) + ').';
      } else {
        statCard.className = 'out-card is-accent';
        statEl.className = 'out-big accent-t';
        statEl.textContent = 'In corso';
      }
    }

    btnSub.addEventListener('click', function () {
      if (lastGiuste === 4 || fails >= 10) return;
      var res = evaluate();
      if (res.sec.length !== 4 || res.att.length !== 4) {
        note.textContent = 'Inserisci esattamente 4 caratteri sia per il segreto sia per il tentativo (es. rgvb e rvvn).';
        return;
      }
      totalTries++;
      lastGiuste = res.giuste;
      if (lastGiuste !== 4) {
        fails++;
        note.textContent = 'Tentativo ' + totalTries + ': ' + lastGiuste + ' posizioni corrette (tentativi sale a ' + fails + ').';
      }
      updateStatus();
    });

    btnReset.addEventListener('click', function () {
      fails = 0;
      totalTries = 0;
      lastGiuste = 0;
      updateStatus();
      note.textContent = 'Partita azzerata. Inserisci segreto e tentativo, poi premi "Registra tentativo".';
      evaluate();
    });

    inSec.addEventListener('input', function () {
      fails = 0;
      totalTries = 0;
      lastGiuste = 0;
      updateStatus();
      evaluate();
    });
    inTry.addEventListener('input', evaluate);
    document.querySelectorAll('button[data-mm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-mm').split('|');
        inSec.value = p[0];
        inTry.value = p[1];
        fails = 0;
        totalTries = 0;
        lastGiuste = 0;
        evaluate();
        updateStatus();
        note.textContent = 'Confronto live posizione per posizione. Premi "Registra tentativo" per simulare il ciclo while (tentativi < 10 && giuste < 4).';
      });
    });

    evaluate();
    updateStatus();
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza tra char A[5] = {\'H\',\'e\',\'l\',\'l\',\'o\'}; e char parola[] = "Hello";?',
        opts: [
          'Nessuna: occupano entrambe 5 byte.',
          'parola[] contiene 6 elementi perché include il terminatore nullo \'\\0\'; A[5] no.',
          'A[5] può essere stampato con %s, parola[] no.'
        ],
        answer: 1,
        why: 'Solo una sequenza terminata da \'\\0\' è una stringa C utilizzabile con %s.'
      },
      {
        q: 'Qual è l’indice simmetrico di i in un array di dimensione N?',
        opts: ['N - i', 'N - 1 - i', 'N / 2 - i'],
        answer: 1,
        why: 'Poiché gli indici vanno da 0 a N - 1, l’opposto di 0 è N - 1.'
      },
      {
        q: 'Cosa succede se il ciclo di inversione usa i < N invece di i < N / 2?',
        opts: [
          'Inverte due volte le stesse coppie, riportando l’array all’ordine originale.',
          'Stampa l’array in maiuscolo.',
          'Causa divisione per zero.'
        ],
        answer: 0,
        why: 'Ogni scambio sistema due elementi contemporaneamente, quindi bastano N / 2 scambi.'
      },
      {
        q: 'Perché nello scambio tra A[i] e A[j] occorre una variabile temporanea x?',
        opts: [
          'Per non perdere il valore iniziale di A[i] quando viene sovrascritto da A[j].',
          'Perché il C non permette assegnazioni tra elementi dello stesso array.',
          'Per convertire char in int.'
        ],
        answer: 0,
        why: 'Con sole due assegnazioni A[i] = A[j]; A[j] = A[i]; entrambe conterrebbero il valore di A[j].'
      },
      {
        q: 'Quale condizione riconosce correttamente una vocale minuscola in A[i]?',
        opts: [
          'A[i] == \'a\' || \'e\' || \'i\' || \'o\' || \'u\'',
          'A[i] == \'a\' || A[i] == \'e\' || A[i] == \'i\' || A[i] == \'o\' || A[i] == \'u\'',
          'A[i] == \'a\' && A[i] == \'e\' && A[i] == \'i\' && A[i] == \'o\' && A[i] == \'u\''
        ],
        answer: 1,
        why: 'Ogni carattere va confrontato esplicitamente con A[i] usando OR (||).'
      },
      {
        q: 'Nell’esercizio 2, perché printf("%c", A[i]) deve stare fuori dall’if delle vocali?',
        opts: [
          'Altrimenti verrebbero stampati solo gli asterischi sostituiti, saltando consonanti e cifre.',
          'Perché printf non funziona dentro un if.',
          'Per stampare l’array al contrario.'
        ],
        answer: 0,
        why: 'Sia le vocali sostituite sia gli altri caratteri devono essere visualizzati.'
      },
      {
        q: 'In mastermind.c, cosa conta esattamente la variabile tentativi?',
        opts: [
          'Sempre il numero totale di prove effettuate.',
          'Il numero di tentativi non riusciti (non si incrementa quando giuste == G).',
          'Il numero di colori uguali nella posizione sbagliata.'
        ],
        answer: 1,
        why: 'Se Player 2 vince al 3° tentativo, tentativi vale 2.'
      },
      {
        q: 'Con segreto "rgvb" e tentativo "grbv", quante corrispondenze stampa mastermind.c?',
        opts: ['4', '2', '0'],
        answer: 2,
        why: 'L’esercizio conta solo le corrispondenze nella stessa posizione: nessuna coincide.'
      }
    ]);
  }

  function init() {
    initCharArray();
    initMastermind();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
