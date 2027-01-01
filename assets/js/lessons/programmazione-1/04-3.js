/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.3 Scambio di informazioni e passaggio dei parametri
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;

  /* Fig. 2 — Stepper PDF pag. 40–44: circonferenza(r) */
  function initCircStepper() {
    var envs = document.getElementById('cf-envs');
    var out = document.getElementById('cf-out');
    var num = document.getElementById('cf-num');
    var cap = document.getElementById('cf-cap');
    if (!envs || !out || !UI) return;

    var STATES = [
      {
        cap: 'Pag. 40 · Prima della chiamata',
        main: 'r = 5.0\nc = ? (indeterminato)',
        fnOn: false, fn: 'non attivo',
        msg: 'main ha impostato r = 5.0; la funzione circonferenza() non è ancora stata chiamata.'
      },
      {
        cap: 'Pag. 41 · Invocazione circonferenza(r)',
        main: 'r = 5.0 (sospeso)\nc = (in attesa)',
        fnOn: true, fn: 'raggio = 5.0 (copia di r)\ncirc = ? (indeterminato)',
        msg: 'Il valore 5.0 viene copiato nel parametro formale raggio. main resta sospeso.'
      },
      {
        cap: 'Pag. 42 · Elaborazione e modifica locale',
        main: 'r = 5.0 (sospeso)\nc = (in attesa)',
        fnOn: true, fn: 'raggio = 7.0 (modificato!)\ncirc ≈ 31.4 (5.0 × 6.28)',
        msg: 'circ è già stato calcolato (≈ 31.4). raggio = 7.0f modifica SOLO il parametro locale.'
      },
      {
        cap: 'Pag. 43 · return circ;',
        main: 'r = 5.0\nc ← 31.4',
        fnOn: true, fn: 'return circ (≈ 31.4)\n(in chiusura)',
        msg: 'Il controllo torna a main con il valore restituito circ ≈ 31.4.'
      },
      {
        cap: 'Pag. 44 · Dopo il ritorno',
        main: 'r = 5.0 (invariato!)\nc ≈ 31.4',
        fnOn: false, fn: 'rilasciato',
        msg: 'Attivazione di circonferenza terminata. r in main è rimasto 5.0.'
      }
    ];

    function render(step) {
      var s = STATES[step];
      num.textContent = (step + 1) + ' / ' + STATES.length;
      cap.textContent = s.cap;
      envs.innerHTML =
        '<div class="env-box' + (!s.fnOn ? ' is-ok' : '') + '"><span class="eb-title">AMBIENTE main()</span>' + UI.esc(s.main).replace(/\n/g, '<br>') + '</div>' +
        '<div class="env-box' + (s.fnOn ? ' is-active' : ' is-off') + '"><span class="eb-title">AMBIENTE circonferenza()</span>' + UI.esc(s.fn).replace(/\n/g, '<br>') + '</div>';
      out.textContent = s.msg;
    }

    var ctrl = UI.stepper({
      prevBtn: document.getElementById('cf-prev'),
      nextBtn: document.getElementById('cf-next'),
      playBtn: document.getElementById('cf-play'),
      scrubEl: document.getElementById('cf-scrub'),
      max: STATES.length - 1,
      intervalMs: 1200,
      onChange: render
    });
    ctrl.set(0);
  }

  /* Sec. 06 — Confronto chiamate a successivo(x) */
  function initSuccCards() {
    var wrap = document.getElementById('succ-cards');
    var out = document.getElementById('succ-out');
    if (!wrap || !out || !UI) return;

    var DATA = {
      ignore: { cls: 'sim-out is-warn', text: 'successivo(x); restituisce 6, ma il valore viene scartato.\nStato finale: x = 5' },
      other: { cls: 'sim-out is-ok', text: 'int y = successivo(x); memorizza il ritorno in una nuova variabile.\nStato finale: x = 5, y = 6' },
      self: { cls: 'sim-out is-ok', text: 'x = successivo(x); è l\'assegnazione nel main ad aggiornare x!\nStato finale: x = 6' }
    };

    UI.tabs(wrap, '.succ-card', function (btn) {
      var d = DATA[btn.getAttribute('data-su')];
      out.className = d.cls;
      out.textContent = d.text;
    }, { activeClass: 'is-active', attr: 'aria-pressed' });

    out.className = DATA.ignore.cls;
    out.textContent = DATA.ignore.text;
  }

  /* Fig. 3 — Passaggio per valore vs per indirizzo (SVG con marker globali ah-accent / ah-ok) */
  function initParamMode() {
    var btnVal = document.getElementById('pm-val');
    var btnAddr = document.getElementById('pm-addr');
    var svg = document.getElementById('pm-svg');
    if (!btnVal || !btnAddr || !svg) return;

    function render(isAddr) {
      btnVal.classList.toggle('is-playing', !isAddr);
      btnAddr.classList.toggle('is-playing', isAddr);

      if (!isAddr) {
        svg.innerHTML =
          '<path class="edge-path is-hot" d="M276 64 H360" marker-end="url(#ah-accent)"/>' +
          '<path class="edge-path" d="M590 64 H646" marker-end="url(#ah-main)"/>' +
          '<text class="mono-t accent-t" x="318" y="54" text-anchor="middle" font-size="10.5" font-weight="600">copia 5</text>' +
          '<rect class="node-box" x="36" y="26" width="238" height="76" rx="8"/>' +
          '<text class="mono-t muted-t" x="155" y="52" text-anchor="middle" font-size="11" font-weight="600">main()</text>' +
          '<text class="mono-t" x="155" y="79" text-anchor="middle" font-size="14" font-weight="600">x = 5 (invariata)</text>' +
          '<rect class="node-box is-key" x="362" y="26" width="228" height="76" rx="8"/>' +
          '<text class="mono-t accent-t" x="476" y="52" text-anchor="middle" font-size="11" font-weight="600">incrementa(int n)</text>' +
          '<text class="mono-t accent-t" x="476" y="79" text-anchor="middle" font-size="13.5" font-weight="600">n: 5 → 6 (locale)</text>' +
          '<rect class="node-box is-dashed" x="648" y="26" width="196" height="76" rx="8"/>' +
          '<text class="dim-t" x="746" y="61" text-anchor="middle" font-size="12">Al ritorno:</text>' +
          '<text class="mono-t" x="746" y="83" text-anchor="middle" font-size="13" font-weight="600">main.x == 5</text>';
      } else {
        svg.innerHTML =
          '<path class="edge-path is-hot" d="M276 48 H360" marker-end="url(#ah-accent)"/>' +
          '<path class="edge-path is-ok" d="M360 86 H278" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t accent-t" x="318" y="40" text-anchor="middle" font-size="10.5" font-weight="600">&amp;x</text>' +
          '<text class="mono-t ok-t" x="318" y="103" text-anchor="middle" font-size="10.5" font-weight="600">(*p)++</text>' +
          '<rect class="node-box is-ok" x="36" y="26" width="238" height="76" rx="8"/>' +
          '<text class="mono-t ok-t" x="155" y="52" text-anchor="middle" font-size="11" font-weight="600">main()</text>' +
          '<text class="mono-t ok-t" x="155" y="79" text-anchor="middle" font-size="14" font-weight="600">x: 5 → 6</text>' +
          '<rect class="node-box is-key" x="362" y="26" width="228" height="76" rx="8"/>' +
          '<text class="mono-t accent-t" x="476" y="52" text-anchor="middle" font-size="11" font-weight="600">incrementa(int *p)</text>' +
          '<text class="mono-t accent-t" x="476" y="79" text-anchor="middle" font-size="13" font-weight="600">p = &amp;x (indirizzo)</text>' +
          '<rect class="node-box is-ok" x="648" y="26" width="196" height="76" rx="8"/>' +
          '<text class="dim-t" x="746" y="61" text-anchor="middle" font-size="12">Al ritorno:</text>' +
          '<text class="mono-t ok-t" x="746" y="83" text-anchor="middle" font-size="13" font-weight="600">main.x == 6</text>';
      }
    }

    btnVal.addEventListener('click', function () { render(false); });
    btnAddr.addEventListener('click', function () { render(true); });
    render(false);
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Nell\'esempio della circonferenza (r = 5.0f), dopo circ = raggio * 6.28f; raggio = 7.0f; return circ;, quali valori hanno r e c nel main?',
        opts: ['r = 7.0, c = 43.96', 'r = 5.0, c ≈ 31.4', 'r = 5.0, c = 43.96'],
        answer: 1,
        why: 'raggio = 7.0f modifica solo il parametro locale dopo che circ è già stato calcolato; r in main resta 5.0.'
      },
      {
        q: 'Con int x = 5; e int successivo(int n) { n++; return n; }, cosa vale x dopo la sola chiamata successivo(x); ?',
        opts: ['5 (il valore restituito viene ignorato)', '6', 'Indeterminato'],
        answer: 0,
        why: 'Per aggiornare x nel chiamante occorre scrivere x = successivo(x);.'
      },
      {
        q: 'Tecnicamente, come passa gli argomenti il linguaggio C?',
        opts: [
          'Sempre per riferimento.',
          'Sempre per valore: nel «passaggio per indirizzo» viene copiato il valore del puntatore (indirizzo).',
          'Dipende dal nome della variabile.'
        ],
        answer: 1,
        why: 'Il parametro p è una copia dell\'indirizzo di x, e *p consente l\'accesso indiretto all\'oggetto puntato.'
      },
      {
        q: 'In int *p; che cosa significa *p in un\'espressione come (*p)++; ?',
        opts: ['Moltiplicazione.', 'Accesso all\'oggetto puntato da p (se valido).', 'Dichiarazione di un secondo puntatore.'],
        answer: 1,
        why: 'L\'operatore unario * dereferenzia il puntatore; da non confondere con l\'operatore binario di moltiplicazione.'
      },
      {
        q: 'Quanto restituisce differenza(4, 10) se int differenza(int a, int b) { return a - b; }?',
        opts: ['6', '-6', '0'],
        answer: 1,
        why: 'L\'associazione degli argomenti ai parametri avviene per posizione: a = 4, b = 10 → 4 - 10 = -6.'
      },
      {
        q: 'Perché in void incrementa(int n) { n++; } chiamare incrementa(x); lascia x invariata?',
        opts: [
          'Perché n è una copia locale del valore di x.',
          'Perché ++ non funziona dentro le funzioni void.',
          'Perché x deve essere double.'
        ],
        answer: 0,
        why: 'Nel passaggio per valore la funzione opera solo sul proprio parametro formale locale.'
      }
    ]);
  }

  function init() {
    initCircStepper();
    initSuccCards();
    initParamMode();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
