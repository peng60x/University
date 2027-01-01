/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.6 Esercizi sulle strutture di selezione
 */
(function () {
  'use strict';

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

    // Es. 1: Multipli
    var e1a = document.getElementById('e1-a');
    var e1b = document.getElementById('e1-b');
    var e1out = document.getElementById('e1-out');
    function r1() {
      var a = parseInt(e1a.value, 10) || 0;
      var b = parseInt(e1b.value, 10) || 0;
      var ab = b !== 0 && (b === -1 || a % b === 0);
      var ba = a !== 0 && (a === -1 || b % a === 0);
      if (a === 0 && b === 0) {
        e1out.className = 'sim-out is-warn';
        e1out.textContent = 'Entrambi nulli: test del resto non applicabile';
      } else if (ab && ba) {
        e1out.className = 'sim-out is-ok';
        e1out.textContent = 'Sono multipli l\'uno dell\'altro';
      } else if (ab) {
        e1out.className = 'sim-out is-ok';
        e1out.textContent = a + ' e\' multiplo di ' + b;
      } else if (ba) {
        e1out.className = 'sim-out is-ok';
        e1out.textContent = b + ' e\' multiplo di ' + a;
      } else {
        e1out.className = 'sim-out';
        e1out.textContent = 'Nessuno e\' multiplo dell\'altro';
      }
    }
    e1a.addEventListener('input', r1);
    e1b.addEventListener('input', r1);
    document.querySelectorAll('[data-e1]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e1').split(',');
        e1a.value = p[0]; e1b.value = p[1]; r1();
      });
    });
    r1();

    // Es. 2: Caratteri consecutivi
    var e2a = document.getElementById('e2-a');
    var e2b = document.getElementById('e2-b');
    var e2out = document.getElementById('e2-out');
    function r2() {
      var ca = (e2a.value || 'a').charAt(0);
      var cb = (e2b.value || 'b').charAt(0);
      var na = ca.charCodeAt(0);
      var nb = cb.charCodeAt(0);
      var diff = na - nb;
      var ok = diff === 1 || diff === -1;
      e2out.className = ok ? 'sim-out is-ok' : 'sim-out';
      e2out.textContent =
        '\'' + ca + '\' (' + na + ') − \'' + cb + '\' (' + nb + ') = ' + diff + '\n' +
        (ok ? 'I caratteri sono consecutivi' : 'I caratteri non sono consecutivi');
    }
    e2a.addEventListener('input', r2);
    e2b.addEventListener('input', r2);
    document.querySelectorAll('[data-e2]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e2').split(',');
        e2a.value = p[0]; e2b.value = p[1]; r2();
      });
    });
    r2();

    // Es. 3: Triangolo + live SVG
    var e3a = document.getElementById('e3-a');
    var e3b = document.getElementById('e3-b');
    var e3c = document.getElementById('e3-c');
    var e3svg = document.getElementById('e3-svg-wrap');
    var e3out = document.getElementById('e3-out');
    function r3() {
      var a = parseFloat(e3a.value) || 0;
      var b = parseFloat(e3b.value) || 0;
      var c = parseFloat(e3c.value) || 0;
      var valid = a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
      if (!valid) {
        e3out.className = 'sim-out is-risk';
        e3out.textContent = 'Triangolo non valido';
        e3svg.innerHTML = '<span style="font-family:var(--font-mono);font-size:0.82rem;color:var(--risk);">Disuguaglianza triangolare non soddisfatta</span>';
        return;
      }
      var kind = (a === b && b === c) ? 'Triangolo equilatero'
        : (a === b || a === c || b === c) ? 'Triangolo isoscele'
        : 'Triangolo scaleno';
      e3out.className = 'sim-out is-ok';
      e3out.textContent = kind;

      // Disegno geometrico con legge dei coseni (base = lato a)
      var cosB = (a * a + c * c - b * b) / (2 * a * c);
      cosB = Math.max(-1, Math.min(1, cosB));
      var sinB = Math.sqrt(Math.max(0, 1 - cosB * cosB));
      var x0 = 0, y0 = 0;
      var x1 = a, y1 = 0;
      var x2 = c * cosB, y2 = -c * sinB;
      var minX = Math.min(x0, x1, x2), maxX = Math.max(x0, x1, x2);
      var minY = Math.min(y0, y1, y2), maxY = Math.max(y0, y1, y2);
      var w = Math.max(0.001, maxX - minX);
      var h = Math.max(0.001, maxY - minY);
      var scale = Math.min(180 / w, 90 / h);
      var ox = 120 - ((minX + maxX) / 2) * scale;
      var oy = 66 - ((minY + maxY) / 2) * scale;
      function px(x) { return (ox + x * scale).toFixed(1); }
      function py(y) { return (oy + y * scale).toFixed(1); }
      e3svg.innerHTML =
        '<svg class="diagram" viewBox="0 0 240 130" aria-label="Anteprima geometrica del triangolo">' +
          '<polygon points="' + px(x0) + ',' + py(y0) + ' ' + px(x1) + ',' + py(y1) + ' ' + px(x2) + ',' + py(y2) + '" ' +
            'fill="var(--ok-dim)" stroke="var(--ok)" stroke-width="2" stroke-linejoin="round"/>' +
        '</svg>';
    }
    [e3a, e3b, e3c].forEach(function (el) { el.addEventListener('input', r3); });
    document.querySelectorAll('[data-e3]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e3').split(',');
        e3a.value = p[0]; e3b.value = p[1]; e3c.value = p[2]; r3();
      });
    });
    r3();

    // Es. 4: Valore assoluto
    var e4n = document.getElementById('e4-n');
    var e4out = document.getElementById('e4-out');
    function r4() {
      var n = parseInt(e4n.value, 10);
      if (isNaN(n)) n = 0;
      if (n < -2147483647 || n > 2147483647) {
        e4out.className = 'sim-out is-risk';
        e4out.textContent = 'Valore fuori intervallo int (32 bit: -2147483647 .. 2147483647)';
        return;
      }
      e4out.className = 'sim-out is-ok';
      e4out.textContent = 'Valore assoluto: ' + Math.abs(n) + (n < 0 ? ' (ramo if eseguito)' : ' (ramo if saltato)');
    }
    e4n.addEventListener('input', r4);
    document.querySelectorAll('[data-e4]').forEach(function (btn) {
      btn.addEventListener('click', function () { e4n.value = btn.getAttribute('data-e4'); r4(); });
    });
    r4();

    // Es. 5: Anno bisestile
    var e5y = document.getElementById('e5-y');
    var e5badges = document.getElementById('e5-badges');
    var e5out = document.getElementById('e5-out');
    function r5() {
      var y = parseInt(e5y.value, 10);
      if (isNaN(y) || y <= 0) {
        e5badges.innerHTML = '';
        e5out.className = 'sim-out is-risk';
        e5out.textContent = 'Anno non valido (inserisci un intero positivo)';
        return;
      }
      var d4 = y % 4 === 0;
      var d100 = y % 100 === 0;
      var d400 = y % 400 === 0;
      var leap = (d4 && !d100) || d400;
      e5badges.innerHTML =
        '<span class="div-badge ' + (d4 ? 'is-yes' : 'is-no') + '">% 4 == 0: ' + (d4 ? 'Sì' : 'No') + '</span>' +
        '<span class="div-badge ' + (d100 ? 'is-yes' : 'is-no') + '">% 100 == 0: ' + (d100 ? 'Sì' : 'No') + '</span>' +
        '<span class="div-badge ' + (d400 ? 'is-yes' : 'is-no') + '">% 400 == 0: ' + (d400 ? 'Sì' : 'No') + '</span>';
      e5out.className = leap ? 'sim-out is-ok' : 'sim-out';
      e5out.textContent = 'Output: ' + (leap ? '1 (bisestile)' : '0 (non bisestile)');
    }
    e5y.addEventListener('input', r5);
    document.querySelectorAll('[data-e5]').forEach(function (btn) {
      btn.addEventListener('click', function () { e5y.value = btn.getAttribute('data-e5'); r5(); });
    });
    r5();

    // Es. 6: Promosso / bocciato (confronto ipotesi media vs entrambe >= 18)
    var e6p1 = document.getElementById('e6-p1');
    var e6p2 = document.getElementById('e6-p2');
    var e6out = document.getElementById('e6-out');
    function r6() {
      var p1 = parseFloat(e6p1.value);
      var p2 = parseFloat(e6p2.value);
      if (isNaN(p1) || isNaN(p2) || p1 < 0 || p1 > 30 || p2 < 0 || p2 > 30) {
        e6out.className = 'sim-out is-risk';
        e6out.textContent = 'Punteggi non validi (attesi in [0, 30])';
        return;
      }
      var m = (p1 + p2) / 2;
      var okMean = m >= 18;
      var okBoth = p1 >= 18 && p2 >= 18;
      e6out.className = okMean ? 'sim-out is-ok' : 'sim-out is-warn';
      e6out.textContent =
        'Media: ' + m.toFixed(2) + ' → ' + (okMean ? 'Promosso' : 'Bocciato') + ' (ipotesi media ≥ 18)\n' +
        'Entrambe ≥ 18: ' + (okBoth ? 'Promosso' : 'Bocciato');
    }
    e6p1.addEventListener('input', r6);
    e6p2.addEventListener('input', r6);
    document.querySelectorAll('[data-e6]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e6').split(',');
        e6p1.value = p[0]; e6p2.value = p[1]; r6();
      });
    });
    r6();

    // Es. 7: Maggiore di due
    var e7a = document.getElementById('e7-a');
    var e7b = document.getElementById('e7-b');
    var e7out = document.getElementById('e7-out');
    function r7() {
      var a = parseInt(e7a.value, 10) || 0;
      var b = parseInt(e7b.value, 10) || 0;
      e7out.textContent = a > b ? 'Maggiore: ' + a
        : b > a ? 'Maggiore: ' + b
        : 'I numeri sono uguali: ' + a;
    }
    e7a.addEventListener('input', r7);
    e7b.addEventListener('input', r7);
    document.querySelectorAll('[data-e7]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e7').split(',');
        e7a.value = p[0]; e7b.value = p[1]; r7();
      });
    });
    r7();

    // Es. 8: Segno
    var e8n = document.getElementById('e8-n');
    var e8out = document.getElementById('e8-out');
    function r8() {
      var n = parseInt(e8n.value, 10) || 0;
      e8out.className = n > 0 ? 'sim-out is-ok' : n < 0 ? 'sim-out is-risk' : 'sim-out';
      e8out.textContent = n > 0 ? 'positivo' : n < 0 ? 'negativo' : 'nullo';
    }
    e8n.addEventListener('input', r8);
    document.querySelectorAll('[data-e8]').forEach(function (btn) {
      btn.addEventListener('click', function () { e8n.value = btn.getAttribute('data-e8'); r8(); });
    });
    r8();

    // Es. 9: Equazione ax + b = 0
    var e9a = document.getElementById('e9-a');
    var e9b = document.getElementById('e9-b');
    var e9out = document.getElementById('e9-out');
    function r9() {
      var a = parseFloat(e9a.value) || 0;
      var b = parseFloat(e9b.value) || 0;
      if (a !== 0) {
        var x = -b / a;
        if (Object.is(x, -0)) x = 0;
        e9out.className = 'sim-out is-ok';
        e9out.textContent = 'Soluzione: x = ' + Number(x.toPrecision(10));
      } else if (b === 0) {
        e9out.className = 'sim-out is-warn';
        e9out.textContent = 'Equazione indeterminata (0 = 0)';
      } else {
        e9out.className = 'sim-out is-risk';
        e9out.textContent = 'Equazione impossibile (' + b + ' = 0)';
      }
    }
    e9a.addEventListener('input', r9);
    e9b.addEventListener('input', r9);
    document.querySelectorAll('[data-e9]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-e9').split(',');
        e9a.value = p[0]; e9b.value = p[1]; r9();
      });
    });
    r9();

    // Es. 10: Voto
    var e10v = document.getElementById('e10-v');
    var e10out = document.getElementById('e10-out');
    function r10() {
      var v = parseInt(e10v.value, 10);
      if (isNaN(v)) v = 0;
      if (v < 0 || v > 30) {
        e10out.className = 'sim-out is-risk';
        e10out.textContent = 'Voto non valido';
      } else if (v < 10) {
        e10out.className = 'sim-out is-warn';
        e10out.textContent = 'grav. insuff.';
      } else if (v <= 17) {
        e10out.className = 'sim-out is-warn';
        e10out.textContent = 'insuff.';
      } else if (v <= 24) {
        e10out.className = 'sim-out is-ok';
        e10out.textContent = 'suff.';
      } else {
        e10out.className = 'sim-out is-ok';
        e10out.textContent = 'ottimo';
      }
    }
    e10v.addEventListener('input', r10);
    document.querySelectorAll('[data-e10]').forEach(function (btn) {
      btn.addEventListener('click', function () { e10v.value = btn.getAttribute('data-e10'); r10(); });
    });
    r10();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Nell\'esercizio 1 (multipli), perché si controlla b == -1 prima di a % b == 0?',
        opts: [
          'Perché -1 è sempre dispari.',
          'Per evitare il caso INT_MIN % -1, che può causare comportamento indefinito sugli interi con segno.',
          'Perché % non accetta numeri negativi.'
        ],
        answer: 1,
        why: 'Ogni intero è divisibile per -1: controllarlo prima evita di eseguire INT_MIN % -1.'
      },
      {
        q: 'Nell\'esercizio 3 (triangolo), perché il controllo equilatero precede quello isoscele?',
        opts: [
          'Perché in un triangolo equilatero (tutti uguali) è vera anche la condizione di due lati uguali.',
          'Solo per ordine alfabetico.',
          'Perché else if valuta dal basso verso l\'alto.'
        ],
        answer: 0,
        why: 'Se isoscele fosse controllato per primo, 3, 3, 3 verrebbe classificato erroneamente come isoscele.'
      },
      {
        q: 'Secondo la regola del calendario gregoriano, cosa deve stampare il programma dell\'esercizio 5 per l\'anno 1900?',
        opts: ['1 (bisestile)', '0 (non bisestile)', 'Anno non valido'],
        answer: 1,
        why: '1900 è divisibile per 100 ma non per 400, quindi non è bisestile (output: 0).'
      },
      {
        q: 'Nell\'equazione ax + b = 0 (esercizio 9), quando il sistema stampa "Equazione indeterminata"?',
        opts: ['Quando a != 0 e b == 0.', 'Quando a == 0 e b != 0.', 'Quando a == 0 e b == 0.'],
        answer: 2,
        why: 'Con a == 0 e b == 0 si ottiene 0x + 0 = 0, soddisfatta da qualunque valore reale di x.'
      },
      {
        q: 'Nell\'esercizio 2 (caratteri consecutivi), perché si effettua il cast (int)(unsigned char)a?',
        opts: [
          'Per trasformare il carattere in minuscolo.',
          'Per interpretare il codice come valore in 0–255 evitando differenze dovute alla signedness del tipo char.',
          'Per stampare il carattere in formato esadecimale.'
        ],
        answer: 1,
        why: 'Su implementazioni con char con segno, i byte >= 128 possono essere negativi; unsigned char rende uniforme la differenza.'
      },
      {
        q: 'Con voto = 17 nell\'esercizio 10, quale messaggio viene stampato?',
        opts: ['grav. insuff.', 'insuff.', 'suff.'],
        answer: 1,
        why: 'La fascia 10–17 corrisponde a "insuff."; da 18 a 24 è "suff.".'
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
