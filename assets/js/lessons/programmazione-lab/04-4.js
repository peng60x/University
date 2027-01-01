/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 04.4 Numeri triangolari, somma e prodotto
 */
(function () {
  'use strict';

  /* ================= FIG. 1: NUMERI TRIANGOLARI ================= */
  function initTriangular() {
    var inQ = document.getElementById('tr-q');
    var badge = document.getElementById('tr-badge');
    var svg = document.getElementById('tr-svg');
    var tbody = document.getElementById('tr-tbody');
    var note = document.getElementById('tr-note');
    if (!inQ || !badge || !svg || !tbody || !note) return;

    function drawDots(nRows, exact, missing) {
      var W = 280, H = 200;
      if (nRows <= 0) {
        svg.innerHTML =
          '<rect x="18" y="20" width="244" height="160" rx="6" fill="var(--risk-dim)" stroke="var(--risk)" stroke-dasharray="5 4"/>' +
          '<text class="mono-t risk-t" x="140" y="96" text-anchor="middle" font-size="12" font-weight="700">Input non valido</text>' +
          '<text class="mono-t dim-t" x="140" y="118" text-anchor="middle" font-size="10">Richiesto q &gt; 0</text>';
        return;
      }

      var totalRows = exact ? nRows : nRows + 1;
      var maxCols = totalRows;
      var gap = Math.min(24, Math.max(12, 168 / Math.max(1, maxCols)));
      var r = Math.min(7.5, gap * 0.34);
      var y0 = Math.max(24, (H - (totalRows - 1) * gap) / 2);

      var parts = [];
      for (var row = 1; row <= nRows; row++) {
        var xStart = W / 2 - ((row - 1) * gap) / 2;
        var y = y0 + (row - 1) * gap;
        for (var col = 0; col < row; col++) {
          var cx = xStart + col * gap;
          parts.push('<circle cx="' + cx.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="var(--ok)" opacity="0.9"/>');
        }
      }
      if (!exact) {
        var lastRow = nRows + 1;
        var lx0 = W / 2 - ((lastRow - 1) * gap) / 2;
        var ly = y0 + (lastRow - 1) * gap;
        for (var c2 = 0; c2 < lastRow; c2++) {
          var lcx = lx0 + c2 * gap;
          var filled = c2 < missing;
          parts.push(
            '<circle cx="' + lcx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="' + r.toFixed(1) + '" ' +
            'fill="' + (filled ? 'var(--warn)' : 'none') + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="' + (filled ? 'none' : '2 2') + '"/>'
          );
        }
      }
      svg.innerHTML = parts.join('');
    }

    function render() {
      var q = Number(inQ.value);
      if (inQ.value.trim() === '' || !isFinite(q) || Math.floor(q) !== q) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        tbody.innerHTML = '';
        drawDots(0, false, 0);
        return;
      }
      if (q <= 0) {
        badge.className = 'chip risk';
        badge.textContent = 'Errore: q <= 0';
        tbody.innerHTML = '<tr><td colspan="5" style="color: var(--risk);">La consegna richiede un intero strettamente positivo.</td></tr>';
        note.textContent = 'Controllo preliminare: q <= 0 rifiutato (evita di scambiare 0 per triangolare).';
        drawDots(0, false, 0);
        return;
      }

      var num = 0, i = 1, iter = 0;
      var rows = [];
      var broke = false;
      while (num < q && iter < 15) {
        iter++;
        var rem = q - num;
        if (i > rem) {
          rows.push(
            '<tr><td class="num">' + iter + '</td><td class="num">' + i + '</td><td class="num">' + num + '</td><td class="num">' + rem + '</td><td><span class="chip risk">break!</span></td></tr>'
          );
          broke = true;
          break;
        }
        var nextNum = num + i;
        rows.push(
          '<tr><td class="num">' + iter + '</td><td class="num">' + i + '</td><td class="num">' + num + '</td><td class="num">' + rem + '</td><td>' +
          (nextNum === q ? '<span class="chip ok">num=' + nextNum + '</span>' : 'num=' + nextNum) + '</td></tr>'
        );
        num = nextNum;
        i++;
      }

      tbody.innerHTML = rows.join('');
      var exact = num === q;
      var truncated = !exact && !broke;
      var nTerms = i - 1;
      badge.className = exact ? 'chip ok' : (truncated ? 'chip warn' : 'chip risk');
      badge.textContent = exact ? 'Triangolare (N = ' + nTerms + ')' : (truncated ? 'Fuori anteprima (> 15 iter.)' : 'Non triangolare');

      if (exact) {
        note.textContent = 'Dopo ' + nTerms + ' iterazioni num = ' + num + ' == q (i vale ' + i + ', prossimo termine): ' + q + ' è triangolare!';
      } else if (broke) {
        note.textContent = 'Guardia attiva: ' + i + ' > q - num (' + (q - num) + ') → break! ' + q + ' cade tra T' + nTerms + ' (' + num + ') e T' + (nTerms + 1) + ' (' + (num + i) + ').';
      } else {
        note.textContent = 'Valore grande: troncato in anteprima dopo 15 iterazioni.';
      }
      drawDots(Math.min(nTerms, 11), exact, q - num);
    }

    inQ.addEventListener('input', render);
    document.querySelectorAll('button[data-tr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inQ.value = btn.getAttribute('data-tr');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2 & 3: SOMMA E PRODOTTO PER INDICE ================= */
  function initSumProd() {
    var inX = document.getElementById('sp-x');
    var xv = document.getElementById('sp-xv');
    var inSeq = document.getElementById('sp-seq');
    var strip = document.getElementById('sp-strip');
    var sumEl = document.getElementById('sp-sum');
    var sumSub = document.getElementById('sp-sum-sub');
    var prodEl = document.getElementById('sp-prod');
    var prodSub = document.getElementById('sp-prod-sub');
    var note = document.getElementById('sp-note');
    var ntBad = document.getElementById('nt-bad');
    var ntOk = document.getElementById('nt-ok');
    if (!inX || !xv || !inSeq || !strip || !sumEl || !prodEl || !note || !ntBad || !ntOk) return;

    function render() {
      var x = parseInt(inX.value, 10);
      xv.textContent = String(x);
      var rawTokens = inSeq.value.trim().split(/[\s,;]+/).filter(Boolean);
      var hasInvalid = false;
      var tokens = rawTokens.map(function (tk) {
        var ok = /^[+-]?\d+$/.test(tk);
        if (!ok) hasInvalid = true;
        return ok ? Number(tk) : NaN;
      });
      var vals = [];
      for (var k = 0; k < 10; k++) {
        vals.push(k < tokens.length && isFinite(tokens[k]) ? tokens[k] : 1);
      }

      var s = 0, p = 1;
      var sTerms = ['0'], pTerms = ['1'];
      var cells = [];
      for (var cont = 0; cont < 10; cont++) {
        var v = vals[cont];
        var cls = 'pos-cell ';
        var tag = '';
        if (cont < x) {
          cls += 'is-sum';
          tag = 'somma';
          s += v;
          sTerms.push(v < 0 ? '(' + v + ')' : String(v));
        } else if (cont > x) {
          cls += 'is-prod';
          tag = 'prod.';
          p *= v;
          pTerms.push(v < 0 ? '(' + v + ')' : String(v));
        } else {
          cls += 'is-skip';
          tag = 'escluso';
        }
        cells.push(
          '<div class="' + cls + '">' +
          '<span class="pc-idx">[' + cont + ']</span>' +
          '<span class="pc-val">' + v + '</span>' +
          '<span class="pc-tag">' + tag + '</span>' +
          '</div>'
        );
      }

      strip.innerHTML = cells.join('');
      sumEl.textContent = String(s);
      sumSub.textContent = sTerms.join(' + ');
      prodEl.textContent = String(p);
      prodSub.textContent = pTerms.join(' × ');

      // Fig. 3 neutral element comparison
      ntOk.textContent = 's = ' + s + ' · p = ' + p;
      ntBad.textContent = 's = ' + (s + 1) + ' · p = 0';

      if (hasInvalid || rawTokens.length < 10) {
        note.textContent = (hasInvalid ? 'Attenzione: presenti token non interi (sostituiti con 1). ' : '') +
          (rawTokens.length < 10 ? 'Inseriti ' + rawTokens.length + '/10 valori (posizioni mancanti riempite con 1).' : '');
      } else if (x === 0) {
        note.textContent = 'Caso estremo x = 0: nessuna posizione < 0 (somma vuota = 0); il prodotto copre le posizioni 1..9.';
      } else if (x === 9) {
        note.textContent = 'Caso estremo x = 9: la somma copre le posizioni 0..8; nessuna posizione > 9 (prodotto vuoto = 1).';
      } else {
        note.textContent = 'La posizione ' + x + ' (valore ' + vals[x] + ') viene acquisita ma ignorata sia dalla somma (0..' + (x - 1) + ') sia dal prodotto (' + (x + 1) + '..9).';
      }
    }

    inX.addEventListener('input', render);
    inSeq.addEventListener('input', render);
    document.querySelectorAll('button[data-sp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-sp').split('|');
        inX.value = parts[0];
        inSeq.value = parts[1];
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
        q: 'Quali dei seguenti numeri sono tutti triangolari (con N > 0)?',
        opts: ['1, 3, 6, 10, 15', '1, 2, 4, 8, 16', '3, 6, 8, 10, 14'],
        answer: 0,
        why: 'T₁=1, T₂=3, T₃=6, T₄=10, T₅=15.'
      },
      {
        q: 'In numtriangolare.c, dopo aver verificato q = 10 con while (num < q) { num += i; i++; }, quanto vale i alla fine?',
        opts: ['4', '5 (il prossimo termine da aggiungere)', '10'],
        answer: 1,
        why: 'Dopo k = 4 iterazioni si ha num = 10 e i = k + 1 = 5.'
      },
      {
        q: 'A cosa serve la guardia if (i > q - num) break; in numtriangolare.c?',
        opts: [
          'A calcolare direttamente la formula N(N+1)/2.',
          'A uscire dal ciclo prima che num + i superi q (evitando overflow vicino a INT_MAX).',
          'A gestire i numeri negativi.'
        ],
        answer: 1,
        why: 'Se il prossimo termine porterebbe oltre q, sappiamo già che q non è triangolare.'
      },
      {
        q: 'In sommaprod.c, perché l’accumulatore del prodotto p deve essere inizializzato a 1?',
        opts: [
          'Perché 1 è l’elemento neutro della moltiplicazione; partendo da 0 ogni prodotto rimarrebbe 0.',
          'Per aggiungere un +1 alla somma.',
          'Perché il valore x = 0 non è ammesso.'
        ],
        answer: 0,
        why: 'Inoltre per x = 9 il prodotto vuoto vale convenzionalmente 1.'
      },
      {
        q: 'Qual è la differenza tra cont < x e n < x in sommaprod.c?',
        opts: [
          'Nessuna: danno sempre lo stesso risultato.',
          'cont < x confronta la posizione del numero con x; n < x confonderebbe la posizione con il valore letto.',
          'n < x controlla solo i numeri negativi.'
        ],
        answer: 1,
        why: 'La consegna partiziona in base alla posizione (0..9), indipendentemente dal valore dei dati.'
      },
      {
        q: 'Cosa accade se si sostituisce else if (cont > x) con un semplice else in sommaprod.c?',
        opts: [
          'Il valore in posizione x verrebbe erroneamente incluso nel prodotto.',
          'Il valore in posizione x verrebbe incluso nella somma.',
          'Non cambia nulla.'
        ],
        answer: 0,
        why: 'L’else scatterebbe anche per cont == x, che invece va escluso da entrambe le operazioni.'
      },
      {
        q: 'Con x = 0 e sequenza 1 2 3 4 5 6 7 8 9 10, quanto valgono somma s e prodotto p?',
        opts: ['s = 1, p = 3628800', 's = 0, p = 3628800', 's = 0, p = 1'],
        answer: 1,
        why: 'Nessuna posizione è < 0 (s = 0), la posizione 0 (valore 1) è esclusa e p = 2·3·…·10 = 3628800.'
      },
      {
        q: 'Perché cont++ in sommaprod.c deve trovarsi fuori dall’if-else if?',
        opts: [
          'Per avanzare alla posizione successiva anche quando cont == x (dato escluso).',
          'Per incrementare il contatore due volte.',
          'Per stampare la posizione dopo il ciclo.'
        ],
        answer: 0,
        why: 'Altrimenti il ciclo si bloccherebbe o assegnerebbe gli indici sbagliati dopo la posizione x.'
      }
    ]);
  }

  function init() {
    initTriangular();
    initSumProd();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
