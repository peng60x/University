/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.4 Input, output e programmazione sequenziale
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Fig. 2 — Esploratore precisione printf */
  function initFormatExplorer() {
    var inp = document.getElementById('fmt-num');
    var cards = document.getElementById('fmt-cards');
    var note = document.getElementById('fmt-mem-note');
    if (!inp || !cards || !note) return;

    function formatG(val, sig) {
      if (!isFinite(val)) return String(val);
      if (val === 0) return '0';
      return Number(val.toPrecision(sig)).toString();
    }

    function render() {
      var v = parseFloat(inp.value);
      if (isNaN(v)) v = 3.14159265;
      var items = [
        { spec: 'printf("%f", numero);', val: v.toFixed(6), desc: 'Predefinito: 6 cifre decimali' },
        { spec: 'printf("%.2f", numero);', val: v.toFixed(2), desc: 'Arrotonda a 2 cifre decimali' },
        { spec: 'printf("%.4f", numero);', val: v.toFixed(4), desc: 'Arrotonda a 4 cifre decimali' },
        { spec: 'printf("%g", numero);', val: formatG(v, 6), desc: 'Formato compatto (6 cifre sign.)' }
      ];
      cards.innerHTML = items.map(function (it) {
        return (
          '<div class="fmt-card">' +
            '<span class="fmt-spec">' + esc(it.spec) + '</span>' +
            '<span class="fmt-val">' + esc(it.val) + '</span>' +
            '<small>' + esc(it.desc) + '</small>' +
          '</div>'
        );
      }).join('');
      note.innerHTML = 'Valore effettivo in memoria: <code>' + esc(String(v)) + '</code> (nessuna delle chiamate sopra modifica la variabile <code>numero</code>).';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-fn]').forEach(function (b) {
      b.addEventListener('click', function () {
        inp.value = b.getAttribute('data-fn');
        render();
      });
    });
    render();
  }

  /* Fig. 4 — Simulatore buffer stdin (%c vs " %c") */
  function initBufferSim() {
    var btnBug = document.getElementById('buf-mode-bug');
    var btnFix = document.getElementById('buf-mode-fix');
    var cells = document.getElementById('buf-cells');
    var out = document.getElementById('buf-result');
    if (!btnBug || !btnFix || !cells || !out) return;

    function render(useSpace) {
      btnBug.classList.toggle('is-playing', !useSpace);
      btnBug.setAttribute('aria-pressed', String(!useSpace));
      btnFix.classList.toggle('is-playing', useSpace);
      btnFix.setAttribute('aria-pressed', String(useSpace));

      if (!useSpace) {
        cells.innerHTML =
          '<div class="buf-cell is-first"><span>\'A\'</span><small>1° scanf</small></div>' +
          '<div class="buf-cell is-second-bug"><span>\'\\n\'</span><small>2° scanf (BUG!)</small></div>' +
          '<div class="buf-cell is-skip"><span>\'B\'</span><small>rimane in coda</small></div>' +
          '<div class="buf-cell is-skip"><span>\'\\n\'</span><small>rimane in coda</small></div>';
        out.className = 'sim-out is-risk';
        out.textContent =
          'scanf(" %c", &a);  → a = \'A\'\n' +
          'scanf("%c", &b);   → b = \'\\n\' (cattura l\'Invio residuo, NON \'B\'!)';
      } else {
        cells.innerHTML =
          '<div class="buf-cell is-first"><span>\'A\'</span><small>1° scanf</small></div>' +
          '<div class="buf-cell is-skip"><span>\'\\n\'</span><small>ignorato da spazio</small></div>' +
          '<div class="buf-cell is-second-ok"><span>\'B\'</span><small>2° scanf (OK)</small></div>' +
          '<div class="buf-cell is-skip"><span>\'\\n\'</span><small>rimane in coda</small></div>';
        out.className = 'sim-out is-ok';
        out.textContent =
          'scanf(" %c", &a);  → a = \'A\'\n' +
          'scanf(" %c", &b);  → salta \'\\n\' e legge b = \'B\'';
      }
    }

    btnBug.addEventListener('click', function () { render(false); });
    btnFix.addEventListener('click', function () { render(true); });
    render(false);
  }

  /* Fig. 6 — Tab e 9 simulatori interattivi */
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

    // Es. 1: Area del cerchio
    var e1r = document.getElementById('e1-r');
    var e1out = document.getElementById('e1-out');
    function r1() {
      var r = parseFloat(e1r.value);
      if (isNaN(r)) r = 0;
      if (r < 0) {
        e1out.className = 'sim-out is-warn';
        e1out.textContent = 'Si assume un raggio non negativo (r >= 0).';
        return;
      }
      e1out.className = 'sim-out is-ok';
      e1out.textContent = 'area = 3.14 * ' + r + ' * ' + r + '\nArea: ' + (3.14 * r * r).toFixed(2);
    }
    e1r.addEventListener('input', r1);
    r1();

    // Es. 2: Celsius -> Fahrenheit
    var e2c = document.getElementById('e2-c');
    var e2out = document.getElementById('e2-out');
    function r2() {
      var c = parseFloat(e2c.value);
      if (isNaN(c)) c = 0;
      var f = c * 1.8 + 32;
      e2out.textContent = 'fahrenheit = ' + c + ' * 1.8 + 32\nGradi Fahrenheit: ' + f.toFixed(2);
    }
    e2c.addEventListener('input', r2);
    document.querySelectorAll('[data-e2]').forEach(function (b) {
      b.addEventListener('click', function () { e2c.value = b.getAttribute('data-e2'); r2(); });
    });
    r2();

    // Es. 3: Normalizzare minuti e secondi
    var e3m = document.getElementById('e3-m');
    var e3s = document.getElementById('e3-s');
    var e3out = document.getElementById('e3-out');
    function r3() {
      var m = parseInt(e3m.value, 10);
      var s = parseInt(e3s.value, 10);
      if (isNaN(m) || m < 0) m = 0;
      if (isNaN(s) || s < 0) s = 0;
      var carry = Math.trunc(s / 60);
      var rem = s % 60;
      e3out.textContent =
        'riporto = ' + s + ' / 60 = ' + carry + '\n' +
        'Durata: ' + (m + carry) + ' minuti e ' + rem + ' secondi';
    }
    e3m.addEventListener('input', r3);
    e3s.addEventListener('input', r3);
    document.querySelectorAll('[data-e3]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-e3').split(',');
        e3m.value = p[0]; e3s.value = p[1]; r3();
      });
    });
    r3();

    // Es. 4: Somma di due durate
    var e4m1 = document.getElementById('e4-m1');
    var e4s1 = document.getElementById('e4-s1');
    var e4m2 = document.getElementById('e4-m2');
    var e4s2 = document.getElementById('e4-s2');
    var e4out = document.getElementById('e4-out');
    function r4() {
      var m1 = Math.max(0, parseInt(e4m1.value, 10) || 0);
      var s1 = Math.max(0, parseInt(e4s1.value, 10) || 0);
      var m2 = Math.max(0, parseInt(e4m2.value, 10) || 0);
      var s2 = Math.max(0, parseInt(e4s2.value, 10) || 0);
      var mTot = m1 + m2;
      var sTot = s1 + s2;
      var carry = Math.trunc(sTot / 60);
      e4out.textContent =
        'minuti = ' + m1 + ' + ' + m2 + ' = ' + mTot + '\n' +
        'secondi = ' + s1 + ' + ' + s2 + ' = ' + sTot + ' (+' + carry + ' min, ' + (sTot % 60) + ' sec)\n' +
        'Durata totale: ' + (mTot + carry) + ' min e ' + (sTot % 60) + ' sec';
    }
    [e4m1, e4s1, e4m2, e4s2].forEach(function (el) { el.addEventListener('input', r4); });
    r4();

    // Es. 5: Media aritmetica di due interi
    var e5a = document.getElementById('e5-a');
    var e5b = document.getElementById('e5-b');
    var e5out = document.getElementById('e5-out');
    function r5() {
      var a = parseInt(e5a.value, 10);
      var b = parseInt(e5b.value, 10);
      if (isNaN(a)) a = 0;
      if (isNaN(b)) b = 0;
      var wrong = Math.trunc((a + b) / 2);
      var right = (a + b) / 2.0;
      e5out.textContent =
        '((double)' + a + ' + ' + b + ') / 2.0 → Media: ' + right.toFixed(2) + '\n' +
        'Se avessi scritto (' + a + ' + ' + b + ') / 2 → ' + wrong +
        (wrong !== right ? ' (troncato: errato!)' : ' (qui coincide, ma sbaglia con somma dispari)');
    }
    e5a.addEventListener('input', r5);
    e5b.addEventListener('input', r5);
    r5();

    // Es. 6: Parte intera e parte decimale
    var e6n = document.getElementById('e6-n');
    var e6out = document.getElementById('e6-out');
    function r6() {
      var n = parseFloat(e6n.value);
      if (isNaN(n)) n = 0;
      var pi = Math.trunc(n);
      var pd = n - pi;
      var pdStr = pd === 0 ? '0' : Number(pd.toPrecision(10)).toString();
      e6out.textContent = pi + '\n' + pdStr;
    }
    e6n.addEventListener('input', r6);
    document.querySelectorAll('[data-e6]').forEach(function (b) {
      b.addEventListener('click', function () { e6n.value = b.getAttribute('data-e6'); r6(); });
    });
    r6();

    // Es. 7: Minuscolo -> maiuscolo
    var e7ch = document.getElementById('e7-ch');
    var e7out = document.getElementById('e7-out');
    function r7() {
      var raw = (e7ch.value || 'g').charAt(0);
      if (raw < 'a' || raw > 'z') {
        e7out.className = 'sim-out is-warn';
        e7out.textContent = 'Inserisci una lettera minuscola ASCII (a–z).\nCodice inserito: ' + raw.charCodeAt(0);
        return;
      }
      var code = raw.charCodeAt(0);
      var upCode = code - 97 + 65;
      e7out.className = 'sim-out is-ok';
      e7out.textContent =
        code + ' - 97 + 65 = ' + upCode + '\nLettera maiuscola: ' + String.fromCharCode(upCode);
    }
    e7ch.addEventListener('input', r7);
    document.querySelectorAll('[data-e7]').forEach(function (b) {
      b.addEventListener('click', function () { e7ch.value = b.getAttribute('data-e7'); r7(); });
    });
    r7();

    // Es. 8: Due caratteri
    var e8c1 = document.getElementById('e8-c1');
    var e8c2 = document.getElementById('e8-c2');
    var e8out = document.getElementById('e8-out');
    function r8() {
      var c1 = (e8c1.value || 'A').charAt(0);
      var c2 = (e8c2.value || 'B').charAt(0);
      e8out.textContent = 'Primo carattere: ' + c1 + '\nSecondo carattere: ' + c2;
    }
    e8c1.addEventListener('input', r8);
    e8c2.addEventListener('input', r8);
    r8();

    // Es. 9: Portafoglio
    var e9Ids = [
      { el: document.getElementById('e9-50'), val: 50, lbl: '50 €' },
      { el: document.getElementById('e9-20'), val: 20, lbl: '20 €' },
      { el: document.getElementById('e9-10'), val: 10, lbl: '10 €' },
      { el: document.getElementById('e9-5'), val: 5, lbl: '5 €' }
    ];
    var e9bars = document.getElementById('e9-bars');
    var e9out = document.getElementById('e9-out');
    function r9() {
      var total = 0;
      var count = 0;
      var rows = e9Ids.map(function (it) {
        var q = Math.max(0, parseInt(it.el.value, 10) || 0);
        var sub = q * it.val;
        total += sub;
        count += q;
        return { lbl: it.lbl, q: q, sub: sub };
      });
      var denom = total > 0 ? total : 1;
      e9bars.innerHTML = rows.map(function (rw) {
        var pct = Math.round((rw.sub / denom) * 100);
        return (
          '<div class="wallet-row">' +
            '<span>' + rw.lbl + ' × ' + rw.q + '</span>' +
            '<div class="wallet-track"><div class="wallet-fill" style="width:' + pct + '%;"></div></div>' +
            '<span style="text-align:right;">' + rw.sub + ' €</span>' +
          '</div>'
        );
      }).join('');
      e9out.textContent = 'Totale: ' + total + ' euro  (' + count + ' banconote)';
    }
    e9Ids.forEach(function (it) { it.el.addEventListener('input', r9); });
    r9();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale specificatore va usato con scanf per leggere una variabile di tipo double?',
        opts: ['%f', '%lf', '%d'],
        answer: 1,
        why: 'scanf riceve un indirizzo e richiede %lf per distinguere un puntatore a double da un puntatore a float (%f). Per printf si usa normalmente %f.'
      },
      {
        q: 'Perché in scanf("%d", &numero); è necessario il simbolo &?',
        opts: [
          'Per stampare il valore in esadecimale.',
          'Per passare l\'indirizzo di memoria della variabile in cui memorizzare il valore letto.',
          'Per arrotondare l\'input a intero.'
        ],
        answer: 1,
        why: 'scanf deve sapere dove scrivere il dato letto in memoria; printf invece legge direttamente il valore.'
      },
      {
        q: 'Che cosa fa lo spazio prima di %c in scanf(" %c", &b);?',
        opts: [
          'Stampa uno spazio sul terminale.',
          'Consuma eventuali spazi bianchi o a capo residui (es. \'\\n\') prima di leggere il prossimo carattere.',
          'Converte automaticamente il carattere in maiuscolo.'
        ],
        answer: 1,
        why: 'Senza lo spazio, %c leggerebbe il carattere \'\\n\' rimasto nel buffer dopo la pressione di Invio.'
      },
      {
        q: 'Con double x = 3.14159265; cosa succede dopo printf("%.2f", x);?',
        opts: [
          'x viene modificata e diventa 3.14 in memoria.',
          'Viene visualizzato 3.14, ma il valore di x in memoria rimane invariato.',
          'Si verifica un errore di compilazione.'
        ],
        answer: 1,
        why: '%.2f formatta soltanto la rappresentazione stampata, arrotondandola a due cifre decimali.'
      },
      {
        q: 'Nell\'esercizio 3 (normalizzare minuti e secondi), perché è importante eseguire prima minuti = minuti + secondi / 60; e poi secondi = secondi % 60;?',
        opts: [
          'Solo per stile di scrittura.',
          'Perché calcolando prima il resto si sovrascriverebbe secondi perdendo l\'informazione per il riporto.',
          'Perché % ha precedenza più bassa di =.'
        ],
        answer: 1,
        why: 'Se secondi = 80 diventa subito 20, poi 20 / 60 darebbe 0 invece di 1 minuto aggiuntivo.'
      },
      {
        q: 'Quale affermazione distingue un errore logico da un errore sintattico?',
        opts: [
          'Un errore logico blocca il compilatore; uno sintattico si vede solo a esecuzione.',
          'Un errore sintattico viola la grammatica del C e blocca la compilazione; uno logico compila ma produce risultati errati (es. a * b al posto di a + b).',
          'Non c\'è differenza: entrambi sono avvisi innocui.'
        ],
        answer: 1,
        why: 'Un programma che compila non è necessariamente corretto: va sempre verificato con casi di test noti.'
      }
    ]);
  }

  function init() {
    initFormatExplorer();
    initBufferSim();
    initExercises();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
