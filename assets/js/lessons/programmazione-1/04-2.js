/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.2 Visibilità, record di attivazione e stack
 */
(function () {
  'use strict';

  /* Fig. 1 — Simulatore Stack LIFO main -> a -> b -> c */
  function initStackSim() {
    var well = document.getElementById('st-well');
    var desc = document.getElementById('st-desc');
    var out = document.getElementById('st-out');
    var pos = document.getElementById('st-pos');
    var prevBtn = document.getElementById('st-prev');
    var nextBtn = document.getElementById('st-next');
    var resetBtn = document.getElementById('st-reset');
    if (!well || !desc || !out) return;

    var STATES = [
      { stack: ['main'], desc: 'Passo 1 · Entrata in main\nPresente solo il record di main. Pronto a chiamare a().', lines: [] },
      { stack: ['main', 'a'], desc: 'Passo 2 · PUSH a()\nmain resta sospeso. a stampa "Esecuzione di a" e chiama b().', lines: ['Esecuzione di a'] },
      { stack: ['main', 'a', 'b'], desc: 'Passo 3 · PUSH b()\na resta sospeso. b stampa "Esecuzione di b" e chiama c().', lines: ['Esecuzione di a', 'Esecuzione di b'] },
      { stack: ['main', 'a', 'b', 'c'], desc: 'Passo 4 · PUSH c() (profondità massima: 4)\nc stampa "Esecuzione di c" e "Termine di c", poi termina.', lines: ['Esecuzione di a', 'Esecuzione di b', 'Esecuzione di c', 'Termine di c'] },
      { stack: ['main', 'a', 'b'], desc: 'Passo 5 · POP c() → riprende b()\nb riprende dopo c(), stampa "Termine di b" e termina.', lines: ['Esecuzione di a', 'Esecuzione di b', 'Esecuzione di c', 'Termine di c', 'Termine di b'] },
      { stack: ['main', 'a'], desc: 'Passo 6 · POP b() → riprende a()\na riprende dopo b(), stampa "Termine di a" e termina.', lines: ['Esecuzione di a', 'Esecuzione di b', 'Esecuzione di c', 'Termine di c', 'Termine di b', 'Termine di a'] },
      { stack: ['main'], desc: 'Passo 7 · POP a() → riprende main()\nmain esegue return 0;.', lines: ['Esecuzione di a', 'Esecuzione di b', 'Esecuzione di c', 'Termine di c', 'Termine di b', 'Termine di a'] },
      { stack: [], desc: 'Passo 8 · POP main()\nNessun record attivo: programma terminato correttamente.', lines: ['Esecuzione di a', 'Esecuzione di b', 'Esecuzione di c', 'Termine di c', 'Termine di b', 'Termine di a'] }
    ];

    var idx = 0;

    function render() {
      var st = STATES[idx];
      if (!st.stack.length) {
        well.innerHTML = '<div class="stack-empty">(stack vuoto)</div>';
      } else {
        well.innerHTML = st.stack.map(function (name, i) {
          var isTop = i === st.stack.length - 1;
          return '<div class="stack-frame' + (isTop ? ' is-top' : '') + '"><span>' + name + '()</span><span>' + (isTop ? 'IN ESECUZIONE' : 'sospeso') + '</span></div>';
        }).join('');
      }
      desc.textContent = st.desc;
      out.textContent = st.lines.length ? st.lines.join('\n') : '(nessun output ancora)';
      pos.textContent = (idx + 1) + ' / ' + STATES.length;
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx >= STATES.length - 1;
    }

    prevBtn.addEventListener('click', function () { if (idx > 0) { idx--; render(); } });
    nextBtn.addEventListener('click', function () { if (idx < STATES.length - 1) { idx++; render(); } });
    resetBtn.addEventListener('click', function () { idx = 0; render(); });
    render();
  }

  /* Fig. 2 — Ambienti locali omonimi: main vs f */
  function initEnvTrace() {
    var grid = document.getElementById('ev-grid');
    var out = document.getElementById('ev-out');
    var pos = document.getElementById('ev-pos');
    var prevBtn = document.getElementById('ev-prev');
    var nextBtn = document.getElementById('ev-next');
    if (!grid || !out) return;

    var STEPS = [
      { main: 'x = 10, y = 5', fOn: false, f: 'non attivo', msg: '1) Prima della chiamata f(x): esiste solo l\'ambiente di main.' },
      { main: 'x = 10, y = 5 (sospeso)', fOn: true, f: 'x = 10 (copia), y = ?', msg: '2) Entrata in f: x riceve il valore 10; y non è ancora inizializzata.' },
      { main: 'x = 10, y = 5 (sospeso)', fOn: true, f: 'x = 10, y = 1', msg: '3) Eseguito y = 1; modifica soltanto la y locale di f.' },
      { main: 'x = 10, y = 5 (sospeso)', fOn: true, f: 'x = 1, y = 1', msg: '4) Eseguito x = y; stampa "f: x=1, y=1". main non cambia!' },
      { main: 'x = 10, y = 5', fOn: false, f: 'non più attivo', msg: '5) Dopo il ritorno: record di f rilasciato. Stampa "main dopo: x=10, y=5".' }
    ];

    var idx = 0;

    function render() {
      var s = STEPS[idx];
      grid.innerHTML =
        '<div class="env-box' + (!s.fOn ? ' is-active' : '') + '"><span class="eb-title">AMBIENTE main()</span>' + s.main + '</div>' +
        '<div class="env-box' + (s.fOn ? ' is-active' : ' is-off') + '"><span class="eb-title">AMBIENTE f(int x)</span>' + s.f + '</div>';
      out.textContent = s.msg;
      pos.textContent = (idx + 1) + ' / ' + STEPS.length;
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx >= STEPS.length - 1;
    }

    prevBtn.addEventListener('click', function () { if (idx > 0) { idx--; render(); } });
    nextBtn.addEventListener('click', function () { if (idx < STEPS.length - 1) { idx++; render(); } });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale regola governa l\'inserimento e la rimozione dei record di attivazione nello stack?',
        opts: ['FIFO (First In, First Out)', 'LIFO (Last In, First Out)', 'Ordine alfabetico'],
        answer: 1,
        why: 'L\'ultima funzione chiamata è la prima a terminare e restituire il controllo al chiamante.'
      },
      {
        q: 'Se main chiama a, a chiama b e b chiama c, in quale ordine vengono stampati i messaggi "Termine di ..."?',
        opts: ['a, b, c', 'c, b, a', 'b, a, c'],
        answer: 1,
        why: 'Le chiamate avvengono main → a → b → c, i ritorni avvengono c → b → a → main.'
      },
      {
        q: 'Cosa stampa la funzione void incrementa(void) { int c = 0; c++; printf("%d ", c); } chiamata due volte?',
        opts: ['1 2', '1 1', '0 1'],
        answer: 1,
        why: 'c è una variabile locale automatica: a ogni chiamata viene ricreata e reinizializzata a 0.'
      },
      {
        q: 'Se main dichiara int x = 10; e f(int x) modifica il proprio x = 1;, quanto vale x in main dopo il ritorno?',
        opts: ['1', '10', 'Indeterminato'],
        answer: 1,
        why: 'Stesso nome in funzioni diverse non significa stessa variabile: gli ambienti locali sono distinti.'
      },
      {
        q: 'Qual è la differenza tra visibilità (scope) e durata di vita di una variabile?',
        opts: [
          'Sono sinonimi.',
          'Lo scope indica dove il nome è utilizzabile nel codice; la durata indica per quanto tempo l\'oggetto esiste in esecuzione.',
          'Lo scope riguarda solo le macro.'
        ],
        answer: 1,
        why: 'Una locale di main esiste ancora mentre è in esecuzione f, ma non è visibile per nome dentro f.'
      },
      {
        q: 'Il nome di un parametro nel prototipo int quadrato(int n); diventa una variabile globale?',
        opts: ['Sì, è visibile in main.', 'No: il nome nel prototipo non è una variabile utilizzabile altrove.', 'Solo se n è minuscolo.'],
        answer: 1,
        why: 'I nomi nei prototipi servono solo a documentare l\'interfaccia.'
      }
    ]);
  }

  function init() {
    initStackSim();
    initEnvTrace();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
