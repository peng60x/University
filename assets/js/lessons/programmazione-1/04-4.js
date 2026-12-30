/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.4 Fattoriale, binomiale e validazione degli interi
 */
(function () {
  'use strict';

  /* Fig. 2 — Simulatore dei 7 controlli di leggi_non_negativo() */
  function initValidatorSim() {
    var inp = document.getElementById('val-inp');
    var out = document.getElementById('val-out');
    var eofBtn = document.getElementById('val-eof');
    if (!inp || !out) return;

    var INT_MAX = 2147483647;

    function validate(raw) {
      if (raw.length > 126) {
        return { cls: 'is-risk', text: 'RIFIUTATO · Input troppo lungo (> buffer 128 byte).\nAzione: consuma il resto della riga e riprova.' };
      }
      var trimmedLead = raw.replace(/^\s+/, '');
      if (trimmedLead === '') {
        return { cls: 'is-warn', text: 'RIFIUTATO · Riga vuota (fine == linea).\nAzione: "Intero non valido. Riprova."' };
      }
      var m = trimmedLead.match(/^([+-]?\d+)([\s\S]*)$/);
      if (!m) {
        return { cls: 'is-risk', text: 'RIFIUTATO · Nessuna cifra iniziale (fine == linea).\nAzione: "Intero non valido. Riprova."' };
      }
      var numStr = m[1];
      var rest = m[2];
      var big = BigInt(numStr);
      if (big < BigInt(0)) {
        return { cls: 'is-risk', text: 'RIFIUTATO · valore < 0 (' + numStr + ').\nAzione: "Intero non valido. Riprova."' };
      }
      if (big > BigInt(INT_MAX)) {
        return { cls: 'is-risk', text: 'RIFIUTATO · supera INT_MAX (' + INT_MAX + ') o ERANGE.\nAzione: "Intero non valido. Riprova."' };
      }
      if (rest.trim() !== '') {
        return { cls: 'is-warn', text: 'RIFIUTATO · Caratteri residui dopo il numero: "' + rest.trim() + '".\nAzione: "Inserisci un solo intero. Riprova."' };
      }
      var val = Number(big);
      return {
        cls: 'is-ok',
        text: 'ACCETTATO · return ' + val + ';\n(superati tutti i 7 controlli di fgets + strtol)'
      };
    }

    function render() {
      var res = validate(inp.value);
      out.className = 'sim-out ' + res.cls;
      out.textContent = res.text;
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-vi]').forEach(function (b) {
      b.addEventListener('click', function () {
        inp.value = b.getAttribute('data-vi');
        render();
      });
    });
    if (eofBtn) {
      eofBtn.addEventListener('click', function () {
        out.className = 'sim-out is-risk';
        out.textContent = 'EOF / errore di lettura: fgets restituisce NULL.\nleggi_non_negativo() → return -1;\nIl chiamante deve interrompere l\'acquisizione.';
      });
    }
    render();
  }

  /* Fig. 3 — Dialogo completo Es. 6 */
  function initDialogSim() {
    var out = document.getElementById('dlg-out');
    var playBtn = document.getElementById('dlg-play');
    var nextBtn = document.getElementById('dlg-next');
    var resetBtn = document.getElementById('dlg-reset');
    if (!out) return;

    var LINES = [
      'Valore di n (massimo 20):',
      'Inserisci un intero non negativo: -4\n→ leggi_non_negativo: Intero non valido. Riprova.',
      'Inserisci un intero non negativo: 21\n→ main: n deve essere al massimo 20.',
      'Valore di n (massimo 20):\nInserisci un intero non negativo: 5  (OK: n = 5)',
      'Valore di k (massimo 5):\nInserisci un intero non negativo: 7\n→ main: k deve essere minore o uguale a n.',
      'Valore di k (massimo 5):\nInserisci un intero non negativo: 2  (OK: k = 2)',
      'binomiale(5, 2) = fattoriale(5) / (fattoriale(2) * fattoriale(3)) = 120 / (2 × 6) = 10\nCoefficiente binomiale: 10'
    ];

    var step = 1;
    var timer = null;

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.textContent = '▶ Avvia esempio';
    }

    function render() {
      out.textContent = LINES.slice(0, step).join('\n');
      nextBtn.disabled = step >= LINES.length;
    }

    nextBtn.addEventListener('click', function () {
      stop();
      if (step < LINES.length) { step++; render(); }
    });
    resetBtn.addEventListener('click', function () {
      stop();
      step = 1;
      render();
    });
    playBtn.addEventListener('click', function () {
      if (timer) { stop(); return; }
      if (step >= LINES.length) { step = 1; render(); }
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        if (step >= LINES.length) { stop(); return; }
        step++;
        render();
      }, 950);
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il massimo fattoriale rappresentabile in un int con segno a 32 bit?',
        opts: ['10!', '12! (479001600)', '20!'],
        answer: 1,
        why: '13! = 6227020800 supera il limite di int a 32 bit; con unsigned long long (64 bit) si arriva a 20!.'
      },
      {
        q: 'Perché leggi_non_negativo() non dovrebbe includere il controllo n > MAX_N?',
        opts: [
          'Per mantenerla generica e riutilizzabile in altri programmi; i vincoli del problema (n <= 20) spettano al main.',
          'Perché #define non funziona nelle funzioni.',
          'Perché MAX_N vale solo per float.'
        ],
        answer: 0,
        why: 'Separare validazione generica e vincoli specifici è il cuore della scomposizione funzionale.'
      },
      {
        q: 'Perché l\'esercizio 6 usa leggi_non_negativo() e non leggi_positivo()?',
        opts: [
          'Perché il coefficiente binomiale ammette n = 0 e k = 0 (C(n, 0) = C(n, n) = 1).',
          'Perché leggi_positivo() non controlla l\'input.',
          'Solo per comodità.'
        ],
        answer: 0,
        why: 'leggi_positivo() rifiuterebbe lo 0, escludendo casi matematicamente validi.'
      },
      {
        q: 'Che cosa indica il valore restituito -1 da leggi_non_negativo()?',
        opts: [
          'Che l\'utente ha digitato -1.',
          'Fine del flusso (EOF) o errore di lettura: il chiamante deve interrompere l\'acquisizione.',
          'Che il numero è 0.'
        ],
        answer: 1,
        why: 'Poiché -1 non può essere un intero non negativo valido, viene usato come segnale di interruzione.'
      },
      {
        q: 'Perché un semplice do { scanf("%d", &n); } while (n < 0); fallisce se l\'utente scrive "abc"?',
        opts: [
          'Perché "abc" può restare nel buffer di input causando ripetizioni infinite.',
          'Perché scanf non accetta cicli do-while.',
          'Perché int diventa negativo automaticamente.'
        ],
        answer: 0,
        why: 'Usare fgets + strtol consente di leggere l\'intera riga e validare formato, overflow e caratteri residui.'
      },
      {
        q: 'Come funziona leggi_positivo() nell\'esercizio 5?',
        opts: [
          'Duplica tutto il codice di fgets + strtol.',
          'Chiama leggi_non_negativo(), propaga -1 su errore e ripete se riceve 0.',
          'Modifica direttamente n nel main tramite puntatore.'
        ],
        answer: 1,
        why: 'Riutilizza la funzione già pronta senza duplicare codice.'
      }
    ]);
  }

  function init() {
    initValidatorSim();
    initDialogSim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
