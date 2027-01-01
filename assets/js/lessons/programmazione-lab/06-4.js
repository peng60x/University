/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 06.4 Duplicati, valori senza ripetizioni e permutazioni
 */
(function () {
  'use strict';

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

  /* ================= FIG. 1: DISTINTI VS FREQUENZA = 1 ================= */
  function initDuplicates() {
    var input = document.getElementById('dp-in');
    var badge = document.getElementById('dp-badge');
    var inStrip = document.getElementById('dp-in-strip');
    var distCnt = document.getElementById('dp-dist-cnt');
    var distStrip = document.getElementById('dp-dist-strip');
    var distSub = document.getElementById('dp-dist-sub');
    var onceCnt = document.getElementById('dp-once-cnt');
    var onceStrip = document.getElementById('dp-once-strip');
    var onceSub = document.getElementById('dp-once-sub');
    var tbody = document.getElementById('dp-tbody');
    var note = document.getElementById('dp-note');
    if (!input || !badge || !inStrip || !distCnt || !distStrip || !distSub || !onceCnt || !onceStrip || !onceSub || !tbody || !note) return;

    function render() {
      var parsed = parseInts(input.value);
      document.querySelectorAll('button[data-dp]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-dp') === input.value.trim());
      });

      if (!parsed.ok) {
        badge.className = 'chip risk';
        badge.textContent = 'Valore non valido: ' + parsed.bad;
        inStrip.innerHTML = '';
        distCnt.textContent = '0';
        distStrip.innerHTML = '';
        onceCnt.textContent = '0';
        onceStrip.innerHTML = '';
        tbody.innerHTML = '';
        note.textContent = 'Correggi il token non intero (' + parsed.bad + ') per aggiornare la traccia.';
        return;
      }

      var raw = parsed.vals;
      var seq = [];
      var inCells = [];
      var stopped = false;

      for (var k = 0; k < raw.length; k++) {
        var val = raw[k];
        if (stopped) {
          inCells.push('<span class="dup-cell is-after">' + val + '</span>');
        } else if (val === 0) {
          stopped = true;
          inCells.push('<span class="dup-cell is-stop">0</span>');
        } else if (seq.length >= 100) {
          stopped = true;
          inCells.push('<span class="dup-cell is-after">' + val + '</span>');
        } else {
          seq.push(val);
          inCells.push('<span class="dup-cell">' + val + '</span>');
        }
      }
      inStrip.innerHTML = inCells.join('');

      var seqU = [];
      var cmpDist = 0;
      var once = [];
      var rows = [];

      for (var x = 0; x < seq.length; x++) {
        var v = seq[x];
        var found = false;
        for (var y = 0; y < seqU.length && !found; y++) {
          cmpDist++;
          if (seqU[y] === v) found = true;
        }
        if (!found) seqU.push(v);

        var occ = 0;
        for (var z = 0; z < seq.length; z++) {
          if (seq[z] === v) occ++;
        }
        if (occ === 1) once.push(v);

        rows.push(
          '<tr><td class="num">' + x + '</td><td class="num"><strong>' + v + '</strong></td><td class="num">' + occ +
          '</td><td>' + (found ? '<span class="chip">scartato (già in seqU)</span>' : '<span class="chip ok">inserito (1ª app.)</span>') +
          '</td><td>' + (occ === 1 ? '<span class="chip ok">inserito (occ = 1)</span>' : '<span class="chip risk">escluso (ripetuto)</span>') +
          '</td></tr>'
        );
      }

      badge.className = stopped ? 'chip ok' : 'chip warn';
      badge.textContent = stopped ? ('nIns = ' + seq.length) : ('nIns = ' + seq.length + ' (manca 0!)');

      distCnt.textContent = 'nU = ' + seqU.length;
      distStrip.innerHTML = seqU.length
        ? seqU.map(function (d) { return '<span class="dup-cell is-dist">' + d + '</span>'; }).join('')
        : '<span style="color:var(--text-dim); font-size:0.85rem;">(array vuoto)</span>';
      distSub.textContent = 'Cerca in seqU[] con flag · ' + cmpDist + ' confronti eseguiti';

      onceCnt.textContent = 'nU = ' + once.length;
      onceStrip.innerHTML = once.length
        ? once.map(function (d) { return '<span class="dup-cell is-once">' + d + '</span>'; }).join('')
        : '<span style="color:var(--text-dim); font-size:0.85rem;">(array vuoto)</span>';
      onceSub.textContent = 'Conta occ in tutto seq[] (con stop a occ < 2)';

      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="5" style="color:var(--text-dim);">Sequenza vuota prima della sentinella 0: entrambi i risultati sono vuoti (nU = 0).</td></tr>';

      note.textContent = !stopped
        ? 'Nota: manca la sentinella 0 finale (in C il programma attenderebbe altri input fino a 0 o MAX = 100).'
        : (seqU.length === once.length
          ? 'Tutti gli elementi compaiono una sola volta: duplicati.c e la variante coincidono!'
          : 'Differenza chiave: duplicati.c tiene ' + seqU.length + ' rappresentanti (1 per valore), la variante solo ' + once.length + ' valori con frequenza esattamente 1.');
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-dp]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-dp');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: PERMUTAZIONI ================= */
  function initPerm() {
    var inA = document.getElementById('pm-a');
    var inB = document.getElementById('pm-b');
    var card = document.getElementById('pm-res-card');
    var resEl = document.getElementById('pm-res');
    var subEl = document.getElementById('pm-sub');
    var tbody = document.getElementById('pm-tbody');
    var note = document.getElementById('pm-note');
    if (!inA || !inB || !card || !resEl || !subEl || !tbody || !note) return;

    function render() {
      var pa = parseInts(inA.value);
      var pb = parseInts(inB.value);
      var key = inA.value.trim() + '|' + inB.value.trim();
      document.querySelectorAll('button[data-pm]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-pm') === key);
      });

      if (!pa.ok || !pb.ok) {
        card.className = 'out-card is-risk';
        resEl.className = 'out-big risk-t';
        var bad = !pa.ok ? pa.bad : pb.bad;
        resEl.textContent = 'Token non intero: ' + bad;
        subEl.textContent = 'Inserisci soltanto interi in base 10.';
        note.textContent = 'Correggi il valore non valido (' + bad + ') e riprova.';
        tbody.innerHTML = '';
        return;
      }
      if (pa.vals.length === 0 || pa.vals.length !== pb.vals.length) {
        card.className = 'out-card is-warn';
        resEl.className = 'out-big warn-t';
        resEl.textContent = pa.vals.length !== pb.vals.length
          ? ('Lunghezze diverse (' + pa.vals.length + ' vs ' + pb.vals.length + '): non possono essere permutazioni')
          : 'Inserisci due sequenze di interi della stessa lunghezza.';
        subEl.textContent = 'Nell\'esercizio 8 la dimensione è fissa: DIM = 5 (0 è un dato valido!)';
        note.textContent = 'Due permutazioni devono contenere lo stesso numero di elementi.';
        tbody.innerHTML = '';
        return;
      }

      var a = pa.vals, b = pb.vals, dim = a.length;
      var flag = 1;
      var cmp = 0;
      var rows = [];
      var stoppedAt = -1;

      for (var x = 0; x < dim && flag; x++) {
        var n1 = 0, n2 = 0;
        for (var y = 0; y < dim; y++) { cmp++; if (a[x] === a[y]) n1++; }
        for (var z = 0; z < dim; z++) { cmp++; if (a[x] === b[z]) n2++; }
        if (n1 !== n2) {
          flag = 0;
          stoppedAt = x;
        }
        rows.push(
          '<tr><td class="num">' + x + '</td><td class="num"><strong>' + a[x] + '</strong></td>' +
          '<td class="num">' + n1 + '</td><td class="num">' + n2 + '</td>' +
          '<td>' + (flag ? '<span class="chip ok">1 (uguali)</span>' : '<span class="chip risk">0 (stop anticipato!)</span>') +
          '</td></tr>'
        );
      }

      card.className = flag ? 'out-card is-ok' : 'out-card is-risk';
      resEl.className = flag ? 'out-big ok-t' : 'out-big risk-t';
      resEl.textContent = flag
        ? 'Sì: la seconda sequenza è una permutazione della prima.'
        : 'No: la seconda sequenza non è una permutazione della prima.';
      subEl.textContent = flag
        ? ('Tutte le frequenze coincidono (' + cmp + ' confronti eseguiti su DIM = ' + dim + ')')
        : ('Differenza trovata a x = ' + stoppedAt + ' (valore ' + a[stoppedAt] + ') · ' + cmp + ' confronti eseguiti');
      tbody.innerHTML = rows.join('');

      note.textContent = flag
        ? 'Poiché entrambe le sequenze hanno lunghezza ' + dim + ', l\'uguaglianza di tutte le frequenze di seq1 garantisce che in seq2 non restino valori aggiuntivi.'
        : 'Appena nIns1 ≠ nIns2, flag diventa 0 e il ciclo esterno si arresta senza controllare gli elementi restanti.';
    }

    inA.addEventListener('input', render);
    inB.addEventListener('input', render);
    document.querySelectorAll('button[data-pm]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-pm').split('|');
        inA.value = p[0];
        inB.value = p[1];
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
        q: 'Su 4 2 4 7 2 9 4 0, qual è la differenza tra duplicati.c e la variante del PDF?',
        opts: [
          'duplicati.c produce 4 2 7 9 (distinti); la variante produce 7 9 (frequenza 1).',
          'Producono entrambi 7 9.',
          'duplicati.c memorizza anche la sentinella 0.'
        ],
        answer: 0,
        why: 'duplicati.c mantiene un rappresentante per ogni valore; la variante esclude del tutto i valori ripetuti.'
      },
      {
        q: 'Per quali due motivi può terminare l’acquisizione in duplicati.c?',
        opts: [
          'Quando si legge 0 (sentinella) oppure quando nIns raggiunge MAX (100).',
          'Quando compare un numero negativo o un duplicato.',
          'Solo quando si legge 0.'
        ],
        answer: 0,
        why: 'Non si possono inserire più di 100 valori (indici 0..99) né memorizzare la sentinella 0.'
      },
      {
        q: 'Perché nella variante (frequenza 1) non basta cercare solo in seqU[]?',
        opts: [
          'Perché un valore ripetuto più avanti (es. 5 7 5) verrebbe inserito erroneamente alla prima apparizione.',
          'Perché seqU[] non può contenere numeri negativi.',
          'Perché nU partirebbe da 1.'
        ],
        answer: 0,
        why: 'Occorre conoscere la frequenza nell’intero array originale seq[0..nIns-1].'
      },
      {
        q: 'Nella variante, perché il ciclo interno può fermarsi con occ < 2?',
        opts: [
          'Perché appena si trova una seconda occorrenza sappiamo già che il valore va escluso.',
          'Perché nessun valore può ripetersi più di due volte.',
          'Per saltare l’indice x corrente.'
        ],
        answer: 0,
        why: 'Non serve contare oltre 2 per distinguere frequenza 1 da frequenza ≥ 2.'
      },
      {
        q: 'Le sequenze [1 1 2 3 4] e [1 2 2 3 4] sono permutazioni?',
        opts: [
          'Sì, hanno gli stessi valori distinti.',
          'No, perché hanno molteplicità diverse (due 1 vs due 2).',
          'Dipende dall’ordine in cui sono inserite.'
        ],
        answer: 1,
        why: 'Due sequenze sono permutazioni solo se coincidono sia i valori sia le relative frequenze.'
      },
      {
        q: 'Nell’esercizio 8 (permutazioni.c), che ruolo ha il valore 0?',
        opts: [
          'È la sentinella che termina l’inserimento.',
          'È un dato intero normale (la lunghezza è fissa a DIM = 5).',
          'Non è ammesso in input.'
        ],
        answer: 1,
        why: 'A differenza dell’esercizio 7, qui non è prevista alcuna sentinella.'
      },
      {
        q: 'Perché in permutazioni.c basta verificare le frequenze dei soli valori di seq1?',
        opts: [
          'Perché entrambi gli array hanno uguale lunghezza (5): se tutte le frequenze di seq1 coincidono in seq2, non rimane spazio per altri valori.',
          'Perché seq2 non può contenere valori diversi da 1..5.',
          'Solo se gli array sono ordinati.'
        ],
        answer: 0,
        why: 'La somma delle frequenze dei valori distinti di seq1 vale già DIM = 5.'
      },
      {
        q: 'Quanti confronti esegue al massimo permutazioni.c su DIM = 5?',
        opts: ['25', '50', '10'],
        answer: 1,
        why: '5 iterazioni esterne × (5 confronti in seq1 + 5 in seq2) = 50.'
      }
    ]);
  }

  function init() {
    initDuplicates();
    initPerm();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
