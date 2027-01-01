/**
 * Simulazioni interattive dedicate alla lezione:
 * 01.1 Fondamenti dell'informatica e degli algoritmi
 */
(function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtIt(num, digits) {
    return Number(num).toFixed(digits).replace('.', ',');
  }

  function clamp(val, min, max, fallback) {
    var n = parseInt(val, 10);
    if (isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  /* =========================================================
     FIG. 2 — Da dato a informazione (contesto & astrazione)
     ========================================================= */
  function initContextFigure() {
    var svg = document.getElementById('ctx-svg');
    var modeGroup = document.getElementById('ctx-mode');
    var v1 = document.getElementById('v1');
    var v2 = document.getElementById('v2');
    var v3 = document.getElementById('v3');
    var resetBtn = document.getElementById('v-reset');
    var avgChip = document.getElementById('ctx-avg-chip');
    var controls = document.getElementById('ctx-controls');
    if (!svg || !modeGroup) return;

    var mode = 'info';
    if (modeGroup) {
      modeGroup.querySelectorAll('button[data-mode]').forEach(function (b) {
        var m = b.getAttribute('data-mode');
        if (m === 'raw') b.setAttribute('data-ref', 'dato');
        if (m === 'info') b.setAttribute('data-ref', 'informazione');
      });
    }

    function getVotes() {
      return [
        clamp(v1.value, 0, 30, 25),
        clamp(v2.value, 0, 30, 28),
        clamp(v3.value, 0, 30, 30)
      ];
    }

    function render() {
      var votes = getVotes();
      var avg = (votes[0] + votes[1] + votes[2]) / 3;
      if (avgChip) {
        avgChip.textContent = mode === 'raw' ? 'Significato: ? (nessun contesto)' : 'Media: ' + fmtIt(avg, 2) + ' / 30';
        avgChip.className = mode === 'raw' ? 'chip warn num' : 'chip accent num';
      }
      if (controls) {
        controls.style.opacity = mode === 'abs' ? '0.45' : '1';
      }

      if (mode === 'raw') {
        var cards = '';
        var xs = [130, 340, 550];
        votes.forEach(function (val, i) {
          cards += '<g class="node-group" data-ref="dato">';
          cards += '<rect class="node-box is-dashed" x="' + xs[i] + '" y="62" width="140" height="84" rx="8"/>';
          cards += '<text class="mono-t" x="' + (xs[i] + 70) + '" y="106" text-anchor="middle" font-size="30" font-weight="600">' + val + '</text>';
          cards += '<text class="muted-t mono-t" x="' + (xs[i] + 70) + '" y="130" text-anchor="middle" font-size="11">dato isolato ?</text>';
          cards += '</g>';
        });
        svg.innerHTML =
          '<text class="mono-t muted-t" x="410" y="34" text-anchor="middle" font-size="11.5" letter-spacing="0.06em">SENZA CONTESTO: NON SAPPIAMO SE SONO VOTI, EURO, CHILOMETRI O TEMPERATURE</text>' +
          cards +
          '<text class="dim-t" x="410" y="190" text-anchor="middle" font-size="12.5">I valori esistono, ma non producono ancora informazione utile.</text>';
        return;
      }

      if (mode === 'info') {
        var baseLine = 172;
        var maxBarH = 112;
        var bx = [142, 322, 502];
        var names = ['Esame 1', 'Esame 2', 'Esame 3'];
        var avgY = baseLine - (avg / 30) * maxBarH;
        var bars = '';

        // Axis ticks 0, 15, 30
        [0, 15, 30].forEach(function (t) {
          var ty = baseLine - (t / 30) * maxBarH;
          bars += '<line x1="92" y1="' + ty + '" x2="646" y2="' + ty + '" stroke="var(--border)" stroke-width="1"/>';
          bars += '<text class="mono-t muted-t" x="80" y="' + (ty + 4) + '" text-anchor="end" font-size="11">' + t + '</text>';
        });

        votes.forEach(function (val, i) {
          var h = (val / 30) * maxBarH;
          var y = baseLine - h;
          var inside = h >= 32;
          bars += '<g class="node-group" data-ref="informazione">';
          bars += '<rect class="node-box is-key" x="' + bx[i] + '" y="' + y + '" width="108" height="' + h + '" rx="4"/>';
          bars += '<text class="mono-t accent-t halo" x="' + (bx[i] + 54) + '" y="' + (inside ? y + 22 : y - 8) + '" text-anchor="middle" font-size="13" font-weight="600">' + val + '/30</text>';
          bars += '<text x="' + (bx[i] + 54) + '" y="' + (baseLine + 20) + '" text-anchor="middle" font-size="12.5" font-weight="500">' + names[i] + '</text>';
          bars += '</g>';
        });

        // Average line extending cleanly to right annotation column
        bars += '<line x1="92" y1="' + avgY + '" x2="652" y2="' + avgY + '" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="6 4"/>';
        bars += '<circle cx="652" cy="' + avgY + '" r="3.5" fill="var(--ok)"/>';
        bars += '<text class="mono-t ok-t" x="664" y="' + (avgY + 4) + '" text-anchor="start" font-size="12" font-weight="600">media = ' + fmtIt(avg, 2) + '</text>';

        svg.innerHTML =
          '<text class="mono-t muted-t" x="410" y="24" text-anchor="middle" font-size="11.5" letter-spacing="0.06em">CON CONTESTO: VOTI DI UNO STUDENTE IN TRE ESAMI (SCALA 0–30)</text>' +
          bars +
          '<text class="dim-t" x="410" y="212" text-anchor="middle" font-size="12">Dato + significato + contesto → Informazione elaborabile (es. calcolo della media).</text>';
        return;
      }

      // Abstraction view
      var ignored = [
        { lbl: 'Meteo del giorno', val: 'soleggiato', y: 66 },
        { lbl: 'Colore zaino', val: 'nero', y: 108 },
        { lbl: 'Aula dell\'esame', val: 'B2', y: 150 }
      ];
      var kept = [
        { lbl: 'Esame 1', val: votes[0], y: 66 },
        { lbl: 'Esame 2', val: votes[1], y: 108 },
        { lbl: 'Esame 3', val: votes[2], y: 150 }
      ];
      var out =
        '<text class="mono-t muted-t" x="155" y="34" text-anchor="middle" font-size="11" letter-spacing="0.06em">REALTÀ COMPLETA (DETTAGLI IRRILEVANTI)</text>' +
        '<text class="mono-t accent-t" x="645" y="34" text-anchor="middle" font-size="11" letter-spacing="0.06em">MODELLO ASTRATTO (ASPETTI RILEVANTI)</text>' +
        '<rect class="bnd-rect" x="34" y="46" width="242" height="142" rx="8"/>' +
        '<rect class="node-box is-key" x="524" y="46" width="242" height="142" rx="8"/>' +
        '<path class="edge-path is-hot" d="M294 118 H504" marker-end="url(#ah-accent)"/>' +
        '<text class="mono-t accent-t halo" x="399" y="106" text-anchor="middle" font-size="11.5" font-weight="600">ASTRAZIONE</text>' +
        '<text class="dim-t" x="399" y="136" text-anchor="middle" font-size="11">seleziona solo ciò</text>' +
        '<text class="dim-t" x="399" y="150" text-anchor="middle" font-size="11">che serve al problema</text>';

      ignored.forEach(function (item) {
        out += '<rect x="52" y="' + (item.y - 10) + '" width="206" height="32" rx="4" fill="var(--surface-2)" stroke="var(--border)" stroke-dasharray="3 3"/>';
        out += '<text class="muted-t" x="64" y="' + (item.y + 10) + '" font-size="12" text-decoration="line-through">' + esc(item.lbl) + ': ' + esc(item.val) + '</text>';
      });
      kept.forEach(function (item) {
        out += '<rect x="542" y="' + (item.y - 10) + '" width="206" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4"/>';
        out += '<text class="mono-t" x="556" y="' + (item.y + 10) + '" font-size="12.5" font-weight="600">' + esc(item.lbl) + ' = ' + item.val + '</text>';
      });
      out += '<text class="dim-t" x="410" y="210" text-anchor="middle" font-size="12">Per calcolare la media dei voti, i dettagli estranei vengono deliberatamente scartati.</text>';
      svg.innerHTML = out;
    }

    modeGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-mode]');
      if (!btn) return;
      mode = btn.getAttribute('data-mode');
      modeGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    [v1, v2, v3].forEach(function (inp) {
      inp.addEventListener('input', render);
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        v1.value = 25;
        v2.value = 28;
        v3.value = 30;
        render();
      });
    }
    render();
  }

  /* =========================================================
     FIG. 3 — Calcolatore: Input -> Elaborazione -> Output
     ========================================================= */
  function initCalcFigure() {
    var svg = document.getElementById('calc-svg');
    var opGroup = document.getElementById('calc-op');
    var inpA = document.getElementById('calc-a');
    var inpB = document.getElementById('calc-b');
    var status = document.getElementById('calc-status');
    if (!svg || !opGroup) return;

    var op = 'add';

    function render() {
      var a = clamp(inpA.value, -999, 999, 5);
      var b = clamp(inpB.value, -999, 999, 3);
      var res = op === 'add' ? a + b : a - b;
      var symbol = op === 'add' ? '+' : '−';
      var isWrong = op === 'sub';

      if (status) {
        status.className = isWrong ? 'chip risk' : 'chip ok';
        status.textContent = isWrong
          ? 'La macchina esegue comunque A − B senza accorgersi dell\'errore'
          : 'Esecuzione coerente con l\'obiettivo (somma)';
      }

      svg.innerHTML =
        '<path class="edge-path is-hot flow-dash" d="M214 95 H292" marker-end="url(#ah-accent)"/>' +
        '<text class="mono-t dim-t" x="253" y="83" text-anchor="middle" font-size="11">legge</text>' +
        '<path class="edge-path ' + (isWrong ? 'is-risk' : 'is-ok') + ' flow-dash" d="M528 95 H606" marker-end="url(#' + (isWrong ? 'ah-risk' : 'ah-ok') + ')"/>' +
        '<text class="mono-t dim-t" x="567" y="83" text-anchor="middle" font-size="11">produce</text>' +

        '<g class="node-group" data-ref="calc-in">' +
          '<rect class="node-box" x="44" y="48" width="170" height="94" rx="8"/>' +
          '<text class="mono-t muted-t" x="129" y="70" text-anchor="middle" font-size="10.5" letter-spacing="0.06em">INPUT</text>' +
          '<text class="mono-t" x="129" y="100" text-anchor="middle" font-size="18" font-weight="600">A = ' + a + ', B = ' + b + '</text>' +
          '<text class="dim-t" x="129" y="124" text-anchor="middle" font-size="11">informazione in ingresso</text>' +
        '</g>' +

        '<g class="node-group" data-ref="calc-elab">' +
          '<rect class="node-box ' + (isWrong ? 'is-risk' : 'is-key') + '" x="294" y="34" width="234" height="122" rx="8"/>' +
          '<text class="mono-t ' + (isWrong ? 'risk-t' : 'accent-t') + '" x="411" y="57" text-anchor="middle" font-size="10.5" letter-spacing="0.06em">CALCOLATORE · ELABORAZIONE</text>' +
          '<rect x="318" y="68" width="186" height="44" rx="5" fill="var(--surface)" stroke="var(--border)"/>' +
          '<text class="mono-t" x="411" y="96" text-anchor="middle" font-size="16" font-weight="600">' + a + ' ' + symbol + ' ' + b + ' → ' + res + '</text>' +
          '<text class="dim-t" x="411" y="136" text-anchor="middle" font-size="11">' + (isWrong ? 'esegue l\'istruzione sbagliata' : 'esegue l\'algoritmo ricevuto') + '</text>' +
        '</g>' +

        '<g class="node-group" data-ref="calc-out">' +
          '<rect class="node-box ' + (isWrong ? 'is-risk' : 'is-ok') + '" x="608" y="48" width="168" height="94" rx="8"/>' +
          '<text class="mono-t muted-t" x="692" y="70" text-anchor="middle" font-size="10.5" letter-spacing="0.06em">OUTPUT</text>' +
          '<text class="mono-t ' + (isWrong ? 'risk-t' : 'ok-t') + '" x="692" y="102" text-anchor="middle" font-size="26" font-weight="600">' + res + '</text>' +
          '<text class="dim-t" x="692" y="125" text-anchor="middle" font-size="11">' + (isWrong ? 'errato rispetto a A+B' : 'informazione in uscita') + '</text>' +
        '</g>';
    }

    opGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-op]');
      if (!btn) return;
      op = btn.getAttribute('data-op');
      opGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    inpA.addEventListener('input', render);
    inpB.addEventListener('input', render);
    render();
  }

  /* =========================================================
     FIG. 4 — Ricetta uovo in padella (ambiguità implicite)
     ========================================================= */
  function initRecipeFigure() {
    var listEl = document.getElementById('recipe-steps');
    var detailEl = document.getElementById('recipe-detail');
    if (!listEl || !detailEl) return;

    var steps = [
      {
        text: 'Metti l\'olio nella padella',
        ambig: true,
        tag: 'Impreciso',
        issue: 'Quanto olio esattamente? Un cucchiaino, 10 ml, o abbastanza da coprire il fondo? Una persona si regola a occhio; un esecutore automatico no.',
        formal: 'Versa 10 ml di olio nella padella pulita.'
      },
      {
        text: 'Metti la padella sul fuoco',
        ambig: true,
        tag: 'Implicito',
        issue: 'Dà per scontato che il fornello sia acceso e non indica l\'intensità della fiamma o la temperatura.',
        formal: 'Accendi il fornello a potenza media (160 °C) e posiziona la padella sopra.'
      },
      {
        text: 'Aspetta',
        ambig: true,
        tag: 'Ambiguo',
        issue: 'Aspettare quanto? Senza un tempo preciso o una soglia misurabile, un esecutore automatico non sa quando passare al passo successivo.',
        formal: 'Attendi 60 secondi (o finché l\'olio raggiunge 150 °C).'
      },
      {
        text: 'Rompi l\'uovo e versa il contenuto',
        ambig: false,
        tag: 'Azione chiara',
        issue: 'Per un esecutore umano è un\'azione elementare; per un robot andrebbe scomposta in movimenti atomici (presa, urto controllato, separazione guscio).',
        formal: 'Rompi il guscio e versa tuorlo e albume nella padella (senza frammenti di guscio).'
      },
      {
        text: 'Aggiungi il sale',
        ambig: true,
        tag: 'Impreciso',
        issue: '«Un pizzico di sale» non ha una quantità esatta e varia da persona a persona.',
        formal: 'Aggiungi 0,5 g di sale.'
      },
      {
        text: 'Attendi la cottura',
        ambig: true,
        tag: 'Soggettivo',
        issue: 'Come stabilire quando «l\'albume è cotto»? È una condizione implicita basata sul giudizio visivo della persona.',
        formal: 'Mantieni sul fuoco per 180 secondi fino al termine della cottura prevista.'
      }
    ];

    var selected = 2;

    function render() {
      listEl.innerHTML = steps
        .map(function (s, i) {
          var cls = 'recipe-step' + (s.ambig ? ' is-ambig' : '') + (i === selected ? ' is-selected' : '');
          var chip = s.ambig
            ? '<span class="chip warn">' + esc(s.tag) + '</span>'
            : '<span class="chip ok">' + esc(s.tag) + '</span>';
          return (
            '<button type="button" class="' + cls + '" data-ridx="' + i + '">' +
            '<span><span class="step-idx">' + (i + 1) + '.</span>' + esc(s.text) + '</span>' +
            chip +
            '</button>'
          );
        })
        .join('');

      var cur = steps[selected];
      detailEl.innerHTML =
        '<div style="display:flex; align-items:center; justify-content:space-between; gap: var(--s-2); margin-bottom: var(--s-2);">' +
        '<span class="label">Analisi passo ' + (selected + 1) + '</span>' +
        '<span class="chip ' + (cur.ambig ? 'warn' : 'ok') + '">' + esc(cur.tag) + '</span>' +
        '</div>' +
        '<h3 style="margin-bottom: var(--s-2);">«' + esc(cur.text) + '»</h3>' +
        '<p style="font-size: 0.9rem; color: var(--text-dim); margin-bottom: var(--s-3);">' + esc(cur.issue) + '</p>' +
        '<div style="padding: var(--s-3); border: 1px solid var(--border); border-radius: var(--r-1); background: var(--surface);">' +
        '<span class="label" style="color: var(--accent);">Formulazione più precisa</span>' +
        '<p style="font-size: 0.88rem; margin-top: 4px;">' + esc(cur.formal) + '</p>' +
        '</div>';
    }

    listEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-ridx]');
      if (!btn) return;
      selected = parseInt(btn.getAttribute('data-ridx'), 10);
      render();
    });

    render();
  }

  /* =========================================================
     FIG. 5 — Moltiplicazione con somme ripetute (Scene Player)
     ========================================================= */
  function initMulPlayer() {
    var svg = document.getElementById('mul-svg');
    var inpA = document.getElementById('mul-a');
    var inpB = document.getElementById('mul-b');
    var badge = document.getElementById('mul-step-badge');
    var textEl = document.getElementById('mul-step-text');
    var prevBtn = document.getElementById('mul-prev');
    var playBtn = document.getElementById('mul-play');
    var nextBtn = document.getElementById('mul-next');
    var scrub = document.getElementById('mul-scrub');
    if (!svg || !playBtn) return;

    var step = 4; // open on complete picture (0..B+1)
    var timer = null;

    function stopPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      playBtn.classList.remove('is-playing');
      playBtn.textContent = '▶ Play';
    }

    function getAB() {
      return {
        a: clamp(inpA.value, 1, 12, 5),
        b: clamp(inpB.value, 1, 6, 3)
      };
    }

    function render() {
      var ab = getAB();
      var a = ab.a;
      var b = ab.b;
      var maxStep = b + 1;
      if (step > maxStep) step = maxStep;
      scrub.max = String(maxStep);
      scrub.value = String(step);

      var addedCount = Math.min(step, b);
      var somma = addedCount * a;
      var total = a * b;

      var caption = '';
      if (step === 0) {
        caption = 'Inizializzazione: <code>somma = 0</code> e contatore ripetizioni <code>i = 0</code> (obiettivo: ' + b + ' addizioni di ' + a + ').';
      } else if (step <= b) {
        caption = 'Ripetizione ' + step + ' di ' + b + ': aggiungiamo <code>' + a + '</code> → <code>somma = ' + ((step - 1) * a) + ' + ' + a + ' = ' + somma + '</code>.';
      } else {
        caption = 'Fine: abbiamo sommato <code>' + a + '</code> per <code>' + b + '</code> volte. Mostriamo il risultato: <code>' + total + '</code>.';
      }

      badge.textContent = (step + 1) + ' / ' + (maxStep + 1);
      textEl.innerHTML = caption;
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= maxStep;

      // Number line blocks
      var trackX = 60;
      var trackW = 700;
      var unitW = trackW / total;
      var blocks = '';

      for (var i = 0; i < b; i++) {
        var bx = trackX + i * a * unitW;
        var bw = a * unitW - 3;
        var active = i < addedCount;
        var justAdded = i === addedCount - 1 && step <= b;
        blocks += '<rect x="' + bx.toFixed(1) + '" y="98" width="' + Math.max(8, bw).toFixed(1) + '" height="46" rx="5" ' +
          'fill="' + (justAdded ? 'var(--accent)' : (active ? 'var(--accent-dim)' : 'var(--surface-2)')) + '" ' +
          'stroke="' + (active ? 'var(--accent)' : 'var(--border)') + '" ' +
          (active ? 'stroke-width="1.6"' : 'stroke-dasharray="4 3"') + '/>';
        blocks += '<text class="mono-t ' + (justAdded ? 'on-accent' : (active ? 'accent-t' : 'muted-t')) + '" x="' + (bx + Math.max(8, bw) / 2).toFixed(1) + '" y="126" text-anchor="middle" font-size="13" font-weight="600">+' + a + '</text>';
      }

      // Dimension marks
      var curX = trackX + somma * unitW;
      svg.innerHTML =
        '<text class="mono-t muted-t" x="60" y="34" font-size="11" letter-spacing="0.06em">SCOMPOSIZIONE DEL PASSO 3: SOMMARE A = ' + a + ' PER B = ' + b + ' VOLTE</text>' +
        '<rect class="node-box ' + (step === maxStep ? 'is-ok' : 'is-key') + '" x="615" y="16" width="145" height="44" rx="6"/>' +
        '<text class="mono-t muted-t" x="632" y="34" font-size="10">somma =</text>' +
        '<text class="mono-t ' + (step === maxStep ? 'ok-t' : 'accent-t') + '" x="742" y="47" text-anchor="end" font-size="22" font-weight="600">' + somma + '</text>' +

        '<text class="mono-t dim-t" x="60" y="84" font-size="11.5">ripetizioni eseguite: <strong>' + addedCount + ' / ' + b + '</strong>' + (step === maxStep ? ' · terminato ✓' : '') + '</text>' +
        blocks +

        '<line x1="' + trackX + '" y1="166" x2="' + (trackX + trackW) + '" y2="166" stroke="var(--border-bright)" stroke-width="1.4"/>' +
        '<line x1="' + trackX + '" y1="160" x2="' + trackX + '" y2="172" stroke="var(--border-bright)" stroke-width="1.4"/>' +
        '<text class="mono-t dim-t" x="' + trackX + '" y="188" text-anchor="middle" font-size="11.5">0</text>' +
        '<line x1="' + (trackX + trackW) + '" y1="160" x2="' + (trackX + trackW) + '" y2="172" stroke="var(--border-bright)" stroke-width="1.4"/>' +
        '<text class="mono-t dim-t" x="' + (trackX + trackW) + '" y="188" text-anchor="middle" font-size="11.5">' + total + '</text>' +

        (somma > 0 && somma < total
          ? '<circle cx="' + curX.toFixed(1) + '" cy="166" r="5" fill="var(--accent)"/>' +
            '<text class="mono-t accent-t" x="' + curX.toFixed(1) + '" y="190" text-anchor="middle" font-size="12" font-weight="600">' + somma + '</text>'
          : '') +

        '<text class="dim-t" x="410" y="214" text-anchor="middle" font-size="11.5">0 ' +
        (addedCount > 0 ? '+ ' + Array(addedCount).fill(a).join(' + ') : '') + ' = ' + somma + '</text>';
    }

    prevBtn.addEventListener('click', function () {
      stopPlay();
      step = Math.max(0, step - 1);
      render();
    });
    nextBtn.addEventListener('click', function () {
      stopPlay();
      var maxStep = getAB().b + 1;
      step = Math.min(maxStep, step + 1);
      render();
    });
    scrub.addEventListener('input', function () {
      stopPlay();
      step = parseInt(scrub.value, 10);
      render();
    });
    playBtn.addEventListener('click', function () {
      if (timer) {
        stopPlay();
        return;
      }
      var maxStep = getAB().b + 1;
      if (step >= maxStep) step = 0;
      render();
      playBtn.classList.add('is-playing');
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        var ms = getAB().b + 1;
        if (step >= ms) {
          stopPlay();
          return;
        }
        step += 1;
        render();
      }, 950);
    });

    [inpA, inpB].forEach(function (inp) {
      inp.addEventListener('input', function () {
        stopPlay();
        step = getAB().b + 1;
        render();
      });
    });

    render();
  }

  /* =========================================================
     FIG. 6 — Dal problema al programma (stesso algoritmo, 3 ling.)
     ========================================================= */
  function initLangCompare() {
    var tabs = document.getElementById('lang-tabs');
    var codeEl = document.getElementById('lang-code');
    var bInp = document.getElementById('rect-b');
    var hInp = document.getElementById('rect-h');
    var formulaEl = document.getElementById('rect-formula');
    var svgRes = document.getElementById('rect-svg-res');
    if (!tabs || !codeEl) return;

    var snippets = {
      c: '#include <stdio.h>\n\nint main(void) {\n  double base, altezza, area;\n  scanf("%lf %lf", &base, &altezza);\n  area = base * altezza;\n  printf("%.2f\\n", area);\n  return 0;\n}',
      python: 'base = float(input())\naltezza = float(input())\narea = base * altezza\nprint(area)',
      java: 'Scanner in = new Scanner(System.in);\ndouble base = in.nextDouble();\ndouble altezza = in.nextDouble();\ndouble area = base * altezza;\nSystem.out.println(area);'
    };

    var lang = 'c';

    function render() {
      codeEl.textContent = snippets[lang];
      var b = clamp(bInp.value, 1, 999, 8);
      var h = clamp(hInp.value, 1, 999, 5);
      var area = b * h;
      if (formulaEl) formulaEl.textContent = b + ' × ' + h + ' = ' + area;
      if (svgRes) svgRes.textContent = 'area = ' + area;
    }

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      lang = btn.getAttribute('data-lang');
      tabs.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    bInp.addEventListener('input', render);
    hInp.addEventListener('input', render);
    render();
  }

  /* =========================================================
     FIG. 7 — Perché l'ordine conta
     ========================================================= */
  function initOrderFigure() {
    var svg = document.getElementById('order-svg');
    var group = document.getElementById('order-toggle');
    if (!svg || !group) return;

    var order = 'good';

    function render() {
      var good = order === 'good';
      if (good) {
        svg.innerHTML =
          '<path class="edge-path is-ok" d="M248 68 H292" marker-end="url(#ah-ok)"/>' +
          '<path class="edge-path is-ok" d="M524 68 H568" marker-end="url(#ah-ok)"/>' +
          '<rect class="node-box is-key" x="34" y="34" width="214" height="68" rx="6"/>' +
          '<text class="mono-t accent-t" x="141" y="57" text-anchor="middle" font-size="10.5">PASSO 1</text>' +
          '<text x="141" y="80" text-anchor="middle" font-size="13.5" font-weight="600">Leggi base e altezza</text>' +

          '<rect class="node-box is-key" x="294" y="34" width="230" height="68" rx="6"/>' +
          '<text class="mono-t accent-t" x="409" y="57" text-anchor="middle" font-size="10.5">PASSO 2</text>' +
          '<text class="mono-t" x="409" y="80" text-anchor="middle" font-size="13" font-weight="600">area = base × altezza</text>' +

          '<rect class="node-box is-ok" x="570" y="34" width="216" height="68" rx="6"/>' +
          '<text class="mono-t ok-t" x="678" y="57" text-anchor="middle" font-size="10.5">PASSO 3</text>' +
          '<text x="678" y="80" text-anchor="middle" font-size="13.5" font-weight="600">Scrivi area ✓</text>' +

          '<text class="ok-t" x="410" y="132" text-anchor="middle" font-size="12.5" font-weight="500">Quando viene eseguita la moltiplicazione, base e altezza sono già disponibili in memoria.</text>';
      } else {
        svg.innerHTML =
          '<path class="edge-path is-risk" d="M262 68 H306" marker-end="url(#ah-risk)"/>' +
          '<path class="edge-path is-dim" d="M522 68 H568" marker-end="url(#ah-main)"/>' +
          '<rect class="node-box is-risk" x="34" y="34" width="228" height="68" rx="6"/>' +
          '<text class="mono-t risk-t" x="148" y="57" text-anchor="middle" font-size="10.5">PASSO 1 · ERRORE</text>' +
          '<text class="mono-t" x="148" y="80" text-anchor="middle" font-size="13" font-weight="600">area = ??? × ???</text>' +

          '<rect class="node-box" x="308" y="34" width="214" height="68" rx="6"/>' +
          '<text class="mono-t muted-t" x="415" y="57" text-anchor="middle" font-size="10.5">PASSO 2 (TROPPO TARDI)</text>' +
          '<text x="415" y="80" text-anchor="middle" font-size="13.5" font-weight="600">Leggi base e altezza</text>' +

          '<rect class="node-box is-dashed" x="570" y="34" width="216" height="68" rx="6"/>' +
          '<text class="mono-t muted-t" x="678" y="57" text-anchor="middle" font-size="10.5">PASSO 3</text>' +
          '<text class="risk-t" x="678" y="80" text-anchor="middle" font-size="13.5" font-weight="600">Scrivi area (errata ✕)</text>' +

          '<text class="risk-t" x="410" y="132" text-anchor="middle" font-size="12.5" font-weight="500">Le operazioni sono le stesse, ma l\'ordine è sbagliato: base e altezza non sono ancora state acquisite.</text>';
      }
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-order]');
      if (!btn) return;
      order = btn.getAttribute('data-order');
      group.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 8 — Flusso di controllo vs flusso di esecuzione
     ========================================================= */
  function initBranchFigure() {
    var svg = document.getElementById('branch-svg');
    var modeGroup = document.getElementById('flow-view-mode');
    var nInput = document.getElementById('branch-n');
    var presets = document.getElementById('branch-presets');
    var outChip = document.getElementById('branch-output');
    if (!svg || !modeGroup) return;

    var mode = 'exec';
    modeGroup.querySelectorAll('button[data-fmode]').forEach(function (b) {
      var m = b.getAttribute('data-fmode');
      if (m === 'control') b.setAttribute('data-ref', 'fc');
      if (m === 'exec') b.setAttribute('data-ref', 'fe');
    });

    function render() {
      var n = parseInt(nInput.value, 10);
      if (isNaN(n)) n = 0;
      var isPos = n > 0;
      var showAll = mode === 'control';

      if (presets) {
        presets.querySelectorAll('button[data-n]').forEach(function (b) {
          b.classList.toggle('is-active', parseInt(b.getAttribute('data-n'), 10) === n);
        });
      }

      if (outChip) {
        if (showAll) {
          outChip.className = 'chip accent';
          outChip.textContent = 'Entrambi i rami sono previsti (a priori)';
        } else if (isPos) {
          outChip.className = 'chip ok';
          outChip.textContent = 'N = ' + n + ' → Output: «positivo»';
        } else {
          outChip.className = 'chip warn';
          outChip.textContent = 'N = ' + n + ' → Output: «non positivo»' + (n === 0 ? ' (caso limite)' : '');
        }
      }

      var trueCls = showAll ? 'is-hot' : (isPos ? 'is-ok flow-dash' : 'is-dim');
      var falseCls = showAll ? 'is-hot' : (!isPos ? 'is-ok flow-dash' : 'is-dim');
      var trueMarker = showAll ? 'ah-accent' : (isPos ? 'ah-ok' : 'ah-main');
      var falseMarker = showAll ? 'ah-accent' : (!isPos ? 'ah-ok' : 'ah-main');

      svg.innerHTML =
        // Main spine edges
        '<path class="edge-path ' + (showAll ? 'is-hot' : 'is-ok') + '" d="M410 56 V84" marker-end="url(#' + (showAll ? 'ah-accent' : 'ah-ok') + ')"/>' +
        '<path class="edge-path ' + (showAll ? 'is-hot' : 'is-ok') + '" d="M410 124 V148" marker-end="url(#' + (showAll ? 'ah-accent' : 'ah-ok') + ')"/>' +

        // Branch TRUE (left)
        '<path class="edge-path ' + trueCls + '" data-ref="' + (showAll ? 'fc' : (isPos ? 'fe fc' : 'fc')) + '" d="M332 186 H180 V214" marker-end="url(#' + trueMarker + ')"/>' +
        '<path class="edge-path ' + trueCls + '" d="M180 256 V292 H354" marker-end="url(#' + trueMarker + ')"/>' +
        '<text class="mono-t halo ' + (showAll ? 'accent-t' : (isPos ? 'ok-t' : 'muted-t')) + '" x="256" y="176" text-anchor="middle" font-size="12" font-weight="600">Vero</text>' +

        // Branch FALSE (right)
        '<path class="edge-path ' + falseCls + '" data-ref="' + (showAll ? 'fc' : (!isPos ? 'fe fc' : 'fc')) + '" d="M488 186 H640 V214" marker-end="url(#' + falseMarker + ')"/>' +
        '<path class="edge-path ' + falseCls + '" d="M640 256 V292 H466" marker-end="url(#' + falseMarker + ')"/>' +
        '<text class="mono-t halo ' + (showAll ? 'accent-t' : (!isPos ? 'ok-t' : 'muted-t')) + '" x="564" y="176" text-anchor="middle" font-size="12" font-weight="600">Falso</text>' +

        // Inizio (stadium)
        '<rect class="node-box ' + (showAll ? 'is-key' : 'is-ok') + '" x="354" y="18" width="112" height="38" rx="19"/>' +
        '<text x="410" y="42" text-anchor="middle" font-size="13" font-weight="600">Inizio</text>' +

        // Leggi N (parallelogram)
        '<polygon class="node-box ' + (showAll ? 'is-key' : 'is-ok') + '" points="348,84 484,84 470,124 334,124"/>' +
        '<text class="mono-t" x="410" y="109" text-anchor="middle" font-size="13" font-weight="600">Leggi N' + (showAll ? '' : ' (' + n + ')') + '</text>' +

        // Decision diamond
        '<polygon class="node-box is-key" points="410,148 488,186 410,224 332,186"/>' +
        '<text class="mono-t accent-t" x="410" y="191" text-anchor="middle" font-size="13" font-weight="600">' + (showAll ? 'N &gt; 0?' : n + ' &gt; 0?') + '</text>' +

        // Output Vero
        '<g opacity="' + (showAll || isPos ? '1' : '0.4') + '">' +
          '<polygon class="node-box ' + (showAll ? 'is-key' : (isPos ? 'is-ok' : '')) + '" points="92,216 280,216 268,256 80,256"/>' +
          '<text x="180" y="241" text-anchor="middle" font-size="12.5" font-weight="500">Scrivi: «positivo»</text>' +
        '</g>' +

        // Output Falso
        '<g opacity="' + (showAll || !isPos ? '1' : '0.4') + '">' +
          '<polygon class="node-box ' + (showAll ? 'is-key' : (!isPos ? 'is-ok' : '')) + '" points="552,216 742,216 730,256 540,256"/>' +
          '<text x="640" y="241" text-anchor="middle" font-size="12.5" font-weight="500">Scrivi: «non positivo»</text>' +
        '</g>' +

        // Fine (stadium)
        '<rect class="node-box ' + (showAll ? 'is-key' : 'is-ok') + '" x="354" y="274" width="112" height="38" rx="19"/>' +
        '<text x="410" y="298" text-anchor="middle" font-size="13" font-weight="600">Fine</text>' +

        // Subtle annotation
        '<text class="mono-t dim-t" x="18" y="34" font-size="11">' +
        (showAll ? 'VISTA: TUTTI I PERCORSI POSSIBILI' : 'VISTA: PERCORSO SEGUITO PER N = ' + n) +
        '</text>';
    }

    modeGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-fmode]');
      if (!btn) return;
      mode = btn.getAttribute('data-fmode');
      modeGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    nInput.addEventListener('input', function () {
      mode = 'exec';
      modeGroup.querySelectorAll('button').forEach(function (b) {
        var on = b.getAttribute('data-fmode') === 'exec';
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-n]');
        if (!btn) return;
        nInput.value = btn.getAttribute('data-n');
        mode = 'exec';
        modeGroup.querySelectorAll('button').forEach(function (b) {
          var on = b.getAttribute('data-fmode') === 'exec';
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        render();
      });
    }

    render();
  }

  /* =========================================================
     FIG. 9 — Anatomia di un diagramma di flusso (3 livelli)
     ========================================================= */
  function initAnatomyFigure() {
    var svg = document.getElementById('anatomy-svg');
    var group = document.getElementById('fc-layers');
    if (!svg || !group) return;

    var layer = 'all';

    function render() {
      var sOp = layer === 'all' || layer === 'shapes' ? 1 : 0.16;
      var aOp = layer === 'all' || layer === 'arrows' ? 1 : 0.14;
      var tOp = layer === 'all' || layer === 'text' ? 1 : 0.14;

      var sStroke = layer === 'shapes' ? 'is-key' : '';
      var aClass = layer === 'arrows' ? 'is-hot' : '';
      var aMarker = layer === 'arrows' ? 'ah-accent' : 'ah-main';

      svg.innerHTML =
        // Arrows layer
        '<g opacity="' + aOp + '">' +
          '<path class="edge-path ' + aClass + '" d="M132 104 H178" marker-end="url(#' + aMarker + ')"/>' +
          '<path class="edge-path ' + aClass + '" d="M312 104 H360" marker-end="url(#' + aMarker + ')"/>' +
          '<path class="edge-path ' + aClass + '" d="M476 104 H526" marker-end="url(#' + aMarker + ')"/>' +
          '<path class="edge-path ' + aClass + '" d="M676 104 H718" marker-end="url(#' + aMarker + ')"/>' +
          '<text class="mono-t ' + (layer === 'arrows' ? 'accent-t' : 'muted-t') + '" x="410" y="185" text-anchor="middle" font-size="11.5">' +
            (layer === 'arrows' ? 'LIVELLO 2 · LE FRECCE DEFINISCONO L\'ORDINE E IL FLUSSO DI CONTROLLO' : 'frecce direzionali → flusso di controllo') +
          '</text>' +
        '</g>' +

        // Shapes layer
        '<g opacity="' + sOp + '">' +
          '<rect class="node-box ' + sStroke + '" x="34" y="84" width="98" height="40" rx="20"/>' +
          '<polygon class="node-box ' + sStroke + '" points="190,82 324,82 312,126 178,126"/>' +
          '<rect class="node-box ' + sStroke + '" x="360" y="82" width="116" height="44" rx="6"/>' +
          '<polygon class="node-box ' + sStroke + '" points="538,82 688,82 676,126 526,126"/>' +
          '<rect class="node-box ' + sStroke + '" x="718" y="84" width="76" height="40" rx="20"/>' +
          '<text class="mono-t muted-t" x="83" y="54" text-anchor="middle" font-size="10">TERMINALE</text>' +
          '<text class="mono-t muted-t" x="251" y="54" text-anchor="middle" font-size="10">INPUT / OUTPUT</text>' +
          '<text class="mono-t muted-t" x="418" y="54" text-anchor="middle" font-size="10">OPERAZIONE</text>' +
          '<text class="mono-t muted-t" x="607" y="54" text-anchor="middle" font-size="10">OUTPUT</text>' +
          '<text class="mono-t muted-t" x="756" y="54" text-anchor="middle" font-size="10">TERMINALE</text>' +
        '</g>' +

        // Text layer
        '<g opacity="' + tOp + '">' +
          '<text class="' + (layer === 'text' ? 'accent-t' : '') + '" x="83" y="109" text-anchor="middle" font-size="12.5" font-weight="600">Inizio</text>' +
          '<text class="mono-t ' + (layer === 'text' ? 'accent-t' : '') + '" x="251" y="109" text-anchor="middle" font-size="12" font-weight="600">Leggi N</text>' +
          '<text class="mono-t ' + (layer === 'text' ? 'accent-t' : '') + '" x="418" y="109" text-anchor="middle" font-size="12" font-weight="600">N ← N * 2</text>' +
          '<text class="' + (layer === 'text' ? 'accent-t' : '') + '" x="607" y="109" text-anchor="middle" font-size="12" font-weight="600">Scrivi N</text>' +
          '<text class="' + (layer === 'text' ? 'accent-t' : '') + '" x="756" y="109" text-anchor="middle" font-size="12.5" font-weight="600">Fine</text>' +
        '</g>' +

        '<text class="mono-t accent-t" x="410" y="205" text-anchor="middle" font-size="10.5">' +
        (layer === 'shapes' ? 'LIVELLO 1 · LE FORME DISTINGUONO IL TIPO DI OPERAZIONE' :
          layer === 'text' ? 'LIVELLO 3 · IL TESTO SPECIFICA DATI, CONDIZIONI E AZIONI' :
          layer === 'arrows' ? '' : 'Sovrapponendo i tre livelli si ottiene una descrizione non ambigua.') +
        '</text>';
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-layer]');
      if (!btn) return;
      layer = btn.getAttribute('data-layer');
      group.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 10 — Architettura dell'esecutore (CPU, Memoria, BUS, I/O)
     ========================================================= */
  function initBusPlayer() {
    var svg = document.getElementById('bus-svg');
    var aInp = document.getElementById('bus-a');
    var bInp = document.getElementById('bus-b');
    var badge = document.getElementById('bus-step-badge');
    var textEl = document.getElementById('bus-step-text');
    var prevBtn = document.getElementById('bus-prev');
    var playBtn = document.getElementById('bus-play');
    var nextBtn = document.getElementById('bus-next');
    var scrub = document.getElementById('bus-scrub');
    if (!svg || !playBtn) return;

    var step = 0;
    var timer = null;

    function stopPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      playBtn.classList.remove('is-playing');
      playBtn.textContent = '▶ Play';
    }

    function render() {
      var a = clamp(aInp.value, -99, 99, 5);
      var b = clamp(bInp.value, -99, 99, 3);
      var sum = a + b;

      scrub.value = String(step);
      badge.textContent = (step + 1) + ' / 6';
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= 5;

      var captions = [
        '<strong>Acquisizione (Standard input):</strong> l\'utente digita <code>' + a + '</code> e <code>' + b + '</code> tramite la tastiera.',
        '<strong>Trasferimento sul BUS:</strong> i due valori viaggiano lungo il bus verso la memoria.',
        '<strong>Memorizzazione:</strong> la memoria conserva <code>A = ' + a + '</code> e <code>B = ' + b + '</code> nelle proprie celle.',
        '<strong>Elaborazione (CPU):</strong> la CPU preleva <code>A</code> e <code>B</code> dal bus ed esegue la somma <code>' + a + ' + ' + b + ' = ' + sum + '</code>.',
        '<strong>Salvataggio del risultato:</strong> il valore <code>' + sum + '</code> torna sul bus e viene memorizzato in <code>ris</code>.',
        '<strong>Visualizzazione (Standard output):</strong> il risultato <code>' + sum + '</code> attraversa il bus e appare sul monitor.'
      ];
      textEl.innerHTML = captions[step];

      var memA = step >= 2 ? String(a) : '—';
      var memB = step >= 2 ? String(b) : '—';
      var memR = step >= 4 ? String(sum) : '—';

      var cpuHot = step === 3;
      var memHot = step === 2 || step === 4;
      var inHot = step === 0;
      var outHot = step === 5;
      var busHot = step === 1 || step === 3 || step === 4 || step === 5;

      // Packet label on bus
      var packet = '';
      if (step === 1) {
        packet = '<g><rect x="360" y="139" width="124" height="24" rx="12" fill="var(--accent)"/><text class="mono-t on-accent" x="422" y="155" text-anchor="middle" font-size="11.5" font-weight="600">' + a + ', ' + b + ' → MEM</text></g>';
      } else if (step === 3) {
        packet = '<g><rect x="440" y="139" width="120" height="24" rx="12" fill="var(--accent)"/><text class="mono-t on-accent" x="500" y="155" text-anchor="middle" font-size="11.5" font-weight="600">MEM → CPU</text></g>';
      } else if (step === 4) {
        packet = '<g><rect x="372" y="139" width="132" height="24" rx="12" fill="var(--accent)"/><text class="mono-t on-accent" x="438" y="155" text-anchor="middle" font-size="11.5" font-weight="600">ris = ' + sum + ' → MEM</text></g>';
      } else if (step === 5) {
        packet = '<g><rect x="572" y="139" width="116" height="24" rx="12" fill="var(--ok)"/><text class="mono-t on-ok" x="630" y="155" text-anchor="middle" font-size="11.5" font-weight="600">' + sum + ' → OUT</text></g>';
      }

      svg.innerHTML =
        // Vertical connectors to BUS (direction matches data flow per step)
        '<path class="edge-path ' + (cpuHot || step === 4 ? 'is-hot' : '') + '" d="' + (step === 3 ? 'M270 138 V108' : 'M270 108 V138') + '" marker-end="url(#' + (cpuHot || step === 4 ? 'ah-accent' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (memHot ? 'is-hot' : '') + '" d="' + (step === 3 ? 'M590 108 V138' : 'M590 138 V108') + '" marker-end="url(#' + (memHot ? 'ah-accent' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (inHot || step === 1 ? 'is-hot' : '') + '" d="M270 198 V164" marker-end="url(#' + (inHot || step === 1 ? 'ah-accent' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (outHot ? 'is-ok' : '') + '" d="M590 164 V198" marker-end="url(#' + (outHot ? 'ah-ok' : 'ah-main') + ')"/>' +

        // Central BUS
        '<g class="node-group" data-ref="hw-bus">' +
          '<rect class="node-box ' + (busHot ? 'is-key' : '') + '" x="64" y="138" width="732" height="26" rx="4"/>' +
          '<text class="mono-t ' + (busHot ? 'accent-t' : 'dim-t') + '" x="122" y="155" font-size="11.5" font-weight="600" letter-spacing="0.08em">BUS DI COMUNICAZIONE</text>' +
        '</g>' +

        // CPU
        '<g class="node-group" data-ref="hw-cpu">' +
          '<rect class="node-box ' + (cpuHot ? 'is-key' : '') + '" x="124" y="20" width="292" height="88" rx="8"/>' +
          '<text class="mono-t ' + (cpuHot ? 'accent-t' : 'muted-t') + '" x="142" y="42" font-size="10.5" font-weight="600" letter-spacing="0.06em">CPU · ELABORAZIONE</text>' +
          '<rect x="142" y="52" width="256" height="40" rx="4" fill="var(--surface)" stroke="var(--border)"/>' +
          '<text class="mono-t ' + (cpuHot ? 'accent-t' : 'dim-t') + '" x="270" y="77" text-anchor="middle" font-size="14" font-weight="600">' +
            (cpuHot ? a + ' + ' + b + ' = ' + sum : (step >= 4 ? 'ultimo calcolo: ' + sum : 'in attesa di istruzioni')) +
          '</text>' +
        '</g>' +

        // Memoria
        '<g class="node-group" data-ref="hw-mem">' +
          '<rect class="node-box ' + (memHot ? 'is-key' : '') + '" x="444" y="20" width="292" height="88" rx="8"/>' +
          '<text class="mono-t ' + (memHot ? 'accent-t' : 'muted-t') + '" x="462" y="42" font-size="10.5" font-weight="600" letter-spacing="0.06em">MEMORIA · DATI E RISULTATI</text>' +
          '<rect x="462" y="54" width="76" height="40" rx="4" fill="var(--surface)" stroke="' + (step === 2 ? 'var(--accent)' : 'var(--border)') + '"/>' +
          '<text class="mono-t muted-t" x="500" y="68" text-anchor="middle" font-size="9.5">A</text>' +
          '<text class="mono-t" x="500" y="86" text-anchor="middle" font-size="14" font-weight="600">' + memA + '</text>' +
          '<rect x="552" y="54" width="76" height="40" rx="4" fill="var(--surface)" stroke="' + (step === 2 ? 'var(--accent)' : 'var(--border)') + '"/>' +
          '<text class="mono-t muted-t" x="590" y="68" text-anchor="middle" font-size="9.5">B</text>' +
          '<text class="mono-t" x="590" y="86" text-anchor="middle" font-size="14" font-weight="600">' + memB + '</text>' +
          '<rect x="642" y="54" width="76" height="40" rx="4" fill="var(--surface)" stroke="' + (step === 4 ? 'var(--ok)' : 'var(--border)') + '"/>' +
          '<text class="mono-t muted-t" x="680" y="68" text-anchor="middle" font-size="9.5">ris</text>' +
          '<text class="mono-t ' + (step >= 4 ? 'ok-t' : '') + '" x="680" y="86" text-anchor="middle" font-size="14" font-weight="600">' + memR + '</text>' +
        '</g>' +

        // Standard Input
        '<g class="node-group" data-ref="hw-in">' +
          '<rect class="node-box ' + (inHot ? 'is-key' : '') + '" x="124" y="198" width="292" height="78" rx="8"/>' +
          '<text class="mono-t muted-t" x="142" y="220" font-size="10.5" font-weight="600" letter-spacing="0.06em">STANDARD INPUT · ES. TASTIERA</text>' +
          '<text class="mono-t" x="270" y="250" text-anchor="middle" font-size="15" font-weight="600">digitati: ' + a + ', ' + b + '</text>' +
        '</g>' +

        // Standard Output
        '<g class="node-group" data-ref="hw-out">' +
          '<rect class="node-box ' + (outHot ? 'is-ok' : '') + '" x="444" y="198" width="292" height="78" rx="8"/>' +
          '<text class="mono-t muted-t" x="462" y="220" font-size="10.5" font-weight="600" letter-spacing="0.06em">STANDARD OUTPUT · ES. MONITOR</text>' +
          '<text class="mono-t ' + (outHot ? 'ok-t' : 'dim-t') + '" x="590" y="250" text-anchor="middle" font-size="15" font-weight="600">' + (outHot ? 'Risultato: ' + sum : 'in attesa di output') + '</text>' +
        '</g>' +

        packet;
    }

    prevBtn.addEventListener('click', function () {
      stopPlay();
      step = Math.max(0, step - 1);
      render();
    });
    nextBtn.addEventListener('click', function () {
      stopPlay();
      step = Math.min(5, step + 1);
      render();
    });
    scrub.addEventListener('input', function () {
      stopPlay();
      step = parseInt(scrub.value, 10);
      render();
    });
    playBtn.addEventListener('click', function () {
      if (timer) {
        stopPlay();
        return;
      }
      if (step >= 5) step = 0;
      render();
      playBtn.classList.add('is-playing');
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        if (step >= 5) {
          stopPlay();
          return;
        }
        step += 1;
        render();
      }, 1250);
    });

    [aInp, bInp].forEach(function (inp) {
      inp.addEventListener('input', function () {
        render();
      });
    });

    render();
  }

  /* =========================================================
     FIG. 12 — Efficienza a confronto (somme ripetute A×B vs B×A)
     ========================================================= */
  function initEfficiencyFigure() {
    var aRange = document.getElementById('eff-a');
    var bRange = document.getElementById('eff-b');
    var aVal = document.getElementById('eff-a-val');
    var bVal = document.getElementById('eff-b-val');
    var prodChip = document.getElementById('eff-prod');
    var barsEl = document.getElementById('eff-bars');
    var presets = document.getElementById('eff-presets');
    if (!aRange || !barsEl) return;

    function render() {
      var a = parseInt(aRange.value, 10);
      var b = parseInt(bRange.value, 10);
      var prod = a * b;
      var maxOps = Math.max(a, b, 1);

      aVal.textContent = String(a);
      bVal.textContent = String(b);
      prodChip.textContent = 'Prodotto identico: ' + prod;

      var pct1 = (b / maxOps) * 100;
      var pct2 = (a / maxOps) * 100;
      var best1 = b <= a;
      var best2 = a <= b;

      barsEl.innerHTML =
        '<div class="bar-row">' +
          '<div class="bar-label">Algoritmo 1<small>somma ' + a + ' per ' + b + ' volte</small></div>' +
          '<div class="bar-track"><div class="bar-fill ' + (best1 ? 'is-best' : '') + '" style="width:' + pct1.toFixed(1) + '%"></div></div>' +
          '<div class="bar-val">' + b + (b === 1 ? ' passo' : ' passi') + '</div>' +
        '</div>' +
        '<div class="bar-row">' +
          '<div class="bar-label">Algoritmo 2<small>somma ' + b + ' per ' + a + ' volte</small></div>' +
          '<div class="bar-track"><div class="bar-fill ' + (best2 ? 'is-best' : '') + '" style="width:' + pct2.toFixed(1) + '%"></div></div>' +
          '<div class="bar-val">' + a + (a === 1 ? ' passo' : ' passi') + '</div>' +
        '</div>';

      if (presets) {
        presets.querySelectorAll('button[data-ea]').forEach(function (btn) {
          var ea = parseInt(btn.getAttribute('data-ea'), 10);
          var eb = parseInt(btn.getAttribute('data-eb'), 10);
          btn.classList.toggle('is-active', ea === a && eb === b);
        });
      }
    }

    aRange.addEventListener('input', render);
    bRange.addEventListener('input', render);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-ea]');
        if (!btn) return;
        aRange.value = btn.getAttribute('data-ea');
        bRange.value = btn.getAttribute('data-eb');
        render();
      });
    }
    render();
  }

  /* =========================================================
     FIG. 13 — Atomicità relativa all'esecutore
     ========================================================= */
  function initAtomFigure() {
    var svg = document.getElementById('atom-svg');
    var group = document.getElementById('atom-toggle');
    if (!svg || !group) return;

    var mode = 'expert';

    function render() {
      if (mode === 'expert') {
        svg.innerHTML =
          '<rect class="node-box is-ok" x="280" y="28" width="260" height="72" rx="8"/>' +
          '<text class="mono-t ok-t" x="410" y="52" text-anchor="middle" font-size="10.5" font-weight="600">1 OPERAZIONE ATOMICA</text>' +
          '<text class="mono-t" x="410" y="79" text-anchor="middle" font-size="18" font-weight="600">5 × 3 = 15</text>' +
          '<text class="dim-t" x="410" y="118" text-anchor="middle" font-size="12">Questo esecutore sa moltiplicare direttamente: nessuna ulteriore scomposizione.</text>';
      } else {
        svg.innerHTML =
          '<path class="edge-path is-hot" d="M196 62 H234" marker-end="url(#ah-accent)"/>' +
          '<path class="edge-path is-hot" d="M362 62 H400" marker-end="url(#ah-accent)"/>' +
          '<path class="edge-path is-hot" d="M528 62 H566" marker-end="url(#ah-accent)"/>' +
          '<rect class="node-box" x="64" y="34" width="132" height="56" rx="6"/>' +
          '<text class="mono-t" x="130" y="67" text-anchor="middle" font-size="13" font-weight="600">somma = 0</text>' +
          '<rect class="node-box is-key" x="236" y="34" width="126" height="56" rx="6"/>' +
          '<text class="mono-t accent-t" x="299" y="67" text-anchor="middle" font-size="13" font-weight="600">0 + 5 = 5</text>' +
          '<rect class="node-box is-key" x="402" y="34" width="126" height="56" rx="6"/>' +
          '<text class="mono-t accent-t" x="465" y="67" text-anchor="middle" font-size="13" font-weight="600">5 + 5 = 10</text>' +
          '<rect class="node-box is-ok" x="568" y="34" width="188" height="56" rx="6"/>' +
          '<text class="mono-t ok-t" x="662" y="67" text-anchor="middle" font-size="13" font-weight="600">10 + 5 = 15</text>' +
          '<text class="dim-t" x="410" y="118" text-anchor="middle" font-size="12">Per un esecutore più semplice, la moltiplicazione non è atomica e va scomposta in somme ripetute.</text>';
      }
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-atom]');
      if (!btn) return;
      mode = btn.getAttribute('data-atom');
      group.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     Verifica rapida (5 domande concettuali)
     ========================================================= */
  function initQuiz() {
    var list = document.getElementById('quiz-list');
    if (!list) return;

    var questions = [
      {
        q: 'Qual è la differenza principale tra dato e informazione?',
        opts: [
          'Il dato è sempre numerico, mentre l\'informazione è sempre testuale.',
          'Il dato è un valore grezzo; l\'informazione si ottiene dando significato e contesto ai dati.',
          'Non esiste alcuna differenza: sono sinonimi esatti.'
        ],
        answer: 1,
        why: 'Esempio delle slide: 25, 28 e 30 sono dati; sapere che sono voti di tre esami trasforma quei dati in informazione.'
      },
      {
        q: 'Nell\'algoritmo che verifica se N > 0, cosa accade quando l\'utente inserisce N = 0?',
        opts: [
          'Viene seguito il percorso vero e stampato «positivo».',
          'Il programma si blocca perché lo zero non è previsto.',
          'Viene seguito il percorso falso e stampato «non positivo».'
        ],
        answer: 2,
        why: 'La condizione 0 > 0 è falsa: il flusso di esecuzione prende il ramo falso e produce «non positivo».'
      },
      {
        q: 'Un ciclo descritto con 4 righe di istruzioni che si ripete per sempre quale proprietà viola?',
        opts: [
          'La terminazione (anche se la descrizione è finita).',
          'La finitezza della descrizione.',
          'La programmabilità del calcolatore.'
        ],
        answer: 0,
        why: 'Finitezza e terminazione sono distinte: una descrizione finita può generare un\'esecuzione che non termina mai.'
      },
      {
        q: 'Verificare che un algoritmo di somma dia 8 per gli input 5 e 3 basta a dimostrarne la correttezza?',
        opts: [
          'Sì, perché conferma che la CPU funziona correttamente.',
          'No: la correttezza richiede che il risultato sia giusto per tutti gli input validi.',
          'Sì, purché sia stato scritto in linguaggio C.'
        ],
        answer: 1,
        why: 'Testare un solo esempio non dimostra né la generalità né la correttezza sull\'intera classe di problemi ammessa.'
      },
      {
        q: 'Quando un\'operazione può essere definita «atomica»?',
        opts: [
          'Solo quando riguarda numeri interi positivi.',
          'Quando richiede esattamente un secondo di esecuzione.',
          'Quando l\'esecutore scelto sa eseguirla direttamente, senza doverla scomporre ulteriormente.'
        ],
        answer: 2,
        why: 'L\'atomicità è relativa all\'esecutore: la moltiplicazione è atomica per chi la possiede direttamente, non per chi dispone solo della somma.'
      }
    ];

    if (window.LezioniCore && typeof window.LezioniCore.renderQuiz === 'function') {
      window.LezioniCore.renderQuiz('quiz-list', questions);
      return;
    }
  }

  function init() {
    initContextFigure();
    initCalcFigure();
    initRecipeFigure();
    initMulPlayer();
    initLangCompare();
    initOrderFigure();
    initBranchFigure();
    initAnatomyFigure();
    initBusPlayer();
    initEfficiencyFigure();
    initAtomFigure();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
