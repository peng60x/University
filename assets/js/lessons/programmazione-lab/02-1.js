/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 02.1 GCC e primi programmi in C
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: GCC PIPELINE ================= */
  function initGccPipeline() {
    var group = document.getElementById('gcc-btns');
    var svg = document.querySelector('#fig-1 svg.diagram');
    var term = document.getElementById('gcc-term');
    if (!group || !svg || !term) return;

    function box(x, y, w, h, title, sub, cls) {
      return (
        '<rect class="node-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="11.5" font-weight="700">' + esc(title) + '</text>' +
        '<text class="dim-t" x="' + (x + w / 2) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="9.5">' + esc(sub) + '</text>'
      );
    }

    var views = {
      named: {
        svg:
          box(18, 28, 152, 58, 'sorgente.c', 'codice leggibile', '') +
          '<path class="edge-path is-hot flow-dash" d="M170 57 H224" marker-end="url(#ah-accent)"/>' +
          box(226, 28, 198, 58, 'gcc -o eseguibile', 'compila + collega', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M424 57 H478" marker-end="url(#ah-ok)"/>' +
          box(480, 28, 160, 58, 'eseguibile', 'nome scelto', 'is-ok') +
          '<path class="edge-path is-ok" d="M640 57 H690" marker-end="url(#ah-ok)"/>' +
          box(692, 28, 130, 58, './eseguibile', 'avvio locale', ''),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">gcc areaCerchio.c -o areaCerchio && ./areaCerchio</span>\n<span class="term-dim">→ Usa un solo trattino: -o</span>'
      },
      default: {
        svg:
          box(18, 28, 162, 58, 'sorgente.c', 'codice leggibile', '') +
          '<path class="edge-path is-hot flow-dash" d="M180 57 H248" marker-end="url(#ah-accent)"/>' +
          box(250, 28, 186, 58, 'gcc sorgente.c', 'senza opzione -o', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M436 57 H504" marker-end="url(#ah-ok)"/>' +
          box(506, 28, 174, 58, 'a.out', 'nome predefinito', 'is-ok') +
          '<path class="edge-path is-ok" d="M680 57 H710" marker-end="url(#ah-ok)"/>' +
          box(712, 28, 110, 58, './a.out', 'esegui', ''),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">gcc sorgente.c && ./a.out</span>\n<span class="term-dim">→ Su GNU/Linux il file predefinito si chiama a.out</span>'
      },
      warn: {
        svg:
          box(18, 28, 146, 58, 'sorgente.c', 'codice C', '') +
          '<path class="edge-path is-hot flow-dash" d="M164 57 H214" marker-end="url(#ah-accent)"/>' +
          box(216, 28, 240, 58, 'gcc -Wall -Wextra -o ...', 'controlli aggiuntivi attivi', 'is-key') +
          '<path class="edge-path is-ok flow-dash" d="M456 57 H506" marker-end="url(#ah-ok)"/>' +
          box(508, 28, 168, 58, 'avvisi + eseguibile', 'più segnalazioni', 'is-warn') +
          '<path class="edge-path is-ok" d="M676 57 H706" marker-end="url(#ah-ok)"/>' +
          box(708, 28, 114, 58, './eseguibile', 'esegui', ''),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">gcc -Wall -Wextra sorgente.c -o eseguibile</span>\n<span class="term-dim">→ Attiva numerosi avvisi utili per individuare potenziali bug.</span>'
      },
      bad: {
        svg:
          box(18, 28, 160, 58, 'sorgente.c', 'codice C', '') +
          '<path class="edge-path is-risk" d="M178 57 H248" marker-end="url(#ah-risk)"/>' +
          box(250, 28, 232, 58, 'gcc --o eseguibile', '2 trattini (slide 3!)', 'is-risk') +
          '<path class="edge-path is-risk" d="M482 57 H548" marker-end="url(#ah-risk)"/>' +
          box(550, 28, 272, 58, 'Errore: opzione ignota', 'nessun eseguibile prodotto', 'is-risk'),
        term: '<span class="term-prompt">$</span> <span class="term-cmd">gcc sorgente.c --o eseguibile</span>\n<span class="term-err">gcc: error: unrecognized command-line option \'--o\'</span>\n<span class="term-hi">→ Correzione: usare -o con un solo trattino.</span>'
      }
    };

    function render(key) {
      var v = views[key];
      if (!v) return;
      svg.innerHTML = v.svg;
      term.innerHTML = v.term;
    }

    UI.tabs(group, 'button[data-gc]', function (btn) {
      render(btn.getAttribute('data-gc'));
    });
    render('named');
  }

  /* ================= FIG. 2: PRECISIONE printf ================= */
  function initPrintfFmt() {
    var group = document.getElementById('fmt-btns');
    var codeEl = document.getElementById('fmt-code');
    var outEl = document.getElementById('fmt-out');
    if (!group || !codeEl || !outEl) return;

    var val = 28.26;
    var map = {
      '%f': val.toFixed(6),
      '%.2f': val.toFixed(2),
      '%.3f': val.toFixed(3)
    };

    UI.tabs(group, 'button[data-fm]', function (btn) {
      var fm = btn.getAttribute('data-fm');
      codeEl.textContent = 'printf("Area: ' + fm + '\\n", 28.26);';
      outEl.textContent = 'Area: ' + map[fm];
    });
  }

  /* ================= FIG. 3: GRADI -> RADIANTI & AREA CERCHIO ================= */
  function initDegArea() {
    var degIn = document.getElementById('deg-in');
    var degOut = document.getElementById('deg-out');
    var radIn = document.getElementById('rad-in');
    var radOut = document.getElementById('rad-out');
    if (!degIn || !degOut || !radIn || !radOut) return;

    function updateDeg() {
      var g = parseFloat(degIn.value);
      if (!Number.isFinite(g)) g = 0;
      var rad = (g * 3.14) / 180;
      degOut.innerHTML =
        'radianti = ' + g + ' * 3.14 / 180 = <strong>' + rad.toFixed(6) + '</strong><br>' +
        'Output: ' + g.toFixed(6) + ' gradi sono ' + rad.toFixed(6) + ' radianti';
    }

    function updateRad() {
      var r = parseFloat(radIn.value);
      if (!Number.isFinite(r)) {
        radOut.textContent = 'Inserisci un raggio numerico finito.';
        return;
      }
      var note = r < 0 ? '<br><span style="color:var(--warn);">Nota: in C non c\'è validazione, quindi (-r)*(-r) dà comunque un\'area positiva.</span>' : '';
      var area = r * r * 3.14;
      radOut.innerHTML =
        'area = ' + r + ' * ' + r + ' * 3.14 = <strong>' + area.toFixed(3) + '</strong><br>' +
        'Output: L\'area del cerchio di raggio ' + r.toFixed(2) + " e' " + area.toFixed(3) + note;
    }

    degIn.addEventListener('input', updateDeg);
    radIn.addEventListener('input', updateRad);

    document.querySelectorAll('button[data-deg]').forEach(function (b) {
      b.addEventListener('click', function () {
        degIn.value = b.getAttribute('data-deg');
        updateDeg();
      });
    });
    document.querySelectorAll('button[data-rad]').forEach(function (b) {
      b.addEventListener('click', function () {
        radIn.value = b.getAttribute('data-rad');
        updateRad();
      });
    });

    updateDeg();
    updateRad();
  }

  /* ================= FIG. 4: VELOCITA (0.64 vs FISICO) ================= */
  function initSpeed() {
    var spdIn = document.getElementById('spd-in');
    var barsEl = document.getElementById('spd-bars');
    if (!spdIn || !barsEl) return;

    function render() {
      var s = parseFloat(spdIn.value);
      if (!Number.isFinite(s) || s < 0) s = 0;
      var ms = s / 3.6;
      var mphPdf = s * 0.64;
      var mphReal = s / 1.609344;
      var maxV = Math.max(s, mphPdf, mphReal, 1);

      function row(lbl, sub, val, unit, cls) {
        var pct = Math.min(100, (val / maxV) * 100).toFixed(1);
        return (
          '<div class="sb-row">' +
            '<div class="sb-lbl">' + esc(lbl) + '<small>' + esc(sub) + '</small></div>' +
            '<div class="sb-track"><div class="sb-fill ' + (cls || '') + '" style="width:' + pct + '%;"></div></div>' +
            '<div class="sb-val">' + val.toFixed(2) + ' ' + esc(unit) + '</div>' +
          '</div>'
        );
      }

      barsEl.innerHTML =
        row('m/s', 'speed / 3.6', ms, 'm/s', 'is-ok') +
        row('mph (consegna PDF)', 'speed * 0.64', mphPdf, 'mph', 'is-warn') +
        row('mph (fisico standard)', 'speed / 1.609344', mphReal, 'mph', '');
    }

    spdIn.addEventListener('input', render);
    document.querySelectorAll('button[data-spd]').forEach(function (b) {
      b.addEventListener('click', function () {
        spdIn.value = b.getAttribute('data-spd');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 5: CELSIUS -> FAHRENHEIT ================= */
  function initTemp() {
    var range = document.getElementById('cel-range');
    var valEl = document.getElementById('cel-val');
    var outEl = document.getElementById('cel-out');
    if (!range || !valEl || !outEl) return;

    function render() {
      var c = parseFloat(range.value);
      var f = c * 1.8 + 32;
      valEl.textContent = c + ' °C';
      outEl.innerHTML =
        'fahrenheit = ' + c + ' * 1.8 + 32 = ' + (c * 1.8).toFixed(2) + ' + 32 = <strong>' + f.toFixed(2) + ' °F</strong><br>' +
        'Output: ' + c.toFixed(2) + ' gradi Celsius corrispondono a ' + f.toFixed(2) + ' gradi Fahrenheit';
    }

    range.addEventListener('input', render);
    document.querySelectorAll('button[data-cel]').forEach(function (b) {
      b.addEventListener('click', function () {
        range.value = b.getAttribute('data-cel');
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
        q: 'Qual è l\'opzione corretta di GCC per scegliere il nome dell\'eseguibile?',
        opts: ['--o eseguibile', '-o eseguibile', 'out=eseguibile'],
        answer: 1,
        why: 'La slide 3 riporta erroneamente --o; GCC accetta -o con un solo trattino.'
      },
      {
        q: 'Senza opzione -o, quale eseguibile produce di norma "gcc sorgente.c" su GNU/Linux?',
        opts: ['sorgente.exe', 'a.out', 'main.o'],
        answer: 1,
        why: 'Si avvia dalla directory corrente con ./a.out.'
      },
      {
        q: 'Perché in areaCerchio.c si scrive "raggio * raggio" invece di "raggio ^ 2"?',
        opts: [
          'Perché in C l\'operatore ^ è lo XOR bit a bit, non la potenza.',
          'Perché ^ funziona solo per numeri negativi.',
          'Perché * è equivalente a #define.'
        ],
        answer: 0,
        why: 'Per il quadrato si moltiplica la variabile per se stessa.'
      },
      {
        q: 'Quale affermazione sulle direttive #define (es. #define PI 3.14) è corretta?',
        opts: [
          'Sono variabili che terminano sempre con il punto e virgola.',
          'Sono macro sostituite dal preprocessore e non terminano con il punto e virgola.',
          'Non distinguono maiuscole e minuscole.'
        ],
        answer: 1,
        why: 'In C pi e PI sono identificatori distinti.'
      },
      {
        q: 'Cosa stampa "%.2f" in printf se il valore memorizzato è 28.26?',
        opts: ['28.260000', '28.26', '28'],
        answer: 1,
        why: '%.2f formatta due cifre decimali a schermo senza modificare il valore in memoria.'
      },
      {
        q: 'Perché in velocita.c la divisione 1.0 / 3.6 NON è una divisione intera?',
        opts: [
          'Perché il denominatore 3.6 (e 1.0) sono in virgola mobile.',
          'Perché GCC non esegue mai divisioni intere.',
          'Perché la variabile si chiama speed.'
        ],
        answer: 0,
        why: 'Con due operandi interi (es. 1 / 3) il risultato sarebbe invece intero (0).'
      },
      {
        q: 'Qual è la differenza tra il fattore mph della consegna (0.64) e il valore fisico standard?',
        opts: [
          'Sono identici fino alla sesta cifra.',
          'Il fattore fisico standard è 1 / 1.609344 ≈ 0.621371 mph.',
          'Il fattore fisico è 3.6.'
        ],
        answer: 1,
        why: 'Con 36 km/h: 23.04 mph secondo il PDF vs circa 22.37 mph con il fattore fisico.'
      },
      {
        q: 'Quanto vale -40 gradi Celsius in gradi Fahrenheit (F = C * 1.8 + 32)?',
        opts: ['-40', '0', '32'],
        answer: 0,
        why: '(-40) * 1.8 + 32 = -72 + 32 = -40: è il punto di incrocio tra le due scale.'
      }
    ]);
  }

  function init() {
    initGccPipeline();
    initPrintfFmt();
    initDegArea();
    initSpeed();
    initTemp();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
