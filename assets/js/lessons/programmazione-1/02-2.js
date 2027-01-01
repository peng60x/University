/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.2 Primi programmi ed esercizi in C (1.4–1.8)
 */
(function () {
  'use strict';

  function fmtIt(num, digits) {
    return Number(num).toFixed(digits).replace('.', ',');
  }

  /* Fig. 2 — Divisione intera, cast e modulo negativo */
  function initCastExplorer() {
    var tabs = document.getElementById('cast-tabs');
    var stage = document.getElementById('cast-stage');
    if (!tabs || !stage) return;

    var mode = 'div';

    function render() {
      if (mode === 'div') {
        stage.innerHTML =
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Espressione C</th><th class="num">Risultato</th><th>Perché</th></tr></thead><tbody>' +
          '<tr><td><code>int a = 7 / 2;</code></td><td class="num"><strong>3</strong></td><td>Entrambi gli operandi sono interi: tronca verso zero.</td></tr>' +
          '<tr class="trace-row-active"><td><code>double b = 7 / 2;</code></td><td class="num"><strong style="color:var(--risk);">3.0</strong></td><td>Trappola! La divisione avviene tra interi <em>prima</em> dell\'assegnazione a <code>double</code>.</td></tr>' +
          '<tr><td><code>double c = 7.0 / 2;</code></td><td class="num"><strong style="color:var(--ok);">3.5</strong></td><td>Un operando in virgola mobile forza la divisione reale.</td></tr>' +
          '<tr><td><code>double d = (double)7 / 2;</code></td><td class="num"><strong style="color:var(--ok);">3.5</strong></td><td>Cast esplicito del numeratore prima della divisione.</td></tr></tbody></table></div>';
      } else if (mode === 'cast') {
        stage.innerHTML =
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Espressione</th><th class="num">Risultato</th><th>Nota</th></tr></thead><tbody>' +
          '<tr><td><code>(int)4.14</code></td><td class="num">4</td><td>Elimina la parte frazionaria.</td></tr>' +
          '<tr><td><code>(int)4.99</code></td><td class="num">4</td><td>Non arrotonda a 5: tronca verso zero!</td></tr>' +
          '<tr><td><code>(int)(-4.99)</code></td><td class="num">-4</td><td>Tronca verso zero (non è floor, che darebbe -5).</td></tr></tbody></table></div>';
      } else {
        stage.innerHTML =
          '<div class="ex-output-box" style="margin-bottom: var(--s-3);"><span>Identità C: <strong>a = (a / b) · b + (a % b)</strong></span><span>Con <code>-7 % 2</code>: quoziente <code>-3</code> → resto <strong style="color:var(--accent);">-1</strong></span></div>' +
          '<p style="font-size:0.9rem;color:var(--text-dim);">Verifica: <code>(-3) · 2 + (-1) = -7</code>. La divisione intera o il resto con divisore zero non sono operazioni valide.</p>';
      }
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-ct]');
      if (!btn) return;
      mode = btn.getAttribute('data-ct');
      tabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    render();
  }

  /* Es. 1.4 — Radianti */
  function initRad() {
    var inp = document.getElementById('rad-g');
    var out = document.getElementById('rad-out');
    if (!inp || !out) return;
    var PI = 3.141592653589793;
    function render() {
      var g = parseFloat(inp.value);
      if (isNaN(g)) g = 0;
      var rad = g * PI / 180;
      out.innerHTML = '<span>' + fmtIt(g, 2) + '° = <strong style="color:var(--ok);">' + fmtIt(rad, 6) + ' rad</strong></span>';
    }
    inp.addEventListener('input', render);
    document.querySelectorAll('[data-rg]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-rg'); render(); });
    });
    render();
  }

  /* Es. 1.5 — Velocità */
  function initSpeed() {
    var inp = document.getElementById('spd-k');
    var out = document.getElementById('spd-out');
    if (!inp || !out) return;
    function render() {
      var k = parseFloat(inp.value);
      if (isNaN(k)) k = 0;
      var ms = k / 3.6;
      var mph = k / 1.609344;
      out.innerHTML =
        '<span>m/s: <strong style="color:var(--ok);">' + fmtIt(ms, 2) + '</strong></span>' +
        '<span>mph: <strong style="color:var(--accent);">' + fmtIt(mph, 2) + '</strong></span>';
    }
    inp.addEventListener('input', render);
    document.querySelectorAll('[data-sk]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-sk'); render(); });
    });
    render();
  }

  /* Es. 1.6 — Distributore + monete */
  function initDist() {
    var inp = document.getElementById('d-eur');
    var out = document.getElementById('d-out');
    var coins = document.getElementById('d-coins');
    if (!inp || !out || !coins) return;

    function render() {
      var eur = parseFloat(inp.value);
      if (isNaN(eur) || eur <= 0) {
        out.innerHTML = '<span class="chip risk">Importo non valido (deve essere &gt; 0)</span>';
        coins.innerHTML = '';
        return;
      }
      var cent = Math.floor(eur * 100.0 + 0.5);
      if (cent <= 0 || cent > 2147483646) {
        out.innerHTML = '<span class="chip risk">Importo fuori intervallo valido (0,01–21474836,46 €)</span>';
        coins.innerHTML = '';
        return;
      }
      var nBott = Math.floor(cent / 40);
      var resto = cent % 40;
      var n20 = Math.floor(resto / 20);
      var rt = resto % 20;
      var n10 = Math.floor(rt / 10);
      rt = rt % 10;
      var n5 = Math.floor(rt / 5);
      var n1 = rt % 5;

      out.innerHTML =
        '<span>Bott.: <strong>' + nBott + '</strong></span>' +
        '<span>Resto: <strong>' + resto + ' c</strong></span>' +
        '<span>20c/10c/5c/1c: <strong style="color:var(--accent);">' + n20 + ', ' + n10 + ', ' + n5 + ', ' + n1 + '</strong></span>';

      var html = '';
      for (var i = 0; i < n20; i++) html += '<span class="note-coin">20c</span>';
      for (var j = 0; j < n10; j++) html += '<span class="note-coin">10c</span>';
      for (var k = 0; k < n5; k++) html += '<span class="note-coin">5c</span>';
      for (var m = 0; m < n1; m++) html += '<span class="note-coin">1c</span>';
      coins.innerHTML = html || '<span class="chip ok">Resto esatto: 0 monete</span>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-de]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-de'); render(); });
    });
    render();
  }

  /* Es. 1.7 — Parte intera e decimale */
  function initSplit() {
    var inp = document.getElementById('sp-n');
    var out = document.getElementById('sp-out');
    if (!inp || !out) return;
    function render() {
      var n = parseFloat(inp.value);
      if (isNaN(n)) n = 0;
      var intero = Math.trunc(n);
      var dec = Number((n - intero).toPrecision(10));
      out.innerHTML =
        '<span>intero = <strong>' + intero + '</strong></span>' +
        '<span>decimale = <strong style="color:var(--accent);">' + String(dec).replace('.', ',') + '</strong></span>';
    }
    inp.addEventListener('input', render);
    document.querySelectorAll('[data-sp]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-sp'); render(); });
    });
    render();
  }

  /* Es. 1.8 — Pari / dispari */
  function initEvenOdd() {
    var inp = document.getElementById('eo-n');
    var out = document.getElementById('eo-out');
    if (!inp || !out) return;
    function render() {
      var num = parseInt(inp.value, 10);
      if (isNaN(num)) num = 0;
      var rem = num % 2;
      var pari = rem === 0 ? 1 : 0;
      out.innerHTML =
        '<span>' + num + ' % 2 = <strong>' + rem + '</strong></span>' +
        '<span>!(num % 2) = <strong style="color:' + (pari ? 'var(--ok)' : 'var(--risk)') + ';">' + pari + '</strong> (' + (pari ? 'pari' : 'dispari') + ')</span>';
    }
    inp.addEventListener('input', render);
    document.querySelectorAll('[data-eo]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-eo'); render(); });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale specificatore di formato va usato in scanf per leggere una variabile di tipo double?',
        opts: ['%f', '%lf', '%d'],
        answer: 1,
        why: 'Per double si usa %lf in scanf (mentre normalmente %f in printf).'
      },
      {
        q: 'Quanto vale la variabile b dopo: double b = 7 / 2; ?',
        opts: ['3.5', '3.0', '4.0'],
        answer: 1,
        why: 'La divisione tra due interi 7 / 2 restituisce 3 prima dell\'assegnazione a double (quindi 3.0).'
      },
      {
        q: 'Che cosa produce (int)(-4.99) in C?',
        opts: ['-5', '-4', '4'],
        answer: 1,
        why: 'Il cast a intero in C tronca verso zero, eliminando la parte frazionaria.'
      },
      {
        q: 'Perché (int)cifra * 100 sbaglia su 1.57 euro?',
        opts: [
          'Perché tronca prima cifra a 1 e poi moltiplica per 100 ottenendo 100 anziché 157.',
          'Perché 100 è troppo grande per un int.',
          'Perché non usa #define.'
        ],
        answer: 0,
        why: 'Occorre moltiplicare prima per 100 e solo dopo convertire a intero: (int)(cifra * 100.0 + 0.5).'
      },
      {
        q: 'Cosa restituisce l\'espressione !(num % 2) quando num = -7?',
        opts: ['1', '0', '-1'],
        answer: 1,
        why: '-7 % 2 vale -1 (diverso da zero, quindi vero in C): applicando ! si ottiene 0 (dispari).'
      },
      {
        q: 'Quale comando compila radianti.c in standard C17 con i principali avvisi attivi?',
        opts: [
          'gcc -std=c17 -Wall -Wextra -pedantic radianti.c -o radianti',
          'gcc run radianti.c',
          'printf radianti.c'
        ],
        answer: 0,
        why: '-std=c17 seleziona lo standard C17; -Wall -Wextra -pedantic attivano avvisi preziosi per trovare errori.'
      }
    ]);
  }

  function init() {
    initCastExplorer();
    initRad();
    initSpeed();
    initDist();
    initSplit();
    initEvenOdd();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
