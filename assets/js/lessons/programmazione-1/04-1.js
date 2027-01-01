/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.1 I sottoprogrammi: funzioni, prototipi, definizione e chiamata
 */
(function () {
  'use strict';

  /* Fig. 3 — Traccia dei 6 passi di una chiamata */
  function initCallStepper() {
    var wrap = document.getElementById('cs-steps');
    var out = document.getElementById('cs-out');
    var prevBtn = document.getElementById('cs-prev');
    var nextBtn = document.getElementById('cs-next');
    if (!wrap || !out) return;

    var x = 4, y = 7;
    var step = 0; // 0..5

    function getSteps() {
      var s = x + y;
      return [
        { k: '01', lbl: 'Valuta argomenti', desc: 'Nel main si valutano i parametri attuali: ' + x + ' e ' + y + '.' },
        { k: '02', lbl: 'Inizializza formali', desc: 'Si copiano i valori nei parametri formali della funzione: a = ' + x + ', b = ' + y + '.' },
        { k: '03', lbl: 'Salta nel corpo', desc: 'Il controllo passa alla definizione di somma(int a, int b).' },
        { k: '04', lbl: 'Esegue istruzioni', desc: 'Si calcola a + b = ' + x + ' + ' + y + ' = ' + s + '.' },
        { k: '05', lbl: 'return ' + s, desc: 'La funzione termina e restituisce ' + s + ' al chiamante.' },
        { k: '06', lbl: 'Riprende main', desc: 'main riceve ' + s + ', lo memorizza in risultato e prosegue alla riga successiva.' }
      ];
    }

    function render() {
      var list = getSteps();
      wrap.innerHTML = list.map(function (it, idx) {
        var cls = 'step-pill' + (idx < step ? ' is-done' : (idx === step ? ' is-cur' : ''));
        return '<div class="' + cls + '"><strong>' + it.k + '</strong>' + it.lbl + '</div>';
      }).join('');
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= list.length - 1;
      out.textContent = 'Passo ' + (step + 1) + ' / 6 · ' + list[step].lbl + '\n' + list[step].desc;
    }

    prevBtn.addEventListener('click', function () { if (step > 0) { step--; render(); } });
    nextBtn.addEventListener('click', function () { if (step < 5) { step++; render(); } });
    document.querySelectorAll('[data-cs]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-cs').split(',');
        x = parseInt(p[0], 10);
        y = parseInt(p[1], 10);
        step = 0;
        document.querySelectorAll('[data-cs]').forEach(function (t) { t.classList.toggle('is-playing', t === b); });
        render();
      });
    });
    render();
  }

  /* Fig. 4 — Calcolatore coefficiente binomiale con BigInt */
  function initBinomLab() {
    var nInp = document.getElementById('bn-n');
    var kInp = document.getElementById('bn-k');
    var calls = document.getElementById('bn-calls');
    var out = document.getElementById('bn-out');
    if (!nInp || !kInp || !calls || !out) return;

    function fact(m) {
      var res = BigInt(1);
      for (var i = 1; i <= m; i++) res *= BigInt(i);
      return res;
    }

    function render() {
      var n = parseInt(nInp.value, 10);
      var k = parseInt(kInp.value, 10);
      if (isNaN(n) || isNaN(k)) {
        calls.innerHTML = '';
        out.className = 'sim-out is-warn';
        out.textContent = 'Inserisci due numeri interi n e k (0 <= k <= n <= 20).';
        return;
      }

      if (n < 0 || k < 0 || k > n) {
        calls.innerHTML = '';
        out.className = 'sim-out is-risk';
        out.textContent = 'Dati fuori dal dominio: richiesto 0 <= k <= n <= 20.';
        return;
      }
      if (n > 20) {
        calls.innerHTML = '';
        out.className = 'sim-out is-warn';
        out.textContent = 'Supera il limite adottato (MAX_N = 20): ' + n + '! va in overflow su unsigned long long a 64 bit.';
        return;
      }

      var fn = fact(n);
      var fk = fact(k);
      var fnk = fact(n - k);
      var coeff = fn / (fk * fnk);

      calls.innerHTML =
        '<div class="binom-card"><span class="bc-call">fattoriale(' + n + ')</span><span class="bc-val">' + fn.toString() + '</span></div>' +
        '<div class="binom-card"><span class="bc-call">fattoriale(' + k + ')</span><span class="bc-val">' + fk.toString() + '</span></div>' +
        '<div class="binom-card"><span class="bc-call">fattoriale(' + (n - k) + ')</span><span class="bc-val">' + fnk.toString() + '</span></div>';

      out.className = 'sim-out is-ok';
      out.textContent =
        'C(' + n + ', ' + k + ') = ' + n + '! / (' + k + '! · ' + (n - k) + '!)\n' +
        'Coefficiente binomiale: ' + coeff.toString();
    }

    nInp.addEventListener('input', render);
    kInp.addEventListener('input', render);
    document.querySelectorAll('[data-bn]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-bn').split(',');
        nInp.value = p[0];
        kInp.value = p[1];
        render();
      });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'In C17, come si dichiara correttamente il prototipo di una funzione che non restituisce valori e non accetta parametri?',
        opts: ['void messaggio();', 'void messaggio(void);', 'messaggio(void) {}'],
        answer: 1,
        why: 'Il primo void indica nessun valore di ritorno; (void) specifica esplicitamente zero parametri in C17.'
      },
      {
        q: 'Qual è la differenza principale tra printf e return in una funzione?',
        opts: [
          'Nessuna: entrambi consegnano il risultato al chiamante.',
          'printf visualizza dati a video; return termina la funzione e consegna un valore utilizzabile in espressioni dal chiamante.',
          'return stampa solo numeri interi.'
        ],
        answer: 1,
        why: 'Se il chiamante deve riusare il risultato in un calcolo, occorre una funzione che restituisca il valore con return.'
      },
      {
        q: 'È corretto mettere un punto e virgola subito dopo l\'intestazione nella DEFINIZIONE di una funzione?',
        opts: ['Sì, è obbligatorio.', 'No: il punto e virgola chiude il prototipo, non la definizione.', 'Solo per funzioni void.'],
        answer: 1,
        why: 'Nella definizione il corpo tra graffe segue direttamente l\'intestazione.'
      },
      {
        q: 'È ammesso usare return; (senza espressione) in una funzione void?',
        opts: [
          'Sì, termina immediatamente l\'esecuzione della funzione void.',
          'No, causa sempre errore di compilazione.',
          'Solo dentro al main.'
        ],
        answer: 0,
        why: 'Contrariamente a una semplificazione di alcune slide, return; senza espressione è valido in una funzione void.'
      },
      {
        q: 'In una chiamata int z = somma(x, y); cosa sono x e y rispetto ad a e b nella definizione?',
        opts: [
          'x e y sono i parametri formali; a e b sono i parametri attuali.',
          'x e y sono i parametri attuali (argomenti); a e b sono i parametri formali.',
          'Sono entrambi variabili globali.'
        ],
        answer: 1,
        why: 'I parametri formali stanno nell\'intestazione della definizione; gli argomenti sono passati al momento della chiamata.'
      },
      {
        q: 'Con 0 <= k <= n <= 20, quanto vale il coefficiente binomiale C(20, 10)?',
        opts: ['184756', '10', 'Non è rappresentabile in unsigned long long'],
        answer: 0,
        why: '20! è esattamente rappresentabile in unsigned long long (64 bit), quindi C(20, 10) = 184756 è esatto.'
      }
    ]);
  }

  function init() {
    initCallStepper();
    initBinomLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
