/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 03.2 Condizioni annidate, equazione 2° grado e triangoli
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  function fmt(n) {
    if (!isFinite(n)) return '—';
    if (Math.abs(n) < 1e-12) return '0';
    return Number(n.toFixed(4)).toString();
  }

  function setCls(el, cls) {
    el.setAttribute('class', cls);
  }

  /* ================= FIG. 1: VOTO CON if ANNIDATI ================= */
  function initVote() {
    var input = document.getElementById('vt-in');
    var badge = document.getElementById('vt-badge');
    var nOuter = document.getElementById('vt-outer');
    var nInner = document.getElementById('vt-inner');
    var nOk = document.getElementById('vt-ok');
    var nIns = document.getElementById('vt-ins');
    var nBad = document.getElementById('vt-bad');
    var outerSub = document.getElementById('vt-outer-sub');
    var innerSub = document.getElementById('vt-inner-sub');
    var noteEl = document.getElementById('vt-note');
    if (!input || !badge || !nOuter || !nInner || !nOk || !nIns || !nBad || !outerSub || !innerSub || !noteEl) return;

    function render() {
      var raw = input.value.trim();
      var v = raw === '' ? NaN : Number(raw);
      if (!isFinite(v) || Math.floor(v) !== v) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci un intero';
        outerSub.textContent = '—';
        innerSub.textContent = '—';
        setCls(nOuter, 'fl-node is-dim');
        setCls(nInner, 'fl-node is-dim');
        setCls(nOk, 'fl-node is-dim');
        setCls(nIns, 'fl-node is-dim');
        setCls(nBad, 'fl-node is-dim');
        noteEl.textContent = 'Inserisci un voto intero (es. 25, 14, 35 o −2).';
        return;
      }

      var valid = v >= 0 && v <= 30;
      outerSub.textContent = v + (valid ? ' ∈ [0, 30]' : ' ∉ [0, 30]');
      setCls(nOuter, 'fl-node is-lit');

      if (!valid) {
        innerSub.textContent = 'non valutata';
        setCls(nInner, 'fl-node is-dim');
        setCls(nOk, 'fl-node is-dim');
        setCls(nIns, 'fl-node is-dim');
        setCls(nBad, 'fl-node is-win-no');
        badge.className = 'chip risk';
        badge.textContent = 'Voto non valido';
        noteEl.textContent = v > 30
          ? 'Anche se ' + v + ' > 18, la condizione esterna è falsa: il controllo interno viene saltato (Voto non valido).'
          : 'Con voto = ' + v + ' la condizione esterna è falsa: si va subito all’else esterno (Voto non valido).';
      } else if (v >= 18) {
        innerSub.textContent = v + ' >= 18 (vero)';
        setCls(nInner, 'fl-node is-lit');
        setCls(nOk, 'fl-node is-win-ok');
        setCls(nIns, 'fl-node is-dim');
        setCls(nBad, 'fl-node is-dim');
        badge.className = 'chip ok';
        badge.textContent = 'Sufficiente';
        noteEl.textContent = 'Con voto = ' + v + ' la condizione esterna è vera e si valuta il controllo interno (' + v + ' >= 18 → Sufficiente).';
      } else {
        innerSub.textContent = v + ' >= 18 (falso)';
        setCls(nInner, 'fl-node is-lit');
        setCls(nOk, 'fl-node is-dim');
        setCls(nIns, 'fl-node is-win-warn');
        setCls(nBad, 'fl-node is-dim');
        badge.className = 'chip warn';
        badge.textContent = 'Insufficiente';
        noteEl.textContent = 'Con voto = ' + v + ' il dato è valido (∈ [0, 30]) ma il controllo interno è falso → Insufficiente.';
      }
    }

    input.addEventListener('input', render);
    document.querySelectorAll('button[data-vt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-vt');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: EQUAZIONE DI 2° GRADO ================= */
  function initQuadratic() {
    var inA = document.getElementById('eq-a');
    var inB = document.getElementById('eq-b');
    var inC = document.getElementById('eq-c');
    var badge = document.getElementById('eq-badge');
    var svg = document.getElementById('eq-svg');
    var guardCard = document.getElementById('eq-guard-card');
    var guardV = document.getElementById('eq-guard-v');
    var detCard = document.getElementById('eq-det-card');
    var detV = document.getElementById('eq-det-v');
    var resCard = document.getElementById('eq-res-card');
    var resV = document.getElementById('eq-res-v');
    var rootsEl = document.getElementById('eq-roots');
    var noteEl = document.getElementById('eq-note');
    if (!inA || !inB || !inC || !badge || !svg || !guardCard || !guardV || !detCard || !detV || !resCard || !resV || !rootsEl || !noteEl) return;

    function drawPlot(a, b, c, det) {
      var W = 360, H = 215;
      var padL = 28, padR = 16, padT = 18, padB = 22;
      var pw = W - padL - padR;
      var ph = H - padT - padB;

      var xMin, xMax, yMin, yMax;
      if (a === 0) {
        var cx = b !== 0 ? -c / b : 0;
        xMin = cx - 4;
        xMax = cx + 4;
      } else {
        var xv = -b / (2 * a);
        var span = det > 0 ? Math.max(2.5, Math.sqrt(det) / Math.abs(a) * 1.15) : 3.2;
        xMin = xv - span;
        xMax = xv + span;
      }

      var samples = [];
      var sMin = Infinity, sMax = -Infinity;
      for (var i = 0; i <= 80; i++) {
        var x = xMin + (xMax - xMin) * (i / 80);
        var y = a * x * x + b * x + c;
        samples.push([x, y]);
        if (y < sMin) sMin = y;
        if (y > sMax) sMax = y;
      }
      yMin = Math.min(sMin, -1);
      yMax = Math.max(sMax, 1);
      var yPad = Math.max(0.5, (yMax - yMin) * 0.14);
      yMin -= yPad;
      yMax += yPad;

      function sx(x) { return padL + (x - xMin) / (xMax - xMin) * pw; }
      function sy(y) { return padT + (yMax - y) / (yMax - yMin) * ph; }

      var parts = [];
      parts.push('<rect x="' + padL + '" y="' + padT + '" width="' + pw + '" height="' + ph + '" rx="4" fill="var(--surface)" stroke="var(--border)"/>');

      if (0 >= yMin && 0 <= yMax) {
        var y0 = sy(0);
        parts.push('<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y0.toFixed(1) + '" stroke="var(--text-dim)" stroke-width="1"/>');
        parts.push('<text class="dim-t mono-t" x="' + (W - padR - 4) + '" y="' + (y0 - 4).toFixed(1) + '" text-anchor="end" font-size="9">x</text>');
      }
      if (0 >= xMin && 0 <= xMax) {
        var x0 = sx(0);
        parts.push('<line x1="' + x0.toFixed(1) + '" y1="' + padT + '" x2="' + x0.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>');
        parts.push('<text class="dim-t mono-t" x="' + (x0 + 4).toFixed(1) + '" y="' + (padT + 10) + '" font-size="9">y</text>');
      }

      var d = samples.map(function (pt, idx) {
        return (idx === 0 ? 'M' : 'L') + sx(pt[0]).toFixed(1) + ' ' + sy(pt[1]).toFixed(1);
      }).join(' ');
      var stroke = a === 0 ? 'var(--risk)' : (det > 0 ? 'var(--ok)' : (det === 0 ? 'var(--warn)' : 'var(--accent)'));
      parts.push('<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="2.2"/>');

      if (a !== 0) {
        var vx = -b / (2 * a);
        var vy = a * vx * vx + b * vx + c;
        parts.push('<circle cx="' + sx(vx).toFixed(1) + '" cy="' + sy(vy).toFixed(1) + '" r="3.2" fill="var(--text)"/>');

        if (det > 0) {
          var sq = Math.sqrt(det);
          var r1 = (-b - sq) / (2 * a);
          var r2 = (-b + sq) / (2 * a);
          [r1, r2].forEach(function (r) {
            parts.push('<circle cx="' + sx(r).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" fill="var(--ok)" stroke="var(--bg)" stroke-width="1.5"/>');
          });
        } else if (det === 0) {
          var r0 = -b / (2 * a);
          parts.push('<circle cx="' + sx(r0).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" fill="var(--warn)" stroke="var(--bg)" stroke-width="1.5"/>');
        }
      } else if (b !== 0) {
        var rl = -c / b;
        parts.push('<circle cx="' + sx(rl).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4" fill="var(--risk)" stroke="var(--bg)" stroke-width="1.5"/>');
      }

      var label = a === 0
        ? (b === 0 ? 'y = ' + fmt(c) + ' (costante)' : 'y = ' + fmt(b) + 'x + ' + fmt(c) + ' (retta)')
        : 'y = ' + fmt(a) + 'x² + (' + fmt(b) + ')x + (' + fmt(c) + ')';
      parts.push('<text class="mono-t dim-t" x="' + (padL + 6) + '" y="' + (H - 6) + '" font-size="9">' + esc(label) + '</text>');

      svg.innerHTML = parts.join('');
    }

    function render() {
      var a = Number(inA.value);
      var b = Number(inB.value);
      var c = Number(inC.value);
      if (inA.value === '' || inB.value === '' || inC.value === '' || !isFinite(a) || !isFinite(b) || !isFinite(c)) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci 3 numeri';
        guardV.textContent = '—';
        detV.textContent = '—';
        resV.textContent = 'In attesa';
        rootsEl.textContent = 'Inserisci coefficienti reali a, b, c.';
        return;
      }

      var det = b * b - 4 * a * c;
      if (a === 0) {
        guardCard.className = 'out-card is-risk';
        guardV.className = 'out-big risk-t';
        guardV.textContent = 'FALSO (a == 0)';
        detCard.className = 'out-card';
        detV.className = 'out-big dim-t';
        detV.textContent = '(non calcolato)';
        resCard.className = 'out-card is-risk';
        resV.className = 'out-big risk-t';
        resV.textContent = 'Polinomio di grado inferiore al secondo';
        rootsEl.textContent = b !== 0 ? 'Equazione lineare bx + c = 0.' : (c === 0 ? 'Identità 0 = 0.' : 'Equazione costante impossibile.');
        badge.className = 'chip risk';
        badge.textContent = 'Non di 2° grado';
        noteEl.textContent = 'Il controllo esterno a != 0 è falso: eq.c non calcola det e salta direttamente al ramo else.';
      } else {
        guardCard.className = 'out-card is-accent';
        guardV.className = 'out-big accent-t';
        guardV.textContent = 'VERO (' + fmt(a) + ' != 0)';
        detCard.className = 'out-card is-accent';
        detV.className = 'out-big';
        detV.textContent = 'det = ' + det.toFixed(6);

        if (det > 0) {
          var sq = Math.sqrt(det);
          var x1 = (-b - sq) / (2 * a);
          var x2 = (-b + sq) / (2 * a);
          resCard.className = 'out-card is-ok';
          resV.className = 'out-big ok-t';
          resV.textContent = 'Due soluzioni reali distinte';
          rootsEl.textContent = 'Radici (solo grafiche): x₁ = ' + fmt(Math.min(x1, x2)) + ', x₂ = ' + fmt(Math.max(x1, x2));
          badge.className = 'chip ok';
          badge.textContent = 'Δ > 0 · 2 reali distinte';
          noteEl.textContent = 'Δ > 0: la parabola taglia l’asse x in due punti distinti. Il programma C si ferma alla classificazione senza sqrt().';
        } else if (det === 0) {
          var x0 = -b / (2 * a);
          resCard.className = 'out-card is-warn';
          resV.className = 'out-big warn-t';
          resV.textContent = 'Due soluzioni reali coincidenti';
          rootsEl.textContent = 'Radice doppia (solo grafica): x = ' + fmt(x0);
          badge.className = 'chip warn';
          badge.textContent = 'Δ = 0 · reali coincidenti';
          noteEl.textContent = 'Δ == 0: il vertice tocca l’asse x in un solo punto (radice doppia).';
        } else {
          var re = -b / (2 * a);
          var im = Math.sqrt(-det) / Math.abs(2 * a);
          resCard.className = 'out-card is-accent';
          resV.className = 'out-big accent-t';
          resV.textContent = 'Due soluzioni complesse coniugate';
          rootsEl.textContent = 'Radici (solo grafiche): ' + (Math.abs(re) < 1e-12 ? '' : fmt(re) + ' ') + '± ' + fmt(im) + 'i';
          badge.className = 'chip';
          badge.textContent = 'Δ < 0 · complesse coniugate';
          noteEl.textContent = 'Δ < 0: la parabola non interseca mai l’asse delle x; esistono due soluzioni complesse coniugate.';
        }
      }
      drawPlot(a, b, c, det);
    }

    [inA, inB, inC].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-eq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-eq').split(',');
        inA.value = parts[0];
        inB.value = parts[1];
        inC.value = parts[2];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 3: LEGGI DI DE MORGAN ================= */
  function initDeMorgan() {
    var inA = document.getElementById('dm-a');
    var inB = document.getElementById('dm-b');
    var inC = document.getElementById('dm-c');
    var c1 = document.getElementById('dm-c1'), v1 = document.getElementById('dm-v1'), d1 = document.getElementById('dm-d1');
    var c2 = document.getElementById('dm-c2'), v2 = document.getElementById('dm-v2'), d2 = document.getElementById('dm-d2');
    var c3 = document.getElementById('dm-c3'), v3 = document.getElementById('dm-v3'), d3 = document.getElementById('dm-d3');
    var noteEl = document.getElementById('dm-note');
    if (!inA || !inB || !inC || !c1 || !c2 || !c3 || !noteEl) return;

    function render() {
      var a = Number(inA.value), b = Number(inB.value), c = Number(inC.value);
      if (inA.value === '' || inB.value === '' || inC.value === '' || !isFinite(a) || !isFinite(b) || !isFinite(c)) {
        noteEl.textContent = 'Inserisci tre valori numerici reali finiti.';
        return;
      }
      var leA = a <= 0 ? 1 : 0, leB = b <= 0 ? 1 : 0, leC = c <= 0 ? 1 : 0;
      var gtA = a > 0 ? 1 : 0, gtB = b > 0 ? 1 : 0, gtC = c > 0 ? 1 : 0;
      var anyLe = (leA || leB || leC) ? 1 : 0;
      var r1 = anyLe ? 0 : 1;
      var r2 = (!leA && !leB && !leC) ? 1 : 0;
      var r3 = (gtA && gtB && gtC) ? 1 : 0;

      function apply(card, valEl, detEl, res, txt) {
        card.className = res ? 'out-card is-ok' : 'out-card is-risk';
        valEl.className = res ? 'out-big ok-t' : 'out-big risk-t';
        valEl.textContent = res ? 'VERO (1)' : 'FALSO (0)';
        detEl.textContent = txt;
      }

      apply(c1, v1, d1, r1, '!(' + leA + ' || ' + leB + ' || ' + leC + ') = !' + anyLe);
      apply(c2, v2, d2, r2, '!' + leA + ' && !' + leB + ' && !' + leC + ' = ' + (leA ? 0 : 1) + ' && ' + (leB ? 0 : 1) + ' && ' + (leC ? 0 : 1));
      apply(c3, v3, d3, r3, gtA + ' && ' + gtB + ' && ' + gtC);

      noteEl.textContent = r1
        ? 'Nessun lato è ≤ 0: tutte e tre le forme equivalenti restituiscono VERO (1).'
        : 'Almeno un lato è ≤ 0: la negazione esterna ribalta il risultato a FALSO (0) in tutte e tre le forme equivalenti.';
    }

    [inA, inB, inC].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-dm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-dm').split(',');
        inA.value = parts[0];
        inB.value = parts[1];
        inC.value = parts[2];
        render();
      });
    });
    render();
  }

  /* ================= FIG. 4: LABORATORIO TRIANGOLI ================= */
  function initTriangle() {
    var inA = document.getElementById('tr-a');
    var inB = document.getElementById('tr-b');
    var inC = document.getElementById('tr-c');
    var badge = document.getElementById('tr-badge');
    var svg = document.getElementById('tr-svg');
    var posCard = document.getElementById('tr-pos-card');
    var posV = document.getElementById('tr-pos-v');
    var i1 = document.getElementById('tr-i1'), i1t = document.getElementById('tr-i1-t'), i1b = document.getElementById('tr-i1-b');
    var i2 = document.getElementById('tr-i2'), i2t = document.getElementById('tr-i2-t'), i2b = document.getElementById('tr-i2-b');
    var i3 = document.getElementById('tr-i3'), i3t = document.getElementById('tr-i3-t'), i3b = document.getElementById('tr-i3-b');
    var clsCard = document.getElementById('tr-cls-card');
    var clsV = document.getElementById('tr-cls-v');
    var noteEl = document.getElementById('tr-note');
    if (!inA || !inB || !inC || !badge || !svg || !posCard || !posV || !clsCard || !clsV || !noteEl) return;

    function drawNonPos(a, b, c) {
      var bad = [];
      if (a <= 0) bad.push('a = ' + fmt(a));
      if (b <= 0) bad.push('b = ' + fmt(b));
      if (c <= 0) bad.push('c = ' + fmt(c));
      svg.innerHTML =
        '<rect x="20" y="20" width="320" height="175" rx="6" fill="var(--risk-dim)" stroke="var(--risk)" stroke-dasharray="5 4"/>' +
        '<text class="mono-t risk-t" x="180" y="96" text-anchor="middle" font-size="13" font-weight="700">Lati non positivi</text>' +
        '<text class="mono-t dim-t" x="180" y="120" text-anchor="middle" font-size="11">' + esc(bad.join(', ')) + '</text>';
    }

    function drawInvalidOrDeg(a, b, c, isDeg) {
      var arr = [
        { name: 'a', v: a },
        { name: 'b', v: b },
        { name: 'c', v: c }
      ].sort(function (x, y) { return x.v - y.v; });
      var s0 = arr[0], s1 = arr[1], s2 = arr[2];
      var baseLen = 260;
      var xL = 50, xR = xL + baseLen;
      var yBase = isDeg ? 120 : 148;
      var scale = baseLen / s2.v;
      var l0 = s0.v * scale;
      var l1 = s1.v * scale;

      if (isDeg) {
        var xm = xL + l0;
        svg.innerHTML =
          '<line x1="' + xL + '" y1="' + (yBase + 10) + '" x2="' + xR + '" y2="' + (yBase + 10) + '" stroke="var(--text-dim)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="' + xL + '" y1="' + (yBase - 6) + '" x2="' + xm.toFixed(1) + '" y2="' + (yBase - 6) + '" stroke="var(--warn)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="' + xm.toFixed(1) + '" y1="' + (yBase - 6) + '" x2="' + xR + '" y2="' + (yBase - 6) + '" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="' + xL + '" cy="' + (yBase - 6) + '" r="3.5" fill="var(--text)"/>' +
          '<circle cx="' + xm.toFixed(1) + '" cy="' + (yBase - 6) + '" r="3.5" fill="var(--text)"/>' +
          '<circle cx="' + xR + '" cy="' + (yBase - 6) + '" r="3.5" fill="var(--text)"/>' +
          '<text class="mono-t dim-t" x="180" y="' + (yBase + 32) + '" text-anchor="middle" font-size="10.5">' + esc(s2.name + ' = ' + fmt(s2.v)) + ' (base)</text>' +
          '<text class="mono-t warn-t" x="' + ((xL + xm) / 2).toFixed(1) + '" y="' + (yBase - 18) + '" text-anchor="middle" font-size="10">' + esc(s0.name + ' = ' + fmt(s0.v)) + '</text>' +
          '<text class="mono-t accent-t" x="' + ((xm + xR) / 2).toFixed(1) + '" y="' + (yBase - 18) + '" text-anchor="middle" font-size="10">' + esc(s1.name + ' = ' + fmt(s1.v)) + '</text>' +
          '<text class="mono-t warn-t" x="180" y="48" text-anchor="middle" font-size="11.5" font-weight="700">Triangolo degenere: ' + esc(fmt(s0.v) + ' + ' + fmt(s1.v) + ' = ' + fmt(s2.v)) + '</text>' +
          '<text class="dim-t" x="180" y="66" text-anchor="middle" font-size="10">Area nulla — per questo si usa &lt; stretto</text>';
      } else {
        var ang = 0.36;
        var p0x = xL + l0 * Math.cos(ang), p0y = yBase - l0 * Math.sin(ang);
        var p1x = xR - l1 * Math.cos(ang), p1y = yBase - l1 * Math.sin(ang);
        svg.innerHTML =
          '<line x1="' + xL + '" y1="' + yBase + '" x2="' + xR + '" y2="' + yBase + '" stroke="var(--text-dim)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="' + xL + '" y1="' + yBase + '" x2="' + p0x.toFixed(1) + '" y2="' + p0y.toFixed(1) + '" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>' +
          '<line x1="' + xR + '" y1="' + yBase + '" x2="' + p1x.toFixed(1) + '" y2="' + p1y.toFixed(1) + '" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>' +
          '<line x1="' + p0x.toFixed(1) + '" y1="' + p0y.toFixed(1) + '" x2="' + p1x.toFixed(1) + '" y2="' + p1y.toFixed(1) + '" stroke="var(--risk)" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<circle cx="' + p0x.toFixed(1) + '" cy="' + p0y.toFixed(1) + '" r="3.5" fill="var(--risk)"/>' +
          '<circle cx="' + p1x.toFixed(1) + '" cy="' + p1y.toFixed(1) + '" r="3.5" fill="var(--risk)"/>' +
          '<text class="mono-t dim-t" x="180" y="' + (yBase + 22) + '" text-anchor="middle" font-size="10.5">' + esc(s2.name + ' = ' + fmt(s2.v)) + ' (troppo lungo!)</text>' +
          '<text class="mono-t risk-t" x="180" y="52" text-anchor="middle" font-size="11.5" font-weight="700">Impossibile chiudere la figura</text>' +
          '<text class="dim-t mono-t" x="180" y="72" text-anchor="middle" font-size="10">' + esc(fmt(s0.v) + ' + ' + fmt(s1.v) + ' = ' + fmt(s0.v + s1.v) + ' < ' + fmt(s2.v)) + '</text>';
      }
    }

    function drawValid(a, b, c, kind) {
      // Base AB = c, AC = b, BC = a
      var xC = (b * b + c * c - a * a) / (2 * c);
      var yC = Math.sqrt(Math.max(0, b * b - xC * xC));
      var minX = Math.min(0, c, xC), maxX = Math.max(0, c, xC);
      var bw = Math.max(1e-6, maxX - minX);
      var bh = Math.max(1e-6, yC);
      var sc = Math.min(256 / bw, 134 / bh);
      var cx = (minX + maxX) / 2;
      var cy = yC / 2;
      function sx(x) { return 180 + (x - cx) * sc; }
      function sy(y) { return 112 - (y - cy) * sc; }

      var ax = sx(0), ay = sy(0);
      var bx = sx(c), by = sy(0);
      var tx = sx(xC), ty = sy(yC);
      var fill = kind === 'eq' ? 'var(--ok-dim)' : (kind === 'iso' ? 'var(--accent-dim)' : 'var(--surface-2)');
      var stroke = kind === 'eq' ? 'var(--ok)' : (kind === 'iso' ? 'var(--accent)' : 'var(--text)');

      svg.innerHTML =
        '<polygon points="' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + ' ' + tx.toFixed(1) + ',' + ty.toFixed(1) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="3.2" fill="' + stroke + '"/>' +
        '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="3.2" fill="' + stroke + '"/>' +
        '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="3.2" fill="' + stroke + '"/>' +
        '<text class="mono-t halo" x="' + ((ax + bx) / 2).toFixed(1) + '" y="' + (ay + 18).toFixed(1) + '" text-anchor="middle" font-size="10.5">c = ' + esc(fmt(c)) + '</text>' +
        '<text class="mono-t halo" x="' + ((ax + tx) / 2 - 14).toFixed(1) + '" y="' + ((ay + ty) / 2 - 4).toFixed(1) + '" text-anchor="end" font-size="10.5">b = ' + esc(fmt(b)) + '</text>' +
        '<text class="mono-t halo" x="' + ((bx + tx) / 2 + 14).toFixed(1) + '" y="' + ((by + ty) / 2 - 4).toFixed(1) + '" text-anchor="start" font-size="10.5">a = ' + esc(fmt(a)) + '</text>';
    }

    function setIneq(row, txt, chip, label, ok, dim) {
      txt.textContent = label;
      if (dim) {
        row.className = 'ineq-item';
        chip.className = 'chip';
        chip.textContent = 'non val.';
      } else {
        row.className = ok ? 'ineq-item is-ok' : 'ineq-item is-no';
        chip.className = ok ? 'chip ok' : 'chip risk';
        chip.textContent = ok ? 'OK' : 'FALSO';
      }
    }

    function render() {
      var a = Number(inA.value), b = Number(inB.value), c = Number(inC.value);
      if (inA.value === '' || inB.value === '' || inC.value === '' || !isFinite(a) || !isFinite(b) || !isFinite(c)) {
        badge.className = 'chip warn';
        badge.textContent = 'Inserisci 3 numeri';
        return;
      }

      var pos = !(a <= 0 || b <= 0 || c <= 0);
      if (!pos) {
        posCard.className = 'out-card is-risk';
        posV.className = 'out-big risk-t';
        posV.textContent = 'FALSO (almeno un lato ≤ 0)';
        setIneq(i1, i1t, i1b, 'a < b + c', false, true);
        setIneq(i2, i2t, i2b, 'b < a + c', false, true);
        setIneq(i3, i3t, i3b, 'c < a + b', false, true);
        clsCard.className = 'out-card is-risk';
        clsV.className = 'out-big risk-t';
        clsV.textContent = 'Errore: i lati devono essere positivi';
        badge.className = 'chip risk';
        badge.textContent = 'Lati non positivi';
        noteEl.textContent = 'Stop al livello 1: triangolo.c stampa l’errore sui lati positivi e non esegue nessun controllo interno.';
        drawNonPos(a, b, c);
        return;
      }

      posCard.className = 'out-card is-ok';
      posV.className = 'out-big ok-t';
      posV.textContent = 'VERO (tutti > 0)';

      var q1 = a < b + c, q2 = b < a + c, q3 = c < a + b;
      setIneq(i1, i1t, i1b, fmt(a) + ' < ' + fmt(b) + ' + ' + fmt(c) + ' (' + fmt(b + c) + ')', q1, false);
      setIneq(i2, i2t, i2b, fmt(b) + ' < ' + fmt(a) + ' + ' + fmt(c) + ' (' + fmt(a + c) + ')', q2, false);
      setIneq(i3, i3t, i3b, fmt(c) + ' < ' + fmt(a) + ' + ' + fmt(b) + ' (' + fmt(a + b) + ')', q3, false);

      if (!(q1 && q2 && q3)) {
        var isDeg = (a === b + c) || (b === a + c) || (c === a + b);
        clsCard.className = isDeg ? 'out-card is-warn' : 'out-card is-risk';
        clsV.className = isDeg ? 'out-big warn-t' : 'out-big risk-t';
        clsV.textContent = 'Errore: disuguaglianza triangolare';
        badge.className = isDeg ? 'chip warn' : 'chip risk';
        badge.textContent = isDeg ? 'Degenere (non valido)' : 'Triangolo non valido';
        noteEl.textContent = isDeg
          ? 'Caso limite degenere: un lato è uguale alla somma degli altri due, quindi il confronto stretto < fallisce (non è un triangolo valido).'
          : 'Stop al livello 2: anche se due lati fossero uguali (es. 1, 1, 5), il programma rifiuta la terna prima della classificazione.';
        drawInvalidOrDeg(a, b, c, isDeg);
        return;
      }

      if (a === b && b === c) {
        clsCard.className = 'out-card is-ok';
        clsV.className = 'out-big ok-t';
        clsV.textContent = 'Triangolo equilatero';
        badge.className = 'chip ok';
        badge.textContent = 'Equilatero';
        noteEl.textContent = 'Livello 3: a == b && b == c è vero → primo ramo eseguito (equilatero). L’isoscele non viene valutato.';
        drawValid(a, b, c, 'eq');
      } else if (a === b || b === c || a === c) {
        clsCard.className = 'out-card is-accent';
        clsV.className = 'out-big accent-t';
        clsV.textContent = 'Triangolo isoscele';
        badge.className = 'chip';
        badge.textContent = 'Isoscele';
        noteEl.textContent = 'Livello 3: non è equilatero, ma almeno una coppia di lati coincide → secondo ramo (isoscele).';
        drawValid(a, b, c, 'iso');
      } else {
        clsCard.className = 'out-card is-ok';
        clsV.className = 'out-big ok-t';
        clsV.textContent = 'Triangolo scaleno';
        badge.className = 'chip ok';
        badge.textContent = 'Scaleno';
        noteEl.textContent = 'Livello 3: tutti i lati sono diversi tra loro → ramo else (scaleno).';
        drawValid(a, b, c, 'sca');
      }
    }

    [inA, inB, inC].forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('button[data-tr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-tr').split(',');
        inA.value = parts[0];
        inB.value = parts[1];
        inC.value = parts[2];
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
        q: 'In assenza di parentesi graffe, a quale if si associa un else in presenza di condizioni annidate?',
        opts: [
          'Sempre al primo if più esterno.',
          'All’if più vicino che non ha ancora un proprio else.',
          'All’if con la stessa indentazione visiva.'
        ],
        answer: 1,
        why: 'In C l’indentazione non ha significato sintattico: conviene usare sempre le parentesi graffe.'
      },
      {
        q: 'Perché in eq.c bisogna controllare a != 0 prima di calcolare il discriminante?',
        opts: [
          'Per evitare una divisione per zero durante il calcolo di b * b - 4 * a * c.',
          'Perché se a = 0 l’equazione non è di secondo grado (diventa lineare o costante).',
          'Perché scanf non accetta 0 come primo numero.'
        ],
        answer: 1,
        why: 'Se a = 0 il termine ax² scompare e la classificazione delle radici quadratiche non si applica.'
      },
      {
        q: 'Come si calcola il quadrato di b in C?',
        opts: ['b^2', 'b * b', 'b ** 2'],
        answer: 1,
        why: 'In C l’operatore ^ è lo XOR bit a bit e ** non esiste; si usa b * b.'
      },
      {
        q: 'Per l’equazione 1x² + 0x + 1 = 0, quanto vale il discriminante e che soluzioni ha?',
        opts: [
          'det = 4 → due soluzioni reali distinte.',
          'det = 0 → due soluzioni reali coincidenti.',
          'det = -4 → due soluzioni complesse coniugate.'
        ],
        answer: 2,
        why: '0² − 4·1·1 = −4 < 0: non esistono radici reali (le radici sono i e −i).'
      },
      {
        q: 'Quale espressione è equivalente per le leggi di De Morgan a !(a <= 0 || b <= 0 || c <= 0) su reali finiti?',
        opts: [
          'a > 0 || b > 0 || c > 0',
          'a > 0 && b > 0 && c > 0',
          'a >= 0 && b >= 0 && c >= 0'
        ],
        answer: 1,
        why: 'De Morgan distribuisce ! scambiando || con && e trasformando ciascun <= 0 in > 0.'
      },
      {
        q: 'Cosa deve stampare triangolo.c per i lati 1, 2, 3?',
        opts: [
          'Triangolo scaleno.',
          'Errore: disuguaglianza triangolare (configurazione degenere).',
          'Errore: i lati devono essere positivi.'
        ],
        answer: 1,
        why: '3 non è strettamente minore di 1 + 2 = 3: i segmenti sono allineati e non formano un triangolo.'
      },
      {
        q: 'Perché occorre testare il caso equilatero prima dell’isoscele?',
        opts: [
          'Perché un triangolo equilatero soddisfa anche la condizione (a == b || b == c || a == c).',
          'Perché l’isoscele richiede tre controlli e l’equilatero due.',
          'L’ordine è indifferente.'
        ],
        answer: 0,
        why: 'Nella classificazione esclusiva richiesta dall’esercizio, un equilatero verrebbe erroneamente intercettato come isoscele.'
      },
      {
        q: 'Quale errore contiene la condizione if (a == b == c)?',
        opts: [
          'Nessuno: verifica che i tre lati siano uguali.',
          'Valuta prima (a == b) ottenendo 0 o 1 e poi confronta tale booleano con c.',
          'Funziona solo per variabili double.'
        ],
        answer: 1,
        why: 'Ad esempio con 4, 4, 1 darebbe (1 == 1) → vero! La forma corretta è a == b && b == c.'
      }
    ]);
  }

  function init() {
    initVote();
    initQuadratic();
    initDeMorgan();
    initTriangle();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
