/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 06.2 Massimi locali e somme cumulative
 */
(function () {
  'use strict';

  var INT32_MAX = 2147483647;
  var INT32_MIN = -2147483648;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function parseInts(raw) {
    var s = raw.trim();
    if (!s) return { ok: true, vals: [] };
    var parts = s.split(/[\s,;]+/).filter(Boolean);
    var vals = [];
    for (var i = 0; i < parts.length; i++) {
      var tk = parts[i];
      if (!/^[+-]?\d+$/.test(tk)) return { ok: false, bad: tk, vals: [] };
      var v = Number(tk);
      if (!isFinite(v) || !Number.isSafeInteger(v)) return { ok: false, bad: tk, vals: [] };
      vals.push(v);
    }
    return { ok: true, vals: vals };
  }

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    }
    if (text !== undefined) el.textContent = String(text);
    return el;
  }

  /* ================= FIG. 1: MASSIMI LOCALI ================= */
  function initLocalMax() {
    var input = document.getElementById('ml-in');
    var modeBtn = document.getElementById('ml-mode-btn');
    var cntCard = document.getElementById('ml-cnt-card');
    var cntEl = document.getElementById('ml-cnt');
    var idxList = document.getElementById('ml-idx-list');
    var globEl = document.getElementById('ml-glob');
    var globSub = document.getElementById('ml-glob-sub');
    var ruleCard = document.getElementById('ml-rule-card');
    var ruleEl = document.getElementById('ml-rule');
    var ruleSub = document.getElementById('ml-rule-sub');
    var svg = document.getElementById('ml-svg');
    var tbody = document.getElementById('ml-tbody');
    var note = document.getElementById('ml-note');
    if (!input || !modeBtn || !cntCard || !cntEl || !idxList || !globEl || !globSub || !ruleCard || !ruleEl || !ruleSub || !svg || !tbody || !note) return;

    var slideErrata = false;

    function render() {
      var parsed = parseInts(input.value);
      document.querySelectorAll('button[data-ml]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-ml') === input.value.trim());
      });

      modeBtn.classList.toggle('is-active', slideErrata);
      modeBtn.setAttribute('aria-pressed', slideErrata ? 'true' : 'false');
      modeBtn.textContent = slideErrata ? 'Torna a criterio corretto' : 'Mostra errata slide';
      ruleCard.className = slideErrata ? 'out-card is-risk' : 'out-card';
      ruleEl.className = slideErrata ? 'out-big risk-t' : 'out-big';
      ruleEl.textContent = slideErrata ? 'A[i-1] < A[i] < A[i+1]' : 'A[i-1] < A[i] && A[i] > A[i+1]';
      ruleSub.textContent = slideErrata ? 'Formula errata della slide (crescente!)' : 'Criterio corretto (minlocali.c)';

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      if (!parsed.ok || parsed.vals.length < 2) {
        cntCard.className = 'out-card is-risk';
        cntEl.className = 'out-big risk-t';
        cntEl.textContent = '—';
        idxList.textContent = parsed.ok ? 'Servono almeno 2 interi.' : ('Valore non valido: ' + parsed.bad);
        globEl.textContent = '—';
        globSub.textContent = '—';
        tbody.innerHTML = '<tr><td colspan="5" style="color: var(--risk);">Inserisci almeno 2 numeri interi separati da spazi.</td></tr>';
        return;
      }

      var a = parsed.vals;
      var n = a.length;
      var maxVal = Math.max.apply(null, a);
      var minVal = Math.min.apply(null, a);
      var span = maxVal - minVal || 1;
      var peaks = [];
      var peakVals = [];
      var rows = [];

      for (var i = 0; i < n; i++) {
        var isPeak = false;
        var reason = '';
        if (i === 0) {
          isPeak = a[0] > a[1];
          reason = isPeak ? 'Sì (bordo sx: > A[1])' : (a[0] === a[1] ? 'No (uguale a A[1])' : 'No (< A[1])');
        } else if (i === n - 1) {
          isPeak = a[n - 1] > a[n - 2];
          reason = isPeak ? 'Sì (bordo dx: > A[N-2])' : (a[n - 1] === a[n - 2] ? 'No (uguale a A[N-2])' : 'No (< A[N-2])');
        } else if (slideErrata) {
          isPeak = a[i - 1] < a[i] && a[i] < a[i + 1];
          reason = isPeak ? 'Conteggio ERRATO (crescente!)' : 'No';
        } else {
          isPeak = a[i - 1] < a[i] && a[i] > a[i + 1];
          if (isPeak) {
            reason = 'Sì (> entrambi i vicini)';
          } else if (a[i] === a[i - 1] || a[i] === a[i + 1]) {
            reason = 'No (uguale a un vicino)';
          } else {
            reason = 'No';
          }
        }

        if (isPeak) {
          peaks.push(i);
          peakVals.push(a[i]);
        }

        var badgeCls = isPeak ? (slideErrata && i > 0 && i < n - 1 ? 'chip risk' : 'chip ok') : 'chip';
        rows.push(
          '<tr><td class="num">' + i + '</td><td class="num">' + (i === 0 ? '—' : a[i - 1]) +
          '</td><td class="num"><strong>' + a[i] + '</strong></td><td class="num">' + (i === n - 1 ? '—' : a[i + 1]) +
          '</td><td><span class="' + badgeCls + '">' + reason + '</span></td></tr>'
        );
      }

      cntCard.className = slideErrata ? 'out-card is-risk' : 'out-card is-ok';
      cntEl.className = slideErrata ? 'out-big risk-t' : 'out-big ok-t';
      cntEl.textContent = peaks.length + (peaks.length === 1 ? ' massimo locale' : ' massimi locali');
      idxList.textContent = peaks.length ? ('Indici: ' + peaks.join(', ') + ' (valori: ' + peakVals.join(', ') + ')') : 'Nessun massimo locale trovato';
      globEl.textContent = String(maxVal);
      globSub.textContent = 'Su ' + n + ' elementi (max locale possibile: ' + Math.ceil(n / 2) + ')';
      tbody.innerHTML = rows.join('');

      // Disegno SVG profilo array
      var W = 640, H = 190, padL = 28, padR = 28, padT = 32, padB = 34;
      var innerW = W - padL - padR;
      var innerH = H - padT - padB;
      var pts = [];
      for (var j = 0; j < n; j++) {
        var x = n === 1 ? W / 2 : padL + (j / (n - 1)) * innerW;
        var y = maxVal === minVal ? padT + innerH / 2 : padT + innerH - ((a[j] - minVal) / span) * innerH;
        pts.push({ x: x, y: y, v: a[j], i: j });
      }

      // linea di base
      svg.appendChild(svgEl('line', {
        x1: padL - 10, y1: padT + innerH + 6, x2: W - padR + 10, y2: padT + innerH + 6,
        stroke: 'var(--border-bright)', 'stroke-width': 1
      }));

      // polilinea
      var pStr = pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
      svg.appendChild(svgEl('polyline', {
        points: pStr, fill: 'none', stroke: 'var(--text-dim)', 'stroke-width': 2
      }));

      for (var m = 0; m < pts.length; m++) {
        var p = pts[m];
        var isP = peaks.indexOf(m) !== -1;
        var fill = isP ? (slideErrata && m > 0 && m < n - 1 ? 'var(--risk)' : 'var(--ok)') : 'var(--surface-2)';
        var stroke = isP ? fill : 'var(--text-dim)';
        svg.appendChild(svgEl('circle', {
          cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: isP ? 6.5 : 4.5,
          fill: fill, stroke: stroke, 'stroke-width': 1.5
        }));
        var lbl = svgEl('text', {
          x: p.x.toFixed(1), y: (p.y - 11).toFixed(1), 'text-anchor': 'middle', 'font-size': 11,
          'font-weight': isP ? '700' : '400'
        }, String(p.v));
        lbl.setAttribute('class', isP ? (slideErrata && m > 0 && m < n - 1 ? 'risk-t' : 'ok-t') : 'mono-t');
        svg.appendChild(lbl);

        var idxLbl = svgEl('text', {
          x: p.x.toFixed(1), y: H - 10, 'text-anchor': 'middle', 'font-size': 10
        }, '[' + p.i + ']');
        idxLbl.setAttribute('class', 'dim-t');
        svg.appendChild(idxLbl);
      }

      note.textContent = slideErrata
        ? 'Modalità errata della slide attiva: A[i-1] < A[i] < A[i+1] segnala terne strettamente crescenti (in rosso) invece dei picchi reali!'
        : (peaks.length === 0
          ? 'Nessun elemento è strettamente maggiore dei propri vicini immediati (es. sequenza costante o piatta).'
          : 'Confronto stretto (< e >): trovati ' + peaks.length + ' massimi locali negli indici [' + peaks.join(', ') + '].');
    }

    input.addEventListener('input', render);
    modeBtn.addEventListener('click', function () {
      slideErrata = !slideErrata;
      render();
    });
    document.querySelectorAll('button[data-ml]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-ml');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: SOMME CUMULATIVE PARI / DISPARI ================= */
  function initCumSum() {
    var input = document.getElementById('sc-in');
    var badge = document.getElementById('sc-badge');
    var selCard = document.getElementById('sc-sel-card');
    var selEl = document.getElementById('sc-sel');
    var selSub = document.getElementById('sc-sel-sub');
    var ovfCard = document.getElementById('sc-ovf-card');
    var ovfEl = document.getElementById('sc-ovf');
    var ovfSub = document.getElementById('sc-ovf-sub');
    var strip = document.getElementById('sc-strip');
    var exprEl = document.getElementById('sc-expr');
    var note = document.getElementById('sc-note');
    if (!input || !badge || !selCard || !selEl || !selSub || !ovfCard || !ovfEl || !ovfSub || !strip || !exprEl || !note) return;

    var selected = 4;

    function render() {
      var parsed = parseInts(input.value);
      document.querySelectorAll('button[data-sc]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-sc') === input.value.trim());
      });

      if (!parsed.ok || parsed.vals.length === 0) {
        badge.className = 'chip risk';
        badge.textContent = 'Input non valido';
        selEl.textContent = '—';
        selSub.textContent = '—';
        strip.innerHTML = '';
        exprEl.textContent = parsed.ok ? 'Inserisci almeno un numero intero.' : ('Valore non valido: ' + parsed.bad);
        return;
      }

      var arr = parsed.vals;
      var n = arr.length;
      if (selected >= n) selected = n - 1;
      if (selected < 0) selected = 0;

      var out = [];
      var ovfIndices = [];
      for (var i = 0; i < n; i++) {
        var s = 0;
        for (var j = i % 2; j <= i; j += 2) s += arr[j];
        out.push(s);
        if (s > INT32_MAX || s < INT32_MIN) ovfIndices.push(i);
      }

      var start = selected % 2;
      var isEven = start === 0;
      var contribs = [];
      var terms = [];
      for (var c = start; c <= selected; c += 2) {
        contribs.push(c);
        terms.push(arr[c] < 0 ? ('(' + arr[c] + ')') : String(arr[c]));
      }

      selCard.className = isEven ? 'out-card is-accent' : 'out-card is-ok';
      selEl.className = isEven ? 'out-big accent-t' : 'out-big ok-t';
      selEl.textContent = 'out[' + selected + '] = ' + out[selected] + (isEven ? ' (indice pari)' : ' (indice dispari)');
      selSub.textContent = 'j parte da ' + start + ' · passo +2 · indici: ' + contribs.join(', ');

      var hasOvf = ovfIndices.length > 0;
      badge.className = hasOvf ? 'chip warn' : 'chip ok';
      badge.textContent = hasOvf ? ('N = ' + n + ' · Overflow int!') : ('N = ' + n + ' · Sicuro in int');
      ovfCard.className = hasOvf ? 'out-card is-warn' : 'out-card is-ok';
      ovfEl.className = hasOvf ? 'out-big warn-t' : 'out-big ok-t';
      ovfEl.textContent = hasOvf ? ('Overflow int a i = ' + ovfIndices.join(', ')) : 'Sicuro';
      ovfSub.textContent = hasOvf
        ? 'long long evita il comportamento indefinito'
        : 'Tutti gli out[i] stanno in int 32 bit';

      var cells = [];
      for (var k = 0; k < n; k++) {
        var cls = 'par-cell ' + (k % 2 === 0 ? 'is-even' : 'is-odd');
        if (k === selected) {
          cls += ' is-target';
        } else if (contribs.indexOf(k) !== -1) {
          cls += ' is-contrib';
        } else {
          cls += ' is-dim';
        }
        cells.push(
          '<button type="button" class="' + cls + '" data-sc-idx="' + k + '" title="Seleziona indice ' + k + '">' +
          '<span class="idx">[' + k + ']</span>' +
          '<span class="val">' + arr[k] + '</span>' +
          '<span class="sub-val">' + out[k] + '</span>' +
          '</button>'
        );
      }
      strip.innerHTML = cells.join('');
      strip.querySelectorAll('button[data-sc-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selected = Number(btn.getAttribute('data-sc-idx'));
          render();
        });
      });

      var recText = selected >= 2
        ? ('\nRicorrenza eq.: out[' + selected + '] = out[' + (selected - 2) + '] + in[' + selected + '] = ' + out[selected - 2] + ' + ' + (arr[selected] < 0 ? ('(' + arr[selected] + ')') : arr[selected]) + ' = ' + out[selected])
        : ('\nCaso base ricorrenza: out[' + selected + '] = in[' + selected + '] = ' + out[selected]);

      exprEl.textContent =
        'Es4.c (j = ' + start + '; j <= ' + selected + '; j += 2):  ' + terms.join(' + ') + ' = ' + out[selected] +
        recText +
        '\nRisultato: [ ' + out.join(' ') + ' ]';

      note.textContent = hasOvf
        ? 'Attenzione: anche se gli input entrano in int 32 bit, la somma ' + out[ovfIndices[0]] + ' supera INT_MAX/INT_MIN! Usare long long per s e out[].'
        : 'La parità è dell\'indice (i % 2), mai del valore! Nota come out[' + selected + '] ignori completamente gli indici ' + (isEven ? 'dispari.' : 'pari.');
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-sc]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-sc');
        selected = parseInts(input.value).vals.length > 4 ? 4 : 0;
        if (input.value.trim().indexOf('1500000000') !== -1) selected = 2;
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: COSTO ANNIDATI VS RICORRENZA ================= */
  function initComplexity() {
    var slider = document.getElementById('cx-n');
    var nVal = document.getElementById('cx-n-val');
    var ratioEl = document.getElementById('cx-ratio');
    var nestTxt = document.getElementById('cx-nest-txt');
    var nestBar = document.getElementById('cx-nest-bar');
    var recTxt = document.getElementById('cx-rec-txt');
    var recBar = document.getElementById('cx-rec-bar');
    var note = document.getElementById('cx-note');
    if (!slider || !nVal || !ratioEl || !nestTxt || !nestBar || !recTxt || !recBar || !note) return;

    function render() {
      var n = Math.floor(Number(slider.value));
      document.querySelectorAll('button[data-cx]').forEach(function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-cx')) === n);
      });

      var kEven = Math.ceil(n / 2);
      var kOdd = Math.floor(n / 2);
      var nestOps = (kEven * (kEven + 1)) / 2 + (kOdd * (kOdd + 1)) / 2;
      var recOps = n - 2;
      var pct = nestOps > 0 ? Math.max(2, (recOps / nestOps) * 100) : 0;

      nVal.textContent = String(n);
      nestTxt.textContent = nestOps + ' somme';
      nestBar.style.width = '100%';
      recTxt.textContent = recOps + ' somme (+ 2 iniz.)';
      recBar.style.width = pct.toFixed(1) + '%';
      ratioEl.textContent = recOps > 0 ? ((nestOps / recOps).toFixed(1) + '× meno somme') : 'Caso base (N = 2)';
      note.textContent = 'Con N = ' + n + ' (' + kEven + ' indici pari, ' + kOdd + ' dispari): i cicli annidati eseguono ' + nestOps + ' addizioni, mentre out[i] = out[i-2] + in[i] ne esegue ' + recOps + '.';
    }

    slider.addEventListener('input', render);
    document.querySelectorAll('button[data-cx]').forEach(function (b) {
      b.addEventListener('click', function () {
        slider.value = b.getAttribute('data-cx');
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
        q: 'Qual è la condizione corretta per una posizione interna i in minlocali.c?',
        opts: [
          'A[i - 1] < A[i] < A[i + 1]',
          'A[i - 1] < A[i] && A[i] > A[i + 1]',
          'A[i - 1] <= A[i] || A[i] >= A[i + 1]'
        ],
        answer: 1,
        why: 'La slide riporta per errore la disuguaglianza crescente; in C servono due confronti stretti collegati con &&.'
      },
      {
        q: 'Come valuta il C l’espressione concatenata A[i - 1] < A[i] > A[i + 1]?',
        opts: [
          'Come una doppia disuguaglianza matematica.',
          'Come (A[i - 1] < A[i]) > A[i + 1], confrontando 0 o 1 con A[i + 1].',
          'Genera sempre un errore di compilazione.'
        ],
        answer: 1,
        why: 'Gli operatori relazionali associano da sinistra e restituiscono 0 o 1.'
      },
      {
        q: 'Qual è il massimo numero di massimi locali stretti in un array di 10 interi?',
        opts: ['10', '5', '9'],
        answer: 1,
        why: 'Due elementi adiacenti non possono essere entrambi strettamente maggiori l’uno dell’altro (es. 9 1 9 1 ...).'
      },
      {
        q: 'Perché i controlli su A[0] e A[N - 1] non devono usare else if?',
        opts: [
          'Perché entrambi i bordi possono essere massimi locali contemporaneamente.',
          'Perché else if non è ammesso sugli array.',
          'Perché A[0] non può mai superare A[1].'
        ],
        answer: 0,
        why: 'Con else if il controllo sull’ultima posizione verrebbe saltato quando la prima è un massimo locale.'
      },
      {
        q: 'Nell’Esercizio 4 (Es4.c), quale condizione stabilisce il gruppo di somma?',
        opts: ['in[i] % 2 == 0', 'i % 2 == 0', 's % 2 == 0'],
        answer: 1,
        why: 'La consegna distingue la parità dell’indice (posizione), indipendentemente dalla parità del valore.'
      },
      {
        q: 'Cosa succede in Es4.c se dimentichiamo s = 0; all’inizio del ciclo esterno?',
        opts: [
          'Nulla, s viene azzerato dal ciclo interno.',
          'Si mescolano le somme pari e dispari ricontando più volte i valori precedenti.',
          'L’array viene stampato al contrario.'
        ],
        answer: 1,
        why: 'Poiché il ciclo interno riparte sempre da 0 o 1, l’accumulatore va azzerato prima di ogni nuovo out[i].'
      },
      {
        q: 'Perché nella soluzione proposta di Es4.c si usano long long per s e out[]?',
        opts: [
          'Per memorizzare numeri con la virgola.',
          'Perché somme di più int (es. 1500000000 + 1500000000) possono superare INT_MAX.',
          'Perché printf non stampa array di int.'
        ],
        answer: 1,
        why: 'L’overflow di interi con segno in C è comportamento indefinito.'
      },
      {
        q: 'Quante addizioni esegue la variante out[i] = out[i - 2] + in[i] per N = 20?',
        opts: ['110', '18 (più 2 assegnazioni iniziali)', '20'],
        answer: 1,
        why: 'Evita di ricalcolare da zero ogni prefisso, passando da 110 somme a 18.'
      }
    ]);
  }

  function init() {
    initLocalMax();
    initCumSum();
    initComplexity();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
