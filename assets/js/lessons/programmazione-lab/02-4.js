/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 02.4 Caratteri e scanf %c
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 2: CONVERTITORE ASCII ================= */
  function initAscii() {
    var svg = document.getElementById('ascii-svg');
    var range = document.getElementById('ch-range');
    var valEl = document.getElementById('ch-val');
    var invEl = document.getElementById('ch-inv');
    if (!svg || !range || !valEl || !invEl) return;

    function box(x, y, w, h, title, sub, cls) {
      return (
        '<rect class="node-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="12" font-weight="700">' + esc(title) + '</text>' +
        '<text class="dim-t" x="' + (x + w / 2) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="9.5">' + esc(sub) + '</text>'
      );
    }

    function render() {
      var code = parseInt(range.value, 10);
      var ch = String.fromCharCode(code);
      var pos = code - 97;
      var upCode = pos + 65;
      var upCh = String.fromCharCode(upCode);

      valEl.textContent = "'" + ch + "' (" + code + ')';
      invEl.textContent = "Inversa: '" + upCh + "' - 'A' + 'a' = " + upCode + ' - 65 + 97 = ' + code + " ('" + ch + "')";

      svg.innerHTML =
        box(22, 32, 180, 58, "'" + ch + "' (" + code + ')', 'minuscola di partenza', '') +
        '<path class="edge-path is-hot flow-dash" d="M202 61 H292" marker-end="url(#ah-accent)"/>' +
        '<text class="mono-t accent-t" x="247" y="50" text-anchor="middle" font-size="10">- \'a\' (97)</text>' +
        box(294, 32, 224, 58, 'pos = ' + pos, 'distanza da \'a\' (0..25)', 'is-key') +
        '<path class="edge-path is-ok flow-dash" d="M518 61 H614" marker-end="url(#ah-ok)"/>' +
        '<text class="mono-t ok-t" x="566" y="50" text-anchor="middle" font-size="10">+ \'A\' (65)</text>' +
        box(616, 32, 200, 58, "'" + upCh + "' (" + upCode + ')', 'maiuscola finale', 'is-ok');
    }

    range.addEventListener('input', render);
    document.querySelectorAll('button[data-ch]').forEach(function (b) {
      b.addEventListener('click', function () {
        range.value = String(b.getAttribute('data-ch').charCodeAt(0));
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: BUFFER stdin ================= */
  function initBuffer() {
    var group = document.getElementById('buf-btns');
    var cells = document.getElementById('buf-cells');
    var c2Card = document.getElementById('bf-c2-card');
    var c2El = document.getElementById('bf-c2');
    var noteEl = document.getElementById('bf-note');
    if (!group || !cells || !c2Card || !c2El || !noteEl) return;

    function render(mode) {
      if (mode === 'raw') {
        cells.innerHTML =
          '<div class="buf-cell is-c1"><span class="bc-ch">\'a\'</span><span class="bc-tag">car1</span></div>' +
          '<div class="buf-cell is-bad"><span class="bc-ch">\'\\n\'</span><span class="bc-tag">car2 (Invio!)</span></div>' +
          '<div class="buf-cell"><span class="bc-ch">\'b\'</span><span class="bc-tag">non letta</span></div>' +
          '<div class="buf-cell"><span class="bc-ch">\'\\n\'</span><span class="bc-tag">in coda</span></div>';
        c2Card.className = 'out-card is-risk';
        c2El.className = 'out-big risk-t';
        c2El.textContent = "'\\n' (Invio!)";
        noteEl.textContent = "Senza spazio nel formato, il secondo %c legge subito il '\\n' lasciato dal primo Invio e non aspetta 'b'.";
      } else {
        cells.innerHTML =
          '<div class="buf-cell is-c1"><span class="bc-ch">\'a\'</span><span class="bc-tag">car1</span></div>' +
          '<div class="buf-cell is-skip"><span class="bc-ch">\'\\n\'</span><span class="bc-tag">scartato</span></div>' +
          '<div class="buf-cell is-c2"><span class="bc-ch">\'b\'</span><span class="bc-tag">car2</span></div>' +
          '<div class="buf-cell"><span class="bc-ch">\'\\n\'</span><span class="bc-tag">in coda</span></div>';
        c2Card.className = 'out-card is-ok';
        c2El.className = 'out-big ok-t';
        c2El.textContent = "'b'";
        noteEl.textContent = 'Lo spazio in " %c" scarta il newline (e qualunque spazio/tabulazione) e acquisisce \'b\'.';
      }
    }

    UI.tabs(group, 'button[data-bf]', function (btn) {
      render(btn.getAttribute('data-bf'));
    });
    render('raw');
  }

  /* ================= FIG. 4: 4 ALTERNATIVE duecaratteri.c ================= */
  function initAlternatives() {
    var group = document.getElementById('alt-in-btns');
    var tbody = document.getElementById('alt-tbody');
    if (!group || !tbody) return;

    var data = {
      ab: [
        { alt: 'scanf("%c", &tmp); + scanf("%c", &car2);', skip: "'b' (salvato in tmp!)", res: "'\\n' (SBAGLIATO)", cls: 'chip risk' },
        { alt: 'scanf(" %c", &car2);', skip: '(nessuna spaziatura)', res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("%*c %c", &car2);', skip: "'b' (soppresso da %*c) e '\\n' (saltato da ' ')", res: 'attende altro input!', cls: 'chip risk' },
        { alt: 'scanf("\\n%c", &car2);', skip: '(nessuna spaziatura)', res: "'b'", cls: 'chip ok' }
      ],
      anb: [
        { alt: 'scanf("%c", &tmp); + scanf("%c", &car2);', skip: "'\\n' (1 char)", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf(" %c", &car2);', skip: "'\\n'", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("%*c %c", &car2);', skip: "'\\n'", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("\\n%c", &car2);', skip: "'\\n'", res: "'b'", cls: 'chip ok' }
      ],
      asb: [
        { alt: 'scanf("%c", &tmp); + scanf("%c", &car2);', skip: "' ' (1 char)", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf(" %c", &car2);', skip: "' '", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("%*c %c", &car2);', skip: "' '", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("\\n%c", &car2);', skip: "' '", res: "'b'", cls: 'chip ok' }
      ],
      annb: [
        { alt: 'scanf("%c", &tmp); + scanf("%c", &car2);', skip: "solo 1° '\\n'", res: "2° '\\n' (SBAGLIATO)", cls: 'chip risk' },
        { alt: 'scanf(" %c", &car2);', skip: "'\\n', '\\n', '\\t'", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("%*c %c", &car2);', skip: "1° '\\n' + '\\n', '\\t'", res: "'b'", cls: 'chip ok' },
        { alt: 'scanf("\\n%c", &car2);', skip: "'\\n', '\\n', '\\t'", res: "'b'", cls: 'chip ok' }
      ]
    };

    function render(key) {
      var rows = data[key];
      if (!rows) return;
      tbody.innerHTML = rows.map(function (r) {
        return '<tr><td><code>' + esc(r.alt) + '</code></td><td>' + esc(r.skip) + '</td><td><span class="' + r.cls + '">' + esc(r.res) + '</span></td></tr>';
      }).join('');
    }

    UI.tabs(group, 'button[data-ai]', function (btn) {
      render(btn.getAttribute('data-ai'));
    });
    render('ab');
  }

  /* ================= VERIFICA RAPIDA ================= */
  function initQuiz() {
    if (!window.LezioniCore || typeof window.LezioniCore.renderQuiz !== 'function') return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la differenza tra \'7\' e 7 in C?',
        opts: [
          'Nessuna: entrambi valgono 7.',
          '\'7\' è una costante carattere (codice ASCII 55), mentre 7 è il valore numerico intero 7.',
          '\'7\' è una stringa con terminatore nullo.'
        ],
        answer: 1,
        why: 'Gli apici singoli identificano un carattere; le virgolette doppie una stringa.'
      },
      {
        q: 'In ASCII, con \'a\' = 97 e \'A\' = 65, quale codice produce \'c\' - \'a\' + \'A\'?',
        opts: ['65 (\'A\')', '67 (\'C\')', '99 (\'c\')'],
        answer: 1,
        why: '99 - 97 = 2; 2 + 65 = 67, che corrisponde a \'C\'.'
      },
      {
        q: 'Perché in duecaratteri.c un secondo scanf("%c", &car2) legge spesso una riga vuota?',
        opts: [
          'Perché %c non salta automaticamente il carattere \'\\n\' lasciato nell\'input dal primo Invio.',
          'Perché scanf può essere chiamato una sola volta per programma.',
          'Perché char non accetta lettere minuscole.'
        ],
        answer: 0,
        why: 'A differenza di %d e %f, %c legge qualunque carattere disponibile, incluse le spaziature.'
      },
      {
        q: 'Cosa indica lo spazio iniziale nella stringa di formato " %c"?',
        opts: [
          'Di inserire uno spazio prima del carattere stampato.',
          'Di saltare eventuali caratteri iniziali di spaziatura (spazi, tabulazioni, nuove righe) prima di leggere il carattere.',
          'Di leggere sempre una stringa intera.'
        ],
        answer: 1,
        why: 'Per il medesimo principio " %c" e "\\n%c" si comportano allo stesso modo.'
      },
      {
        q: 'Cosa succede con scanf("%*c %c", &car2) se dopo \'a\' arriva subito \'b\' senza separatore (input: ab\\n)?',
        opts: [
          'car2 riceve \'b\'.',
          '%*c consuma obbligatoriamente \'b\' senza assegnarlo e la lettura successiva attende un altro carattere.',
          'Il programma va in errore di compilazione.'
        ],
        answer: 1,
        why: '%*c sopprime esattamente un carattere obbligatorio; non è equivalente a " %c" in tutti i casi.'
      },
      {
        q: 'Quale specificatore stampa il codice numerico intero di un char?',
        opts: ['%c', '%d', '%f'],
        answer: 1,
        why: '%c stampa il simbolo del carattere; %d stampa il suo valore numerico (in printf il char è promosso automaticamente a int; il cast (int)car è opzionale).'
      },
      {
        q: 'L\'espressione car - \'a\' + \'A\' è valida per qualsiasi codifica o lettera accentata?',
        opts: [
          'Sì, in tutto Unicode.',
          'No: presuppone lettere a–z dell\'alfabeto base in un ambiente compatibile con ASCII.',
          'Funziona solo con numeri interi negativi.'
        ],
        answer: 1,
        why: 'In UTF-8 una lettera accentata può occupare più byte e lo standard C non impone la disposizione ASCII.'
      },
      {
        q: 'Come si differenzia scanf("\\n%c", &car2) da scanf(" %c", &car2)?',
        opts: [
          '\\n consuma esattamente un solo Invio.',
          'In un formato scanf qualsiasi spaziatura scarta sequenze di spaziature, quindi si comportano allo stesso modo.',
          '\\n stampa una riga vuota prima di leggere.'
        ],
        answer: 1,
        why: 'Si preferisce spesso lo spazio (" %c") perché rende più evidente l\'intenzione.'
      }
    ]);
  }

  function init() {
    initAscii();
    initBuffer();
    initAlternatives();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
