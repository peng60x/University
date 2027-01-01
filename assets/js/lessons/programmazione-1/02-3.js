/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 02.3 Variabili, tipi di dato, costanti e operatori
 */
(function () {
  'use strict';

  function esc(str) {
    return window.LezioniCore && window.LezioniCore.escapeHtml
      ? window.LezioniCore.escapeHtml(str)
      : String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Fig. 4 — Pipeline f1 = a / b vs f2 = (float)a / b */
  function initCastPipeline() {
    var aInp = document.getElementById('cst-a');
    var bInp = document.getElementById('cst-b');
    var svg = document.getElementById('cst-svg');
    if (!aInp || !bInp || !svg) return;

    function render() {
      var a = parseInt(aInp.value, 10);
      var b = parseInt(bInp.value, 10);
      if (isNaN(a)) a = 5;
      if (isNaN(b)) b = 2;

      if (b === 0) {
        svg.innerHTML =
          '<rect class="node-box is-risk" x="190" y="54" width="480" height="86" rx="8"/>' +
          '<text class="mono-t risk-t" x="430" y="92" text-anchor="middle" font-size="16" font-weight="600">Divisione per zero non valida in C!</text>' +
          '<text class="dim-t" x="430" y="118" text-anchor="middle" font-size="12">Inserisci un valore di b diverso da 0.</text>';
        return;
      }

      var intRes = Math.trunc(a / b);
      var realRes = a / b;
      var realStr = Number.isInteger(realRes)
        ? realRes.toFixed(1)
        : Number(realRes.toFixed(4)).toString();

      svg.innerHTML =
        // Top row: f1 = a / b
        '<rect class="bnd-rect" x="18" y="14" width="824" height="74" rx="8"/>' +
        '<text class="mono-t risk-t" x="34" y="34" font-size="11" font-weight="600">f1 = a / b;   (divisione intera poi conversione)</text>' +
        '<path class="edge-path is-risk" d="M236 58 H292" marker-end="url(#ah-main)"/>' +
        '<path class="edge-path is-risk" d="M518 58 H576" marker-end="url(#ah-main)"/>' +
        '<rect class="node-box" x="34" y="40" width="202" height="36" rx="6"/>' +
        '<text class="mono-t" x="135" y="63" text-anchor="middle" font-size="12" font-weight="600">' + a + ' / ' + b + ' (int)</text>' +
        '<rect class="node-box is-risk" x="294" y="40" width="224" height="36" rx="6"/>' +
        '<text class="mono-t risk-t" x="406" y="63" text-anchor="middle" font-size="12" font-weight="600">' + intRes + ' (troncato int)</text>' +
        '<rect class="node-box is-risk" x="578" y="40" width="246" height="36" rx="6"/>' +
        '<text class="mono-t risk-t" x="701" y="63" text-anchor="middle" font-size="12.5" font-weight="600">f1 = ' + intRes.toFixed(1) + ' (float)</text>' +

        // Bottom row: f2 = (float)a / b
        '<rect class="bnd-rect" x="18" y="106" width="824" height="74" rx="8"/>' +
        '<text class="mono-t ok-t" x="34" y="126" font-size="11" font-weight="600">f2 = (float)a / b;   (cast prima della divisione)</text>' +
        '<path class="edge-path is-ok" d="M236 150 H292" marker-end="url(#ah-ok)"/>' +
        '<path class="edge-path is-ok" d="M518 150 H576" marker-end="url(#ah-ok)"/>' +
        '<rect class="node-box is-key" x="34" y="132" width="202" height="36" rx="6"/>' +
        '<text class="mono-t accent-t" x="135" y="155" text-anchor="middle" font-size="12" font-weight="600">(float)' + a + ' = ' + a + '.0f</text>' +
        '<rect class="node-box is-ok" x="294" y="132" width="224" height="36" rx="6"/>' +
        '<text class="mono-t ok-t" x="406" y="155" text-anchor="middle" font-size="12" font-weight="600">' + a + '.0f / ' + b + ' (promosso float)</text>' +
        '<rect class="node-box is-ok" x="578" y="132" width="246" height="36" rx="6"/>' +
        '<text class="mono-t ok-t" x="701" y="155" text-anchor="middle" font-size="12.5" font-weight="600">f2 = ' + realStr + ' (float)</text>';
    }

    aInp.addEventListener('input', render);
    bInp.addEventListener('input', render);
    document.querySelectorAll('[data-cs]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-cs').split(',');
        aInp.value = p[0]; bInp.value = p[1]; render();
      });
    });
    render();
  }

  /* Fig. 5 — Convertitore ASCII minuscola -> maiuscola */
  function initAsciiConverter() {
    var inp = document.getElementById('asc-ch');
    var steps = document.getElementById('asc-steps');
    if (!inp || !steps) return;

    function render() {
      if (!inp.value) {
        steps.innerHTML = '<div style="grid-column:1/-1;"><span class="chip">Digita un carattere minuscolo (a–z)</span></div>';
        return;
      }
      var raw = inp.value.charAt(0);
      if (raw < 'a' || raw > 'z') {
        var codeNum = raw.charCodeAt(0);
        var codeLbl = codeNum <= 127 ? 'codice ASCII' : 'codice Unicode';
        steps.innerHTML =
          '<div style="grid-column:1/-1;"><span class="chip warn">Inserisci una lettera minuscola ASCII (a–z)</span>' +
          '<p style="margin-top:6px;">Carattere inserito: <code>' + esc(raw) + '</code> (' + codeLbl + ' <code>' + codeNum + '</code>). Per il caso generale si usa <code>toupper</code> di <code>&lt;ctype.h&gt;</code>.</p></div>';
        return;
      }
      var code = raw.charCodeAt(0);
      var offset = code - 97;
      var upperCode = offset + 65;
      var upperChar = String.fromCharCode(upperCode);

      steps.innerHTML =
        '<div><span class="label">1 · Posizione tra le minuscole</span><h3 class="mono" style="color:var(--accent);">\'' + esc(raw) + '\' − \'a\' = ' + offset + '</h3><p><code>' + code + ' − 97 = ' + offset + '</code></p></div>' +
        '<div><span class="label">2 · Somma codice di \'A\'</span><h3 class="mono" style="color:var(--accent);">' + offset + ' + \'A\' = ' + upperCode + '</h3><p><code>' + offset + ' + 65 = ' + upperCode + '</code></p></div>' +
        '<div><span class="label">3 · Risultato carattere</span><h3 class="mono" style="color:var(--ok);font-size:1.5rem;">\'' + upperChar + '\'</h3><p>codice ASCII <code>' + upperCode + '</code></p></div>';
    }

    inp.addEventListener('input', render);
    document.querySelectorAll('[data-ac]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-ac'); render(); });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali variabili vengono inizializzate in: int a, b = 5; ?',
        opts: ['Sia a sia b a 5.', 'Soltanto b viene inizializzata a 5; a rimane non inizializzata.', 'Nessuna delle due.'],
        answer: 1,
        why: 'Per inizializzarle entrambe occorre scrivere int a = 0, b = 5;.'
      },
      {
        q: 'Quanto vale l\'espressione 20 / 5 * 2 in C?',
        opts: ['2', '8', '4'],
        answer: 1,
        why: 'Divisione e moltiplicazione hanno la stessa precedenza e associatività da sinistra a destra: (20 / 5) * 2 = 8.'
      },
      {
        q: 'Qual è la differenza tra b = 4 / 5 / 6.0; e b = 3 / (float)5 / 6; ?',
        opts: [
          'Nessuna: entrambe danno un risultato positivo.',
          'Nel primo caso 4 / 5 è divisione intera (0), quindi il risultato è 0.0; nel secondo 3 / 5.0f è reale (~0.1).',
          'Il secondo non compila.'
        ],
        answer: 1,
        why: 'La conversione avviene solo nel punto in cui compare un operando in virgola mobile o un cast.'
      },
      {
        q: 'Che valore numerico corrisponde al carattere \'1\' in codifica ASCII?',
        opts: ['1', '49', '97'],
        answer: 1,
        why: '\'0\' ha codice 48, quindi \'1\' ha codice 49 (da non confondere con l\'intero 1).'
      },
      {
        q: 'Cosa produce l\'espressione (float)(5 / 2) in C?',
        opts: ['2.5', '2.0', '3.0'],
        answer: 1,
        why: 'Le parentesi forzano prima la divisione intera 5 / 2 = 2, e solo dopo la conversione a float (2.0).'
      },
      {
        q: 'Perché #define PI 3.14 seguito da PI = 3.14159; genera un errore?',
        opts: [
          'Perché una macro #define viene sostituita dal preprocessore e non è una variabile modificabile.',
          'Perché manca il punto e virgola dopo 3.14.',
          'Perché PI deve essere minuscolo.'
        ],
        answer: 0,
        why: 'Dopo la sostituzione si otterrebbe 3.14 = 3.14159;, impossibile perché 3.14 è un letterale.'
      }
    ]);
  }

  function init() {
    initCastPipeline();
    initAsciiConverter();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
