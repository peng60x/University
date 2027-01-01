/**
 * Simulazioni interattive dedicate alla lezione:
 * 01.2 Variabili, diagrammi di flusso e sequenza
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

  function clampInt(val, min, max, fallback) {
    var n = parseInt(val, 10);
    if (isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  /* =========================================================
     FIG. 2 — Cella di memoria x (Lettura, Scrittura, Non iniz.)
     ========================================================= */
  function initVariableFigure() {
    var svg = document.getElementById('var-svg');
    var inp = document.getElementById('var-new-val');
    var writeBtn = document.getElementById('var-write-btn');
    var readBtn = document.getElementById('var-read-btn');
    var clearBtn = document.getElementById('var-clear-btn');
    var logEl = document.getElementById('var-log');
    var statusEl = document.getElementById('var-status');
    if (!svg) return;

    var state = { initialized: true, value: 5, lastOp: 'init', readCopy: null };

    function render() {
      var isInit = state.initialized;
      var valText = isInit ? String(state.value) : '?';
      var isRead = state.lastOp === 'read';
      var isWrite = state.lastOp === 'write';
      var isWarn = !isInit;

      if (statusEl) {
        statusEl.className = isWarn ? 'chip risk' : 'chip ok';
        statusEl.textContent = isWarn ? 'Non inizializzata' : 'Inizializzata';
      }

      var readBox = '';
      if (isRead && isInit) {
        readBox =
          '<path class="edge-path is-ok flow-dash" d="M466 86 H564" marker-end="url(#ah-ok)"/>' +
          '<text class="mono-t ok-t halo" x="515" y="75" text-anchor="middle" font-size="11">copia</text>' +
          '<rect class="node-box is-ok" x="568" y="54" width="192" height="64" rx="8"/>' +
          '<text class="mono-t ok-t" x="664" y="76" text-anchor="middle" font-size="10.5">VALORE LETTO</text>' +
          '<text class="mono-t ok-t" x="664" y="102" text-anchor="middle" font-size="22" font-weight="600">' + state.readCopy + '</text>';
      } else if (isRead && !isInit) {
        readBox =
          '<path class="edge-path is-risk" d="M466 86 H564" marker-end="url(#ah-risk)"/>' +
          '<rect class="node-box is-risk" x="568" y="54" width="192" height="64" rx="8"/>' +
          '<text class="mono-t risk-t" x="664" y="76" text-anchor="middle" font-size="10.5">ERRORE</text>' +
          '<text class="risk-t" x="664" y="101" text-anchor="middle" font-size="13.5" font-weight="600">valore inaffidabile</text>';
      } else {
        readBox =
          '<rect class="node-box is-dashed" x="568" y="54" width="192" height="64" rx="8" opacity="0.55"/>' +
          '<text class="muted-t" x="664" y="90" text-anchor="middle" font-size="12">uscita lettura (in attesa)</text>';
      }

      var writeSide = '';
      if (isWrite) {
        writeSide =
          '<rect class="node-box is-key" x="60" y="54" width="174" height="64" rx="8"/>' +
          '<text class="mono-t accent-t" x="147" y="76" text-anchor="middle" font-size="10.5">NUOVO VALORE</text>' +
          '<text class="mono-t accent-t" x="147" y="102" text-anchor="middle" font-size="22" font-weight="600">' + state.value + '</text>' +
          '<path class="edge-path is-hot flow-dash" d="M234 86 H312" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t accent-t halo" x="273" y="75" text-anchor="middle" font-size="11">scrive</text>';
      } else {
        writeSide =
          '<rect class="node-box is-dashed" x="60" y="54" width="174" height="64" rx="8" opacity="0.55"/>' +
          '<text class="muted-t" x="147" y="90" text-anchor="middle" font-size="12">input scrittura</text>';
      }

      svg.innerHTML =
        writeSide +
        '<g class="node-group" data-ref="op-read op-write">' +
          '<rect class="node-box ' + (isWarn ? 'is-risk is-dashed' : 'is-key') + '" x="316" y="34" width="150" height="104" rx="8"/>' +
          '<rect x="316" y="34" width="150" height="28" rx="8" fill="' + (isWarn ? 'var(--risk-dim)' : 'var(--accent-dim)') + '"/>' +
          '<text class="mono-t ' + (isWarn ? 'risk-t' : 'accent-t') + '" x="391" y="53" text-anchor="middle" font-size="12.5" font-weight="600">nome: x</text>' +
          '<text class="mono-t ' + (isWarn ? 'risk-t' : '') + '" x="391" y="100" text-anchor="middle" font-size="34" font-weight="600">' + valText + '</text>' +
          '<text class="muted-t mono-t" x="391" y="126" text-anchor="middle" font-size="10.5">' + (isWarn ? 'non inizializzata' : 'valore corrente') + '</text>' +
        '</g>' +
        readBox +
        '<text class="dim-t" x="410" y="159" text-anchor="middle" font-size="11.5">Una variabile conserva un solo valore alla volta: la scrittura lo sostituisce, la lettura lo copia.</text>';
    }

    writeBtn.addEventListener('click', function () {
      var prev = state.initialized ? state.value : null;
      var nv = clampInt(inp.value, -999, 999, 8);
      state.initialized = true;
      state.value = nv;
      state.lastOp = 'write';
      logEl.innerHTML = prev === null
        ? 'Scrittura eseguita: <code>x</code> è stata inizializzata con <code>' + nv + '</code>.'
        : 'Scrittura eseguita: il vecchio valore <code>' + prev + '</code> è stato sostituito da <code>' + nv + '</code>.';
      render();
    });

    readBtn.addEventListener('click', function () {
      state.lastOp = 'read';
      if (!state.initialized) {
        logEl.innerHTML = '<strong>Attenzione:</strong> non bisogna leggere <code>x</code> prima di averle assegnato un valore!';
      } else {
        state.readCopy = state.value;
        logEl.innerHTML = 'Lettura eseguita: recuperato <code>' + state.value + '</code>; nella cella <code>x</code> rimane comunque <code>' + state.value + '</code>.';
      }
      render();
    });

    clearBtn.addEventListener('click', function () {
      state.initialized = false;
      state.lastOp = 'clear';
      state.readCopy = null;
      logEl.innerHTML = 'La variabile <code>x</code> è ora <strong>non inizializzata</strong>: il contenuto non è affidabile.';
      render();
    });

    render();
  }

  /* =========================================================
     FIG. 3 — Tracciatore di assegnamento (x, y, z)
     ========================================================= */
  function initAssignTracer() {
    var svg = document.getElementById('assign-svg');
    var chip = document.getElementById('assign-chip');
    var badge = document.getElementById('assign-badge');
    var textEl = document.getElementById('assign-text');
    var prevBtn = document.getElementById('assign-prev');
    var playBtn = document.getElementById('assign-play');
    var nextBtn = document.getElementById('assign-next');
    var scrub = document.getElementById('assign-scrub');
    var rows = Array.prototype.slice.call(document.querySelectorAll('#assign-table tbody tr[data-arow]'));
    if (!svg || !playBtn) return;

    var frames = [
      { code: 'x = 6', x: '6', y: '—', z: '—', changed: 'x', rhs: '6', text: 'Valuta <code>6</code> a destra e lo memorizza in <code>x</code>.' },
      { code: 'y = x', x: '6', y: '6', z: '—', changed: 'y', rhs: 'legge x → 6', text: 'Legge <code>x</code> (che vale 6) e copia il risultato in <code>y</code>.' },
      { code: 'z = x + 6', x: '6', y: '6', z: '12', changed: 'z', rhs: '6 + 6 → 12', text: 'Valuta <code>x + 6 = 12</code> e memorizza <code>12</code> in <code>z</code>.' },
      { code: 'x = 10', x: '10', y: '6', z: '12', changed: 'x', rhs: '10', text: 'Aggiorna <code>x</code> a <code>10</code>. <code>y</code> e <code>z</code> NON cambiano automaticamente!' }
    ];

    var step = 3;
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
      var f = frames[step];
      scrub.value = String(step);
      badge.textContent = (step + 1) + ' / 4';
      chip.textContent = 'Passo ' + (step + 1) + ' / 4';
      textEl.innerHTML = '<code>' + esc(f.code) + '</code> — ' + f.text;
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= 3;

      rows.forEach(function (tr, i) {
        tr.classList.toggle('trace-row-active', i === step);
      });

      var vars = [
        { name: 'x', val: f.x, x: 160 },
        { name: 'y', val: f.y, x: 350 },
        { name: 'z', val: f.z, x: 540 }
      ];

      var cells = vars
        .map(function (v) {
          var isHot = f.changed === v.name;
          var empty = v.val === '—';
          return (
            '<g>' +
            '<rect class="node-box ' + (isHot ? 'is-key' : (empty ? 'is-dashed' : '')) + '" x="' + v.x + '" y="76" width="120" height="76" rx="8"/>' +
            '<text class="mono-t ' + (isHot ? 'accent-t' : 'muted-t') + '" x="' + (v.x + 60) + '" y="98" text-anchor="middle" font-size="12" font-weight="600">' + v.name + '</text>' +
            '<text class="mono-t ' + (isHot ? 'accent-t' : (empty ? 'muted-t' : '')) + '" x="' + (v.x + 60) + '" y="133" text-anchor="middle" font-size="28" font-weight="600">' + v.val + '</text>' +
            '</g>'
          );
        })
        .join('');

      var targetX = f.changed === 'x' ? 220 : (f.changed === 'y' ? 410 : 600);

      svg.innerHTML =
        '<rect x="160" y="16" width="500" height="36" rx="6" fill="var(--surface-2)" stroke="var(--border)"/>' +
        '<text class="mono-t" x="180" y="39" font-size="13.5" font-weight="600">' + esc(f.code) + '</text>' +
        '<text class="mono-t accent-t" x="640" y="39" text-anchor="end" font-size="12">destra: ' + esc(f.rhs) + '</text>' +
        '<path class="edge-path is-hot" d="M' + targetX + ' 52 V74" marker-end="url(#ah-accent)"/>' +
        cells +
        '<text class="dim-t" x="410" y="174" text-anchor="middle" font-size="11.5">' +
        (step === 3 ? 'y rimane 6 e z rimane 12: conservano i risultati degli assegnamenti passati.' : 'Cella evidenziata: variabile aggiornata da questa istruzione.') +
        '</text>';
    }

    prevBtn.addEventListener('click', function () { stopPlay(); step = Math.max(0, step - 1); render(); });
    nextBtn.addEventListener('click', function () { stopPlay(); step = Math.min(3, step + 1); render(); });
    scrub.addEventListener('input', function () { stopPlay(); step = parseInt(scrub.value, 10); render(); });
    playBtn.addEventListener('click', function () {
      if (timer) { stopPlay(); return; }
      if (step >= 3) step = 0;
      render();
      playBtn.classList.add('is-playing');
      playBtn.textContent = '⏸ Pausa';
      timer = setInterval(function () {
        if (step >= 3) { stopPlay(); return; }
        step += 1;
        render();
      }, 1250);
    });

    rows.forEach(function (tr, i) {
      tr.style.cursor = 'pointer';
      tr.addEventListener('click', function () {
        stopPlay();
        step = i;
        render();
      });
    });

    render();
  }

  /* =========================================================
     FIG. 4 — x = x + 1 (contatore)
     ========================================================= */
  function initIncFigure() {
    var svg = document.getElementById('inc-svg');
    var runBtn = document.getElementById('inc-run');
    var resetBtn = document.getElementById('inc-reset');
    if (!svg || !runBtn) return;

    var val = 5;
    var lastPrev = null;

    function render() {
      var showing = lastPrev !== null;
      svg.innerHTML =
        '<path class="edge-path is-hot flow-dash" d="M234 62 H316" marker-end="url(#ah-accent)"/>' +
        '<text class="mono-t dim-t" x="275" y="51" text-anchor="middle" font-size="10.5">1. leggi</text>' +
        '<path class="edge-path is-hot flow-dash" d="M504 62 H584" marker-end="url(#ah-accent)"/>' +
        '<text class="mono-t dim-t" x="544" y="51" text-anchor="middle" font-size="10.5">2. somma 1</text>' +
        '<path class="edge-path is-ok" d="M674 96 V118 H147 V96" marker-end="url(#ah-ok)"/>' +
        '<text class="mono-t ok-t" x="410" y="139" text-anchor="middle" font-size="11.5" font-weight="600">3. memorizza il nuovo valore in x</text>' +

        '<rect class="node-box is-key" x="60" y="28" width="174" height="66" rx="8"/>' +
        '<text class="mono-t accent-t" x="147" y="49" text-anchor="middle" font-size="10.5">variabile x</text>' +
        '<text class="mono-t" x="147" y="79" text-anchor="middle" font-size="26" font-weight="600">' + val + '</text>' +

        '<rect class="node-box" x="318" y="28" width="186" height="66" rx="8"/>' +
        '<text class="mono-t muted-t" x="411" y="49" text-anchor="middle" font-size="10.5">ESPRESSIONE A DESTRA</text>' +
        '<text class="mono-t" x="411" y="77" text-anchor="middle" font-size="17" font-weight="600">' + (showing ? lastPrev + ' + 1' : 'x + 1') + '</text>' +

        '<rect class="node-box is-ok" x="586" y="28" width="174" height="66" rx="8"/>' +
        '<text class="mono-t ok-t" x="673" y="49" text-anchor="middle" font-size="10.5">RISULTATO</text>' +
        '<text class="mono-t ok-t" x="673" y="79" text-anchor="middle" font-size="26" font-weight="600">' + (showing ? val : val + 1) + '</text>';
    }

    runBtn.addEventListener('click', function () {
      lastPrev = val;
      val += 1;
      render();
    });
    resetBtn.addEventListener('click', function () {
      val = 5;
      lastPrev = null;
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 5 — Divisione intera (/) e resto (%)
     ========================================================= */
  function initDivFigure() {
    var svg = document.getElementById('div-svg');
    var aInp = document.getElementById('div-a');
    var bInp = document.getElementById('div-b');
    var presets = document.getElementById('div-presets');
    var floatNote = document.getElementById('div-float-note');
    if (!svg) return;

    function render() {
      var a = clampInt(aInp.value, 0, 60, 17);
      var b = clampInt(bInp.value, 0, 20, 5);

      if (presets) {
        presets.querySelectorAll('button[data-da]').forEach(function (btn) {
          var da = parseInt(btn.getAttribute('data-da'), 10);
          var db = parseInt(btn.getAttribute('data-db'), 10);
          btn.classList.toggle('is-active', da === a && db === b);
        });
      }

      if (b === 0) {
        if (floatNote) {
          floatNote.className = 'chip risk';
          floatNote.textContent = 'Errore: divisione per zero impossibile';
        }
        svg.innerHTML =
          '<rect class="node-box is-risk" x="180" y="48" width="460" height="90" rx="8"/>' +
          '<text class="mono-t risk-t" x="410" y="84" text-anchor="middle" font-size="18" font-weight="600">' + a + ' / 0  →  non definito</text>' +
          '<text class="risk-t" x="410" y="114" text-anchor="middle" font-size="13">Non è possibile dividere per zero: scegliere un divisore diverso da 0.</text>';
        return;
      }

      var q = Math.floor(a / b);
      var r = a % b;
      var dec = (a / b).toFixed(b === 2 && a % 2 === 1 ? 1 : 2);
      if (floatNote) {
        floatNote.className = 'chip accent num';
        floatNote.textContent = 'In C: ' + a + '.0 / ' + b + '.0 = ' + dec;
      }

      // Draw proportional chunks
      var trackX = 60;
      var trackW = 700;
      var chunks = '';
      if (a === 0) {
        chunks = '<rect x="' + trackX + '" y="94" width="' + trackW + '" height="44" rx="5" fill="var(--surface-2)" stroke="var(--border)" stroke-dasharray="4 3"/>' +
          '<text class="muted-t mono-t" x="410" y="121" text-anchor="middle" font-size="13">0 unità</text>';
      } else {
        var unitW = trackW / a;
        for (var i = 0; i < q; i++) {
          var gx = trackX + i * b * unitW;
          var gw = Math.max(10, b * unitW - 3);
          chunks += '<rect x="' + gx.toFixed(1) + '" y="94" width="' + gw.toFixed(1) + '" height="44" rx="5" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="1.6"/>';
          if (gw >= 22) {
            chunks += '<text class="mono-t accent-t" x="' + (gx + gw / 2).toFixed(1) + '" y="121" text-anchor="middle" font-size="12.5" font-weight="600">' + b + '</text>';
          }
        }
        if (r > 0) {
          var rx = trackX + q * b * unitW;
          var rw = Math.max(18, r * unitW - 3);
          chunks += '<rect x="' + rx.toFixed(1) + '" y="94" width="' + rw.toFixed(1) + '" height="44" rx="5" fill="var(--warn-dim)" stroke="var(--warn)" stroke-width="1.8"/>';
          chunks += '<text class="mono-t warn-t" x="' + (rx + rw / 2).toFixed(1) + '" y="121" text-anchor="middle" font-size="12.5" font-weight="600">' + r + '</text>';
        }
      }

      svg.innerHTML =
        '<rect class="node-box is-key" x="60" y="18" width="215" height="52" rx="6"/>' +
        '<text class="mono-t muted-t" x="78" y="37" font-size="10.5">QUOZIENTE INTERO (/)</text>' +
        '<text class="mono-t accent-t" x="78" y="59" font-size="17" font-weight="600">' + a + ' / ' + b + ' = ' + q + '</text>' +

        '<rect class="node-box is-warn" x="295" y="18" width="215" height="52" rx="6"/>' +
        '<text class="mono-t muted-t" x="313" y="37" font-size="10.5">RESTO (%)</text>' +
        '<text class="mono-t warn-t" x="313" y="59" font-size="17" font-weight="600">' + a + ' % ' + b + ' = ' + r + '</text>' +

        '<rect class="node-box" x="530" y="18" width="230" height="52" rx="6"/>' +
        '<text class="mono-t muted-t" x="548" y="37" font-size="10.5">VERIFICA</text>' +
        '<text class="mono-t" x="548" y="59" font-size="16" font-weight="600">' + a + ' = ' + b + ' · ' + q + ' + ' + r + '</text>' +

        chunks +

        '<text class="dim-t" x="410" y="168" text-anchor="middle" font-size="12">' +
          q + (q === 1 ? ' gruppo completo' : ' gruppi completi') + ' da ' + b +
          (r > 0 ? ' + resto finale di ' + r + '.' : ' · divisione esatta (resto 0).') +
        '</text>';
    }

    aInp.addEventListener('input', render);
    bInp.addEventListener('input', render);
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-da]');
        if (!btn) return;
        aInp.value = btn.getAttribute('data-da');
        bInp.value = btn.getAttribute('data-db');
        render();
      });
    }
    render();
  }

  /* =========================================================
     FIG. 6 — Precedenza delle espressioni
     ========================================================= */
  function initPrecFigure() {
    var svg = document.getElementById('prec-svg');
    var group = document.getElementById('prec-toggle');
    if (!svg || !group) return;

    var mode = 'noparen';

    function render() {
      if (mode === 'noparen') {
        svg.innerHTML =
          '<path class="edge-path" d="M230 96 H290" marker-end="url(#ah-main)"/>' +
          '<path class="edge-path is-hot" d="M510 96 H564" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t muted-t" x="410" y="28" text-anchor="middle" font-size="12">ESPRESSIONE: x = 2 + 3 * 4</text>' +

          '<rect class="node-box is-key" x="64" y="54" width="166" height="84" rx="8"/>' +
          '<text class="mono-t accent-t" x="147" y="75" text-anchor="middle" font-size="10.5" font-weight="600">PASSO 1 · PRIMA *</text>' +
          '<text class="mono-t" x="147" y="106" text-anchor="middle" font-size="19" font-weight="600">3 * 4 = 12</text>' +
          '<text class="dim-t" x="147" y="126" text-anchor="middle" font-size="10.5">precedenza più alta</text>' +

          '<rect class="node-box" x="292" y="54" width="218" height="84" rx="8"/>' +
          '<text class="mono-t muted-t" x="401" y="75" text-anchor="middle" font-size="10.5">PASSO 2 · POI +</text>' +
          '<text class="mono-t" x="401" y="106" text-anchor="middle" font-size="19" font-weight="600">2 + 12 = 14</text>' +
          '<text class="dim-t" x="401" y="126" text-anchor="middle" font-size="10.5">sostituisce 3 * 4</text>' +

          '<rect class="node-box is-ok" x="566" y="54" width="186" height="84" rx="8"/>' +
          '<text class="mono-t ok-t" x="659" y="75" text-anchor="middle" font-size="10.5">RISULTATO</text>' +
          '<text class="mono-t ok-t" x="659" y="109" text-anchor="middle" font-size="26" font-weight="600">x = 14</text>';
      } else {
        svg.innerHTML =
          '<path class="edge-path" d="M230 96 H290" marker-end="url(#ah-main)"/>' +
          '<path class="edge-path is-hot" d="M510 96 H564" marker-end="url(#ah-accent)"/>' +
          '<text class="mono-t muted-t" x="410" y="28" text-anchor="middle" font-size="12">ESPRESSIONE: x = (2 + 3) * 4</text>' +

          '<rect class="node-box is-key" x="64" y="54" width="166" height="84" rx="8"/>' +
          '<text class="mono-t accent-t" x="147" y="75" text-anchor="middle" font-size="10.5" font-weight="600">PASSO 1 · PARENTESI</text>' +
          '<text class="mono-t" x="147" y="106" text-anchor="middle" font-size="19" font-weight="600">2 + 3 = 5</text>' +
          '<text class="dim-t" x="147" y="126" text-anchor="middle" font-size="10.5">forzata da ( )</text>' +

          '<rect class="node-box" x="292" y="54" width="218" height="84" rx="8"/>' +
          '<text class="mono-t muted-t" x="401" y="75" text-anchor="middle" font-size="10.5">PASSO 2 · POI *</text>' +
          '<text class="mono-t" x="401" y="106" text-anchor="middle" font-size="19" font-weight="600">5 * 4 = 20</text>' +
          '<text class="dim-t" x="401" y="126" text-anchor="middle" font-size="10.5">sostituisce (2 + 3)</text>' +

          '<rect class="node-box is-ok" x="566" y="54" width="186" height="84" rx="8"/>' +
          '<text class="mono-t ok-t" x="659" y="75" text-anchor="middle" font-size="10.5">RISULTATO</text>' +
          '<text class="mono-t ok-t" x="659" y="109" text-anchor="middle" font-size="26" font-weight="600">x = 20</text>';
      }
    }

    group.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-prec]');
      if (!btn) return;
      mode = btn.getAttribute('data-prec');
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
     FIG. 7 — Valutatore espressione logica
     ========================================================= */
  function initLogicFigure() {
    var svg = document.getElementById('logic-svg');
    var xInp = document.getElementById('logic-x');
    var yInp = document.getElementById('logic-y');
    var opGroup = document.getElementById('logic-op');
    var notBtn = document.getElementById('logic-not');
    var presets = document.getElementById('logic-presets');
    var chip = document.getElementById('logic-res-chip');
    if (!svg) return;

    var op = 'and';
    var useNot = false;

    function render() {
      var x = clampInt(xInp.value, -999, 999, 10);
      var y = clampInt(yInp.value, -999, 999, 2);
      var c1 = x + y > 10;
      var c2 = y < 3;
      var comb = op === 'and' ? (c1 && c2) : (c1 || c2);
      var finalRes = useNot ? !comb : comb;

      if (presets) {
        presets.querySelectorAll('button[data-lx]').forEach(function (btn) {
          var lx = parseInt(btn.getAttribute('data-lx'), 10);
          var ly = parseInt(btn.getAttribute('data-ly'), 10);
          btn.classList.toggle('is-active', lx === x && ly === y);
        });
      }

      if (chip) {
        chip.className = finalRes ? 'chip ok' : 'chip risk';
        chip.textContent = 'Risultato: ' + (finalRes ? 'Vero' : 'Falso');
      }

      var exprLabel = (useNot ? 'not (' : '') + 'x + y > 10 ' + op + ' y < 3' + (useNot ? ')' : '');

      svg.innerHTML =
        '<text class="mono-t muted-t" x="410" y="24" text-anchor="middle" font-size="11.5">' + esc(exprLabel) + '</text>' +
        '<path class="edge-path ' + (c1 ? 'is-ok' : 'is-risk') + '" d="M266 72 H346 V98 H392" marker-end="url(#' + (c1 ? 'ah-ok' : 'ah-risk') + ')"/>' +
        '<path class="edge-path ' + (c2 ? 'is-ok' : 'is-risk') + '" d="M266 142 H346 V114 H392" marker-end="url(#' + (c2 ? 'ah-ok' : 'ah-risk') + ')"/>' +
        '<path class="edge-path ' + (finalRes ? 'is-ok' : 'is-risk') + '" d="M518 106 H598" marker-end="url(#' + (finalRes ? 'ah-ok' : 'ah-risk') + ')"/>' +

        // Condition 1
        '<rect class="node-box ' + (c1 ? 'is-ok' : 'is-risk') + '" x="48" y="42" width="218" height="58" rx="6"/>' +
        '<text class="mono-t" x="157" y="66" text-anchor="middle" font-size="12.5" font-weight="600">' + x + ' + ' + y + ' &gt; 10  (' + (x + y) + ' &gt; 10)</text>' +
        '<text class="mono-t ' + (c1 ? 'ok-t' : 'risk-t') + '" x="157" y="88" text-anchor="middle" font-size="12" font-weight="600">' + (c1 ? 'Vero' : 'Falso') + '</text>' +

        // Condition 2
        '<rect class="node-box ' + (c2 ? 'is-ok' : 'is-risk') + '" x="48" y="114" width="218" height="58" rx="6"/>' +
        '<text class="mono-t" x="157" y="138" text-anchor="middle" font-size="12.5" font-weight="600">' + y + ' &lt; 3</text>' +
        '<text class="mono-t ' + (c2 ? 'ok-t' : 'risk-t') + '" x="157" y="160" text-anchor="middle" font-size="12" font-weight="600">' + (c2 ? 'Vero' : 'Falso') + '</text>' +

        // Gate
        '<rect class="node-box is-key" x="394" y="74" width="124" height="64" rx="8"/>' +
        '<text class="mono-t accent-t" x="456" y="102" text-anchor="middle" font-size="16" font-weight="600">' + (useNot ? 'not ' + op : op) + '</text>' +
        '<text class="dim-t" x="456" y="122" text-anchor="middle" font-size="10.5">' + (useNot ? 'inverte esito' : (op === 'and' ? 'entrambe vere' : 'almeno una vera')) + '</text>' +

        // Final
        '<rect class="node-box ' + (finalRes ? 'is-ok' : 'is-risk') + '" x="600" y="70" width="166" height="72" rx="8"/>' +
        '<text class="mono-t muted-t" x="683" y="92" text-anchor="middle" font-size="10.5">ESITO FINALE</text>' +
        '<text class="mono-t ' + (finalRes ? 'ok-t' : 'risk-t') + '" x="683" y="122" text-anchor="middle" font-size="22" font-weight="600">' + (finalRes ? 'Vero' : 'Falso') + '</text>';
    }

    xInp.addEventListener('input', render);
    yInp.addEventListener('input', render);
    opGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lop]');
      if (!btn) return;
      op = btn.getAttribute('data-lop');
      opGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    notBtn.addEventListener('click', function () {
      useNot = !useNot;
      notBtn.setAttribute('aria-pressed', String(useNot));
      notBtn.textContent = useNot ? 'not: ON' : 'not: OFF';
      notBtn.classList.toggle('is-playing', useNot);
      render();
    });
    if (presets) {
      presets.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-lx]');
        if (!btn) return;
        xInp.value = btn.getAttribute('data-lx');
        yInp.value = btn.getAttribute('data-ly');
        render();
      });
    }
    render();
  }

  /* =========================================================
     FIG. 8 — Leggi(x) -> y = x + 5 -> Scrivi(y)
     ========================================================= */
  function initIOFigure() {
    var svg = document.getElementById('io-svg');
    var xInp = document.getElementById('io-x');
    if (!svg || !xInp) return;

    function render() {
      var x = clampInt(xInp.value, -999, 999, 7);
      var y = x + 5;
      svg.innerHTML =
        '<path class="edge-path is-hot flow-dash" d="M126 64 H168" marker-end="url(#ah-accent)"/>' +
        '<path class="edge-path is-hot flow-dash" d="M312 64 H352" marker-end="url(#ah-accent)"/>' +
        '<path class="edge-path is-hot flow-dash" d="M510 64 H552" marker-end="url(#ah-accent)"/>' +
        '<path class="edge-path is-ok" d="M694 64 H728" marker-end="url(#ah-ok)"/>' +

        '<rect class="node-box" x="28" y="42" width="98" height="44" rx="22"/>' +
        '<text x="77" y="69" text-anchor="middle" font-size="12.5" font-weight="600">Inizio</text>' +

        '<polygon class="node-box" points="180,38 324,38 312,90 168,90"/>' +
        '<text class="mono-t" x="246" y="60" text-anchor="middle" font-size="12" font-weight="600">Leggi(x)</text>' +
        '<text class="mono-t accent-t" x="246" y="79" text-anchor="middle" font-size="11.5">x = ' + x + '</text>' +

        '<rect class="node-box is-key" x="352" y="38" width="158" height="52" rx="6"/>' +
        '<text class="mono-t accent-t" x="431" y="60" text-anchor="middle" font-size="12.5" font-weight="600">y = x + 5</text>' +
        '<text class="mono-t dim-t" x="431" y="79" text-anchor="middle" font-size="11.5">' + x + ' + 5 = ' + y + '</text>' +

        '<polygon class="node-box is-ok" points="564,38 706,38 694,90 552,90"/>' +
        '<text class="mono-t ok-t" x="629" y="60" text-anchor="middle" font-size="12" font-weight="600">Scrivi(y)</text>' +
        '<text class="mono-t ok-t" x="629" y="79" text-anchor="middle" font-size="11.5">mostra: ' + y + '</text>' +

        '<rect class="node-box is-ok" x="728" y="42" width="70" height="44" rx="22"/>' +
        '<text class="ok-t" x="763" y="69" text-anchor="middle" font-size="12.5" font-weight="600">Fine</text>';
    }

    xInp.addEventListener('input', render);
    render();
  }

  /* =========================================================
     FIG. 9 — Atlante dei blocchi dei diagrammi di flusso
     ========================================================= */
  function initBlockGallery() {
    var gallery = document.getElementById('block-gallery');
    var detail = document.getElementById('block-detail');
    var chip = document.getElementById('block-rule-chip');
    if (!gallery || !detail) return;

    var blocks = [
      {
        id: 'inizio', name: 'Inizio', shape: 'Ovale', out: '1 freccia in uscita',
        desc: 'Indica il punto di avvio dell\'algoritmo. Ogni diagramma deve avere un solo blocco di inizio.',
        svg: '<rect x="52" y="20" width="96" height="36" rx="18" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="1.6"/><text x="100" y="43" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Inizio</text><line x1="100" y1="56" x2="100" y2="74" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>'
      },
      {
        id: 'fine', name: 'Fine', shape: 'Ovale', out: '0 frecce in uscita',
        desc: 'Indica la terminazione dell\'algoritmo. Deve esserci almeno un blocco di fine, preferibilmente uno solo.',
        svg: '<line x1="100" y1="4" x2="100" y2="22" stroke="var(--ok)" stroke-width="1.8" marker-end="url(#ah-ok)"/><rect x="52" y="24" width="96" height="36" rx="18" fill="var(--ok-dim)" stroke="var(--ok)" stroke-width="1.6"/><text x="100" y="47" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">Fine</text>'
      },
      {
        id: 'input', name: 'Input', shape: 'Parallelogramma', out: '1 freccia in uscita',
        desc: 'Acquisisce un dato dall\'utente mediante Leggi(variabile). La destinazione deve essere una variabile scrivibile.',
        svg: '<polygon points="48,18 164,18 152,56 36,56" fill="var(--surface)" stroke="var(--border-bright)" stroke-width="1.6"/><text x="100" y="41" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text)">Leggi(dato)</text><line x1="100" y1="56" x2="100" y2="74" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>'
      },
      {
        id: 'output', name: 'Output', shape: 'Parallelogramma', out: '1 freccia in uscita',
        desc: 'Visualizza un risultato, una costante o un messaggio mediante Scrivi(...).',
        svg: '<polygon points="48,18 164,18 152,56 36,56" fill="var(--surface)" stroke="var(--border-bright)" stroke-width="1.6"/><text x="100" y="41" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text)">Scrivi(dato)</text><line x1="100" y1="56" x2="100" y2="74" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>'
      },
      {
        id: 'exec', name: 'Esecutivo', shape: 'Rettangolo', out: '1 freccia in uscita',
        desc: 'Esegue un\'operazione o un assegnamento (es. x = x + 1, area = base * altezza).',
        svg: '<rect x="38" y="18" width="124" height="38" rx="4" fill="var(--surface)" stroke="var(--border-bright)" stroke-width="1.6"/><text x="100" y="41" text-anchor="middle" font-size="11.5" fill="var(--text)">Operazione</text><line x1="100" y1="56" x2="100" y2="74" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>'
      },
      {
        id: 'cond', name: 'Condizionale', shape: 'Esagono (o rombo)', out: '2 frecce (Vero / Falso)',
        desc: 'Valuta una condizione logica. Nelle slide del corso è un esagono allungato (anche il rombo è molto comune) con due uscite distinte.',
        svg: '<polygon points="58,18 142,18 160,38 142,58 58,58 40,38" fill="var(--warn-dim)" stroke="var(--warn)" stroke-width="1.6"/><text x="100" y="42" text-anchor="middle" font-size="11.5" fill="var(--text)">Condizione</text><path d="M40 38 H18 V68" fill="none" stroke="var(--ok)" stroke-width="1.6" marker-end="url(#ah-ok)"/><path d="M160 38 H182 V68" fill="none" stroke="var(--risk)" stroke-width="1.6" marker-end="url(#ah-risk)"/><text x="20" y="32" font-size="9.5" fill="var(--ok)">V</text><text x="174" y="32" font-size="9.5" fill="var(--risk)">F</text>'
      }
    ];

    var active = 'cond';

    function render() {
      gallery.innerHTML = blocks
        .map(function (b) {
          return (
            '<button type="button" class="block-card' + (b.id === active ? ' is-active' : '') + '" data-bid="' + b.id + '">' +
            '<div class="block-card-head"><strong>' + esc(b.name) + '</strong><span class="chip">' + esc(b.out.split(' ')[0]) + ' out</span></div>' +
            '<svg viewBox="0 0 200 76" aria-hidden="true">' + b.svg + '</svg>' +
            '<span class="label">' + esc(b.shape) + '</span>' +
            '</button>'
          );
        })
        .join('');

      var cur = blocks.filter(function (b) { return b.id === active; })[0];
      if (chip) chip.textContent = cur.name + ': ' + cur.out;
      detail.innerHTML =
        '<h4>' + esc(cur.name) + ' <span class="chip accent">' + esc(cur.shape) + '</span> <span class="chip">' + esc(cur.out) + '</span></h4>' +
        '<p>' + esc(cur.desc) + '</p>';
    }

    gallery.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-bid]');
      if (!btn) return;
      active = btn.getAttribute('data-bid');
      render();
    });
    render();
  }

  /* =========================================================
     SEZIONE 8 — Laboratorio interattivo: 6 esercizi sulla sequenza
     ========================================================= */
  function drawFlowNodes(nodes) {
    // Vertical SVG flowchart builder
    var w = 360;
    var stepH = 66;
    var totalH = 26 + nodes.length * stepH;
    var parts = '';

    nodes.forEach(function (n, i) {
      var cy = 32 + i * stepH;
      if (i < nodes.length - 1) {
        parts += '<path class="edge-path is-hot" d="M180 ' + (cy + 20) + ' V' + (cy + stepH - 22) + '" marker-end="url(#ah-accent)"/>';
      }
      if (n.type === 'term') {
        var isEnd = i === nodes.length - 1;
        parts += '<rect class="node-box ' + (isEnd ? 'is-ok' : '') + '" x="120" y="' + (cy - 19) + '" width="120" height="38" rx="19"/>';
        parts += '<text ' + (isEnd ? 'class="ok-t"' : '') + ' x="180" y="' + (cy + 5) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(n.label) + '</text>';
      } else if (n.type === 'io') {
        parts += '<polygon class="node-box" points="48,' + (cy - 20) + ' 322,' + (cy - 20) + ' 310,' + (cy + 20) + ' 36,' + (cy + 20) + '"/>';
        parts += '<text class="mono-t" x="180" y="' + (cy - 1) + '" text-anchor="middle" font-size="11.2" font-weight="600">' + esc(n.label) + '</text>';
        if (n.sub) {
          parts += '<text class="mono-t accent-t" x="180" y="' + (cy + 14) + '" text-anchor="middle" font-size="10.2">' + esc(n.sub) + '</text>';
        }
      } else {
        parts += '<rect class="node-box is-key" x="34" y="' + (cy - 20) + '" width="292" height="40" rx="5"/>';
        parts += '<text class="mono-t" x="180" y="' + (cy - 1) + '" text-anchor="middle" font-size="10.8" font-weight="600">' + esc(n.label) + '</text>';
        if (n.sub) {
          parts += '<text class="mono-t accent-t" x="180" y="' + (cy + 14) + '" text-anchor="middle" font-size="10.2">' + esc(n.sub) + '</text>';
        }
      }
    });

    return '<svg class="diagram" viewBox="0 0 ' + w + ' ' + totalH + '" role="img" aria-label="Diagramma di flusso dell\'esercizio">' + parts + '</svg>';
  }

  function initExercisesLab() {
    var tabsEl = document.getElementById('ex-tabs');
    var panelEl = document.getElementById('ex-panel');
    if (!tabsEl || !panelEl) return;

    var state = {
      active: 0,
      r: 5,
      c: 25,
      n50: 2, n20: 1, n10: 3, n5: 2,
      importo: 27,
      t: 90061,
      base: 5, altezza: 3
    };

    var meta = [
      { code: 'Es. 1', short: 'Cerchio' },
      { code: 'Es. 2', short: '°C → °F' },
      { code: 'Es. 3', short: 'Portafoglio' },
      { code: 'Es. 4', short: 'Resto' },
      { code: 'Es. 5', short: 'Secondi' },
      { code: 'Es. 6', short: 'Rettangolo' }
    ];

    function renderTabs() {
      tabsEl.innerHTML = meta
        .map(function (m, i) {
          return (
            '<button type="button" class="ex-tab' + (i === state.active ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === state.active) + '" data-ex="' + i + '">' +
            '<span class="ex-num">' + m.code + '</span><span>' + esc(m.short) + '</span>' +
            '</button>'
          );
        })
        .join('');
    }

    function renderPanel() {
      var i = state.active;
      var flow = '';
      var right = '';

      if (i === 0) {
        var r = parseFloat(state.r);
        if (isNaN(r) || r < 0) r = 0;
        var area = round2(3.14 * r * r);
        var per = round2(2 * 3.14 * r);
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(r)', sub: 'r = ' + r },
          { type: 'op', label: 'area = 3.14 * r * r', sub: '= ' + area },
          { type: 'op', label: 'perimetro = 2 * 3.14 * r', sub: '= ' + per },
          { type: 'io', label: 'Scrivi(area, perimetro)', sub: area + ', ' + per },
          { type: 'term', label: 'Fine' }
        ]);
        right =
          '<div><p class="label">Esercizio 1</p><h3>Area e perimetro di un cerchio</h3><p style="font-size:0.9rem;color:var(--text-dim);margin-top:4px;">Usa <code>3.14</code> come approssimazione di π, come nelle soluzioni del corso.</p></div>' +
          '<div class="ex-formula">A = π · r² &nbsp;&nbsp;·&nbsp;&nbsp; P = 2 · π · r</div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="ex-r">r:</label><input class="num-input" id="ex-r" type="number" min="0" step="0.5" value="' + r + '"></span>' +
          '<button type="button" class="player-btn" data-set-r="2">r = 2</button><button type="button" class="player-btn" data-set-r="5">r = 5</button></div>' +
          '<div class="ex-output-box"><span>area = <strong>' + area + '</strong></span><span>perimetro = <strong>' + per + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Raggio</th><th class="num">Area</th><th class="num">Perimetro</th></tr></thead><tbody>' +
          '<tr class="' + (r === 2 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">12.56</td><td class="num">12.56</td></tr>' +
          '<tr class="' + (r === 5 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">78.5</td><td class="num">31.4</td></tr></tbody></table></div>';
      } else if (i === 1) {
        var c = parseFloat(state.c);
        if (isNaN(c)) c = 0;
        var f = round2(c * 1.8 + 32);
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(C)', sub: 'C = ' + c },
          { type: 'op', label: 'F = C * 1.8 + 32', sub: '= ' + f },
          { type: 'io', label: 'Scrivi(F)', sub: f + ' °F' },
          { type: 'term', label: 'Fine' }
        ]);
        right =
          '<div><p class="label">Esercizio 2</p><h3>Conversione da Celsius a Fahrenheit</h3></div>' +
          '<div class="ex-formula">F = C · 1.8 + 32</div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="ex-c">C:</label><input class="num-input" id="ex-c" type="number" step="1" value="' + c + '"></span>' +
          '<button type="button" class="player-btn" data-set-c="0">0 °C</button><button type="button" class="player-btn" data-set-c="25">25 °C</button><button type="button" class="player-btn" data-set-c="-40">−40 °C</button></div>' +
          '<div class="ex-output-box"><span>' + c + ' °C = <strong>' + f + ' °F</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Celsius</th><th class="num">Fahrenheit</th></tr></thead><tbody>' +
          '<tr class="' + (c === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">32</td></tr>' +
          '<tr class="' + (c === 25 ? 'trace-row-active' : '') + '"><td class="num">25</td><td class="num">77</td></tr>' +
          '<tr class="' + (c === -40 ? 'trace-row-active' : '') + '"><td class="num">-40</td><td class="num">-40</td></tr></tbody></table></div>';
      } else if (i === 2) {
        var n50 = clampInt(state.n50, 0, 99, 0);
        var n20 = clampInt(state.n20, 0, 99, 0);
        var n10 = clampInt(state.n10, 0, 99, 0);
        var n5 = clampInt(state.n5, 0, 99, 0);
        var tot = 50 * n50 + 20 * n20 + 10 * n10 + 5 * n5;
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(n50, n20, n10, n5)', sub: n50 + ', ' + n20 + ', ' + n10 + ', ' + n5 },
          { type: 'op', label: 'tot = 50*n50+20*n20+10*n10+5*n5', sub: '= ' + tot + ' €' },
          { type: 'io', label: 'Scrivi(totale)', sub: tot + ' €' },
          { type: 'term', label: 'Fine' }
        ]);
        right =
          '<div><p class="label">Esercizio 3</p><h3>Calcolare i soldi nel portafoglio</h3><p style="font-size:0.9rem;color:var(--text-dim);margin-top:4px;">Leggere tutte le quantità prima del calcolo evita di usare dati non inizializzati.</p></div>' +
          '<div class="ctrl-row">' +
            '<span class="ctrl-field"><label for="ex-n50">50€:</label><input class="num-input" id="ex-n50" type="number" min="0" max="99" value="' + n50 + '"></span>' +
            '<span class="ctrl-field"><label for="ex-n20">20€:</label><input class="num-input" id="ex-n20" type="number" min="0" max="99" value="' + n20 + '"></span>' +
            '<span class="ctrl-field"><label for="ex-n10">10€:</label><input class="num-input" id="ex-n10" type="number" min="0" max="99" value="' + n10 + '"></span>' +
            '<span class="ctrl-field"><label for="ex-n5">5€:</label><input class="num-input" id="ex-n5" type="number" min="0" max="99" value="' + n5 + '"></span>' +
          '</div>' +
          '<div class="preset-row">' +
            '<button type="button" class="player-btn" data-wallet="2,1,3,2">2, 1, 3, 2</button>' +
            '<button type="button" class="player-btn" data-wallet="0,1,0,3">0, 1, 0, 3</button>' +
            '<button type="button" class="player-btn" data-wallet="0,0,0,0">0, 0, 0, 0</button>' +
          '</div>' +
          '<div class="ex-output-box"><span>totale = <strong>' + tot + ' €</strong></span><span class="dim-t" style="font-size:0.82rem;">' + n50 + '·50 + ' + n20 + '·20 + ' + n10 + '·10 + ' + n5 + '·5</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">n50</th><th class="num">n20</th><th class="num">n10</th><th class="num">n5</th><th class="num">Totale</th></tr></thead><tbody>' +
          '<tr class="' + (n50 === 2 && n20 === 1 && n10 === 3 && n5 === 2 ? 'trace-row-active' : '') + '"><td class="num">2</td><td class="num">1</td><td class="num">3</td><td class="num">2</td><td class="num">160 €</td></tr>' +
          '<tr class="' + (n50 === 0 && n20 === 1 && n10 === 0 && n5 === 3 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">1</td><td class="num">0</td><td class="num">3</td><td class="num">35 €</td></tr>' +
          '<tr class="' + (tot === 0 ? 'trace-row-active' : '') + '"><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">0 €</td></tr></tbody></table></div>';
      } else if (i === 3) {
        var imp = clampInt(state.importo, 0, 120, 27);
        var ban = Math.floor(imp / 5);
        var mon = imp % 5;
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(importo)', sub: imp + ' €' },
          { type: 'op', label: 'banconote = importo / 5', sub: '= ' + ban },
          { type: 'op', label: 'monete = importo % 5', sub: '= ' + mon },
          { type: 'io', label: 'Scrivi(banconote, monete)', sub: ban + ', ' + mon },
          { type: 'term', label: 'Fine' }
        ]);
        var tokens = '';
        for (var bIdx = 0; bIdx < Math.min(ban, 16); bIdx++) tokens += '<span class="note-bill">5 €</span>';
        if (ban > 16) tokens += '<span class="chip ok">+' + (ban - 16) + '</span>';
        for (var mIdx = 0; mIdx < mon; mIdx++) tokens += '<span class="note-coin">1€</span>';
        if (!tokens) tokens = '<span class="muted-t">Nessun resto da erogare (0 €)</span>';

        right =
          '<div><p class="label">Esercizio 4</p><h3>Restituire il resto (5 € e 1 €)</h3><p style="font-size:0.9rem;color:var(--text-dim);margin-top:4px;">Divisione intera <code>/</code> per le banconote da 5 €, resto <code>%</code> per le monete da 1 €.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="ex-imp">Importo (€):</label><input class="num-input" id="ex-imp" type="number" min="0" max="120" value="' + imp + '"></span>' +
          '<button type="button" class="player-btn" data-imp="27">27 €</button><button type="button" class="player-btn" data-imp="15">15 €</button><button type="button" class="player-btn" data-imp="3">3 €</button></div>' +
          '<div class="ex-output-box"><span>banconote 5 €: <strong>' + ban + '</strong></span><span>monete 1 €: <strong>' + mon + '</strong></span></div>' +
          '<div class="token-grid" aria-label="Rappresentazione grafica del resto">' + tokens + '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Importo</th><th class="num">Banconote (5 €)</th><th class="num">Monete (1 €)</th></tr></thead><tbody>' +
          '<tr class="' + (imp === 27 ? 'trace-row-active' : '') + '"><td class="num">27 €</td><td class="num">5</td><td class="num">2</td></tr>' +
          '<tr class="' + (imp === 15 ? 'trace-row-active' : '') + '"><td class="num">15 €</td><td class="num">3</td><td class="num">0</td></tr>' +
          '<tr class="' + (imp === 3 ? 'trace-row-active' : '') + '"><td class="num">3 €</td><td class="num">0</td><td class="num">3</td></tr></tbody></table></div>';
      } else if (i === 4) {
        var t = clampInt(state.t, 0, 9999999, 90061);
        var g = Math.floor(t / 86400);
        var r1 = t % 86400;
        var h = Math.floor(r1 / 3600);
        var r2 = r1 % 3600;
        var m = Math.floor(r2 / 60);
        var s = r2 % 60;
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(t)', sub: 't = ' + t + ' s' },
          { type: 'op', label: 'giorni = t / 86400', sub: '= ' + g },
          { type: 'op', label: 'resto = t % 86400', sub: '= ' + r1 },
          { type: 'op', label: 'ore = resto / 3600', sub: '= ' + h },
          { type: 'op', label: 'resto = resto % 3600', sub: '= ' + r2 },
          { type: 'op', label: 'minuti = resto / 60', sub: '= ' + m },
          { type: 'op', label: 'secondi = resto % 60', sub: '= ' + s },
          { type: 'io', label: 'Scrivi(giorni, ore, minuti, secondi)', sub: g + 'g ' + h + 'h ' + m + 'm ' + s + 's' },
          { type: 'term', label: 'Fine' }
        ]);
        right =
          '<div><p class="label">Esercizio 5</p><h3>Conversione di una durata in secondi</h3><p style="font-size:0.9rem;color:var(--text-dim);margin-top:4px;">Estrazione progressiva delle unità maggiori con <code>/</code> e propagazione del resto con <code>%</code>.</p></div>' +
          '<div class="preset-row"><span class="ctrl-field"><label for="ex-t">t (s):</label><input class="num-input" style="width:92px;" id="ex-t" type="number" min="0" max="9999999" value="' + t + '"></span>' +
          '<button type="button" class="player-btn" data-t="76">76</button><button type="button" class="player-btn" data-t="3600">3600</button><button type="button" class="player-btn" data-t="90061">90061</button></div>' +
          '<div class="ex-output-box"><span><strong>' + g + '</strong> g</span><span><strong>' + h + '</strong> h</span><span><strong>' + m + '</strong> m</span><span><strong>' + s + '</strong> s</span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Istruzione</th><th class="num">Risultato</th></tr></thead><tbody>' +
          '<tr><td><code>giorni = ' + t + ' / 86400</code></td><td class="num">' + g + '</td></tr>' +
          '<tr><td><code>resto = ' + t + ' % 86400</code></td><td class="num">' + r1 + '</td></tr>' +
          '<tr><td><code>ore = ' + r1 + ' / 3600</code></td><td class="num">' + h + '</td></tr>' +
          '<tr><td><code>resto = ' + r1 + ' % 3600</code></td><td class="num">' + r2 + '</td></tr>' +
          '<tr><td><code>minuti = ' + r2 + ' / 60</code></td><td class="num">' + m + '</td></tr>' +
          '<tr><td><code>secondi = ' + r2 + ' % 60</code></td><td class="num">' + s + '</td></tr></tbody></table></div>';
      } else {
        var b = parseFloat(state.base);
        var alt = parseFloat(state.altezza);
        if (isNaN(b) || b < 0) b = 0;
        if (isNaN(alt) || alt < 0) alt = 0;
        var areaR = round2(b * alt);
        flow = drawFlowNodes([
          { type: 'term', label: 'Inizio' },
          { type: 'io', label: 'Leggi(base)', sub: 'base = ' + b },
          { type: 'io', label: 'Leggi(altezza)', sub: 'altezza = ' + alt },
          { type: 'op', label: 'area = base * altezza', sub: '= ' + areaR },
          { type: 'io', label: 'Scrivi(area)', sub: String(areaR) },
          { type: 'term', label: 'Fine' }
        ]);
        right =
          '<div><p class="label">Esercizio 6</p><h3>Area di un rettangolo</h3></div>' +
          '<div class="ex-formula">A = b · h</div>' +
          '<div class="preset-row">' +
            '<span class="ctrl-field"><label for="ex-base">base:</label><input class="num-input" id="ex-base" type="number" min="0" step="any" value="' + b + '"></span>' +
            '<span class="ctrl-field"><label for="ex-alt">altezza:</label><input class="num-input" id="ex-alt" type="number" min="0" step="any" value="' + alt + '"></span>' +
            '<button type="button" class="player-btn" data-rect="5,3">5 × 3</button><button type="button" class="player-btn" data-rect="8,4">8 × 4</button>' +
          '</div>' +
          '<div class="ex-output-box"><span>area = <strong>' + areaR + '</strong></span></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th class="num">Base</th><th class="num">Altezza</th><th class="num">Area</th></tr></thead><tbody>' +
          '<tr class="' + (b === 5 && alt === 3 ? 'trace-row-active' : '') + '"><td class="num">5</td><td class="num">3</td><td class="num">15</td></tr>' +
          '<tr class="' + (b === 8 && alt === 4 ? 'trace-row-active' : '') + '"><td class="num">8</td><td class="num">4</td><td class="num">32</td></tr></tbody></table></div>';
      }

      panelEl.innerHTML = '<div class="ex-grid"><div class="ex-pane">' + flow + '</div><div class="ex-pane">' + right + '</div></div>';
      bindPanelInputs();
    }

    function bindPanelInputs() {
      var bind = function (id, key) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', function () {
          state[key] = el.value;
          renderPanel();
        });
      };
      bind('ex-r', 'r');
      bind('ex-c', 'c');
      bind('ex-n50', 'n50');
      bind('ex-n20', 'n20');
      bind('ex-n10', 'n10');
      bind('ex-n5', 'n5');
      bind('ex-imp', 'importo');
      bind('ex-t', 't');
      bind('ex-base', 'base');
      bind('ex-alt', 'altezza');

      panelEl.querySelectorAll('[data-set-r]').forEach(function (b) {
        b.addEventListener('click', function () { state.r = b.getAttribute('data-set-r'); renderPanel(); });
      });
      panelEl.querySelectorAll('[data-set-c]').forEach(function (b) {
        b.addEventListener('click', function () { state.c = b.getAttribute('data-set-c'); renderPanel(); });
      });
      panelEl.querySelectorAll('[data-wallet]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-wallet').split(',');
          state.n50 = p[0]; state.n20 = p[1]; state.n10 = p[2]; state.n5 = p[3];
          renderPanel();
        });
      });
      panelEl.querySelectorAll('[data-imp]').forEach(function (b) {
        b.addEventListener('click', function () { state.importo = b.getAttribute('data-imp'); renderPanel(); });
      });
      panelEl.querySelectorAll('[data-t]').forEach(function (b) {
        b.addEventListener('click', function () { state.t = b.getAttribute('data-t'); renderPanel(); });
      });
      panelEl.querySelectorAll('[data-rect]').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-rect').split(',');
          state.base = p[0]; state.altezza = p[1];
          renderPanel();
        });
      });
    }

    tabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-ex]');
      if (!btn) return;
      state.active = parseInt(btn.getAttribute('data-ex'), 10);
      renderTabs();
      renderPanel();
    });

    renderTabs();
    renderPanel();
  }

  /* =========================================================
     Verifica rapida (5 domande)
     ========================================================= */
  function initQuiz() {
    var list = document.getElementById('quiz-list');
    if (!list) return;

    var questions = [
      {
        q: 'Dopo le istruzioni x = 6, y = x, z = x + 6, x = 10, quanto valgono x, y e z?',
        opts: [
          'x = 10, y = 10, z = 16',
          'x = 10, y = 6, z = 12',
          'x = 6, y = 6, z = 12'
        ],
        answer: 1,
        why: 'Quando x cambia a 10, y e z non si aggiornano automaticamente: conservano i risultati degli assegnamenti precedenti.'
      },
      {
        q: 'Nella notazione del C, quanto restituiscono rispettivamente 5 / 2 e 5.0 / 2.0?',
        opts: [
          '2.5 e 2.5',
          '2 e 2.5',
          '2 e 2'
        ],
        answer: 1,
        why: 'Con due operandi interi / esegue la divisione intera (2); con operandi in virgola mobile restituisce 2.5.'
      },
      {
        q: 'Qual è la differenza tra x = 5 e x == 5?',
        opts: [
          'Sono equivalenti e si possono scambiare.',
          'x = 5 assegna 5 a x; x == 5 verifica se x è uguale a 5 senza modificarla.',
          'x == 5 assegna 5 solo se x è zero.'
        ],
        answer: 1,
        why: '= è l\'operatore di assegnamento, mentre == è l\'operatore relazionale di uguaglianza (restituisce Vero o Falso).'
      },
      {
        q: 'Con x = 10 e y = 4, quale valore assume l\'espressione x + y > 10 and y < 3?',
        opts: [
          'Vero, perché 14 > 10 è vero.',
          'Falso, perché y < 3 è falso e con and devono essere vere entrambe.',
          '14'
        ],
        answer: 1,
        why: 'and è vero soltanto quando entrambi gli operandi logici sono veri: qui 4 < 3 è falso, quindi l\'esito è Falso.'
      },
      {
        q: 'Quante frecce escono dal blocco condizionale e dal blocco di fine in un diagramma di flusso?',
        opts: [
          '2 dal condizionale (Vero e Falso) e 0 dalla fine.',
          '1 dal condizionale e 1 dalla fine.',
          '2 dal condizionale e almeno 1 dalla fine.'
        ],
        answer: 0,
        why: 'Dalla fine non esce alcuna freccia; dal blocco condizionale escono sempre due frecce, una per il caso Vero e una per il caso Falso.'
      }
    ];

    if (window.LezioniCore && typeof window.LezioniCore.renderQuiz === 'function') {
      window.LezioniCore.renderQuiz('quiz-list', questions);
      return;
    }
  }

  function init() {
    initVariableFigure();
    initAssignTracer();
    initIncFigure();
    initDivFigure();
    initPrecFigure();
    initLogicFigure();
    initIOFigure();
    initBlockGallery();
    initExercisesLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
