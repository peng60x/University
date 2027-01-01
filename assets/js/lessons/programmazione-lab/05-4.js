/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 05.4 MCD, mcm e coppie consecutive di quadrati
 */
(function () {
  'use strict';

  var INT32_MAX = 2147483647;

  /* ================= FIG. 1: MCD E mcm ================= */
  function initGcdLcm() {
    var inA = document.getElementById('gc-a');
    var inB = document.getElementById('gc-b');
    var mcdEl = document.getElementById('gc-mcd');
    var stepsEl = document.getElementById('gc-steps');
    var mcmEl = document.getElementById('gc-mcm');
    var exprEl = document.getElementById('gc-expr');
    var ovfCard = document.getElementById('gc-ovf-card');
    var ovfEl = document.getElementById('gc-ovf');
    var ovfSub = document.getElementById('gc-ovf-sub');
    var tbody = document.getElementById('gc-tbody');
    var note = document.getElementById('gc-note');
    if (!inA || !inB || !mcdEl || !stepsEl || !mcmEl || !exprEl || !ovfCard || !ovfEl || !ovfSub || !tbody || !note) return;

    function euclid(x, y) {
      while (y !== 0) { var t = x % y; x = y; y = t; }
      return x;
    }

    function render() {
      var a = Number(inA.value), b = Number(inB.value);
      if (inA.value.trim() === '' || inB.value.trim() === '' || !isFinite(a) || !isFinite(b) || Math.floor(a) !== a || Math.floor(b) !== b || a <= 0 || b <= 0) {
        mcdEl.textContent = '—';
        mcmEl.textContent = '—';
        tbody.innerHTML = '<tr><td colspan="4" style="color: var(--risk);">Inserisci due interi strettamente positivi (a &gt; 0, b &gt; 0).</td></tr>';
        return;
      }

      var start = Math.min(a, b);
      var g = euclid(a, b);
      var totalSteps = start - g + 1;
      var lcm = (a / g) * b;
      var rawProd = a * b;
      var ovf = rawProd > INT32_MAX;

      mcdEl.textContent = String(g);
      stepsEl.textContent = totalSteps + (totalSteps === 1 ? ' candidato testato (da ' : ' candidati testati (da ') + start + ')';
      mcmEl.textContent = String(lcm);
      exprEl.textContent = '(' + a + ' / ' + g + ') × ' + b + ' = ' + lcm;

      ovfCard.className = ovf ? 'out-card is-warn' : 'out-card is-ok';
      ovfEl.className = ovf ? 'out-big warn-t' : 'out-big ok-t';
      ovfEl.textContent = ovf ? 'Overflow int! (' + rawProd + ')' : 'Sicuro (' + rawProd + ')';
      ovfSub.textContent = ovf ? '> INT_MAX (2147483647)' : '≤ INT_MAX (2147483647)';

      var rows = [];
      if (totalSteps <= 16) {
        for (var c = start; c >= g; c--) {
          var ra = a % c, rb = b % c;
          var hit = ra === 0 && rb === 0;
          rows.push(
            '<tr><td class="num">' + c + '</td><td class="num">' + ra + '</td><td class="num">' + rb +
            '</td><td>' + (hit ? '<span class="chip ok">MCD trovato!</span>' : 'continua') + '</td></tr>'
          );
        }
      } else {
        rows.push('<tr><td class="num">' + start + '</td><td class="num">' + (a % start) + '</td><td class="num">' + (b % start) + '</td><td>avvio ricerca...</td></tr>');
        rows.push('<tr><td colspan="4" style="color: var(--text-dim);">… ' + (totalSteps - 2) + ' candidati intermedi omessi …</td></tr>');
        rows.push('<tr><td class="num">' + g + '</td><td class="num">0</td><td class="num">0</td><td><span class="chip ok">MCD trovato!</span></td></tr>');
      }
      tbody.innerHTML = rows.join('');

      note.textContent = ovf
        ? 'Attenzione! a * b (' + rawProd + ') va in overflow su int 32 bit: dividere prima (a / mcd) in long long dà esattamente ' + lcm + '.'
        : (g === 1
          ? a + ' e ' + b + ' sono coprimi (MCD = 1), quindi mcm = a · b = ' + lcm + '.'
          : 'Partendo da min(' + a + ', ' + b + ') = ' + start + ', il primo divisore comune è ' + g + '.');
    }

    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-gc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-gc').split(',');
        inA.value = p[0];
        inB.value = p[1];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: COPPIE CONSECUTIVE DI QUADRATI ================= */
  function initCq() {
    var input = document.getElementById('cq-in');
    var badge = document.getElementById('cq-badge');
    var strip = document.getElementById('cq-strip');
    var tbody = document.getElementById('cq-tbody');
    var note = document.getElementById('cq-note');
    if (!input || !badge || !strip || !tbody || !note) return;

    function render() {
      var raw = input.value.trim();
      var tokens = raw ? raw.split(/[\s,;]+/).filter(Boolean) : [];
      var vals = [];
      var pills = [];
      var stopped = false;
      var invalidTok = null;
      var escHtml = function (s) {
        return (window.LezioniUI && window.LezioniUI.esc)
          ? window.LezioniUI.esc(s)
          : String(s).replace(/[&<>"']/g, function (c) {
              return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
            });
      };

      for (var k = 0; k < tokens.length; k++) {
        var tk = tokens[k];
        var isInt = /^[+-]?\d+$/.test(tk);
        var v = isInt ? Number(tk) : NaN;
        if (!isInt || !isFinite(v) || !Number.isSafeInteger(v)) {
          invalidTok = tk;
          pills.push('<div class="mem-cell" style="border-color: var(--risk); color: var(--risk);">' + escHtml(tk) + '?</div>');
          break;
        }
        if (stopped) {
          pills.push('<div class="mem-cell is-after">' + v + '</div>');
        } else if (v === 99) {
          stopped = true;
          pills.push('<div class="mem-cell is-stop">99</div>');
        } else {
          vals.push(v);
          pills.push('<div class="mem-cell">' + v + '</div>');
        }
      }
      strip.innerHTML = pills.join('');

      var rows = [];
      var tot = 0;
      for (var i = 0; i + 1 < vals.length; i++) {
        var p = vals[i], s = vals[i + 1];
        var p2 = p * p === s;
        var s2 = s * s === p;
        var isCq = p2 || s2;
        if (isCq) tot++;
        var reason = p2 && s2
          ? p + '² = ' + s + ' e ' + s + '² = ' + p + ' (contata 1 volta!)'
          : (p2 ? p + '² = ' + s : (s2 ? s + '² = ' + p : '—'));
        rows.push(
          '<tr><td class="num">' + (i + 1) + '</td><td class="num">' + p + '</td><td class="num">' + s +
          '</td><td>' + (isCq ? '<span class="chip ok">Sì</span>' : '<span class="chip">No</span>') +
          '</td><td>' + reason + '</td><td class="num">' + tot + '</td></tr>'
        );
      }

      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="6" style="color: var(--text-dim);">Meno di 2 dati prima di 99: nessuna coppia consecutiva da esaminare (tot = 0).</td></tr>';

      if (invalidTok !== null) {
        badge.className = 'chip risk';
        badge.textContent = 'Token non intero: ' + invalidTok;
      } else {
        badge.className = stopped ? 'chip ok' : 'chip warn';
        badge.textContent = stopped ? ('tot = ' + tot + ' CQ') : ('tot = ' + tot + ' (manca 99!)');
      }

      if (invalidTok !== null) {
        note.textContent = 'Token non intero "' + invalidTok + '": la sequenza si interrompe perché scanf("%d") fallirebbe.';
      } else if (!stopped) {
        note.textContent = 'Attenzione: la sentinella 99 non compare nella sequenza; nel programma C verrebbe segnalata sequenza incompleta.';
      } else if (vals.length < 2) {
        note.textContent = 'Sequenza con ' + vals.length + ' dato/i prima di 99: impossibile formare coppie consecutive → tot = 0.';
      } else {
        note.textContent = 'Esaminate ' + (vals.length - 1) + ' coppie consecutive sovrapposte (grazie a primo = secondo): trovate ' + tot + ' CQ.';
      }
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-cq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-cq');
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
        q: 'Da quale valore parte la ricerca decrescente del MCD in mcdmcm.c?',
        opts: ['max(a, b)', 'min(a, b)', 'a * b'],
        answer: 1,
        why: 'Nessun divisore comune positivo può superare il minore tra a e b.'
      },
      {
        q: 'Quale condizione è equivalente a !(a % mcd == 0 && b % mcd == 0)?',
        opts: [
          'a % mcd != 0 && b % mcd != 0',
          'a % mcd != 0 || b % mcd != 0',
          'a % mcd == 0 || b % mcd == 0'
        ],
        answer: 1,
        why: 'Per De Morgan, il ciclo deve continuare finché almeno uno dei due numeri non è divisibile per mcd.'
      },
      {
        q: 'Perché conviene scrivere (long long)(a / mcd) * b invece di a * b / mcd?',
        opts: [
          'Per evitare overflow del prodotto intermedio a * b in int (es. 50000 × 50000).',
          'Perché la divisione viene eseguita sempre dopo la moltiplicazione.',
          'Non c’è alcuna differenza.'
        ],
        answer: 0,
        why: 'mcd divide sempre esattamente a, quindi (a / mcd) è intero senza perdita e riduce il rischio di overflow.'
      },
      {
        q: 'Quale dei seguenti è un esempio di numeri coprimi?',
        opts: ['12 e 18', '8 e 15 (MCD = 1)', '5 e 20'],
        answer: 1,
        why: 'Due numeri positivi sono coprimi quando MCD(a, b) = 1; il loro mcm vale a · b.'
      },
      {
        q: 'Quando una coppia (a, b) è una coppia di quadrati (CQ)?',
        opts: ['Solo se a² == b', 'Se a² == b || b² == a', 'Se a + b è un quadrato'],
        answer: 1,
        why: 'La relazione vale in entrambe le direzioni e ammette anche negativi e zero (es. (-3, 9) e (0, 0)).'
      },
      {
        q: 'Quante CQ contiene la sequenza 2 4 16 0 3 9 99?',
        opts: ['2', '3: (2,4), (4,16), (3,9)', '4'],
        answer: 1,
        why: 'La coppia (4, 16) si sovrappone sul 4 alla coppia (2, 4); 99 è la sentinella.'
      },
      {
        q: 'Quale istruzione in coppie.c.c permette di controllare anche le coppie sovrapposte?',
        opts: ['tot = 0;', 'primo = secondo;', 'secondo = 99;'],
        answer: 1,
        why: 'Così il secondo elemento della coppia corrente diventa il primo della coppia successiva.'
      },
      {
        q: 'Perché il file originale coppie.c.c non compila in C11 con -Werror?',
        opts: [
          'Perché usa ^ 2 invece della moltiplicazione.',
          'Perché chiama system("PAUSE") senza includere <stdlib.h> (e non è comunque portabile).',
          'Perché 99 non è un intero valido.'
        ],
        answer: 1,
        why: 'Rimuovendo system("PAUSE") e aggiungendo controlli su scanf e long long sui quadrati il programma è portabile.'
      }
    ]);
  }

  function init() {
    initGcdLcm();
    initCq();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
