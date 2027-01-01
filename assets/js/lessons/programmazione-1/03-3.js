/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.3 Esercizi sugli array
 */
(function () {
  'use strict';

  function parseInts(raw) {
    return (raw || '').trim().split(/\s+/).filter(Boolean).map(function (t) {
      return parseInt(t, 10);
    }).filter(function (n) { return !isNaN(n); });
  }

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

    // Es. 1: Media di 15 interi
    var e1seq = document.getElementById('e1-seq');
    var e1out = document.getElementById('e1-out');
    function r1() {
      var arr = parseInts(e1seq.value).slice(0, 15);
      if (arr.length === 0) {
        e1out.className = 'sim-out is-warn';
        e1out.textContent = 'Inserisci almeno un numero intero.';
        return;
      }
      var sum = arr.reduce(function (a, b) { return a + b; }, 0);
      var intDiv = Math.trunc(sum / arr.length);
      var realDiv = sum / arr.length;
      e1out.className = arr.length === 15 ? 'sim-out is-ok' : 'sim-out is-warn';
      e1out.textContent =
        'Elementi letti: ' + arr.length + ' / 15 · somma = ' + sum + '\n' +
        '(double)somma / ' + arr.length + ' → Media: ' + realDiv.toFixed(2) + '\n' +
        'somma / ' + arr.length + ' (errato, intera) → ' + intDiv;
    }
    e1seq.addEventListener('input', r1);
    document.querySelectorAll('[data-e1]').forEach(function (b) {
      b.addEventListener('click', function () { e1seq.value = b.getAttribute('data-e1'); r1(); });
    });
    r1();

    // Es. 2: Scansione diretta, inversa, somma e conteggi
    var e2seq = document.getElementById('e2-seq');
    var e2out = document.getElementById('e2-out');
    function r2() {
      var arr = parseInts(e2seq.value).slice(0, 10);
      if (!arr.length) {
        e2out.className = 'sim-out is-warn';
        e2out.textContent = 'Inserisci fino a 10 interi.';
        return;
      }
      var sum = 0, pos = 0, neg = 0, zeri = 0;
      arr.forEach(function (v) {
        sum += v;
        if (v > 0) pos++;
        else if (v < 0) neg++;
        else zeri++;
      });
      var rev = arr.slice().reverse();
      e2out.className = 'sim-out is-ok';
      e2out.textContent =
        'Ordine di inserimento: ' + arr.join(' ') + '\n' +
        'Ordine inverso:        ' + rev.join(' ') + '\n' +
        'Somma: ' + sum + ' · Positivi: ' + pos + ' · Negativi: ' + neg + ' · Zeri: ' + zeri +
        '  (tot = ' + (pos + neg + zeri) + ')';
    }
    e2seq.addEventListener('input', r2);
    r2();

    // Es. 3: Somma con il precedente
    var e3seq = document.getElementById('e3-seq');
    var e3out = document.getElementById('e3-out');
    function r3() {
      var arr = parseInts(e3seq.value);
      if (arr.length < 2) {
        e3out.className = 'sim-out is-warn';
        e3out.textContent = 'Servono almeno 2 interi.';
        return;
      }
      var lines = [];
      for (var i = 1; i < arr.length; i++) {
        lines.push('v[' + i + '] + v[' + (i - 1) + '] = ' + arr[i] + ' + ' + arr[i - 1] + ' = ' + (arr[i] + arr[i - 1]));
      }
      e3out.className = 'sim-out is-ok';
      e3out.textContent = lines.join('\n');
    }
    e3seq.addEventListener('input', r3);
    document.querySelectorAll('[data-e3]').forEach(function (b) {
      b.addEventListener('click', function () { e3seq.value = b.getAttribute('data-e3'); r3(); });
    });
    r3();

    // Es. 4: Coppia con somma massima
    var e4seq = document.getElementById('e4-seq');
    var e4chips = document.getElementById('e4-chips');
    var e4out = document.getElementById('e4-out');
    function r4() {
      var arr = parseInts(e4seq.value);
      if (arr.length < 2) {
        e4chips.innerHTML = '';
        e4out.className = 'sim-out is-warn';
        e4out.textContent = 'Servono almeno 2 interi.';
        return;
      }
      var i1 = 0, i2 = 1, maxS = arr[0] + arr[1], pairs = 0;
      for (var i = 0; i < arr.length - 1; i++) {
        for (var j = i + 1; j < arr.length; j++) {
          pairs++;
          var s = arr[i] + arr[j];
          if (s > maxS) { maxS = s; i1 = i; i2 = j; }
        }
      }
      e4chips.innerHTML = arr.map(function (v, idx) {
        var cls = 'arr-tok';
        if (idx === i1 || idx === i2) cls += ' is-best';
        else if (v < 0) cls += ' is-neg';
        return '<span class="' + cls + '">[' + idx + ']:' + v + '</span>';
      }).join('');
      e4out.className = 'sim-out is-ok';
      e4out.textContent =
        'Coppie esaminate: ' + pairs + '\n' +
        'Coppia migliore: v[' + i1 + '] = ' + arr[i1] + ' e v[' + i2 + '] = ' + arr[i2] + '\n' +
        'Somma massima: ' + maxS;
    }
    e4seq.addEventListener('input', r4);
    document.querySelectorAll('[data-e4]').forEach(function (b) {
      b.addEventListener('click', function () { e4seq.value = b.getAttribute('data-e4'); r4(); });
    });
    r4();

    // Es. 5: Duplicazione vocali
    var e5txt = document.getElementById('e5-txt');
    var e5chips = document.getElementById('e5-chips');
    var e5out = document.getElementById('e5-out');
    function isVowel(c) {
      return 'aeiouAEIOU'.indexOf(c) !== -1;
    }
    function escHtml(c) {
      return window.LezioniCore && window.LezioniCore.escapeHtml
        ? window.LezioniCore.escapeHtml(c)
        : String(c).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function r5() {
      var s1 = (e5txt.value || '').slice(0, 10);
      var s2 = [];
      var vows = 0;
      var chipsHtml = '';
      for (var i = 0; i < s1.length; i++) {
        var ch = s1.charAt(i);
        var v = isVowel(ch);
        var safeCh = ch === ' ' ? '␣' : escHtml(ch);
        s2.push(ch);
        chipsHtml += '<span class="arr-tok' + (v ? ' is-vowel' : '') + '">' + safeCh + '</span>';
        if (v) {
          vows++;
          s2.push(ch);
          chipsHtml += '<span class="arr-tok is-vowel">' + safeCh + '</span>';
        }
      }
      e5chips.innerHTML = chipsHtml;
      e5out.className = 'sim-out is-ok';
      e5out.textContent =
        's1 (' + s1.length + ' car.) → ' + vows + ' vocali → j = ' + s2.length + ' / 20\n' +
        's2: ' + s2.join('');
    }
    e5txt.addEventListener('input', r5);
    document.querySelectorAll('[data-e5]').forEach(function (b) {
      b.addEventListener('click', function () { e5txt.value = b.getAttribute('data-e5'); r5(); });
    });
    r5();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Con somma = 16 e DIM = 15, cosa produce (double)(somma / DIM)?',
        opts: ['Circa 1.0667', '1.0 (la divisione intera è già avvenuta prima del cast)', '16.0'],
        answer: 1,
        why: 'Per ottenere la divisione reale occorre scrivere (double)somma / DIM.'
      },
      {
        q: 'Nella scansione inversa for (int i = DIM - 1; i >= 0; i--), perché i deve essere con segno?',
        opts: [
          'Perché un indice senza segno non può diventare -1 e la condizione i >= 0 resterebbe sempre vera.',
          'Solo per convenzione stilistica.',
          'Perché gli array contengono numeri negativi.'
        ],
        answer: 0,
        why: 'Con un tipo unsigned, decrementare 0 produce il valore massimo rappresentabile (wrap-around), causando un ciclo infinito.'
      },
      {
        q: 'Nell\'esercizio 3 (somme col precedente), perché il ciclo parte da i = 1 anziché da i = 0?',
        opts: [
          'Perché v[0] è sempre 0.',
          'Perché per i = 0 si accederebbe a v[-1], fuori dai limiti dell\'array.',
          'Perché si vogliono saltare gli indici pari.'
        ],
        answer: 1,
        why: 'L\'elemento v[0] non ha un elemento precedente nell\'array; con 10 elementi si producono 9 somme.'
      },
      {
        q: 'Quante coppie di posizioni distinte esistono in un array di 10 elementi (esercizio 4)?',
        opts: ['10', '45', '90'],
        answer: 1,
        why: 'Con 0 <= i < j < 10 il numero di coppie è 10 × 9 / 2 = 45.'
      },
      {
        q: 'Nell\'esercizio 4, perché non si deve inizializzare maxSomma = 0?',
        opts: [
          'Perché 0 non è un valore long long.',
          'Perché se tutti gli elementi fossero negativi, tutte le somme sarebbero < 0 e 0 sarebbe un falso massimo.',
          'Perché la coppia migliore contiene sempre 0.'
        ],
        answer: 1,
        why: 'Inizializzando maxSomma = (long long)v[0] + v[1] si garantisce un confronto con una coppia reale.'
      },
      {
        q: 'Nell\'esercizio 5 (s1 di 10 caratteri, s2 di 20), quanti caratteri di s2 vanno stampati alla fine?',
        opts: ['Sempre tutti e 20.', 'Soltanto i primi j caratteri effettivamente scritti (da 0 a j - 1).', 'Sempre 10.'],
        answer: 1,
        why: 'Le celle da j a 19 non sono state inizializzate; con abcedabced, j vale 14.'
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
