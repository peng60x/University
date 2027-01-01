/**
 * Simulazioni interattive dedicate alla lezione:
 * 01.3 Algebra di Boole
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

  function bitSpan(v) {
    return '<span class="truth-bit ' + (v ? 'is-1' : 'is-0') + '">' + (v ? 1 : 0) + '</span>';
  }

  function syncBitBtn(btn, name, val) {
    btn.setAttribute('aria-pressed', String(Boolean(val)));
    btn.classList.toggle('is-on', Boolean(val));
    btn.classList.toggle('is-off', !val);
    btn.textContent = name + ' = ' + (val ? '1' : '0');
  }

  /* =========================================================
     FIG. 2 — Retta numerica interattiva (intervalli [2,5], (2,5), esterno)
     ========================================================= */
  function initIntervalFigure() {
    var svg = document.getElementById('int-svg');
    var modeGroup = document.getElementById('int-mode');
    var slider = document.getElementById('int-x');
    var xValEl = document.getElementById('int-x-val');
    var chip = document.getElementById('int-res-chip');
    if (!svg || !modeGroup || !slider) return;

    var mode = 'closed';

    function render() {
      var x = parseInt(slider.value, 10);
      if (isNaN(x)) x = 3;
      xValEl.textContent = String(x);

      var ok = false;
      var expr = '';
      if (mode === 'closed') {
        ok = x >= 2 && x <= 5;
        expr = 'x >= 2 and x <= 5';
      } else if (mode === 'open') {
        ok = x > 2 && x < 5;
        expr = 'x > 2 and x < 5';
      } else {
        ok = x > 5 || x < 2;
        expr = 'x > 5 or x < 2';
      }

      if (chip) {
        chip.className = ok ? 'chip ok' : 'chip risk';
        chip.textContent = ok ? 'Vero (1)' : 'Falso (0)';
      }

      var x0 = 90;
      var step = 80; // 0..8 -> 90..730
      var yLine = 86;
      var px = function (v) { return x0 + v * step; };

      var region = '';
      if (mode === 'closed') {
        region =
          '<line x1="' + px(2) + '" y1="' + yLine + '" x2="' + px(5) + '" y2="' + yLine + '" stroke="var(--accent)" stroke-width="6"/>' +
          '<circle cx="' + px(2) + '" cy="' + yLine + '" r="7" fill="var(--accent)"/>' +
          '<circle cx="' + px(5) + '" cy="' + yLine + '" r="7" fill="var(--accent)"/>';
      } else if (mode === 'open') {
        region =
          '<line x1="' + px(2) + '" y1="' + yLine + '" x2="' + px(5) + '" y2="' + yLine + '" stroke="var(--accent)" stroke-width="6"/>' +
          '<circle cx="' + px(2) + '" cy="' + yLine + '" r="7" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.6"/>' +
          '<circle cx="' + px(5) + '" cy="' + yLine + '" r="7" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.6"/>';
      } else {
        region =
          '<line x1="' + (x0 - 24) + '" y1="' + yLine + '" x2="' + px(2) + '" y2="' + yLine + '" stroke="var(--accent)" stroke-width="6"/>' +
          '<line x1="' + px(5) + '" y1="' + yLine + '" x2="' + (px(8) + 24) + '" y2="' + yLine + '" stroke="var(--accent)" stroke-width="6"/>' +
          '<circle cx="' + px(2) + '" cy="' + yLine + '" r="7" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.6"/>' +
          '<circle cx="' + px(5) + '" cy="' + yLine + '" r="7" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.6"/>';
      }

      var ticks = '';
      for (var t = 0; t <= 8; t++) {
        var tx = px(t);
        ticks += '<line x1="' + tx + '" y1="' + (yLine - 7) + '" x2="' + tx + '" y2="' + (yLine + 7) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
        ticks += '<text class="mono-t ' + (t === x ? (ok ? 'ok-t' : 'risk-t') : 'dim-t') + '" x="' + tx + '" y="' + (yLine + 28) + '" text-anchor="middle" font-size="12.5" font-weight="' + (t === x ? '600' : '400') + '">' + t + '</text>';
      }

      var mx = px(x);
      svg.innerHTML =
        '<text class="mono-t muted-t" x="410" y="28" text-anchor="middle" font-size="12">CONDIZIONE: ' + esc(expr) + '</text>' +
        '<line x1="' + (x0 - 28) + '" y1="' + yLine + '" x2="' + (px(8) + 28) + '" y2="' + yLine + '" stroke="var(--border-bright)" stroke-width="2"/>' +
        ticks +
        region +
        // Marker pin for current x
        '<line x1="' + mx + '" y1="54" x2="' + mx + '" y2="' + (yLine - 9) + '" stroke="' + (ok ? 'var(--ok)' : 'var(--risk)') + '" stroke-width="2"/>' +
        '<rect x="' + (mx - 30) + '" y="38" width="60" height="22" rx="11" fill="' + (ok ? 'var(--ok)' : 'var(--risk)') + '"/>' +
        '<text class="mono-t ' + (ok ? 'on-ok' : 'on-accent') + '" x="' + mx + '" y="53" text-anchor="middle" font-size="11.5" font-weight="600">x = ' + x + '</text>' +
        '<text class="' + (ok ? 'ok-t' : 'risk-t') + '" x="410" y="140" text-anchor="middle" font-size="12.5" font-weight="500">' +
          (ok ? 'x = ' + x + ' soddisfa la condizione → 1 (Vero).' : 'x = ' + x + ' non soddisfa la condizione → 0 (Falso).') +
        '</text>';
    }

    modeGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-imode]');
      if (!btn) return;
      mode = btn.getAttribute('data-imode');
      modeGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    slider.addEventListener('input', render);
    document.querySelectorAll('[data-set-ix]').forEach(function (b) {
      b.addEventListener('click', function () {
        slider.value = b.getAttribute('data-set-ix');
        render();
      });
    });
    render();
  }

  /* =========================================================
     FIG. 3 — Porte logiche AND, OR, NOT + tabelle sincronizzate
     ========================================================= */
  function initGatesFigure() {
    var svg = document.getElementById('gates-svg');
    var tablesEl = document.getElementById('gate-tables');
    var btnA = document.getElementById('g-a');
    var btnB = document.getElementById('g-b');
    if (!svg || !tablesEl) return;

    var A = 0;
    var B = 1;

    function wireColor(v) { return v ? 'var(--ok)' : 'var(--border-bright)'; }
    function outBox(cx, cy, v) {
      return '<rect x="' + (cx - 18) + '" y="' + (cy - 16) + '" width="36" height="32" rx="6" fill="' + (v ? 'var(--ok-dim)' : 'var(--surface-2)') + '" stroke="' + (v ? 'var(--ok)' : 'var(--border-bright)') + '" stroke-width="1.8"/>' +
        '<text class="mono-t ' + (v ? 'ok-t' : 'dim-t') + '" x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="600">' + v + '</text>';
    }

    function render() {
      syncBitBtn(btnA, 'A', A);
      syncBitBtn(btnB, 'B', B);

      var rAnd = A & B;
      var rOr = A | B;
      var rNot = A ? 0 : 1;

      svg.innerHTML =
        // AND gate (left: 16..276)
        '<g>' +
          '<text class="mono-t muted-t" x="146" y="24" text-anchor="middle" font-size="11.5" font-weight="600">AND (A ∧ B)</text>' +
          '<line x1="48" y1="66" x2="104" y2="66" stroke="' + wireColor(A) + '" stroke-width="' + (A ? 2.8 : 1.6) + '"/>' +
          '<line x1="48" y1="106" x2="104" y2="106" stroke="' + wireColor(B) + '" stroke-width="' + (B ? 2.8 : 1.6) + '"/>' +
          '<text class="mono-t ' + (A ? 'ok-t' : 'dim-t') + '" x="34" y="70" text-anchor="middle" font-size="12" font-weight="600">A=' + A + '</text>' +
          '<text class="mono-t ' + (B ? 'ok-t' : 'dim-t') + '" x="34" y="110" text-anchor="middle" font-size="12" font-weight="600">B=' + B + '</text>' +
          '<path d="M104 48 H140 A38 38 0 0 1 140 124 H104 Z" fill="' + (rAnd ? 'var(--ok-dim)' : 'var(--surface)') + '" stroke="' + (rAnd ? 'var(--ok)' : 'var(--border-bright)') + '" stroke-width="1.8"/>' +
          '<text class="mono-t" x="137" y="91" text-anchor="middle" font-size="13" font-weight="600">AND</text>' +
          '<line x1="178" y1="86" x2="216" y2="86" stroke="' + wireColor(rAnd) + '" stroke-width="' + (rAnd ? 2.8 : 1.6) + '"/>' +
          outBox(236, 86, rAnd) +
          '<text class="dim-t" x="146" y="148" text-anchor="middle" font-size="11">1 solo se entrambi sono 1</text>' +
        '</g>' +

        '<line x1="286" y1="22" x2="286" y2="146" stroke="var(--border)" stroke-width="1"/>' +

        // OR gate (center: 296..556)
        '<g>' +
          '<text class="mono-t muted-t" x="426" y="24" text-anchor="middle" font-size="11.5" font-weight="600">OR (A ∨ B)</text>' +
          '<line x1="328" y1="66" x2="390" y2="66" stroke="' + wireColor(A) + '" stroke-width="' + (A ? 2.8 : 1.6) + '"/>' +
          '<line x1="328" y1="106" x2="390" y2="106" stroke="' + wireColor(B) + '" stroke-width="' + (B ? 2.8 : 1.6) + '"/>' +
          '<text class="mono-t ' + (A ? 'ok-t' : 'dim-t') + '" x="314" y="70" text-anchor="middle" font-size="12" font-weight="600">A=' + A + '</text>' +
          '<text class="mono-t ' + (B ? 'ok-t' : 'dim-t') + '" x="314" y="110" text-anchor="middle" font-size="12" font-weight="600">B=' + B + '</text>' +
          '<path d="M380 48 Q428 48 462 86 Q428 124 380 124 Q400 86 380 48 Z" fill="' + (rOr ? 'var(--ok-dim)' : 'var(--surface)') + '" stroke="' + (rOr ? 'var(--ok)' : 'var(--border-bright)') + '" stroke-width="1.8"/>' +
          '<text class="mono-t" x="418" y="91" text-anchor="middle" font-size="13" font-weight="600">OR</text>' +
          '<line x1="462" y1="86" x2="496" y2="86" stroke="' + wireColor(rOr) + '" stroke-width="' + (rOr ? 2.8 : 1.6) + '"/>' +
          outBox(516, 86, rOr) +
          '<text class="dim-t" x="426" y="148" text-anchor="middle" font-size="11">1 se almeno uno è 1 (inclusivo)</text>' +
        '</g>' +

        '<line x1="566" y1="22" x2="566" y2="146" stroke="var(--border)" stroke-width="1"/>' +

        // NOT gate (right: 576..828)
        '<g>' +
          '<text class="mono-t muted-t" x="702" y="24" text-anchor="middle" font-size="11.5" font-weight="600">NOT (¬A)</text>' +
          '<line x1="612" y1="86" x2="660" y2="86" stroke="' + wireColor(A) + '" stroke-width="' + (A ? 2.8 : 1.6) + '"/>' +
          '<text class="mono-t ' + (A ? 'ok-t' : 'dim-t') + '" x="596" y="90" text-anchor="middle" font-size="12" font-weight="600">A=' + A + '</text>' +
          '<polygon points="660,52 722,86 660,120" fill="' + (rNot ? 'var(--ok-dim)' : 'var(--surface)') + '" stroke="' + (rNot ? 'var(--ok)' : 'var(--border-bright)') + '" stroke-width="1.8"/>' +
          '<circle cx="730" cy="86" r="7" fill="' + (rNot ? 'var(--ok-dim)' : 'var(--surface)') + '" stroke="' + (rNot ? 'var(--ok)' : 'var(--border-bright)') + '" stroke-width="1.8"/>' +
          '<text class="mono-t" x="683" y="90" text-anchor="middle" font-size="11" font-weight="600">NOT</text>' +
          '<line x1="737" y1="86" x2="770" y2="86" stroke="' + wireColor(rNot) + '" stroke-width="' + (rNot ? 2.8 : 1.6) + '"/>' +
          outBox(790, 86, rNot) +
          '<text class="dim-t" x="702" y="148" text-anchor="middle" font-size="11">inverte il valore di A</text>' +
        '</g>';

      var binRows = function (fn) {
        return [[0, 0], [0, 1], [1, 0], [1, 1]]
          .map(function (p) {
            var act = p[0] === A && p[1] === B;
            return '<tr class="' + (act ? 'trace-row-active' : '') + '"><td>' + p[0] + '</td><td>' + p[1] + '</td><td>' + bitSpan(fn(p[0], p[1])) + '</td></tr>';
          })
          .join('');
      };

      var notRows = [0, 1]
        .map(function (p) {
          var act = p === A;
          return '<tr class="' + (act ? 'trace-row-active' : '') + '"><td>' + p + '</td><td>' + bitSpan(p ? 0 : 1) + '</td></tr>';
        })
        .join('');

      tablesEl.innerHTML =
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>A</th><th>B</th><th>A AND B</th></tr></thead><tbody>' + binRows(function (x, y) { return x & y; }) + '</tbody></table></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>A</th><th>B</th><th>A OR B</th></tr></thead><tbody>' + binRows(function (x, y) { return x | y; }) + '</tbody></table></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>A</th><th>NOT A</th></tr></thead><tbody>' + notRows + '</tbody></table></div>';
    }

    btnA.addEventListener('click', function () { A = A ? 0 : 1; render(); });
    btnB.addEventListener('click', function () { B = B ? 0 : 1; render(); });
    render();
  }

  /* =========================================================
     FIG. 4 — Condizione composta voti1, voti2 (>= 18 vs > 18)
     ========================================================= */
  function initVotiFigure() {
    var v1Inp = document.getElementById('voto1');
    var v2Inp = document.getElementById('voto2');
    var opGroup = document.getElementById('sum-op-toggle');
    var evalBox = document.getElementById('voti-eval-box');
    var tbody = document.querySelector('#voti-table tbody');
    if (!v1Inp || !evalBox || !tbody) return;

    var sop = 'ge';
    var samples = [[8, 8], [8, 10], [7, 15], [10, 12]];

    function check(a, b) {
      var s = a + b;
      var c1 = a >= 8;
      var c2 = b >= 8;
      var c3 = sop === 'ge' ? s >= 18 : s > 18;
      return { s: s, c1: c1, c2: c2, c3: c3, all: c1 && c2 && c3 };
    }

    function render() {
      var a = parseInt(v1Inp.value, 10);
      var b = parseInt(v2Inp.value, 10);
      if (isNaN(a)) a = 0;
      if (isNaN(b)) b = 0;
      var r = check(a, b);
      var sym = sop === 'ge' ? '>=' : '>';

      evalBox.innerHTML =
        '<div class="ex-output-box" style="align-items:center;">' +
          '<span class="chip ' + (r.c1 ? 'ok' : 'risk') + '">voto1 &gt;= 8: ' + (r.c1 ? 'Vero' : 'Falso') + '</span>' +
          '<span class="chip ' + (r.c2 ? 'ok' : 'risk') + '">voto2 &gt;= 8: ' + (r.c2 ? 'Vero' : 'Falso') + '</span>' +
          '<span class="chip ' + (r.c3 ? 'ok' : 'risk') + '">' + r.s + ' ' + sym + ' 18: ' + (r.c3 ? 'Vero' : 'Falso') + '</span>' +
          '<span style="margin-left:auto;">Esito: <strong style="color:' + (r.all ? 'var(--ok)' : 'var(--risk)') + ';">' + (r.all ? 'Vero (1)' : 'Falso (0)') + '</strong></span>' +
        '</div>';

      tbody.innerHTML = samples
        .map(function (p) {
          var sr = check(p[0], p[1]);
          var act = p[0] === a && p[1] === b;
          return (
            '<tr class="is-click ' + (act ? 'trace-row-active' : '') + '" data-vp="' + p[0] + ',' + p[1] + '">' +
              '<td class="num">' + p[0] + '</td>' +
              '<td class="num">' + p[1] + '</td>' +
              '<td class="num">' + sr.s + '</td>' +
              '<td><span class="chip ' + (sr.all ? 'ok' : 'risk') + '">' + (sr.all ? 'Vero' : 'Falso') + '</span></td>' +
            '</tr>'
          );
        })
        .join('');
    }

    opGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-sop]');
      if (!btn) return;
      sop = btn.getAttribute('data-sop');
      opGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    v1Inp.addEventListener('input', render);
    v2Inp.addEventListener('input', render);
    document.querySelectorAll('[data-vpair]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-vpair').split(',');
        v1Inp.value = p[0];
        v2Inp.value = p[1];
        render();
      });
    });
    tbody.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-vp]');
      if (!tr) return;
      var p = tr.getAttribute('data-vp').split(',');
      v1Inp.value = p[0];
      v2Inp.value = p[1];
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 5 — Precedenza booleana (Scene Player): A and not B or B and C
     ========================================================= */
  function initPrecBoolPlayer() {
    var svg = document.getElementById('prec-bool-svg');
    var btnA = document.getElementById('p-a');
    var btnB = document.getElementById('p-b');
    var btnC = document.getElementById('p-c');
    var badge = document.getElementById('pb-badge');
    var textEl = document.getElementById('pb-text');
    var prevBtn = document.getElementById('pb-prev');
    var playBtn = document.getElementById('pb-play');
    var nextBtn = document.getElementById('pb-next');
    var scrub = document.getElementById('pb-scrub');
    if (!svg || !playBtn) return;

    var A = 1, B = 0, C = 1;
    var step = 3;
    var timer = null;

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.classList.remove('is-playing');
      playBtn.textContent = '▶ Play';
    }

    function render() {
      syncBitBtn(btnA, 'A', A);
      syncBitBtn(btnB, 'B', B);
      syncBitBtn(btnC, 'C', C);

      var notB = B ? 0 : 1;
      var left = A & notB;
      var right = B & C;
      var finalV = left | right;

      scrub.value = String(step);
      badge.textContent = (step + 1) + ' / 4';
      prevBtn.disabled = step <= 0;
      nextBtn.disabled = step >= 3;

      var captions = [
        '<strong>Passo 1 (NOT ha priorità più alta):</strong> <code>NOT B = NOT ' + B + ' = ' + notB + '</code>.',
        '<strong>Passo 2 (primo AND):</strong> <code>A AND NOT B = ' + A + ' AND ' + notB + ' = ' + left + '</code>.',
        '<strong>Passo 3 (secondo AND):</strong> <code>B AND C = ' + B + ' AND ' + C + ' = ' + right + '</code>.',
        '<strong>Passo 4 (OR finale):</strong> <code>' + left + ' OR ' + right + ' = ' + finalV + '</code> (' + (finalV ? 'Vero' : 'Falso') + ').'
      ];
      textEl.innerHTML = captions[step];

      var box = function (x, y, w, h, title, val, active, done) {
        var cls = active ? 'is-key' : (done ? (val ? 'is-ok' : '') : 'is-dashed');
        return (
          '<rect class="node-box ' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7"/>' +
          '<text class="mono-t ' + (active ? 'accent-t' : 'muted-t') + '" x="' + (x + w / 2) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5" font-weight="600">' + esc(title) + '</text>' +
          '<text class="mono-t ' + (done ? (val ? 'ok-t' : 'dim-t') : 'muted-t') + '" x="' + (x + w / 2) + '" y="' + (y + 49) + '" text-anchor="middle" font-size="18" font-weight="600">' + (done ? String(val) : '?') + '</text>'
        );
      };

      svg.innerHTML =
        '<text class="mono-t muted-t" x="420" y="22" text-anchor="middle" font-size="12">(A and (not B)) or (B and C)   —   A=' + A + ', B=' + B + ', C=' + C + '</text>' +
        // Edges
        '<path class="edge-path ' + (step >= 1 ? 'is-hot' : '') + '" d="M214 72 H274" marker-end="url(#' + (step >= 1 ? 'ah-accent' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (step >= 3 ? 'is-hot' : '') + '" d="M466 72 H540 V106 H598" marker-end="url(#' + (step >= 3 ? 'ah-accent' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (step >= 3 ? 'is-hot' : '') + '" d="M466 162 H540 V128 H598" marker-end="url(#' + (step >= 3 ? 'ah-accent' : 'ah-main') + ')"/>' +

        box(46, 40, 168, 64, '1. NOT B', notB, step === 0, step >= 0) +
        box(276, 40, 190, 64, '2. A AND (NOT B)', left, step === 1, step >= 1) +
        box(276, 130, 190, 64, '3. B AND C', right, step === 2, step >= 2) +
        box(600, 85, 192, 64, '4. RISULTATO (OR)', finalV, step === 3, step >= 3);
    }

    btnA.addEventListener('click', function () { A = A ? 0 : 1; render(); });
    btnB.addEventListener('click', function () { B = B ? 0 : 1; render(); });
    btnC.addEventListener('click', function () { C = C ? 0 : 1; render(); });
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
      }, 1150);
    });
    render();
  }

  /* =========================================================
     FIG. 7 — Esercizio 1: F = NOT((A OR B) AND NOT A)
     ========================================================= */
  function initEx1Truth() {
    var svg = document.getElementById('ex1-svg');
    var tbody = document.querySelector('#ex1-table tbody');
    var chip = document.getElementById('ex1-chip');
    var explain = document.getElementById('ex1-explain');
    if (!svg || !tbody) return;

    var rows = [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (p) {
      var A = p[0], B = p[1];
      var X = A | B;
      var Y = A ? 0 : 1;
      var Z = X & Y;
      var F = Z ? 0 : 1;
      return { A: A, B: B, X: X, Y: Y, Z: Z, F: F };
    });

    var sel = 1; // A=0, B=1 (evidenziata nelle slide!)

    function render() {
      var r = rows[sel];
      if (chip) chip.textContent = 'Riga selezionata: A = ' + r.A + ', B = ' + r.B;
      if (explain) {
        explain.innerHTML =
          'Con <code>A = ' + r.A + '</code> e <code>B = ' + r.B + '</code>: ' +
          '<code>X = ' + r.X + '</code>, <code>Y = ' + r.Y + '</code>, <code>Z = ' + r.Z + '</code> → ' +
          '<strong>F = ' + r.F + '</strong>' + (sel === 1 ? ' (unica combinazione che rende F falsa!)' : '.');
      }

      tbody.innerHTML = rows
        .map(function (d, i) {
          return (
            '<tr class="is-click ' + (i === sel ? 'trace-row-active' : '') + '" data-e1="' + i + '">' +
              '<td>' + d.A + '</td><td>' + d.B + '</td><td>' + d.X + '</td><td>' + d.Y + '</td><td>' + d.Z + '</td><td>' + bitSpan(d.F) + '</td>' +
            '</tr>'
          );
        })
        .join('');

      var node = function (x, y, w, h, title, val, isFinal) {
        var isOn = Boolean(val);
        var cls = isFinal ? (isOn ? 'is-ok' : 'is-risk') : (isOn ? 'is-ok' : '');
        return (
          '<rect class="node-box ' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>' +
          '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 18) + '" text-anchor="middle" font-size="10.5" font-weight="600">' + esc(title) + '</text>' +
          '<text class="mono-t ' + (isFinal ? (isOn ? 'ok-t' : 'risk-t') : (isOn ? 'ok-t' : 'dim-t')) + '" x="' + (x + w / 2) + '" y="' + (y + 37) + '" text-anchor="middle" font-size="14" font-weight="600">' + val + '</text>'
        );
      };

      svg.innerHTML =
        // Edges
        '<path class="edge-path ' + (r.A ? 'is-ok' : '') + '" d="M90 54 V84 H116 V92" marker-end="url(#' + (r.A ? 'ah-ok' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (r.B ? 'is-ok' : '') + '" d="M170 54 V84 H144 V92" marker-end="url(#' + (r.B ? 'ah-ok' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (r.A ? 'is-ok' : '') + '" d="M90 54 V66 H270 V92" marker-end="url(#' + (r.A ? 'ah-ok' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (r.X ? 'is-ok' : '') + '" d="M118 140 V156 H162 V166" marker-end="url(#' + (r.X ? 'ah-ok' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (r.Y ? 'is-ok' : '') + '" d="M270 140 V156 H204 V166" marker-end="url(#' + (r.Y ? 'ah-ok' : 'ah-main') + ')"/>' +
        '<path class="edge-path ' + (r.Z ? 'is-ok' : '') + '" d="M183 214 V226" marker-end="url(#' + (r.Z ? 'ah-ok' : 'ah-main') + ')"/>' +

        // Inputs A, B
        '<rect class="node-box ' + (r.A ? 'is-ok' : '') + '" x="54" y="16" width="72" height="38" rx="19"/>' +
        '<text class="mono-t ' + (r.A ? 'ok-t' : '') + '" x="90" y="40" text-anchor="middle" font-size="13" font-weight="600">A = ' + r.A + '</text>' +
        '<rect class="node-box ' + (r.B ? 'is-ok' : '') + '" x="136" y="16" width="72" height="38" rx="19"/>' +
        '<text class="mono-t ' + (r.B ? 'ok-t' : '') + '" x="172" y="40" text-anchor="middle" font-size="13" font-weight="600">B = ' + r.B + '</text>' +

        node(52, 92, 132, 48, 'X = A OR B', r.X, false) +
        node(208, 92, 124, 48, 'Y = NOT A', r.Y, false) +
        node(108, 166, 150, 48, 'Z = X AND Y', r.Z, false) +
        node(108, 226, 150, 46, 'F = NOT Z', r.F, true);
    }

    tbody.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-e1]');
      if (!tr) return;
      sel = parseInt(tr.getAttribute('data-e1'), 10);
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 8 — Esercizio 2: F = (B OR NOT C) AND (A OR NOT C)
     ========================================================= */
  function initEx2Truth() {
    var tbody = document.querySelector('#ex2-table tbody');
    var filtGroup = document.getElementById('ex2-filter');
    var noteEl = document.getElementById('ex2-note');
    if (!tbody || !filtGroup) return;

    var filter = 'all';
    var rows = [];
    for (var A = 0; A <= 1; A++) {
      for (var B = 0; B <= 1; B++) {
        for (var C = 0; C <= 1; C++) {
          var nC = C ? 0 : 1;
          var bOr = B | nC;
          var aOr = A | nC;
          var F = bOr & aOr;
          rows.push({ A: A, B: B, C: C, nC: nC, bOr: bOr, aOr: aOr, F: F });
        }
      }
    }

    function render() {
      var shown = rows.filter(function (r) {
        if (filter === 'all') return true;
        return String(r.C) === filter;
      });
      tbody.innerHTML = shown
        .map(function (r) {
          return (
            '<tr>' +
              '<td class="num">' + r.A + '</td><td class="num">' + r.B + '</td><td class="num"><strong>' + r.C + '</strong></td>' +
              '<td class="num">' + r.nC + '</td><td class="num">' + r.bOr + '</td><td class="num">' + r.aOr + '</td>' +
              '<td class="num">' + bitSpan(r.F) + '</td>' +
            '</tr>'
          );
        })
        .join('');

      if (noteEl) {
        if (filter === '0') {
          noteEl.innerHTML = '<strong>Quando C = 0:</strong> <code>¬C = 1</code>, quindi entrambi gli OR sono sempre veri e <strong>F = 1</strong> in tutte e 4 le righe.';
        } else if (filter === '1') {
          noteEl.innerHTML = '<strong>Quando C = 1:</strong> <code>¬C = 0</code>, quindi <code>B ∨ 0 = B</code> e <code>A ∨ 0 = A</code>: il risultato coincide con <strong>A ∧ B</strong> (vero solo se A = 1 e B = 1).';
        } else {
          noteEl.innerHTML = 'Suggerimento: usa i pulsanti sopra per confrontare separatamente i casi <code>C = 0</code> e <code>C = 1</code>.';
        }
      }
    }

    filtGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-cfilt]');
      if (!btn) return;
      filter = btn.getAttribute('data-cfilt');
      filtGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    render();
  }

  /* =========================================================
     FIG. 9 — Verifica interattiva De Morgan
     ========================================================= */
  function initDeMorganFigure() {
    var svg = document.getElementById('dm-svg');
    var lawGroup = document.getElementById('dm-law');
    var btnA = document.getElementById('dm-a');
    var btnB = document.getElementById('dm-b');
    if (!svg || !lawGroup) return;

    var law = '1';
    var A = 1, B = 0;

    function render() {
      syncBitBtn(btnA, 'A', A);
      syncBitBtn(btnB, 'B', B);

      var nA = A ? 0 : 1;
      var nB = B ? 0 : 1;
      var lhsLbl, lhsCalc, lhsVal, rhsLbl, rhsCalc, rhsVal;

      if (law === '1') {
        lhsLbl = '¬(A ∧ B)';
        lhsCalc = '¬(' + A + ' ∧ ' + B + ') = ¬' + (A & B);
        lhsVal = (A & B) ? 0 : 1;
        rhsLbl = '¬A ∨ ¬B';
        rhsCalc = nA + ' ∨ ' + nB;
        rhsVal = nA | nB;
      } else {
        lhsLbl = '¬(A ∨ B)';
        lhsCalc = '¬(' + A + ' ∨ ' + B + ') = ¬' + (A | B);
        lhsVal = (A | B) ? 0 : 1;
        rhsLbl = '¬A ∧ ¬B';
        rhsCalc = nA + ' ∧ ' + nB;
        rhsVal = nA & nB;
      }

      svg.innerHTML =
        '<rect class="node-box ' + (lhsVal ? 'is-ok' : 'is-risk') + '" x="54" y="28" width="286" height="86" rx="8"/>' +
        '<text class="mono-t muted-t" x="197" y="50" text-anchor="middle" font-size="11">LATO SINISTRO · ' + lhsLbl + '</text>' +
        '<text class="mono-t" x="197" y="76" text-anchor="middle" font-size="15" font-weight="600">' + lhsCalc + '</text>' +
        '<text class="mono-t ' + (lhsVal ? 'ok-t' : 'risk-t') + '" x="197" y="102" text-anchor="middle" font-size="18" font-weight="600">= ' + lhsVal + '</text>' +

        '<rect class="node-box is-key" x="374" y="49" width="72" height="44" rx="22"/>' +
        '<text class="accent-t" x="410" y="77" text-anchor="middle" font-size="22" font-weight="600">≡</text>' +

        '<rect class="node-box ' + (rhsVal ? 'is-ok' : 'is-risk') + '" x="480" y="28" width="286" height="86" rx="8"/>' +
        '<text class="mono-t muted-t" x="623" y="50" text-anchor="middle" font-size="11">LATO DESTRO · ' + rhsLbl + '</text>' +
        '<text class="mono-t" x="623" y="76" text-anchor="middle" font-size="15" font-weight="600">' + rhsCalc + '</text>' +
        '<text class="mono-t ' + (rhsVal ? 'ok-t' : 'risk-t') + '" x="623" y="102" text-anchor="middle" font-size="18" font-weight="600">= ' + rhsVal + '</text>' +

        '<text class="dim-t" x="410" y="136" text-anchor="middle" font-size="11.5">Distribuendo NOT, l\'operatore centrale si inverte: AND ↔ OR.</text>';
    }

    lawGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-law]');
      if (!btn) return;
      law = btn.getAttribute('data-law');
      lawGroup.querySelectorAll('button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
    btnA.addEventListener('click', function () { A = A ? 0 : 1; render(); });
    btnB.addEventListener('click', function () { B = B ? 0 : 1; render(); });
    render();
  }

  /* =========================================================
     Verifica rapida (5 domande)
     ========================================================= */
  function initQuiz() {
    var list = document.getElementById('quiz-list');
    if (!list) return;

    var questions = [
      {
        q: 'Qual è l\'ordine corretto di precedenza degli operatori logici (dal più alto al più basso)?',
        opts: [
          'OR, AND, NOT, parentesi',
          'Parentesi, NOT, AND, OR',
          'Parentesi, OR, AND, NOT'
        ],
        answer: 1,
        why: 'Si valutano prima le parentesi, poi NOT, poi AND e infine OR.'
      },
      {
        q: 'Quante righe possiede la tabella di verità di un\'espressione con 3 variabili logiche distinte?',
        opts: [
          '6 righe (2 × 3)',
          '8 righe (2³)',
          '9 righe (3²)'
        ],
        answer: 1,
        why: 'Ogni variabile ha 2 valori possibili: con n variabili servono 2ⁿ combinazioni (con n = 3 sono 8).'
      },
      {
        q: 'Quale espressione è equivalente a not (x >= 2 and x <= 5) secondo la prima legge di De Morgan?',
        opts: [
          'x < 2 and x > 5',
          'x < 2 or x > 5',
          'x <= 2 or x >= 5'
        ],
        answer: 1,
        why: 'Negando l\'AND si negano i due confronti (>= diventa <, <= diventa >) e AND diventa OR.'
      },
      {
        q: 'Per dimostrare che due espressioni logiche NON sono equivalenti cosa occorre?',
        opts: [
          'Controllare tutte le righe e verificare che siano tutte diverse.',
          'Trovare anche una sola combinazione in cui producono risultati differenti.',
          'Confrontare solo il numero di variabili.'
        ],
        answer: 1,
        why: 'Basta un solo controesempio per smentire l\'equivalenza; serve invece controllare tutte le righe per dimostrarla.'
      },
      {
        q: 'Quanto vale l\'espressione 1 OR 1 nell\'algebra di Boole?',
        opts: [
          '2',
          '0',
          '1 (OR logico inclusivo)'
        ],
        answer: 2,
        why: 'L\'algebra di Boole ammette solo 0 e 1: non bisogna confondere l\'OR logico con la somma aritmetica.'
      }
    ];

    if (window.LezioniCore && typeof window.LezioniCore.renderQuiz === 'function') {
      window.LezioniCore.renderQuiz('quiz-list', questions);
      return;
    }
  }

  function init() {
    initIntervalFigure();
    initGatesFigure();
    initVotiFigure();
    initPrecBoolPlayer();
    initEx1Truth();
    initEx2Truth();
    initDeMorganFigure();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
