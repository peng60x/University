/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 06.3 Array di caratteri: vocali, somma cifre e sostituzione
 */
(function () {
  'use strict';

  var VOWEL_MAP = {
    A: '1', a: '1',
    E: '2', e: '2',
    I: '3', i: '3',
    O: '4', o: '4',
    U: '5', u: '5'
  };

  function stripWs(str) {
    return str.replace(/\s+/g, '');
  }

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ================= FIG. 1: ISPETTORE ASCII ================= */
  function initAscii() {
    var input = document.getElementById('asc-ch');
    var codeEl = document.getElementById('asc-code');
    var hexEl = document.getElementById('asc-hex');
    var digCard = document.getElementById('asc-dig-card');
    var digEl = document.getElementById('asc-dig');
    var digSub = document.getElementById('asc-dig-sub');
    var valCard = document.getElementById('asc-val-card');
    var valEl = document.getElementById('asc-val');
    var valSub = document.getElementById('asc-val-sub');
    var note = document.getElementById('asc-note');
    if (!input || !codeEl || !hexEl || !digCard || !digEl || !digSub || !valCard || !valEl || !valSub || !note) return;

    function render() {
      if (input.value.length === 0) {
        codeEl.textContent = '—';
        hexEl.textContent = 'Inserisci un carattere';
        digCard.className = 'out-card';
        digEl.textContent = '—';
        digSub.textContent = 'nessun input';
        valCard.className = 'out-card';
        valEl.textContent = '—';
        valSub.textContent = 'nessun input';
        note.textContent = 'Digita un carattere ASCII o usa uno dei pulsanti rapidi.';
        return;
      }
      var ch = input.value.charAt(0);
      var code = ch.charCodeAt(0);
      var isDig = code >= 48 && code <= 57;

      document.querySelectorAll('button[data-asc]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-asc') === ch);
      });

      codeEl.textContent = "'" + ch + "' → codice " + code;
      hexEl.textContent = '0x' + code.toString(16).toUpperCase() +
        (code > 127 ? ' · non ASCII (multi-byte in UTF-8)' : (isDig ? (' · diverso dall\'intero ' + (code - 48) + '!') : ''));

      digCard.className = isDig ? 'out-card is-ok' : 'out-card is-risk';
      digEl.className = isDig ? 'out-big ok-t' : 'out-big risk-t';
      digEl.textContent = isDig ? 'Sì (cifra decimale)' : 'No (non è una cifra)';
      digSub.textContent = isDig ? ('48 ≤ ' + code + ' ≤ 57') : (code + ' fuori da [48, 57]');

      valCard.className = isDig ? 'out-card is-ok' : 'out-card is-warn';
      valEl.className = isDig ? 'out-big ok-t' : 'out-big warn-t';
      valEl.textContent = isDig ? (code + ' − 48 = ' + (code - 48)) : (code + ' − 48 = ' + (code - 48) + ' (insensato!)');
      valSub.textContent = isDig ? 'Valore intero utilizzabile in s +=' : 'Mai sottrarre \'0\' senza controllo!';

      note.textContent = isDig
        ? 'Scrivere out[i] = ' + (code - 48) + ' salva un carattere di controllo (codice ' + (code - 48) + '), non il simbolo \'' + ch + '\' (codice ' + code + ').'
        : 'Poiché \'' + ch + '\' non è tra \'0\' e \'9\', la condizione lo ignora e non esegue ch - \'0\'.';
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-asc]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-asc');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: Es5.c VOCALI + SOMMA CIFRE ================= */
  function initEs5() {
    var input = document.getElementById('es5-in');
    var bugBtn = document.getElementById('es5-bug-btn');
    var outEl = document.getElementById('es5-out');
    var lenEl = document.getElementById('es5-len');
    var sumOkEl = document.getElementById('es5-sum-ok');
    var sumOkSub = document.getElementById('es5-sum-ok-sub');
    var bugCard = document.getElementById('es5-sum-bug-card');
    var sumBugEl = document.getElementById('es5-sum-bug');
    var sumBugSub = document.getElementById('es5-sum-bug-sub');
    var strip = document.getElementById('es5-strip');
    var note = document.getElementById('es5-note');
    if (!input || !bugBtn || !outEl || !lenEl || !sumOkEl || !sumOkSub || !bugCard || !sumBugEl || !sumBugSub || !strip || !note) return;

    var showBug = false;

    function render() {
      var chars = stripWs(input.value).split('');
      var skippedWs = input.value.length - chars.length;

      document.querySelectorAll('button[data-es5]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-es5') === input.value.trim());
      });

      bugBtn.classList.toggle('is-active', showBug);
      bugBtn.setAttribute('aria-pressed', showBug ? 'true' : 'false');
      bugBtn.textContent = showBug ? 'Nascondi evidenziazione bug' : "Evidenzia bug '1'..'5'";

      var outArr = [];
      var sumOk = 0;
      var sumBug = 0;
      var digCount = 0;
      var missedCount = 0;
      var cells = [];

      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        var isV = Object.prototype.hasOwnProperty.call(VOWEL_MAP, ch);
        var res = isV ? VOWEL_MAP[ch] : ch;
        outArr.push(res);

        var isDig = res >= '0' && res <= '9';
        var inBugRange = res >= '1' && res <= '5';
        var cls = 'ch-cell';
        if (isDig) {
          var v = res.charCodeAt(0) - 48;
          sumOk += v;
          digCount++;
          if (inBugRange) {
            sumBug += v;
            cls += isV ? ' is-vowel' : ' is-digit';
          } else {
            if (res !== '0') missedCount++;
            cls += (showBug && res !== '0') ? ' is-missed' : ' is-digit';
          }
        }
        cells.push(
          '<div class="' + cls + '">' +
          '<span class="ch-idx">' + i + '</span>' +
          '<span class="ch-in">' + escHtml(ch) + '</span>' +
          '<span class="ch-out">' + escHtml(res) + '</span>' +
          '</div>'
        );
      }

      outEl.textContent = outArr.length ? outArr.join('') : '—';
      lenEl.textContent = chars.length + ' caratteri non bianchi' + (skippedWs > 0 ? (' (' + skippedWs + ' spazi saltati da " %c")') : '');
      sumOkEl.textContent = String(sumOk);
      sumOkSub.textContent = digCount + (digCount === 1 ? ' cifra sommata' : ' cifre sommate');

      var diff = sumOk - sumBug;
      bugCard.className = diff !== 0 ? (showBug ? 'out-card is-risk' : 'out-card is-warn') : 'out-card is-ok';
      sumBugEl.className = diff !== 0 ? (showBug ? 'out-big risk-t' : 'out-big warn-t') : 'out-big ok-t';
      sumBugEl.textContent = String(sumBug);
      sumBugSub.textContent = diff !== 0
        ? ('Perde ' + diff + ' (' + missedCount + ' cifre 6..9 ignorate!)')
        : 'Coincide su questo input';

      strip.innerHTML = cells.join('');

      note.textContent = diff !== 0
        ? ('Attenzione! Es5.c originale salta ' + missedCount + ' cifre nell\'intervallo 6..9 perdendo ' + diff + ' punti (restituisce ' + sumBug + ' invece di ' + sumOk + ').')
        : 'Blu = vocale sostituita; verde = cifra già presente inclusa nella somma. Prova "Bug 6..9 (45 vs 15!)" per osservare l\'errore dell\'originale.';
    }

    input.addEventListener('input', render);
    bugBtn.addEventListener('click', function () {
      showBug = !showBug;
      render();
    });
    document.querySelectorAll('button[data-es5]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-es5');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: Es6.c SOSTITUZIONE OCCORRENZE ================= */
  function initEs6() {
    var input = document.getElementById('es6-in');
    var inC = document.getElementById('es6-c');
    var inR = document.getElementById('es6-r');
    var badge = document.getElementById('es6-badge');
    var strip = document.getElementById('es6-strip');
    var outEl = document.getElementById('es6-out');
    var note = document.getElementById('es6-note');
    if (!input || !inC || !inR || !badge || !strip || !outEl || !note) return;

    function render() {
      var chars = stripWs(input.value).split('');
      var c = inC.value.length > 0 ? inC.value.charAt(0) : '';
      var r = inR.value.length > 0 ? inR.value.charAt(0) : '';

      var curKey = input.value.trim() + '|' + c + '|' + r;
      document.querySelectorAll('button[data-es6]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-es6') === curKey);
      });

      var outArr = [];
      var hits = [];
      var cells = [];
      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        var match = c !== '' && r !== '' && ch === c;
        var res = match ? r : ch;
        outArr.push(res);
        if (match) hits.push(i);
        cells.push(
          '<div class="ch-cell' + (match ? ' is-repl' : '') + '">' +
          '<span class="ch-idx">' + i + '</span>' +
          '<span class="ch-in">' + escHtml(ch) + '</span>' +
          '<span class="ch-out">' + escHtml(res) + '</span>' +
          '</div>'
        );
      }

      strip.innerHTML = cells.join('');
      outEl.textContent = 'Array risultato: ' + (outArr.length ? outArr.join('') : '—');
      badge.className = hits.length > 0 ? 'chip ok' : 'chip';
      badge.textContent = hits.length + (hits.length === 1 ? ' sostituzione' : ' sostituzioni');

      if (!c || !r) {
        note.textContent = 'Inserisci sia il carattere da cercare (c) sia il carattere sostitutivo (r).';
      } else if (hits.length === 0) {
        note.textContent = 'Nessuna occorrenza esatta di \'' + c + '\' (confronto case-sensitive!): out[] risulta identico a in[].';
      } else if (c === r) {
        note.textContent = 'Poiché c e r coincidono (\'' + c + '\'), ' + hits.length + ' posizioni vengono riscritte con lo stesso carattere.';
      } else {
        note.textContent = 'Sostituite ' + hits.length + ' occorrenze di \'' + c + '\' con \'' + r + '\' agli indici [' + hits.join(', ') + ']; in[] rimane invariato.';
      }
    }

    [input, inC, inR].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-es6]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-es6').split('|');
        input.value = p[0];
        inC.value = p[1];
        inR.value = p[2];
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
        q: 'Perché non dobbiamo stampare char out[20] con printf("%s", out) in Es5.c e Es6.c?',
        opts: [
          'Perché tutte le 20 celle contengono dati e manca il terminatore nullo \'\\0\'.',
          'Perché %s stampa solo numeri interi.',
          'Perché %c è più lento di %s.'
        ],
        answer: 0,
        why: 'Senza \'\\0\' garantito, printf("%s") continuerebbe a leggere oltre i limiti dell’array.'
      },
      {
        q: 'A cosa serve lo spazio iniziale nel formato scanf(" %c", &in[i])?',
        opts: [
          'A memorizzare uno spazio davanti a ogni lettera.',
          'A saltare eventuali spazi bianchi, tabulazioni e caratteri di fine riga (Invio).',
          'A convertire automaticamente le minuscole in maiuscole.'
        ],
        answer: 1,
        why: 'Permette di inserire i caratteri consecutivi, separati da spazi o uno per riga; però impedisce di acquisire lo spazio come dato.'
      },
      {
        q: 'Qual è la differenza tra out[i] = \'1\' e out[i] = 1?',
        opts: [
          'Nessuna, sono identici in C.',
          '\'1\' è il carattere cifra (codice ASCII 49); 1 è un carattere di controllo con codice 1.',
          '\'1\' occupa 4 byte mentre 1 occupa 1 byte.'
        ],
        answer: 1,
        why: 'Nell’array di caratteri occorre salvare il simbolo testuale \'1\'.'
      },
      {
        q: 'Qual è l’errore nella condizione if (in[i] == \'A\' || \'a\')?',
        opts: [
          '\'a\' è una costante diversa da zero, quindi la condizione risulta sempre vera.',
          'Non si può usare || con i caratteri.',
          'Controlla solo le maiuscole.'
        ],
        answer: 0,
        why: 'Va ripetuto esplicitamente il confronto: in[i] == \'A\' || in[i] == \'a\'.'
      },
      {
        q: 'Quale bug contiene il sorgente originale Es5.c nel calcolo della somma?',
        opts: [
          'Somma direttamente out[i] senza sottrarre \'0\'.',
          'Controlla solo \'1\'..\'5\', ignorando eventuali cifre \'6\'..\'9\' già presenti in input.',
          'Azzera s a ogni iterazione.'
        ],
        answer: 1,
        why: 'Su AeIoU67890BCDFGHJKLM restituisce 15 invece di 45; la condizione corretta è out[i] >= \'0\' && out[i] <= \'9\'.'
      },
      {
        q: 'Quanto restituisce out[i] - \'0\' se out[i] vale \'4\'?',
        opts: ['52', '4', '48'],
        answer: 1,
        why: 'In ASCII 52 − 48 = 4, e la disposizione consecutiva delle cifre è garantita dallo standard C.'
      },
      {
        q: 'Perché in Es6.c il ramo else { out[i] = in[i]; } è indispensabile?',
        opts: [
          'Altrimenti le celle diverse da c restano non inizializzate in out[].',
          'Per aggiornare il valore di c.',
          'Per fermare il ciclo alla prima occorrenza.'
        ],
        answer: 0,
        why: 'Ogni posizione dell’array risultato deve ricevere un valore definito.'
      },
      {
        q: 'In Es6.c, con input LAB-PROGRAMMAZIONE-1, c = \'r\', r = \'F\', cosa si ottiene?',
        opts: [
          'LAB-PFOGFAMMAZIONE-1',
          'LAB-PROGRAMMAZIONE-1 (nessuna sostituzione)',
          'Errore di esecuzione'
        ],
        answer: 1,
        why: 'Il confronto in[i] == c è case-sensitive: \'R\' e \'r\' sono caratteri distinti.'
      }
    ]);
  }

  function init() {
    initAscii();
    initEs5();
    initEs6();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
