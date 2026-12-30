/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.5 Valore assoluto, massimo e media
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;

  function initExercises() {
    var tabsWrap = document.getElementById('ex-tabs');
    var panels = document.querySelectorAll('#ex-panels .ex-panel');
    if (tabsWrap && UI) {
      UI.tabs(tabsWrap, '.ex-tab', function (btn) {
        var id = btn.getAttribute('data-ex');
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-ex-panel') !== id;
        });
      }, { activeClass: 'is-active', attr: 'aria-selected' });
    }

    // Es. 1: Maggiore tra valori assoluti (BigInt per INT_MIN esatto)
    var e1a = document.getElementById('e1-a');
    var e1b = document.getElementById('e1-b');
    var e1out = document.getElementById('e1-out');
    function absBig(n) { return n < BigInt(0) ? -n : n; }
    function r1() {
      var a = BigInt(parseInt(e1a.value, 10) || 0);
      var b = BigInt(parseInt(e1b.value, 10) || 0);
      var aa = absBig(a);
      var ab = absBig(b);
      var mx = aa > ab ? aa : ab;
      var note = (a === BigInt(-2147483648) || b === BigInt(-2147483648))
        ? '\n(Gestito senza overflow con (unsigned int)(-(n + 1)) + 1u)'
        : '';
      e1out.textContent =
        'Valore assoluto del primo: ' + aa.toString() + '\n' +
        'Valore assoluto del secondo: ' + ab.toString() + '\n' +
        'Maggiore tra i valori assoluti: ' + mx.toString() + note;
    }
    e1a.addEventListener('input', r1);
    e1b.addEventListener('input', r1);
    document.querySelectorAll('[data-e1]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-e1').split(',');
        e1a.value = p[0]; e1b.value = p[1]; r1();
      });
    });
    r1();

    // Es. 2: Massimo di tre float
    var e2a = document.getElementById('e2-a');
    var e2b = document.getElementById('e2-b');
    var e2c = document.getElementById('e2-c');
    var e2out = document.getElementById('e2-out');
    function r2() {
      var a = parseFloat(e2a.value);
      var b = parseFloat(e2b.value);
      var c = parseFloat(e2c.value);
      if (!isFinite(a) || !isFinite(b) || !isFinite(c)) {
        e2out.className = 'sim-out is-risk';
        e2out.textContent = 'Inserire soltanto numeri finiti (isfinite).';
        return;
      }
      var mab = a > b ? a : b;
      var res = mab > c ? mab : c;
      e2out.className = 'sim-out is-ok';
      e2out.textContent =
        '1) massimoAB = massimo(' + a + ', ' + b + ') = ' + mab + '\n' +
        '2) risultato = massimo(' + mab + ', ' + c + ') = ' + res + '\n' +
        'Massimo: ' + Number(res.toPrecision(9));
    }
    [e2a, e2b, e2c].forEach(function (el) { el.addEventListener('input', r2); });
    document.querySelectorAll('[data-e2]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-e2').split(',');
        e2a.value = p[0]; e2b.value = p[1]; e2c.value = p[2]; r2();
      });
    });
    r2();

    // Es. 3: Media di due coppie di interi
    var e3a1 = document.getElementById('e3-a1');
    var e3b1 = document.getElementById('e3-b1');
    var e3a2 = document.getElementById('e3-a2');
    var e3b2 = document.getElementById('e3-b2');
    var e3out = document.getElementById('e3-out');
    function r3() {
      var a1 = Number(e3a1.value) || 0;
      var b1 = Number(e3b1.value) || 0;
      var a2 = Number(e3a2.value) || 0;
      var b2 = Number(e3b2.value) || 0;
      var m1 = (a1 + b1) / 2.0;
      var m2 = (a2 + b2) / 2.0;
      var ov = Math.abs(a1 + b1) > 2147483647 || Math.abs(a2 + b2) > 2147483647;
      e3out.textContent =
        'Media della prima coppia: ' + m1.toFixed(2) + '\n' +
        'Media della seconda coppia: ' + m2.toFixed(2) +
        (ov ? '\n(La somma int32 andrebbe in overflow: il cast a double lo evita!)' : '');
    }
    [e3a1, e3b1, e3a2, e3b2].forEach(function (el) { el.addEventListener('input', r3); });
    document.querySelectorAll('[data-e3]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-e3').split(',');
        e3a1.value = p[0]; e3b1.value = p[1]; e3a2.value = p[2]; e3b2.value = p[3]; r3();
      });
    });
    r3();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Perché (unsigned int)(-n) NON risolve il problema di INT_MIN su int a 32 bit?',
        opts: [
          'Perché l\'overflow con segno di -n può verificarsi già prima della conversione a unsigned int.',
          'Perché unsigned int non accetta valori positivi.',
          'Perché -n è sempre 0.'
        ],
        answer: 0,
        why: 'La forma sicura è (unsigned int)(-(n + 1)) + 1u.'
      },
      {
        q: 'Con a = -12 e b = 5, quale risultato deve restituire l\'esercizio 1?',
        opts: ['5', '12', '-12'],
        answer: 1,
        why: '|-12| = 12 e |5| = 5: il maggiore tra i valori assoluti è 12.'
      },
      {
        q: 'Come si stampa correttamente un unsigned int con printf?',
        opts: ['%d', '%u', '%f'],
        answer: 1,
        why: '%u è lo specificatore dedicato a unsigned int.'
      },
      {
        q: 'Qual è lo svantaggio di return (a + b) / 2.0f; rispetto a return (float)(((double)a + (double)b) / 2.0); ?',
        opts: [
          'Esegue una divisione intera.',
          'Non evita l\'eventuale overflow dell\'addizione intera a + b (es. INT_MAX + INT_MAX).',
          'Non compila in C17.'
        ],
        answer: 1,
        why: 'Convertire entrambi gli operandi in double prima della somma evita l\'overflow intermedio.'
      },
      {
        q: 'Quante chiamate alla funzione massimo(a, b) servono per trovare il massimo di tre float?',
        opts: ['1', '2 (massimo(massimo(a, b), c))', '3'],
        answer: 1,
        why: 'La prima confronta a e b; la seconda confronta il risultato con c.'
      },
      {
        q: 'A cosa serve isfinite() nell\'esercizio 2?',
        opts: [
          'A convertire float in int.',
          'A verificare che i numeri acquisiti non siano infinito o NaN.',
          'A limitare l\'input a numeri positivi.'
        ],
        answer: 1,
        why: 'Dichiarata in <math.h>, esclude valori floating-point speciali prima del confronto.'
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
