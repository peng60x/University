/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.3 Calcolatrice e calcolo dei fusi orari
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };
  var INT32_MIN = -2147483648;
  var INT32_MAX = 2147483647;

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* ================= FIG. 1: CALCOLATRICE INTERA ================= */
  function initCalc() {
    var inA = document.getElementById('calc-a');
    var inB = document.getElementById('calc-b');
    var opsGroup = document.getElementById('calc-ops');
    var validCard = document.getElementById('calc-valid-card');
    var validV = document.getElementById('calc-valid-v');
    var validSub = document.getElementById('calc-valid-sub');
    var guardCard = document.getElementById('calc-guard-card');
    var guardV = document.getElementById('calc-guard-v');
    var guardSub = document.getElementById('calc-guard-sub');
    var resCard = document.getElementById('calc-res-card');
    var resV = document.getElementById('calc-res-v');
    var resSub = document.getElementById('calc-res-sub');
    var noteEl = document.getElementById('calc-note');
    if (!inA || !inB || !opsGroup || !validCard || !guardCard || !resCard || !noteEl) return;

    var curOp = '/';

    function syncOpBtns() {
      opsGroup.querySelectorAll('button[data-op]').forEach(function (b) {
        var active = b.getAttribute('data-op') === curOp;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function render() {
      var a = Number(inA.value);
      var b = Number(inB.value);
      if (inA.value.trim() === '' || inB.value.trim() === '' || !isFinite(a) || !isFinite(b) || Math.floor(a) !== a || Math.floor(b) !== b) {
        validCard.className = 'out-card is-warn';
        validV.className = 'out-big warn-t';
        validV.textContent = 'Input non intero';
        validSub.textContent = 'scanf != 3 o valore non valido';
        guardCard.className = 'out-card';
        guardV.className = 'out-big dim-t';
        guardV.textContent = '—';
        guardSub.textContent = 'in attesa';
        resCard.className = 'out-card is-warn';
        resV.className = 'out-big warn-t';
        resV.textContent = 'Inserisci 2 interi';
        resSub.textContent = 'es. 8, 3, /';
        noteEl.textContent = 'Inserisci due numeri interi (a e b) e scegli un carattere operatore.';
        return;
      }
      if (a < -2147483648 || a > INT32_MAX || b < -2147483648 || b > INT32_MAX) {
        validCard.className = 'out-card is-risk';
        validV.className = 'out-big risk-t';
        validV.textContent = 'Fuori int32';
        validSub.textContent = '[-2147483648 .. 2147483647]';
        guardCard.className = 'out-card';
        guardV.className = 'out-big dim-t';
        guardV.textContent = '—';
        guardSub.textContent = 'overflow in lettura';
        resCard.className = 'out-card is-risk';
        resV.className = 'out-big risk-t';
        resV.textContent = 'Intervallo int superato';
        resSub.textContent = 'usa valori a 32 bit';
        noteEl.textContent = 'In C un int a 32 bit rappresenta solo valori tra -2147483648 e 2147483647.';
        return;
      }

      var valid = curOp === '+' || curOp === '-' || curOp === '*' || curOp === '/';
      if (!valid) {
        validCard.className = 'out-card is-risk';
        validV.className = 'out-big risk-t';
        validV.textContent = "Non valido ('" + curOp + "')";
        validSub.textContent = 'tutte e 4 le uguaglianze sono 0';
        guardCard.className = 'out-card';
        guardV.className = 'out-big dim-t';
        guardV.textContent = '(non eseguito)';
        guardSub.textContent = 'saltato dal controllo esterno';
        resCard.className = 'out-card is-risk';
        resV.className = 'out-big risk-t';
        resV.textContent = 'Errore: operatore non corretto';
        resSub.textContent = 'ramo else esterno';
        noteEl.textContent = curOp === '%'
          ? "Il modulo % esiste in C ma non rientra nei quattro operatori richiesti dalla consegna (+, -, *, /)."
          : "Il controllo esterno con || risulta falso: operazione.c stampa l'errore e termina senza eseguire calcoli.";
        return;
      }

      validCard.className = 'out-card is-accent';
      validV.className = 'out-big accent-t';
      validV.textContent = "Valido ('" + curOp + "')";
      validSub.textContent = "op == '" + curOp + "' è vero (1)";

      if (curOp === '/') {
        if (b === 0) {
          guardCard.className = 'out-card is-risk';
          guardV.className = 'out-big risk-t';
          guardV.textContent = 'b == 0 (bloccato!)';
          guardSub.textContent = 'return 1 anticipato';
          resCard.className = 'out-card is-risk';
          resV.className = 'out-big risk-t';
          resV.textContent = 'Errore: divisione per zero';
          resSub.textContent = 'evita comportamento indefinito';
          noteEl.textContent = 'Il sorgente originale non controllava b == 0. Con la guardia nel ramo divisione evitiamo crash/UB e usciamo con return 1.';
          return;
        }
        if (b === -1 && a < -INT32_MAX) {
          guardCard.className = 'out-card is-risk';
          guardV.className = 'out-big risk-t';
          guardV.textContent = 'INT_MIN / -1 (bloccato!)';
          guardSub.textContent = 'a < -INT_MAX (32 bit)';
          resCard.className = 'out-card is-risk';
          resV.className = 'out-big risk-t';
          resV.textContent = 'Errore: quoziente non rappresentabile';
          resSub.textContent = 'supera INT_MAX = 2147483647';
          noteEl.textContent = "Su interi a 32 bit in complemento a due, -2147483648 / -1 produce +2147483648, che supera INT_MAX (2147483647).";
          return;
        }
        var q = Math.trunc(a / b);
        var exact = a / b;
        guardCard.className = 'out-card is-ok';
        guardV.className = 'out-big ok-t';
        guardV.textContent = 'Divisione sicura';
        guardSub.textContent = 'b != 0 e quoziente rappresentabile';
        resCard.className = 'out-card is-ok';
        resV.className = 'out-big ok-t';
        resV.textContent = "Il risultato e' " + q;
        resSub.textContent = exact === q
          ? a + ' / ' + b + ' = ' + q + ' (esatta)'
          : a + ' / ' + b + ' = ' + exact.toFixed(3) + ' → tronca a ' + q;
        noteEl.textContent = exact === q
          ? 'Divisione esatta: il risultato intero coincide con il quoziente reale.'
          : 'Con operandi int il C99 tronca verso zero: ' + exact.toFixed(3) + ' diventa ' + q + ' (non arrotonda!).';
        return;
      }

      var r;
      if (curOp === '+') r = a + b;
      else if (curOp === '-') r = a - b;
      else r = a * b;

      var overflow = r < INT32_MIN || r > INT32_MAX;
      guardCard.className = overflow ? 'out-card is-warn' : 'out-card is-ok';
      guardV.className = overflow ? 'out-big warn-t' : 'out-big ok-t';
      guardV.textContent = overflow ? 'Fuori da int 32 bit!' : 'Operazione valida';
      guardSub.textContent = b === 0
        ? "b == 0 è consentito per '" + curOp + "'"
        : 'nessuna guardia su b == 0 necessaria';
      resCard.className = overflow ? 'out-card is-warn' : 'out-card is-ok';
      resV.className = overflow ? 'out-big warn-t' : 'out-big ok-t';
      resV.textContent = overflow ? 'Overflow int (UB in C)' : "Il risultato e' " + r;
      resSub.textContent = a + ' ' + curOp + ' ' + b + ' = ' + r;
      noteEl.textContent = overflow
        ? 'Per +, - e * la versione didattica assume che il risultato rientri in int; questo valore uscirebbe da 32 bit.'
        : (b === 0
          ? "Anche se b == 0, la guardia sta solo nel ramo '/': addizione, sottrazione e moltiplicazione per 0 restano valide."
          : "Ramo '" + curOp + "' selezionato nella catena else if (exit code 0).");
    }

    UI.tabs(opsGroup, 'button[data-op]', function (btn) {
      curOp = btn.getAttribute('data-op');
      render();
    });
    [inA, inB].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-calc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-calc').split(',');
        inA.value = parts[0];
        inB.value = parts[1];
        curOp = parts[2];
        syncOpBtns();
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: TIMELINE FUSI ORARI ================= */
  function initTimezones() {
    var inH = document.getElementById('tz-h');
    var inM = document.getElementById('tz-m');
    var validBadge = document.getElementById('tz-valid-badge');
    var svg = document.getElementById('tz-svg');
    var sfCard = document.getElementById('tz-sf-card');
    var sfV = document.getElementById('tz-sf-v');
    var sfSub = document.getElementById('tz-sf-sub');
    var thCard = document.getElementById('tz-th-card');
    var thV = document.getElementById('tz-th-v');
    var thSub = document.getElementById('tz-th-sub');
    var noteEl = document.getElementById('tz-note');
    if (!inH || !inM || !validBadge || !svg || !sfCard || !thCard || !noteEl) return;

    function drawTimeline(h, m, sfH, sfDay, thH, thM, thDay) {
      var xL = 138, barW = 592;
      function px(hr, mn) { return xL + ((hr + mn / 60) / 24) * barW; }

      var parts = [];
      // Tick grid
      [0, 3, 6, 9, 12, 15, 18, 20.5, 24].forEach(function (t) {
        var x = xL + (t / 24) * barW;
        var lbl = t === 20.5 ? '20:30' : (t === 24 ? '24' : String(t));
        parts.push('<line x1="' + x.toFixed(1) + '" y1="22" x2="' + x.toFixed(1) + '" y2="140" stroke="var(--border)" stroke-width="1" stroke-dasharray="' + (t === 9 || t === 20.5 ? '3 2' : 'none') + '"/>');
        parts.push('<text class="mono-t dim-t" x="' + x.toFixed(1) + '" y="16" text-anchor="middle" font-size="9">' + lbl + '</text>');
      });

      function row(y, label, hr, mn, color, tag) {
        var mx = px(hr, mn);
        parts.push('<text class="mono-t" x="12" y="' + (y + 4) + '" font-size="11" font-weight="600">' + esc(label) + '</text>');
        parts.push('<rect x="' + xL + '" y="' + (y - 6) + '" width="' + barW + '" height="12" rx="6" fill="var(--surface-2)" stroke="var(--border)"/>');
        parts.push('<line x1="' + xL + '" y1="' + y + '" x2="' + mx.toFixed(1) + '" y2="' + y + '" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>');
        parts.push('<circle cx="' + mx.toFixed(1) + '" cy="' + y + '" r="6" fill="' + color + '" stroke="var(--bg)" stroke-width="1.8"/>');
        var anchor = mx > xL + barW - 88 ? 'end' : 'start';
        var tx = anchor === 'end' ? mx - 10 : mx + 10;
        parts.push('<text class="mono-t halo" x="' + tx.toFixed(1) + '" y="' + (y - 11) + '" text-anchor="' + anchor + '" font-size="10" font-weight="700">' + esc(pad2(hr) + ':' + pad2(mn) + ' ' + tag) + '</text>');
      }

      row(46, 'Partenza', h, m, 'var(--accent)', '(oggi)');
      row(88, 'San Francisco', sfH, m, sfDay === 'ieri' ? 'var(--risk)' : 'var(--ok)', '(' + sfDay + ')');
      row(128, 'Teheran', thH, thM, thDay === 'domani' ? 'var(--warn)' : 'var(--ok)', '(' + thDay + ')');

      svg.innerHTML = parts.join('');
    }

    function render() {
      var h = Number(inH.value);
      var m = Number(inM.value);
      var ok = inH.value.trim() !== '' && inM.value.trim() !== '' &&
        isFinite(h) && isFinite(m) && Math.floor(h) === h && Math.floor(m) === m &&
        h >= 0 && h < 24 && m >= 0 && m < 60;

      if (!ok) {
        validBadge.className = 'chip risk';
        validBadge.textContent = 'Errore: orario non valido';
        sfCard.className = 'out-card is-risk';
        sfV.className = 'out-big risk-t';
        sfV.textContent = '—';
        sfSub.textContent = 'Controllo preliminare fallito';
        thCard.className = 'out-card is-risk';
        thV.className = 'out-big risk-t';
        thV.textContent = '—';
        thSub.textContent = 'Controllo preliminare fallito';
        svg.innerHTML =
          '<rect x="16" y="20" width="728" height="116" rx="6" fill="var(--risk-dim)" stroke="var(--risk)" stroke-dasharray="5 4"/>' +
          '<text class="mono-t risk-t" x="380" y="74" text-anchor="middle" font-size="13" font-weight="700">Errore: orario non valido</text>' +
          '<text class="mono-t dim-t" x="380" y="98" text-anchor="middle" font-size="10.5">Richiesto: 0 &lt;= ore &lt; 24 e 0 &lt;= min &lt; 60</text>';
        noteEl.textContent = 'La condizione (ore < 0 || ore >= 24 || min < 0 || min >= 60) è vera: il programma stampa errore ed esce con return 1.';
        return;
      }

      validBadge.className = 'chip ok';
      validBadge.textContent = 'Orario valido: ' + pad2(h) + ':' + pad2(m);

      // San Francisco (-9h)
      var sfRaw = h - 9;
      var sfH = sfRaw < 0 ? sfRaw + 24 : sfRaw;
      var sfDay = sfRaw < 0 ? 'ieri' : 'oggi';
      sfCard.className = sfDay === 'ieri' ? 'out-card is-risk' : 'out-card is-ok';
      sfV.className = sfDay === 'ieri' ? 'out-big risk-t' : 'out-big ok-t';
      sfV.textContent = pad2(sfH) + ':' + pad2(m) + ' di ' + sfDay;
      sfSub.textContent = sfRaw < 0
        ? h + ' - 9 = ' + sfRaw + ' (< 0) → ' + sfRaw + ' + 24 = ' + sfH
        : h + ' - 9 = ' + sfRaw + ' (>= 0 → oggi)';

      // Teheran (+3h 30m)
      var minRaw = m + 30;
      var carry = Math.floor(minRaw / 60);
      var thM = minRaw >= 60 ? minRaw - 60 : minRaw;
      var thRaw = h + 3 + carry;
      var thH = thRaw >= 24 ? thRaw - 24 : thRaw;
      var thDay = thRaw >= 24 ? 'domani' : 'oggi';
      thCard.className = thDay === 'domani' ? 'out-card is-warn' : 'out-card is-ok';
      thV.className = thDay === 'domani' ? 'out-big warn-t' : 'out-big ok-t';
      thV.textContent = pad2(thH) + ':' + pad2(thM) + ' di ' + thDay;
      thSub.textContent = 'minTZ=' + minRaw + ' (riporto ' + carry + '), oreTZ=' + thRaw + (thRaw >= 24 ? ' → -24=' + thH : '');

      if (h === 20 && m === 30) {
        noteEl.textContent = 'Caso limite esatto: minTZ = 60 e oreTZ = 24 → 00:00 di domani. Dimostra perché servono >= 60 e >= 24!';
      } else if (sfDay === 'ieri') {
        noteEl.textContent = 'Partenza prima delle 09:00: a San Francisco si sottraggono 9 ore andando in negativo e si somma 24 (ieri).';
      } else if (thDay === 'domani') {
        noteEl.textContent = 'Partenza da 20:30 in poi: Teheran supera la mezzanotte (oreTZ >= 24), si sottrae 24 e si stampa domani.';
      } else {
        noteEl.textContent = 'Entrambe le città restano nello stesso giorno (' + pad2(h) + ':' + pad2(m) + ' ∈ [09:00, 20:29]).';
      }

      drawTimeline(h, m, sfH, sfDay, thH, thM, thDay);
    }

    [inH, inM].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-tz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-tz').split(',');
        inH.value = parts[0];
        inM.value = parts[1];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: 3 STRATEGIE DI RIPORTO ================= */
  function initCarry() {
    var range = document.getElementById('mn-range');
    var valEl = document.getElementById('mn-val');
    var rawEl = document.getElementById('mn-raw');
    var aEl = document.getElementById('mn-a');
    var bEl = document.getElementById('mn-b');
    var cEl = document.getElementById('mn-c');
    var noteEl = document.getElementById('mn-note');
    if (!range || !valEl || !rawEl || !aEl || !bEl || !cEl || !noteEl) return;

    function render() {
      var m = parseInt(range.value, 10);
      var raw = m + 30;
      var carry = Math.floor(raw / 60);
      var norm = raw >= 60 ? raw - 60 : raw;
      valEl.textContent = String(m);
      rawEl.textContent = 'minTZ = ' + m + ' + 30 = ' + raw + ' (da 30 a 89)';
      var label = 'riporto +' + carry + ' · min ' + pad2(norm);
      aEl.textContent = label;
      bEl.textContent = label;
      cEl.textContent = label;
      noteEl.textContent = raw >= 60
        ? 'Da min = 30 in poi minTZ >= 60: il riporto vale +1 (non combinarlo due volte tra A e B!).'
        : 'Con min <= 29 si ha minTZ < 60: nessun riporto (+0) e i minuti restano ' + pad2(norm) + '.';
    }

    range.addEventListener('input', render);
    document.querySelectorAll('button[data-mn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        range.value = btn.getAttribute('data-mn');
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
        q: 'Perché in operazione.c si usa lo spazio prima di %c in scanf("%d %d %c", &a, &b, &op)?',
        opts: [
          'Per stampare uno spazio davanti al risultato.',
          'Per saltare spazi, tabulazioni e nuove righe residue prima di leggere il simbolo dell’operatore.',
          'Perché senza spazio %c non può leggere il carattere \'+\'.'
        ],
        answer: 1,
        why: 'Diversamente da esercizio_01.c, qui lo spazio non è un dato utile da classificare ma un separatore da ignorare.'
      },
      {
        q: 'Qual è l’errore nella condizione if (op == \'+\' || \'-\' || \'*\' || \'/\')?',
        opts: [
          'Mancano le parentesi attorno a ogni costante.',
          'Le costanti \'-\', \'*\' e \'/\' da sole hanno codice ASCII diverso da 0, quindi la condizione risulta sempre vera.',
          'Non è permesso usare || con variabili char.'
        ],
        answer: 1,
        why: 'Ogni alternativa deve essere un confronto completo: op == \'+\' || op == \'-\' || op == \'*\' || op == \'/\'.'
      },
      {
        q: 'Quanto vale l’espressione intera -8 / 3 in C (standard C99 e successivi)?',
        opts: ['-3', '-2', '-2.666'],
        answer: 1,
        why: 'Con operandi int la divisione tronca verso zero, scartando la parte frazionaria.'
      },
      {
        q: 'Dove va posizionato il controllo if (b == 0) in operazione.c?',
        opts: [
          'All’inizio del programma, prima di verificare op.',
          'Soltanto nel ramo della divisione (\'/\').',
          'Dopo l’istruzione ris = a / b;.'
        ],
        answer: 1,
        why: 'Addizione, sottrazione e moltiplicazione per 0 sono perfettamente valide; solo la divisione per 0 va bloccata prima di eseguirla.'
      },
      {
        q: 'Quale sintassi è corretta per definire la costante simbolica MH pari a 60?',
        opts: ['#define MH = 60;', '#define MH 60', 'define MH 60;'],
        answer: 1,
        why: '#define è una direttiva di sostituzione testuale del preprocessore: niente = e niente ; finale.'
      },
      {
        q: 'Partendo dalle 20:30, che orario produce fuso.c per Teheran (+3 h 30 min)?',
        opts: [
          '24:00 di oggi.',
          '00:00 di domani.',
          '23:60 di oggi.'
        ],
        answer: 1,
        why: 'minTZ = 60 e oreTZ = 24: questo caso limite dimostra perché servono >= 60 e >= 24 (non >).'
      },
      {
        q: 'A partire da quale orario di partenza San Francisco (−9 h) passa dal giorno precedente (ieri) a oggi?',
        opts: ['08:00', '09:00 (diventa 00:00 di oggi)', '12:00'],
        answer: 1,
        why: 'Alle 08:59 si ha 8 - 9 = -1 → 23:59 di ieri; alle 09:00 si ha 9 - 9 = 0 → 00:00 di oggi.'
      },
      {
        q: 'Cosa stampa printf("%02d:%02d", 7, 5)?',
        opts: ['7:5', '07:05', '70:50'],
        answer: 1,
        why: '%02d formatta un intero su larghezza minima 2 con eventuale zero iniziale.'
      }
    ]);
  }

  function init() {
    initCalc();
    initTimezones();
    initCarry();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
