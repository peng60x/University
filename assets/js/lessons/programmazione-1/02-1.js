/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.1 Introduzione al linguaggio C
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Fig. 2 — Hello World anatomy */
  function initHelloWorld() {
    var tabs = document.getElementById('hw-tabs');
    var codeEl = document.getElementById('hw-code');
    var detailEl = document.getElementById('hw-detail');
    if (!tabs || !codeEl || !detailEl) return;

    var info = {
      inc: {
        title: '#include <stdio.h>',
        chip: 'Preprocessore',
        desc: 'Include l\'header standard di input/output (stdio.h) per rendere disponibili printf() e scanf(). Inizia con #, termina a fine riga e NON richiede il punto e virgola.'
      },
      main: {
        title: 'int main(void)',
        chip: 'Punto di ingresso',
        desc: 'Funzione principale da cui parte l\'esecuzione. int è il tipo restituito, void indica assenza di argomenti. È la forma standard e portabile al posto di void main() presente nelle slide.'
      },
      braces: {
        title: '{ ... }',
        chip: 'Blocco',
        desc: 'Le parentesi graffe delimitano il corpo della funzione, contenente dichiarazioni locali e istruzioni eseguibili.'
      },
      printf: {
        title: 'printf("Hello World!\\n");',
        chip: 'Output',
        desc: 'Visualizza la stringa tra doppi apici sullo standard output. \\n inserisce un ritorno a capo e ; termina l\'istruzione.'
      },
      ret: {
        title: 'return 0;',
        chip: 'Esito',
        desc: 'Termina la funzione main restituendo 0 al sistema operativo per indicare successo. Non stampa il numero zero sullo schermo.'
      }
    };

    var lines = [
      { k: 'inc', t: '#include <stdio.h>' },
      { k: 'none', t: '' },
      { k: 'main', t: 'int main(void)' },
      { k: 'braces', t: '{' },
      { k: 'printf', t: '    printf("Hello World!\\n");' },
      { k: 'none', t: '' },
      { k: 'ret', t: '    return 0;' },
      { k: 'braces', t: '}' }
    ];

    var active = 'inc';

    function render() {
      var hl = window.LezioniCode && typeof window.LezioniCode.highlightC === 'function'
        ? window.LezioniCode.highlightC
        : esc;
      codeEl.innerHTML = lines
        .map(function (ln) {
          var hit = ln.k === active;
          var rendered = ln.t ? hl(ln.t) : '';
          return hit
            ? '<span style="display:inline-block;width:100%;background:var(--accent-dim);border-radius:3px;padding:0 4px;">' + rendered + '</span>'
            : rendered;
        })
        .join('\n');

      var cur = info[active];
      detailEl.innerHTML =
        '<div><span class="chip accent">' + esc(cur.chip) + '</span></div>' +
        '<h3 class="mono">' + esc(cur.title) + '</h3>' +
        '<p style="font-size:0.92rem;color:var(--text-dim);">' + esc(cur.desc) + '</p>';
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-hw]');
      if (!btn) return;
      active = btn.getAttribute('data-hw');
      tabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    render();
  }

  /* Fig. 3 — Indentazione */
  function initIndentToggle() {
    var group = document.getElementById('ind-toggle');
    var codeEl = document.getElementById('ind-code');
    if (!group || !codeEl) return;

    var good = '#include <stdio.h>\n\nint main(void)\n{\n    // Visualizza un messaggio\n    printf("Ciao!\\n");\n\n    return 0;\n}';
    var bad = '#include <stdio.h>\nint main(void){printf("Ciao!\\n");return 0;}';
    var mode = 'good';

    function render() {
      codeEl.textContent = mode === 'good' ? good : bad;
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-ind]');
      if (!btn) return;
      mode = btn.getAttribute('data-ind');
      group.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    render();
  }

  /* Fig. 4 — Macchina astratta C */
  function initAbstractMachine() {
    var svg = document.getElementById('cm-svg');
    var chip = document.getElementById('cm-chip');
    var badge = document.getElementById('cm-badge');
    var textEl = document.getElementById('cm-text');
    var prev = document.getElementById('cm-prev');
    var play = document.getElementById('cm-play');
    var next = document.getElementById('cm-next');
    var scrub = document.getElementById('cm-scrub');
    if (!svg || !play) return;

    var frames = [
      { code: 'a = 3;', a: '3', b: '—', s: '—', cpu: 'scrive 3 → a', text: 'Il valore <code>3</code> viene memorizzato nella variabile <code>a</code>.' },
      { code: 'b = 4;', a: '3', b: '4', s: '—', cpu: 'scrive 4 → b', text: 'Il valore <code>4</code> viene memorizzato nella variabile <code>b</code>.' },
      { code: 'somma = a + b;', a: '3', b: '4', s: '7', cpu: '3 + 4 = 7 → somma', text: 'La CPU legge <code>a</code> e <code>b</code>, calcola <code>3 + 4</code> e scrive <code>7</code> in <code>somma</code>.' }
    ];

    var step = 0;
    var player = window.LezioniUI.stepper({
      prevBtn: prev,
      nextBtn: next,
      playBtn: play,
      scrubEl: scrub,
      max: 2,
      intervalMs: 1150,
      initial: 0,
      onChange: function (s) { step = s; render(); }
    });

    function render() {
      var f = frames[step];
      chip.textContent = 'Passo ' + (step + 1) + ' / 3';
      badge.textContent = (step + 1) + ' / 3';
      scrub.value = String(step);
      textEl.innerHTML = '<code>' + esc(f.code) + '</code> — ' + f.text;
      prev.disabled = step <= 0;
      next.disabled = step >= 2;

      svg.innerHTML =
        '<path class="edge-path is-hot flow-dash" d="' + (step === 2 ? 'M270 120 V96' : 'M270 96 V120') + '" marker-end="url(#ah-accent)"/>' +
        '<path class="edge-path is-hot flow-dash" d="' + (step === 2 ? 'M570 96 V120' : 'M570 120 V96') + '" marker-end="url(#ah-accent)"/>' +
        '<path class="edge-path" d="M270 166 V144" marker-end="url(#ah-main)"/>' +
        '<path class="edge-path" d="M570 144 V166" marker-end="url(#ah-main)"/>' +
        // BUS
        '<rect x="64" y="120" width="712" height="24" rx="4" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text class="mono-t accent-t" x="420" y="136" text-anchor="middle" font-size="11" font-weight="600" letter-spacing="0.08em">BUS DI COMUNICAZIONE</text>' +
        // CPU
        '<rect class="node-box is-key" x="120" y="16" width="300" height="80" rx="8"/>' +
        '<text class="mono-t accent-t" x="270" y="38" text-anchor="middle" font-size="10.5" font-weight="600">CPU — ELABORAZIONE</text>' +
        '<text class="mono-t" x="270" y="69" text-anchor="middle" font-size="14" font-weight="600">' + esc(f.cpu) + '</text>' +
        // Memoria
        '<rect class="node-box" x="444" y="16" width="300" height="80" rx="8"/>' +
        '<text class="mono-t muted-t" x="594" y="36" text-anchor="middle" font-size="10.5" font-weight="600">MEMORIA (int)</text>' +
        '<rect x="462" y="44" width="80" height="40" rx="4" fill="' + (step === 0 ? 'var(--accent-dim)' : 'var(--surface)') + '" stroke="' + (step === 0 ? 'var(--accent)' : 'var(--border)') + '"/>' +
        '<text class="mono-t muted-t" x="502" y="58" text-anchor="middle" font-size="9.5">a</text><text class="mono-t" x="502" y="76" text-anchor="middle" font-size="14" font-weight="600">' + f.a + '</text>' +
        '<rect x="554" y="44" width="80" height="40" rx="4" fill="' + (step === 1 ? 'var(--accent-dim)' : 'var(--surface)') + '" stroke="' + (step === 1 ? 'var(--accent)' : 'var(--border)') + '"/>' +
        '<text class="mono-t muted-t" x="594" y="58" text-anchor="middle" font-size="9.5">b</text><text class="mono-t" x="594" y="76" text-anchor="middle" font-size="14" font-weight="600">' + f.b + '</text>' +
        '<rect x="646" y="44" width="80" height="40" rx="4" fill="' + (step === 2 ? 'var(--ok-dim)' : 'var(--surface)') + '" stroke="' + (step === 2 ? 'var(--ok)' : 'var(--border)') + '"/>' +
        '<text class="mono-t muted-t" x="686" y="58" text-anchor="middle" font-size="9.5">somma</text><text class="mono-t ' + (step === 2 ? 'ok-t' : '') + '" x="686" y="76" text-anchor="middle" font-size="14" font-weight="600">' + f.s + '</text>' +
        // stdin / stdout
        '<rect class="node-box" x="120" y="166" width="300" height="40" rx="6"/>' +
        '<text class="mono-t dim-t" x="270" y="191" text-anchor="middle" font-size="11.5">stdin · Input (es. tastiera)</text>' +
        '<rect class="node-box" x="444" y="166" width="300" height="40" rx="6"/>' +
        '<text class="mono-t dim-t" x="594" y="191" text-anchor="middle" font-size="11.5">stdout · Output (es. terminale)</text>';
    }

    player.sync();
    render();
  }

  /* Fig. 5 — Area del cerchio (SVG live blueprint) */
  function initCircleSim() {
    var inp = document.getElementById('cir-r');
    var svg = document.getElementById('cir-svg');
    var out = document.getElementById('cir-out');
    if (!inp || !svg || !out) return;

    function render() {
      var r = parseFloat(inp.value);
      if (isNaN(r) || r < 0) r = 0;
      var area = r * r * 3.14;
      var pxR = r <= 0 ? 4 : Math.max(10, Math.min(78, 12 + (r / 10) * 66));

      svg.innerHTML =
        '<circle cx="140" cy="105" r="' + pxR.toFixed(1) + '" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="2"/>' +
        '<circle cx="140" cy="105" r="3" fill="var(--text)"/>' +
        '<line x1="140" y1="105" x2="' + (140 + pxR).toFixed(1) + '" y2="105" stroke="var(--text)" stroke-width="1.6"/>' +
        '<text class="mono-t accent-t halo" x="' + (140 + pxR / 2).toFixed(1) + '" y="94" text-anchor="middle" font-size="11.5" font-weight="600">r = ' + r + '</text>' +
        '<text class="mono-t dim-t" x="132" y="122" text-anchor="middle" font-size="11">O</text>';

      out.innerHTML = '<span>A = 3,14 · ' + r + '² = <strong style="color:var(--ok);">' + area.toFixed(2).replace('.', ',') + '</strong></span>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-cr]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-cr'); render(); });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale affermazione sul linguaggio C è corretta?',
        opts: [
          'È case-insensitive: printf e Printf coincidono.',
          'È compilato, imperativo, strutturato e case-sensitive.',
          'La CPU esegue direttamente i file .c senza compilazione.'
        ],
        answer: 1,
        why: 'Il codice sorgente C va compilato e collegato; il linguaggio distingue maiuscole e minuscole.'
      },
      {
        q: 'Che cosa indica return 0; al termine di int main(void)?',
        opts: [
          'Stampa il numero 0 sullo schermo.',
          'Restituisce 0 all\'ambiente di esecuzione indicando terminazione riuscita.',
          'Inizializza tutte le variabili a 0.'
        ],
        answer: 1,
        why: 'return 0; comunica convenzionalmente al sistema operativo che il programma si è concluso senza errori.'
      },
      {
        q: 'Quale tra questi è un errore SEMANTICO (non sintattico)?',
        opts: [
          'Scrivere printf("Ciao") senza il punto e virgola finale.',
          'Scrivere somma = a * b; quando il problema richiede la somma di a e b.',
          'Scrivere Printf invece di printf.'
        ],
        answer: 1,
        why: 'somma = a * b; compila regolarmente, ma produce un risultato sbagliato rispetto al problema.'
      },
      {
        q: 'In C, cosa delimita concretamente i blocchi di codice?',
        opts: [
          'L\'indentazione (spazi o tabulazioni).',
          'Le parentesi graffe { }.',
          'I commenti //.'
        ],
        answer: 1,
        why: 'L\'indentazione migliora la leggibilità, ma sono le parentesi graffe a definire i blocchi sintattici.'
      },
      {
        q: 'Nelle tabelle di esecuzione del corso, che cosa indica il simbolo — accanto a una variabile?',
        opts: [
          'Che la variabile vale zero.',
          'Che la variabile non è ancora stata inizializzata.',
          'Che la variabile è una costante.'
        ],
        answer: 1,
        why: 'Una variabile non inizializzata non contiene un valore conosciuto e non deve essere letta.'
      }
    ]);
  }

  function init() {
    initHelloWorld();
    initIndentToggle();
    initAbstractMachine();
    initCircleSim();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
