/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.5 Introduzione ai cicli
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var INT32_MAX = 2147483647;

  /* ================= FIG. 1: OFF-BY-ONE STEPPER ================= */
  function initOffByOne() {
    var initGroup = document.getElementById('lp-init-btns');
    var condGroup = document.getElementById('lp-cond-btns');
    var inN = document.getElementById('lp-n');
    var headEl = document.getElementById('lp-head');
    var badgeEl = document.getElementById('lp-badge');
    var pillsEl = document.getElementById('lp-pills');
    var noteEl = document.getElementById('lp-note');
    if (!initGroup || !condGroup || !inN || !headEl || !badgeEl || !pillsEl || !noteEl) return;

    var start = 1;
    var cond = 'le';

    function render() {
      var n = Math.max(1, Math.min(10, parseInt(inN.value, 10) || 5));
      inN.value = String(n);
      var op = cond === 'lt' ? '<' : '<=';
      headEl.textContent = 'for (int i = ' + start + '; i ' + op + ' ' + n + '; i++)';

      var vals = [];
      var i = start;
      while (cond === 'lt' ? i < n : i <= n) {
        vals.push(i);
        i++;
      }

      var count = vals.length;
      if (count === n) {
        badgeEl.className = 'chip ok';
        badgeEl.textContent = count + ' iterazioni (= n)';
      } else {
        badgeEl.className = 'chip risk';
        badgeEl.textContent = count + ' iterazioni (' + (count > n ? 'n+1' : 'n−1') + '!)';
      }

      pillsEl.innerHTML = vals.map(function (v) {
        return '<span class="iter-pill">i=' + v + '</span>';
      }).join('') + '<span class="iter-pill is-stop">stop: i=' + i + '</span>';

      if (count === n) {
        noteEl.textContent = 'Combinazione corretta: il corpo viene eseguito esattamente ' + n + ' volte, poi il ciclo termina con i = ' + i + '.';
      } else if (count > n) {
        noteEl.textContent = 'Errore off-by-one (+1): partendo da 0 con <= n si ottengono ' + count + ' iterazioni invece di ' + n + '.';
      } else {
        noteEl.textContent = 'Errore off-by-one (−1): partendo da 1 con < n si ottengono solo ' + count + ' iterazioni invece di ' + n + '.';
      }
    }

    UI.tabs(initGroup, 'button[data-init]', function (btn) {
      start = parseInt(btn.getAttribute('data-init'), 10);
      render();
    });
    UI.tabs(condGroup, 'button[data-cond]', function (btn) {
      cond = btn.getAttribute('data-cond');
      render();
    });
    inN.addEventListener('input', render);
    render();
  }

  /* ================= FIG. 2: TABELLINA ================= */
  function initTable() {
    var inN = document.getElementById('tb-n');
    var badge = document.getElementById('tb-badge');
    var out = document.getElementById('tb-out');
    var note = document.getElementById('tb-note');
    if (!inN || !badge || !out || !note) return;

    function render() {
      var n = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(n) || Math.floor(n) !== n) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        out.textContent = 'Errore di lettura.';
        note.textContent = 'La consegna richiede un intero n > 1.';
        return;
      }
      if (n <= 1) {
        badge.className = 'chip risk';
        badge.textContent = 'n <= 1 (rifiutato)';
        out.textContent = 'Errore: n deve essere maggiore di 1';
        note.textContent = 'La guardia preliminare rifiuta n <= 1 prima di entrare nel ciclo for.';
        return;
      }
      if (n > Math.floor(INT32_MAX / 10)) {
        badge.className = 'chip risk';
        badge.textContent = 'Overflow int!';
        out.textContent = 'Errore: prodotto non rappresentabile in int';
        note.textContent = 'n > INT_MAX / 10 (214748364): n * 10 supererebbe INT_MAX su int a 32 bit.';
        return;
      }
      badge.className = 'chip ok';
      badge.textContent = 'Valido: stampa 10 righe';
      var lines = [];
      for (var i = 1; i <= 10; i++) {
        lines.push(n + ' x ' + i + ' = ' + (n * i));
      }
      out.textContent = lines.join('\n');
      note.textContent = 'Al termine della decima iterazione i diventa 11, la condizione i <= 10 è falsa e il ciclo termina.';
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-tb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-tb');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: ASTERISCHI ================= */
  function initStars() {
    var nlGroup = document.getElementById('st-nl-btns');
    var cmpGroup = document.getElementById('st-cmp-btns');
    var inN = document.getElementById('st-n');
    var badge = document.getElementById('st-badge');
    var out = document.getElementById('st-out');
    var note = document.getElementById('st-note');
    if (!nlGroup || !cmpGroup || !inN || !badge || !out || !note) return;

    var nlMode = 'inline';
    var cmpMode = 'lt';

    function render() {
      var n = parseInt(inN.value, 10);
      if (isNaN(n)) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        out.textContent = '';
        return;
      }
      if (n <= 0) {
        badge.className = 'chip risk';
        badge.textContent = 'n <= 0 (rifiutato)';
        out.textContent = 'Errore: n deve essere positivo';
        note.textContent = 'La consegna richiede n > 0: 0 e valori negativi vengono bloccati prima del ciclo.';
        return;
      }
      var clamped = Math.min(n, 25);
      var capNote = n > 25 ? ' (anteprima limitata a 25)' : '';
      var count = cmpMode === 'lt' ? clamped : clamped + 1;
      var isOk = nlMode === 'inline' && cmpMode === 'lt';

      var arr = [];
      for (var i = 0; i < count; i++) arr.push('*');
      out.textContent = nlMode === 'inline' ? arr.join('') : arr.join('\n');

      badge.className = isOk ? 'chip ok' : 'chip risk';
      badge.textContent = count + ' asterischi su ' + (nlMode === 'inline' ? '1 riga' : count + ' righe') + capNote;

      if (isOk) {
        note.textContent = 'Corretto: ' + count + " '*' stampati sulla stessa linea e un solo \\n dopo il ciclo.";
      } else if (nlMode === 'multi' && cmpMode === 'le') {
        note.textContent = 'Doppio errore: *\\n va a capo a ogni giro e i <= n stampa un asterisco di troppo!';
      } else if (nlMode === 'multi') {
        note.textContent = 'Bug: printf("*\\n") nel corpo manda a capo dopo ogni singolo asterisco.';
      } else {
        note.textContent = 'Bug off-by-one: i = 0 con i <= n stampa ' + count + ' asterischi invece di ' + clamped + '.';
      }
    }

    UI.tabs(nlGroup, 'button[data-nl]', function (btn) {
      nlMode = btn.getAttribute('data-nl');
      render();
    });
    UI.tabs(cmpGroup, 'button[data-cmp]', function (btn) {
      cmpMode = btn.getAttribute('data-cmp');
      render();
    });
    inN.addEventListener('input', render);
    render();
  }

  /* ================= FIG. 4: ACCUMULATORE (10 NUMERI) ================= */
  function initAccumulator() {
    var btnReset = document.getElementById('acc-reset');
    var btnStep = document.getElementById('acc-step');
    var btnAll = document.getElementById('acc-all');
    var badge = document.getElementById('acc-step-badge');
    var svg = document.getElementById('acc-svg');
    var numEl = document.getElementById('acc-num');
    var sumEl = document.getElementById('acc-sum');
    var avgCard = document.getElementById('acc-avg-card');
    var avgEl = document.getElementById('acc-avg');
    var noteEl = document.getElementById('acc-note');
    if (!btnReset || !btnStep || !btnAll || !badge || !svg || !numEl || !sumEl || !avgCard || !avgEl || !noteEl) return;

    var seq = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    var step = 10;

    function fmtNum(v) {
      return Number.isInteger(v) ? String(v) : v.toFixed(1);
    }

    function drawChart(done) {
      var W = 760, H = 170, padL = 42, padR = 16, padT = 20, padB = 30;
      var pw = W - padL - padR, ph = H - padT - padB;

      var running = [];
      var s = 0;
      for (var k = 0; k < seq.length; k++) {
        s += seq[k];
        running.push(s);
      }

      var minV = Math.min(0, Math.min.apply(null, running));
      var maxV = Math.max(0, Math.max.apply(null, running));
      if (minV === maxV) { maxV += 5; minV -= 1; }
      var pad = (maxV - minV) * 0.14;
      minV -= pad;
      maxV += pad;

      function sy(v) { return padT + (maxV - v) / (maxV - minV) * ph; }
      var y0 = sy(0);
      var slot = pw / 10;
      var bw = slot * 0.62;

      var parts = [];
      parts.push('<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y0.toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1"/>');
      parts.push('<text class="mono-t dim-t" x="' + (padL - 6) + '" y="' + (y0 + 3).toFixed(1) + '" text-anchor="end" font-size="9">0</text>');

      for (var i = 0; i < 10; i++) {
        var bx = padL + i * slot + (slot - bw) / 2;
        var val = running[i];
        var active = i < done;
        var topY = Math.min(y0, sy(val));
        var h = Math.max(2, Math.abs(sy(val) - y0));

        if (active) {
          var isLast = i === done - 1;
          var fill = isLast ? 'var(--accent)' : (val >= 0 ? 'var(--ok-dim)' : 'var(--risk-dim)');
          var stroke = isLast ? 'var(--accent)' : (val >= 0 ? 'var(--ok)' : 'var(--risk)');
          parts.push('<rect x="' + bx.toFixed(1) + '" y="' + topY.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>');
          var lblY = val >= 0 ? topY - 4 : topY + h + 11;
          parts.push('<text class="mono-t" x="' + (bx + bw / 2).toFixed(1) + '" y="' + lblY.toFixed(1) + '" text-anchor="middle" font-size="8.5" font-weight="600">' + fmtNum(val) + '</text>');
        } else {
          parts.push('<rect x="' + bx.toFixed(1) + '" y="' + (y0 - 4).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="8" rx="2" fill="var(--surface-2)" stroke="var(--border)" stroke-dasharray="2 2"/>');
        }
        parts.push('<text class="mono-t dim-t" x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="9">i=' + i + '</text>');
      }
      svg.innerHTML = parts.join('');
    }

    function render() {
      var sum = 0;
      for (var i = 0; i < step; i++) sum += seq[i];

      badge.className = step === 10 ? 'chip ok' : 'chip';
      badge.textContent = 'i = ' + step + ' / 10';
      numEl.textContent = step === 0 ? '—' : fmtNum(seq[step - 1]);
      sumEl.textContent = fmtNum(sum);

      if (step === 10) {
        var avg = sum / 10;
        avgCard.className = 'out-card is-ok';
        avgEl.className = 'out-big ok-t';
        avgEl.textContent = avg.toFixed(6);
        noteEl.textContent = 'Ciclo completato: dopo 10 iterazioni somma vale ' + fmtNum(sum) + ' e media = ' + fmtNum(sum) + ' / 10.0 = ' + avg.toFixed(6) + '.';
      } else {
        avgCard.className = 'out-card';
        avgEl.className = 'out-big dim-t';
        avgEl.textContent = '(dopo il ciclo)';
        noteEl.textContent = step === 0
          ? 'Prima del ciclo somma è inizializzata a 0.0. Premi "Passo successivo" per acquisire il primo dato.'
          : 'Iterazione ' + step + ': letto numero = ' + fmtNum(seq[step - 1]) + ', somma aggiornata a ' + fmtNum(sum) + '.';
      }

      drawChart(step);
    }

    btnReset.addEventListener('click', function () { step = 0; render(); });
    btnStep.addEventListener('click', function () { if (step < 10) step++; render(); });
    btnAll.addEventListener('click', function () { step = 10; render(); });
    document.querySelectorAll('button[data-seq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        seq = btn.getAttribute('data-seq').split(',').map(Number);
        step = 10;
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
        q: 'Quale ciclo garantisce che il corpo venga eseguito almeno una volta?',
        opts: ['while', 'for', 'do-while'],
        answer: 2,
        why: 'Nel do-while (che termina con ;) la condizione viene valutata solo dopo l’esecuzione del corpo.'
      },
      {
        q: 'Quante iterazioni esegue for (int i = 0; i <= n; i++) per n = 5?',
        opts: ['5', '6 (errore off-by-one)', '4'],
        answer: 1,
        why: 'i assume i valori 0, 1, 2, 3, 4, 5: sei iterazioni. Per eseguirne esattamente n si usa i < n.'
      },
      {
        q: 'Cosa succede in un ciclo while (i <= 5) se ci si dimentica di scrivere i++;?',
        opts: [
          'Il ciclo termina comunque dopo 5 giri.',
          'i resta fermo a 1 e il programma entra in un ciclo infinito.',
          'Errore di compilazione.'
        ],
        answer: 1,
        why: 'Senza aggiornamento dello stato verso la terminazione, la condizione resta sempre vera.'
      },
      {
        q: 'Nell’esercizio 9 (riga di n asterischi), dove deve trovarsi printf("\\n");?',
        opts: [
          'Dentro il ciclo insieme a printf("*");.',
          'Una sola volta dopo la chiusura del ciclo.',
          'Prima del ciclo.'
        ],
        answer: 1,
        why: 'Se fosse dentro il ciclo, ogni asterisco finirebbe su una riga separata.'
      },
      {
        q: 'Nell’esercizio 8 (tabellina), perché conviene controllare n > INT_MAX / 10 quando si usano int?',
        opts: [
          'Per evitare che n * 10 superi il massimo valore rappresentabile in int (overflow).',
          'Perché printf non stampa numeri superiori a 100.',
          'Per impedire numeri negativi.'
        ],
        answer: 0,
        why: 'In alternativa si potrebbe convertire un operando a long long e stampare con %lld.'
      },
      {
        q: 'Qual è la differenza tra contatore (i) e accumulatore (somma) nella media di 10 numeri?',
        opts: [
          'Nessuna: entrambi aumentano di 1.',
          'Il contatore cresce di 1 per contare le iterazioni; l’accumulatore aggiunge ogni dato letto per conservare la somma parziale.',
          'L’accumulatore va azzerato a ogni iterazione.'
        ],
        answer: 1,
        why: 'Senza accumulatore inizializzato a 0.0 prima del ciclo non si conserverebbe il totale progressivo.'
      },
      {
        q: 'Se somma fosse di tipo int e valesse 55, cosa produrrebbe double media = somma / 10;?',
        opts: ['5.5', '5.0 (divisione intera eseguita prima dell’assegnamento!)', '6.0'],
        answer: 1,
        why: 'Entrambi gli operandi sono int, quindi 55 / 10 tronca a 5 prima di convertirsi a double.'
      },
      {
        q: 'Quale specificatore di scanf si usa per acquisire un numero di tipo double?',
        opts: ['%d', '%f', '%lf'],
        answer: 2,
        why: 'In scanf, %f è per float* e %lf è per double*.'
      }
    ]);
  }

  function init() {
    initOffByOne();
    initTable();
    initStars();
    initAccumulator();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
