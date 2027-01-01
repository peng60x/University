/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 02.2 Conversioni di tipo e parità
 */
(function () {
  'use strict';

  function truncZero(x) {
    return x < 0 ? Math.ceil(x) : Math.floor(x);
  }

  function fmtG(val) {
    var clean = Math.abs(val) < 1e-9 ? 0 : val;
    return Number(clean.toPrecision(6)).toString();
  }

  /* ================= FIG. 1: RETTA TRONCAMENTO ================= */
  function initTrunc() {
    var svg = document.getElementById('trunc-svg');
    var range = document.getElementById('trunc-range');
    var valEl = document.getElementById('trunc-val');
    var exprEl = document.getElementById('trunc-expr');
    var noteEl = document.getElementById('trunc-note');
    if (!svg || !range || !valEl || !exprEl || !noteEl) return;

    function xPos(v) {
      return 50 + ((v + 5) / 10) * 720;
    }

    function render() {
      var n = parseFloat(range.value);
      var i = truncZero(n);
      var xn = xPos(n);
      var xi = xPos(i);
      var x0 = xPos(0);

      valEl.textContent = n.toFixed(2);
      exprEl.textContent = '(int)(' + n.toFixed(2) + ') = ' + i;
      noteEl.textContent = n === i
        ? 'Il numero è già intero: nessun troncamento necessario.'
        : 'Elimina la parte frazionaria (' + (n - i).toFixed(2) + ') muovendosi verso 0, non arrotondando all\'intero più vicino.';

      var out = '<line x1="36" y1="68" x2="784" y2="68" stroke="var(--border-bright)" stroke-width="1.8"/>';
      for (var t = -5; t <= 5; t++) {
        var xt = xPos(t);
        out += '<line x1="' + xt + '" y1="60" x2="' + xt + '" y2="76" stroke="' + (t === 0 ? 'var(--text)' : 'var(--border-bright)') + '" stroke-width="' + (t === 0 ? 2.4 : 1.3) + '"/>';
        out += '<text class="mono-t" x="' + xt + '" y="96" text-anchor="middle" font-size="11" font-weight="' + (t === 0 ? '700' : '500') + '" fill="' + (t === 0 ? 'var(--text)' : 'var(--text-dim)') + '">' + t + '</text>';
      }

      if (Math.abs(xn - xi) > 3) {
        out += '<line x1="' + xn.toFixed(1) + '" y1="42" x2="' + xi.toFixed(1) + '" y2="42" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#ah-accent)"/>';
      }
      out += '<circle cx="' + xn.toFixed(1) + '" cy="68" r="7" fill="var(--warn-dim)" stroke="var(--warn)" stroke-width="2.2"/>';
      out += '<text class="mono-t warn-t" x="' + xn.toFixed(1) + '" y="32" text-anchor="middle" font-size="10.5" font-weight="700">n = ' + n.toFixed(2) + '</text>';

      out += '<circle cx="' + xi.toFixed(1) + '" cy="68" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>';
      out += '<text class="mono-t accent-t" x="' + xi.toFixed(1) + '" y="113" text-anchor="middle" font-size="10.5" font-weight="700">(int)n = ' + i + '</text>';

      out += '<text class="mono-t muted-t" x="' + x0 + '" y="14" text-anchor="middle" font-size="9.5">origine (0)</text>';
      svg.innerHTML = out;
    }

    range.addEventListener('input', render);
    document.querySelectorAll('button[data-tr]').forEach(function (b) {
      b.addEventListener('click', function () {
        range.value = b.getAttribute('data-tr');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: parteintdec.c ================= */
  function initPartIntDec() {
    var input = document.getElementById('pd-in');
    var origEl = document.getElementById('pd-orig');
    var fixEl = document.getElementById('pd-fix');
    if (!input || !origEl || !fixEl) return;

    function render() {
      var n = parseFloat(input.value);
      if (!Number.isFinite(n)) {
        origEl.textContent = 'Inserisci un numero reale finito.';
        fixEl.textContent = '—';
        return;
      }
      var nf = Math.fround(n);
      var i = truncZero(nf);
      var d = Math.fround(nf - i);
      origEl.textContent = nf.toFixed(6) + ' = ' + i + ' + ' + d.toFixed(6);
      fixEl.textContent = i + '\n' + fmtG(d);
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-pd]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-pd');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: DIVISIONE E RESTO ================= */
  function initDivMod() {
    var aIn = document.getElementById('dv-a');
    var bIn = document.getElementById('dv-b');
    var qEl = document.getElementById('dv-q');
    var rEl = document.getElementById('dv-r');
    var eqEl = document.getElementById('dv-eq');
    var noteEl = document.getElementById('dv-note');
    if (!aIn || !bIn || !qEl || !rEl || !eqEl || !noteEl) return;

    function render() {
      var a = parseInt(aIn.value, 10);
      var b = parseInt(bIn.value, 10);
      if (isNaN(a)) a = 0;
      if (isNaN(b) || b === 0) {
        qEl.textContent = 'non valido';
        rEl.textContent = 'non valido';
        eqEl.textContent = 'Divisione per 0 non valida in C';
        noteEl.textContent = 'Inserisci un divisore intero diverso da 0.';
        return;
      }
      var q = truncZero(a / b);
      var r = a - q * b;
      qEl.textContent = String(q);
      rEl.textContent = String(r);
      eqEl.textContent = a + ' = (' + q + ') * (' + b + ')' + (r < 0 ? ' - ' + Math.abs(r) : ' + ' + r);
      noteEl.textContent = r < 0
        ? 'Il resto è negativo perché in C la divisione intera tronca verso zero.'
        : 'Operandi interi: quoziente e resto sono interi.';
    }

    aIn.addEventListener('input', render);
    bIn.addEventListener('input', render);
    document.querySelectorAll('button[data-dv]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-dv').split(',');
        aIn.value = parts[0];
        bIn.value = parts[1];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 4: pari.c ================= */
  function initParity() {
    var input = document.getElementById('pa-in');
    var modEl = document.getElementById('pa-mod');
    var origEl = document.getElementById('pa-orig');
    var fixEl = document.getElementById('pa-fix');
    if (!input || !modEl || !origEl || !fixEl) return;

    function render() {
      var n = parseInt(input.value, 10);
      if (isNaN(n)) n = 0;
      var rem = n % 2;
      if (Object.is(rem, -0)) rem = 0;
      modEl.textContent = String(rem);
      origEl.textContent = rem === 0 ? '1' : '0';
      fixEl.textContent = rem === 0 ? '0' : '1';
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-pa]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-pa');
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
        q: 'Qual è il risultato di (int)(-4.99) in C?',
        opts: ['-4', '-5', '4'],
        answer: 0,
        why: 'Il cast a int effettua troncamento verso zero, non arrotondamento.'
      },
      {
        q: 'Dopo aver eseguito i = (int)n; con float n = 4.14f, quanto vale n?',
        opts: ['4', '0.14', '4.14 (rimane float invariata)'],
        answer: 2,
        why: 'Il cast non modifica la variabile originale n.'
      },
      {
        q: 'Perché il file originale parteintdec.c non coincide pienamente con la consegna della slide?',
        opts: [
          'Perché non usa scanf.',
          'Perché stampa "4.140000 = 4 + 0.140000" su una riga invece di due righe separate.',
          'Perché sottrae in ordine invertito.'
        ],
        answer: 1,
        why: 'Con printf("%d\\n", i) e printf("%g\\n", d) si ottiene l\'output su due righe compatte.'
      },
      {
        q: 'Con l\'algoritmo d = n - (int)n e input n = -4.14, quanto vale d?',
        opts: ['-0.14', '0.14', '0'],
        answer: 0,
        why: '-4.14 - (-4) = -0.14 (troncamento verso zero).'
      },
      {
        q: 'Quanto valgono in C le espressioni 17 / 5 e 17 % 5?',
        opts: ['3.4 e 2', '2 e 3', '3 e 2'],
        answer: 2,
        why: 'Con due operandi interi / dà il quoziente intero (3) e % il resto (2).'
      },
      {
        q: 'Quanto vale -9 % 2 in C?',
        opts: ['1', '-1', '0'],
        answer: 1,
        why: 'Poiché -9 = (-4) * 2 - 1, il resto è -1.'
      },
      {
        q: 'Cosa restituisce l\'espressione !5 in C?',
        opts: ['0', '-5', '1'],
        answer: 0,
        why: '5 è diverso da zero (vero), quindi la sua negazione logica è 0 (falso).'
      },
      {
        q: 'Quale espressione restituisce 0 per ogni intero pari e 1 per ogni intero dispari (inclusi i negativi)?',
        opts: ['!(num % 2)', 'num % 2', '!!(num % 2)'],
        answer: 2,
        why: '!(num % 2) è invertita (1 per pari) e num % 2 può restituire -1 per i negativi dispari; !!(num % 2) equivale a (num % 2 != 0).'
      }
    ]);
  }

  function init() {
    initTrunc();
    initPartIntDec();
    initDivMod();
    initParity();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
