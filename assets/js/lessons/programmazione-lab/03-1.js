/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.1 Costrutti condizionali, caratteri e anno bisestile
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;

  /* ================= FIG. 1: else if vs if INDIPENDENTI ================= */
  function initSelCompare() {
    var group = document.getElementById('sel-n-btns');
    var chainEl = document.getElementById('sn-chain');
    var indepEl = document.getElementById('sn-indep');
    if (!group || !chainEl || !indepEl) return;

    function render(val) {
      var n = parseInt(val, 10);
      var chain = n > 0 ? 'Positivo' : (n < 0 ? 'Negativo' : 'Zero');
      var parts = [];
      if (n > 0) parts.push('Positivo');
      if (n % 2 === 0) parts.push('Pari');
      chainEl.textContent = chain;
      indepEl.textContent = parts.length ? parts.join(' + ') : '(nessuna stampa)';
    }

    UI.tabs(group, 'button[data-sn]', function (btn) {
      render(btn.getAttribute('data-sn'));
    });
    render('10');
  }

  /* ================= FIG. 2: TRAPPOLE LOGICHE ================= */
  function initTraps() {
    var group = document.getElementById('trap-btns');
    var leftCard = document.getElementById('trp-left');
    var lLbl = document.getElementById('trp-l-lbl');
    var lCode = document.getElementById('trp-l-code');
    var lDesc = document.getElementById('trp-l-desc');
    var rLbl = document.getElementById('trp-r-lbl');
    var rCode = document.getElementById('trp-r-code');
    var rDesc = document.getElementById('trp-r-desc');
    if (!group || !leftCard || !lLbl || !lCode || !lDesc || !rLbl || !rCode || !rDesc) return;

    var traps = {
      range: {
        cls: 'out-card is-risk',
        lLbl: 'Scrittura errata',
        lCode: '1 <= n <= 10',
        lDesc: 'Con n = 50: prima (1 <= 50) = 1, poi (1 <= 10) = 1 (SEMPRE vero!).',
        rLbl: 'Forma corretta in C',
        rCode: 'n >= 1 && n <= 10',
        rDesc: 'Con n = 50: (50 >= 1) vero, (50 <= 10) falso → risultato 0 (falso).'
      },
      or: {
        cls: 'out-card is-risk',
        lLbl: 'Scrittura errata',
        lCode: 'n == 1 || 2',
        lDesc: 'Il 2 da solo è diverso da zero (vero!): con n = 99 vale (0 || 2) = 1 (SEMPRE vero!).',
        rLbl: 'Forma corretta in C',
        rCode: 'n == 1 || n == 2',
        rDesc: 'Con n = 99: entrambi i confronti danno 0 → risultato 0 (falso).'
      },
      assign: {
        cls: 'out-card is-risk',
        lLbl: 'Assegnamento per errore',
        lCode: 'if (x = 5)',
        lDesc: 'Assegna 5 a x; l’espressione vale 5 (diverso da 0), quindi il ramo è SEMPRE eseguito!',
        rLbl: 'Confronto corretto',
        rCode: 'if (x == 5)',
        rDesc: 'Non modifica x e risulta 1 (vero) soltanto se x vale effettivamente 5.'
      },
      sc: {
        cls: 'out-card is-warn',
        lLbl: 'Senza guardia (rischio crash)',
        lCode: 'a / b > 2',
        lDesc: 'Con b = 0 esegue una divisione intera per zero: comportamento indefinito / crash.',
        rLbl: 'Con cortocircuito &&',
        rCode: 'b != 0 && a / b > 2',
        rDesc: 'Con b = 0: (b != 0) è 0 (falso), quindi a / b NON viene valutata e il programma è sicuro.'
      }
    };

    function render(key) {
      var t = traps[key];
      if (!t) return;
      leftCard.className = t.cls;
      lLbl.textContent = t.lLbl;
      lCode.textContent = t.lCode;
      lDesc.textContent = t.lDesc;
      rLbl.textContent = t.rLbl;
      rCode.textContent = t.rCode;
      rDesc.textContent = t.rDesc;
    }

    UI.tabs(group, 'button[data-trp]', function (btn) {
      render(btn.getAttribute('data-trp'));
    });
    render('range');
  }

  /* ================= FIG. 3: CLASSIFICATORE ASCII ================= */
  function initClassifier() {
    var input = document.getElementById('cl-in');
    var asciiEl = document.getElementById('cl-ascii');
    var alphaCard = document.getElementById('cl-alpha');
    var alphaV = document.getElementById('cl-alpha-v');
    var digitCard = document.getElementById('cl-digit');
    var digitV = document.getElementById('cl-digit-v');
    var resCard = document.getElementById('cl-res');
    var resV = document.getElementById('cl-res-v');
    var noteEl = document.getElementById('cl-note');
    if (!input || !asciiEl || !alphaCard || !alphaV || !digitCard || !digitV || !resCard || !resV || !noteEl) return;

    function formatChar(c, code) {
      if (c === ' ') return "' ' (spazio)";
      if (code < 32 || code === 127) return 'codice ' + code;
      return "'" + c + "'";
    }

    function render() {
      var raw = input.value;
      if (!raw.length) {
        asciiEl.textContent = 'ASCII: — (inserisci 1 carattere)';
        alphaCard.className = 'out-card';
        alphaV.className = 'out-big';
        alphaV.textContent = '—';
        digitCard.className = 'out-card';
        digitV.className = 'out-big';
        digitV.textContent = '—';
        resCard.className = 'out-card';
        resV.className = 'out-big';
        resV.textContent = 'In attesa';
        noteEl.textContent = 'Digita un carattere oppure usa uno dei pulsanti di esempio (incluso lo spazio).';
        return;
      }

      var c = raw.charAt(0);
      var code = c.charCodeAt(0);
      var isLower = code >= 97 && code <= 122;
      var isUpper = code >= 65 && code <= 90;
      var isAlpha = isLower || isUpper;
      var isDigit = !isAlpha && code >= 48 && code <= 57;
      var inGap = code > 90 && code < 97;

      asciiEl.textContent = code > 127
        ? 'Unicode: ' + code + ' (non-ASCII, ' + formatChar(c, code) + ')'
        : 'ASCII: ' + code + ' (' + formatChar(c, code) + ')';

      alphaCard.className = isAlpha ? 'out-card is-accent' : 'out-card';
      alphaV.className = isAlpha ? 'out-big accent-t' : 'out-big';
      alphaV.textContent = isAlpha ? 'VERO (1)' : 'FALSO (0)';

      if (isAlpha) {
        digitCard.className = 'out-card';
        digitV.className = 'out-big';
        digitV.textContent = '(non valutato)';
        resCard.className = 'out-card is-ok';
        resV.className = 'out-big ok-t';
        resV.textContent = 'Lettera';
        noteEl.textContent = isLower
          ? "Il primo intervallo 'a'..'z' è vero: cortocircuito sull'OR, quindi 'A'..'Z' e le cifre non vengono controllati."
          : "Il primo intervallo 'a'..'z' è falso, il secondo 'A'..'Z' è vero: la catena si ferma senza controllare le cifre.";
      } else if (isDigit) {
        digitCard.className = 'out-card is-accent';
        digitV.className = 'out-big accent-t';
        digitV.textContent = 'VERO (1)';
        resCard.className = 'out-card is-ok';
        resV.className = 'out-big ok-t';
        resV.textContent = 'Cifra';
        noteEl.textContent = "Entrambi gli intervalli alfabetici sono falsi; c è compreso in '0'..'9' (48–57), quindi è classificato come cifra.";
      } else {
        digitCard.className = 'out-card';
        digitV.className = 'out-big';
        digitV.textContent = 'FALSO (0)';
        resCard.className = inGap ? 'out-card is-warn' : 'out-card is-accent';
        resV.className = inGap ? 'out-big warn-t' : 'out-big accent-t';
        resV.textContent = 'Speciale';
        if (inGap) {
          noteEl.textContent = 'Attenzione! ' + formatChar(c, code) + " ha codice " + code + ", che sta tra 'Z' (90) e 'a' (97): un errato (c >= 'A' && c <= 'z') lo scambierebbe per lettera!";
        } else if (c === ' ') {
          noteEl.textContent = 'Lo spazio (ASCII 32) viene letto solo perché scanf("%c", &c) non ha uno spazio iniziale nel formato.';
        } else {
          noteEl.textContent = 'Nessuno degli intervalli alfabetici o numerici è vero: il ramo else classifica il carattere come speciale.';
        }
      }
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-cl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-cl');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 4: SIMULATORE ANNO BISESTILE ================= */
  function initLeapYear() {
    var input = document.getElementById('yr-in');
    var badge = document.getElementById('yr-badge');
    var n400 = document.getElementById('ly-400');
    var n100 = document.getElementById('ly-100');
    var n4 = document.getElementById('ly-4');
    var nYes = document.getElementById('ly-yes');
    var nNo = document.getElementById('ly-no');
    var r400 = document.getElementById('ly-r400');
    var r100 = document.getElementById('ly-r100');
    var r4 = document.getElementById('ly-r4');
    var exprEl = document.getElementById('yr-expr');
    var noteEl = document.getElementById('yr-note');
    if (!input || !badge || !n400 || !n100 || !n4 || !nYes || !nNo || !r400 || !r100 || !r4 || !exprEl || !noteEl) return;

    function setCls(el, cls) {
      el.setAttribute('class', cls);
    }

    function render() {
      var raw = input.value.trim();
      var y = raw === '' ? NaN : Number(raw);
      if (!isFinite(y) || Math.floor(y) !== y) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        r400.textContent = 'r = —';
        r100.textContent = 'r = —';
        r4.textContent = 'r = —';
        setCls(n400, 'ly-node is-dim');
        setCls(n100, 'ly-node is-dim');
        setCls(n4, 'ly-node is-dim');
        setCls(nYes, 'ly-node is-dim');
        setCls(nNo, 'ly-node is-dim');
        exprEl.textContent = '(anno % 4 == 0 && anno % 100 != 0) || (anno % 400 == 0) → —';
        noteEl.textContent = 'Inserisci un numero intero (es. 1900, 2000, 2024).';
        return;
      }

      var rem400 = y % 400;
      var rem100 = y % 100;
      var rem4 = y % 4;
      var d400 = rem400 === 0;
      var d100 = rem100 === 0;
      var d4 = rem4 === 0;
      var leap = (d4 && !d100) || d400;

      r400.textContent = 'r = ' + rem400;
      r100.textContent = 'r = ' + rem100;
      r4.textContent = 'r = ' + rem4;

      setCls(n400, 'ly-node is-lit');
      if (d400) {
        setCls(n100, 'ly-node is-dim');
        setCls(n4, 'ly-node is-dim');
        setCls(nYes, 'ly-node is-win-ok');
        setCls(nNo, 'ly-node is-dim');
      } else if (d100) {
        setCls(n100, 'ly-node is-lit');
        setCls(n4, 'ly-node is-dim');
        setCls(nYes, 'ly-node is-dim');
        setCls(nNo, 'ly-node is-win-no');
      } else {
        setCls(n100, 'ly-node is-lit');
        setCls(n4, 'ly-node is-lit');
        setCls(nYes, leap ? 'ly-node is-win-ok' : 'ly-node is-dim');
        setCls(nNo, leap ? 'ly-node is-dim' : 'ly-node is-win-no');
      }

      badge.className = leap ? 'chip ok' : 'chip risk';
      badge.textContent = leap ? 'Bisestile (1)' : 'Non bisestile (0)';
      exprEl.textContent = '(' + y + ' % 4 == 0 && ' + y + ' % 100 != 0) || (' + y + ' % 400 == 0) → ' + (leap ? '1' : '0');

      var prefix = y < 1 ? 'Nota: il calendario gregoriano vale per anno ≥ 1. ' : '';
      if (d400) {
        noteEl.textContent = prefix + y + ' è multiplo di 400: nella catena si ferma al primo test (Stampa 1).';
      } else if (d100) {
        noteEl.textContent = prefix + y + ' è un secolo non divisibile per 400: pur essendo multiplo di 4, NON è bisestile (Stampa 0).';
      } else if (d4) {
        noteEl.textContent = prefix + 'Cortocircuito: (' + y + ' % 4 == 0 && ' + y + ' % 100 != 0) è vero, quindi (% 400 == 0) non deve essere valutata (Stampa 1).';
      } else {
        noteEl.textContent = prefix + y + ' non è divisibile per 4 né per 400: risultato 0 (Stampa 0).';
      }
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-yr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-yr');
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
        q: 'Qual è la differenza tra una catena if / else if / else e più istruzioni if separate?',
        opts: [
          'Nessuna: il compilatore le traduce nello stesso modo.',
          'La catena else if esegue al più un solo ramo (il primo vero); più if separati vengono valutati tutti indipendentemente.',
          'else if può gestire al massimo due condizioni.'
        ],
        answer: 1,
        why: 'Con n = 10, due if separati (n > 0) e (n % 2 == 0) stampano entrambi; una catena else if si ferma al primo ramo vero.'
      },
      {
        q: 'Cosa succede se si scrive per errore if (x = 5) invece di if (x == 5)?',
        opts: [
          'Il C segnala sempre errore di sintassi e non compila.',
          'Assegna 5 a x e la condizione vale 5 (diverso da 0, quindi sempre vera).',
          'Confronta x con 5 senza modificare x.'
        ],
        answer: 1,
        why: 'In C l’assegnamento è un’espressione il cui valore è quello assegnato; con -Wall GCC emette un avvertimento utile.'
      },
      {
        q: 'Come viene valutata l’espressione 1 <= n <= 10 quando n = 50?',
        opts: [
          '0 (falso), perché 50 non sta tra 1 e 10.',
          '1 (vero), perché (1 <= 50) produce 1 e poi (1 <= 10) è ancora vero.',
          'Errore di compilazione.'
        ],
        answer: 1,
        why: 'In C i confronti non si concatenano: occorre scrivere n >= 1 && n <= 10.'
      },
      {
        q: 'Perché in esercizio_01.c si usa scanf("%c", &c) senza spazio iniziale nel formato?',
        opts: [
          'Perché lo spazio iniziale sarebbe un errore di sintassi.',
          'Perché anche il carattere spazio deve poter essere letto e classificato come speciale.',
          'Perché %c salta già automaticamente tutti gli spazi.'
        ],
        answer: 1,
        why: 'A differenza di altri esercizi in cui si vuole saltare \\n con " %c", qui si legge un singolo carattere qualunque.'
      },
      {
        q: 'Perché non conviene scrivere (c >= \'A\' && c <= \'z\') per riconoscere una lettera?',
        opts: [
          'Perché in C non si possono confrontare variabili char.',
          'Perché in ASCII tra \'Z\' (90) e \'a\' (97) ci sono simboli non alfabetici come [, ] e _.',
          'Perché \'A\' è maggiore di \'z\' in ASCII.'
        ],
        answer: 1,
        why: 'Servono due intervalli separati uniti da ||: (c >= \'a\' && c <= \'z\') || (c >= \'A\' && c <= \'Z\').'
      },
      {
        q: 'Quali dei seguenti anni sono bisestili secondo la regola gregoriana?',
        opts: [
          '1900, 2000 e 2024.',
          '2000 e 2024 (1900 non è bisestile).',
          'Solo 2024 (nessun secolo è bisestile).'
        ],
        answer: 1,
        why: 'I secoli divisibili per 100 sono bisestili soltanto se divisibili anche per 400: 2000 sì, 1900 no.'
      },
      {
        q: 'Nella catena if / else if per l’anno bisestile, in quale ordine vanno controllati i divisori?',
        opts: [
          '4 → 100 → 400.',
          '400 → 100 → 4.',
          'L’ordine è indifferente.'
        ],
        answer: 1,
        why: 'Se si controllasse % 4 per primo, 1900 verrebbe intercettato e stampato erroneamente come bisestile.'
      },
      {
        q: 'Quale intestazione di main è conforme allo standard C per un programma console (hosted)?',
        opts: [
          'void main()',
          'int main(void) con return 0; (o return 1; su errore)',
          'main() senza tipo di ritorno'
        ],
        answer: 1,
        why: 'In C standard un programma hosted deve restituire un int al sistema operativo per segnalare l’esito.'
      }
    ]);
  }

  function init() {
    initSelCompare();
    initTraps();
    initClassifier();
    initLeapYear();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
