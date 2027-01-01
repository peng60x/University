/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 01.7 Algoritmi ed esercizi avanzati
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function clampInt(val, min, max, fb) {
    var n = parseInt(val, 10);
    if (isNaN(n)) return fb;
    return Math.min(max, Math.max(min, n));
  }

  function parseNums(str) {
    // Separator: whitespace, semicolon, or comma (use dot "." for decimals, e.g. 8.5)
    return String(str || '')
      .split(/[\s,;]+/)
      .map(function (s) { return parseFloat(s); })
      .filter(function (v) { return !isNaN(v); });
  }

  function fmtIt(num, digits) {
    return Number(num).toFixed(digits).replace('.', ',');
  }

  /* 2. Media di 15 numeri */
  function initMedia15() {
    var inp = document.getElementById('m15-seq');
    var out = document.getElementById('m15-out');
    var p1 = document.getElementById('m15-p1');
    var p2 = document.getElementById('m15-p2');
    if (!inp || !out) return;

    function render() {
      var arr = parseNums(inp.value);
      if (!arr.length) {
        out.innerHTML = '<span class="chip risk">Inserisci almeno un numero</span>';
        return;
      }
      var sum = arr.reduce(function (a, b) { return a + b; }, 0);
      var realAvg = sum / arr.length;
      var intAvg = Math.trunc(sum / arr.length);
      var avgStr = Number.isInteger(realAvg) ? String(realAvg) : fmtIt(realAvg, 3);
      out.innerHTML =
        '<span>CONT = <strong>' + arr.length + '</strong></span>' +
        '<span>SOMMA = <strong>' + sum + '</strong></span>' +
        '<span>MEDIA reale = <strong style="color:var(--ok);">' + avgStr + '</strong></span>' +
        (realAvg !== intAvg ? '<span class="chip warn">divisione intera troncherebbe a ' + intAvg + '</span>' : '');
    }

    inp.addEventListener('input', render);
    if (p1) p1.addEventListener('click', function () { inp.value = '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15'; render(); });
    if (p2) p2.addEventListener('click', function () { inp.value = '1,2,3,4,5,6,7,8,9,10,11,12,13,14,17'; render(); });
    render();
  }

  /* 3. Massimo progressivo */
  function initMaxSeq() {
    var group = document.getElementById('mx-init-mode');
    var tbody = document.querySelector('#mx-table tbody');
    var out = document.getElementById('mx-out');
    if (!group || !tbody || !out) return;

    var seq = [-7, -2, -9, 4, 1];
    var initZero = false;

    function render() {
      var realMax = Math.max.apply(null, seq);
      var mx = initZero ? 0 : seq[0];
      var rows = '';

      if (initZero) {
        rows += '<tr><td class="num">0</td><td class="num">—</td><td class="num">0</td><td><span class="chip risk">MAX ← 0 (errato!)</span></td></tr>';
      }
      seq.forEach(function (v, idx) {
        var upd = false;
        if (!initZero && idx === 0) {
          mx = v;
          upd = true;
        } else if (v > mx) {
          mx = v;
          upd = true;
        }
        rows += '<tr class="' + (upd ? 'trace-row-active' : '') + '"><td class="num">' + (idx + 1) + '</td><td class="num">' + v + '</td><td class="num">' + mx + '</td><td>' + (upd ? '<span class="chip ok">Sì (MAX ← ' + v + ')</span>' : 'No') + '</td></tr>';
      });
      tbody.innerHTML = rows;
      var ok = mx === realMax;
      out.innerHTML =
        '<span>Sequenza: <code>' + seq.join(', ') + '</code></span>' +
        '<span>MAX trovato: <strong style="color:' + (ok ? 'var(--ok)' : 'var(--risk)') + ';">' + mx + '</strong></span>' +
        '<span class="chip ' + (ok ? 'ok' : 'risk') + '">' + (ok ? '✓ Corretto' : '✕ Atteso ' + realMax) + '</span>';
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-mxim]');
      if (!btn) return;
      initZero = btn.getAttribute('data-mxim') === 'zero';
      group.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    document.querySelectorAll('[data-mxseq]').forEach(function (b) {
      b.addEventListener('click', function () {
        seq = parseNums(b.getAttribute('data-mxseq'));
        render();
      });
    });
    render();
  }

  /* 4. Somma tra due estremi A e B */
  function initRangeSum() {
    var aInp = document.getElementById('rng-a');
    var bInp = document.getElementById('rng-b');
    var out = document.getElementById('rng-out');
    var tbody = document.querySelector('#rng-table tbody');
    if (!aInp || !tbody || !out) return;

    function render() {
      var origA = clampInt(aInp.value, -20, 20, 2);
      var origB = clampInt(bInp.value, -20, 20, 5);
      var swapped = origA > origB;
      var a = swapped ? origB : origA;
      var b = swapped ? origA : origB;

      var s = 0;
      var rows = '';
      for (var i = a; i <= b; i++) {
        s += i;
        rows += '<tr><td class="num">' + i + '</td><td class="num">' + s + '</td></tr>';
      }
      tbody.innerHTML = rows;
      out.innerHTML =
        (swapped ? '<span class="chip warn">Scambio TEMP: (' + origA + ',' + origB + ') → (' + a + ',' + b + ')</span>' : '') +
        '<span>Intervallo: <strong>[' + a + ', ' + b + ']</strong></span>' +
        '<span>SOMMA = <strong style="color:var(--ok);">' + s + '</strong></span>';
    }

    aInp.addEventListener('input', render);
    bInp.addEventListener('input', render);
    document.querySelectorAll('[data-rng]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-rng').split(',');
        aInp.value = p[0]; bInp.value = p[1]; render();
      });
    });
    render();
  }

  /* 5. MCD e mcm */
  function initGcdLcm() {
    var aInp = document.getElementById('gcd-a');
    var bInp = document.getElementById('gcd-b');
    var group = document.getElementById('gcd-mode');
    var out = document.getElementById('gcd-out');
    var tbody = document.querySelector('#gcd-table tbody');
    if (!aInp || !tbody || !group) return;

    var mode = 'desc';

    function render() {
      var a = clampInt(aInp.value, 1, 100, 12);
      var b = clampInt(bInp.value, 1, 100, 18);
      var mn = Math.min(a, b);
      var gcd = 1;
      var rows = '';

      if (mode === 'desc') {
        for (var d = mn; d >= 1; d--) {
          var ra = a % d, rb = b % d;
          var com = ra === 0 && rb === 0;
          if (com) {
            gcd = d;
            rows += '<tr class="trace-row-active"><td class="num">' + d + '</td><td class="num">' + ra + '</td><td class="num">' + rb + '</td><td><span class="chip ok">Sì (stop)</span></td><td class="num"><strong>' + d + '</strong></td></tr>';
            break;
          }
          rows += '<tr><td class="num">' + d + '</td><td class="num">' + ra + '</td><td class="num">' + rb + '</td><td>No</td><td class="num">—</td></tr>';
        }
      } else {
        for (var k = 1; k <= mn; k++) {
          var r1 = a % k, r2 = b % k;
          var c = r1 === 0 && r2 === 0;
          if (c) gcd = k;
          rows += '<tr class="' + (c ? 'trace-row-active' : '') + '"><td class="num">' + k + '</td><td class="num">' + r1 + '</td><td class="num">' + r2 + '</td><td>' + (c ? '<span class="chip ok">Sì</span>' : 'No') + '</td><td class="num">' + gcd + '</td></tr>';
        }
      }

      var lcm = (a * b) / gcd;
      tbody.innerHTML = rows;
      out.innerHTML =
        '<span>MCD(' + a + ', ' + b + ') = <strong>' + gcd + '</strong></span>' +
        '<span>mcm(' + a + ', ' + b + ') = (' + a + '·' + b + ')/' + gcd + ' = <strong style="color:var(--ok);">' + lcm + '</strong></span>';
    }

    aInp.addEventListener('input', render);
    bInp.addEventListener('input', render);
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-gm]');
      if (!btn) return;
      mode = btn.getAttribute('data-gm');
      group.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    render();
  }

  /* 6. Statistiche con sentinella 0 */
  function initSentinelStats() {
    var inp = document.getElementById('st-seq');
    var out = document.getElementById('st-out');
    var tbody = document.querySelector('#st-table tbody');
    if (!inp || !tbody || !out) return;

    function render() {
      var arr = parseNums(inp.value);
      var rows = '';
      var sum = 0, cont = 0, mn = null, mx = null;

      for (var i = 0; i < arr.length; i++) {
        var n = arr[i];
        if (n === 0) {
          rows += '<tr class="trace-row-active"><td class="num">0 (fine)</td><td class="num">' + (cont ? sum : '—') + '</td><td class="num">' + cont + '</td><td class="num">' + (cont ? mn : '—') + '</td><td class="num">' + (cont ? mx : '—') + '</td></tr>';
          break;
        }
        if (cont === 0) { mn = n; mx = n; sum = n; cont = 1; }
        else {
          if (n > mx) mx = n;
          if (n < mn) mn = n;
          sum += n;
          cont += 1;
        }
        rows += '<tr><td class="num">' + n + '</td><td class="num">' + sum + '</td><td class="num">' + cont + '</td><td class="num">' + mn + '</td><td class="num">' + mx + '</td></tr>';
      }

      tbody.innerHTML = rows;
      if (cont === 0) {
        out.innerHTML = '<span class="chip risk">Errore: sequenza vuota (media, min e max non definiti)</span><span class="chip">variante solo somma → 0</span>';
      } else {
        var avg = sum / cont;
        out.innerHTML =
          '<span>MEDIA = <strong>' + (Number.isInteger(avg) ? avg : fmtIt(avg, 2)) + '</strong></span>' +
          '<span>MAX = <strong>' + mx + '</strong></span>' +
          '<span>MIN = <strong>' + mn + '</strong></span>' +
          '<span>CONT = <strong>' + cont + '</strong></span>' +
          '<span>SOMMA = <strong>' + sum + '</strong></span>';
      }
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-st]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-st'); render(); });
    });
    render();
  }

  /* 7. Numero primo */
  function initPrimeTest() {
    var inp = document.getElementById('pr-n');
    var out = document.getElementById('pr-out');
    var divs = document.getElementById('pr-divs');
    if (!inp || !out || !divs) return;

    function render() {
      var n = clampInt(inp.value, -10, 200, 7);
      if (n <= 1) {
        out.innerHTML = '<span>N = <strong>' + n + '</strong></span><span class="chip risk">Non primo (catturato prima del ciclo: N ≤ 1)</span>';
        divs.innerHTML = '<span class="muted-t" style="font-size:0.86rem;">Nessun divisore provato.</span>';
        return;
      }
      var tested = [];
      var d = 2;
      while (n % d !== 0) {
        tested.push(d);
        d++;
      }
      tested.push(d);
      var isPrime = d === n;
      out.innerHTML =
        '<span>Primo divisore trovato: <strong>D = ' + d + '</strong></span>' +
        '<span class="chip ' + (isPrime ? 'ok' : 'risk') + '">' + (isPrime ? '✓ Primo (D = N)' : '✕ Non primo (D ≠ N)') + '</span>';
      divs.innerHTML = tested
        .map(function (x) {
          var hit = x === d;
          return '<span class="chip ' + (hit ? (isPrime ? 'ok' : 'risk') : '') + ' num">' + x + (hit ? ' (divide!)' : '') + '</span>';
        })
        .join('');
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-pr]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-pr'); render(); });
    });
    render();
  }

  /* 8. Filtro solo vocali fino a # */
  function initVowelFilter() {
    var inp = document.getElementById('vow-in');
    var tok = document.getElementById('vow-tokens');
    var out = document.getElementById('vow-out');
    if (!inp || !tok || !out) return;

    function render() {
      var s = inp.value || '';
      var vowels = [];
      var chips = '';
      var stopped = false;

      for (var i = 0; i < s.length; i++) {
        var ch = s[i];
        if (ch === ' ') continue;
        if (ch === '#') {
          chips += '<span class="chip warn"># (stop)</span>';
          stopped = true;
          break;
        }
        var isV = 'aeiouAEIOU'.indexOf(ch) !== -1;
        if (isV) {
          vowels.push(ch);
          chips += '<span class="chip ok">' + esc(ch) + '</span>';
        } else {
          chips += '<span class="chip" style="opacity:0.5;text-decoration:line-through;">' + esc(ch) + '</span>';
        }
      }
      tok.innerHTML = chips || '<span class="muted-t">Nessun carattere</span>';
      out.innerHTML =
        '<span>Output: <strong>' + (vowels.length ? esc(vowels.join(' ')) : '(nessuna vocale)') + '</strong></span>' +
        (!stopped ? '<span class="chip warn">manca la sentinella #</span>' : '');
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-vw]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-vw'); render(); });
    });
    render();
  }

  /* 9. Massimo e frequenza del massimo (#) */
  function initMaxFreq() {
    var inp = document.getElementById('mf-seq');
    var out = document.getElementById('mf-out');
    var tbody = document.querySelector('#mf-table tbody');
    if (!inp || !tbody || !out) return;

    function render() {
      var parts = (inp.value || '').split(/[\s,;]+/).filter(Boolean);
      var rows = '';
      var mx = null, freq = 0;

      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p === '#') {
          rows += '<tr class="trace-row-active"><td class="num">#</td><td class="num">' + (mx === null ? '—' : mx) + '</td><td class="num">' + freq + '</td><td>Fine sequenza</td></tr>';
          break;
        }
        var n = parseFloat(p);
        if (isNaN(n)) continue;
        var act = '';
        if (mx === null) { mx = n; freq = 1; act = 'Inizializza MAX e FREQ = 1'; }
        else if (n > mx) { mx = n; freq = 1; act = 'Nuovo MAX → reset FREQ = 1'; }
        else if (n === mx) { freq += 1; act = 'Pareggio → FREQ + 1'; }
        else { act = 'Nessuna modifica'; }
        rows += '<tr><td class="num">' + n + '</td><td class="num">' + mx + '</td><td class="num">' + freq + '</td><td>' + esc(act) + '</td></tr>';
      }

      tbody.innerHTML = rows;
      out.innerHTML = mx === null
        ? '<span class="chip risk">Errore: sequenza vuota (#)</span>'
        : '<span>MAX = <strong>' + mx + '</strong></span><span>FREQ = <strong style="color:var(--ok);">' + freq + '</strong></span>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-mf]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-mf'); render(); });
    });
    render();
  }

  /* 10. Terne pitagoriche consecutive (finestra scorrevole) */
  function initSlidingWindow() {
    var strip = document.getElementById('tp-strip');
    var tbody = document.querySelector('#tp-table tbody');
    var prev = document.getElementById('tp-prev');
    var next = document.getElementById('tp-next');
    var pos = document.getElementById('tp-pos');
    if (!strip || !tbody) return;

    var seq = [1, 6, 8, 10, 24, 26, 5, 0];
    var win = 0; // 0..4

    function render() {
      pos.textContent = 'Terna ' + (win + 1) + ' / 5';
      prev.disabled = win <= 0;
      next.disabled = win >= 4;

      strip.innerHTML = seq
        .map(function (v, idx) {
          if (v === 0) return '<span class="chip warn">0 (stop)</span>';
          var inWin = idx >= win && idx <= win + 2;
          return '<span class="chip ' + (inWin ? 'accent' : '') + ' num" style="padding:6px 12px;font-size:0.92rem;' + (inWin ? 'font-weight:700;' : 'opacity:0.55;') + '">' + v + (inWin ? ' <small>(N' + (idx - win + 1) + ')</small>' : '') + '</span>';
        })
        .join('');

      var cont = 0;
      var rows = '';
      for (var i = 0; i <= 4; i++) {
        var n1 = seq[i], n2 = seq[i + 1], n3 = seq[i + 2];
        var lhs = n1 * n1 + n2 * n2;
        var rhs = n3 * n3;
        var ok = lhs === rhs;
        if (ok) cont++;
        rows += '<tr class="' + (i === win ? 'trace-row-active' : '') + '" style="cursor:pointer;" data-tpw="' + i + '">' +
          '<td><code>(' + n1 + ', ' + n2 + ', ' + n3 + ')</code></td>' +
          '<td>' + lhs + (ok ? ' = ' : ' ≠ ') + rhs + (ok ? ' <span class="chip ok">✓</span>' : '') + '</td>' +
          '<td class="num">' + cont + '</td></tr>';
      }
      tbody.innerHTML = rows;
    }

    prev.addEventListener('click', function () { win = Math.max(0, win - 1); render(); });
    next.addEventListener('click', function () { win = Math.min(4, win + 1); render(); });
    tbody.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-tpw]');
      if (!tr) return;
      win = parseInt(tr.getAttribute('data-tpw'), 10);
      render();
    });
    render();
  }

  /* 11. Distributore automatico */
  function initVending() {
    var pInp = document.getElementById('vm-p');
    var dInp = document.getElementById('vm-d');
    var sInp = document.getElementById('vm-s');
    var out = document.getElementById('vm-out');
    var tbody = document.querySelector('#vm-table tbody');
    if (!pInp || !tbody || !out) return;

    function render() {
      var P = clampInt(pInp.value, 1, 500, 40);
      var D = clampInt(dInp.value, 0, 20, 3);
      var S = clampInt(sInp.value, 0, 1000, 150);

      var bought = 0, dCur = D, sCur = S;
      var rows = '<tr><td class="num">0</td><td class="num">' + dCur + '</td><td class="num">' + sCur + '</td></tr>';
      while (sCur >= P && dCur > 0) {
        sCur -= P;
        dCur -= 1;
        bought += 1;
        rows += '<tr class="' + (!(sCur >= P && dCur > 0) ? 'trace-row-active' : '') + '"><td class="num">' + bought + '</td><td class="num">' + dCur + '</td><td class="num">' + sCur + '</td></tr>';
      }
      var qDirect = Math.min(D, Math.floor(S / P));
      tbody.innerHTML = rows;
      out.innerHTML =
        '<span>Acquistate: <strong style="color:var(--ok);">' + bought + '</strong></span>' +
        '<span>Disp. residua: <strong>' + dCur + '</strong></span>' +
        '<span>Resto: <strong>' + sCur + ' cent.</strong></span>' +
        '<span class="chip">formula diretta: min(' + D + ', ⌊' + S + '/' + P + '⌋) = ' + qDirect + '</span>';
    }

    [pInp, dInp, sInp].forEach(function (el) { el.addEventListener('input', render); });
    render();
  }

  /* 12. Potenza con esponente intero */
  function initPower() {
    var nInp = document.getElementById('pw-n');
    var mInp = document.getElementById('pw-m');
    var out = document.getElementById('pw-out');
    var tbody = document.querySelector('#pw-table tbody');
    if (!nInp || !tbody || !out) return;

    function render() {
      var N = clampInt(nInp.value, -10, 10, 2);
      var M = clampInt(mInp.value, -6, 8, -3);

      if (N === 0 && M === 0) {
        out.innerHTML = '<span>0⁰ → <strong style="color:var(--warn);">Indeterminato secondo la traccia</strong></span>';
        tbody.innerHTML = '<tr><td class="num">—</td><td class="num">—</td><td>Intercettato prima del ciclo da <code>N = 0 AND M = 0</code>.</td></tr>';
        return;
      }
      if (N === 0 && M < 0) {
        out.innerHTML = '<span>0<sup>' + M + '</sup> → <strong style="color:var(--risk);">Errore: divisione per zero</strong></span>';
        tbody.innerHTML = '<tr><td class="num">—</td><td class="num">—</td><td>Intercettato prima del ciclo da <code>N = 0 AND M &lt; 0</code>.</td></tr>';
        return;
      }

      var k = Math.abs(M);
      var res = 1;
      var rows = '<tr><td class="num">' + k + '</td><td class="num">' + res + '</td><td>Inizializzazione (K = |M|, RES = 1)</td></tr>';
      while (k > 0) {
        res = res * N;
        k -= 1;
        rows += '<tr><td class="num">' + k + '</td><td class="num">' + res + '</td><td><code>RES ← RES * ' + N + '</code></td></tr>';
      }
      var finalRes = M < 0 ? 1 / res : res;
      var fmtRecip = function (v) {
        if (v === 0) return '0';
        var av = Math.abs(v);
        var prec = av < 0.001 ? 6 : 4;
        return Number(v).toFixed(prec).replace(/\.?0+$/, '').replace('.', ',');
      };
      if (M < 0) {
        rows += '<tr class="trace-row-active"><td class="num">0</td><td class="num">' + fmtRecip(finalRes) + '</td><td><code>RES ← 1 / ' + res + '</code> (reciproco reale)</td></tr>';
      }
      tbody.innerHTML = rows;
      var resDisp = M < 0 ? ('1/' + res + ' ≈ ' + fmtRecip(finalRes)) : String(finalRes);
      out.innerHTML = '<span>(' + N + ')<sup>' + M + '</sup> = <strong style="color:var(--ok);">' + resDisp + '</strong></span>';
    }

    nInp.addEventListener('input', render);
    mInp.addEventListener('input', render);
    document.querySelectorAll('[data-pw]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-pw').split(',');
        nInp.value = p[0]; mInp.value = p[1]; render();
      });
    });
    render();
  }

  /* Verifica rapida (core.js renderQuiz) */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Perché nella ricerca del massimo di una sequenza non bisogna inizializzare MAX a 0?',
        opts: [
          'Perché 0 è sempre il massimo possibile.',
          'Perché se tutti i numeri sono negativi (es. -7, -2, -9) l\'algoritmo restituirebbe erroneamente 0.',
          'Perché la variabile MAX può essere aggiornata una sola volta.'
        ],
        answer: 1,
        why: 'MAX (e MIN) vanno inizializzati al primo valore valido della sequenza.'
      },
      {
        q: 'Nel calcolo della frequenza del massimo, a quale valore va impostata FREQ quando compare un nuovo massimo N > MAX?',
        opts: [
          '0',
          '1',
          'Si lascia invariata.'
        ],
        answer: 1,
        why: 'Il nuovo massimo è appena comparso una volta, quindi il conteggio deve ripartire da 1.'
      },
      {
        q: 'Nel filtro delle vocali con sentinella #, quale operatore logico bisogna usare tra i confronti?',
        opts: [
          'AND',
          'OR',
          'NOT'
        ],
        answer: 1,
        why: 'Basta che il carattere coincida con una sola delle vocali: usare AND sarebbe impossibile.'
      },
      {
        q: 'Qual è la formula che collega MCD e mcm per due interi positivi A e B?',
        opts: [
          'mcm(A, B) = (A · B) / MCD(A, B)',
          'mcm(A, B) = A + B - MCD(A, B)',
          'mcm(A, B) = MCD(A, B) / (A · B)'
        ],
        answer: 0,
        why: 'Vale sempre l\'identità MCD(A, B) · mcm(A, B) = A · B.'
      },
      {
        q: 'Nel test di primalità, perché occorre controllare N <= 1 prima di avviare il ciclo che incrementa D da 2?',
        opts: [
          'Perché per N = 1 nessun D >= 2 divide 1 e il ciclo non terminerebbe.',
          'Perché 1 è considerato un numero primo.',
          'Solo per velocizzare la divisione.'
        ],
        answer: 0,
        why: 'Un numero primo deve essere maggiore di 1: senza questo controllo iniziale per N = 1 la ricerca non si fermerebbe mai.'
      },
      {
        q: 'Nel calcolo di Nᴹ con esponente intero, quale condizione isola il solo caso 0⁰?',
        opts: [
          'N ≠ 0 AND M ≠ 0',
          'N = 0 AND M = 0',
          'N = 0 OR M = 0'
        ],
        answer: 1,
        why: 'La condizione N ≠ 0 AND M ≠ 0 scarta erroneamente anche 5⁰ = 1 e 0⁴ = 0.'
      }
    ]);
  }

  function init() {
    initMedia15();
    initMaxSeq();
    initRangeSum();
    initGcdLcm();
    initSentinelStats();
    initPrimeTest();
    initVowelFilter();
    initMaxFreq();
    initSlidingWindow();
    initVending();
    initPower();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
