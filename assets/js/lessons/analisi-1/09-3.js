/* Unità 09.3 — Limiti con sviluppi di Taylor, o-piccolo e forme indeterminate */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Propagazione dell'ordine (Es. 2, Es. 3, Es. 4)
     ------------------------------------------------------------- */
  function initTayHero() {
    var chips = document.getElementById('tay-chips');
    var svgEl = document.getElementById('tay-svg');
    var verdictEl = document.getElementById('tay-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function box(x, y, w, h, title, body, sub, accentColor) {
      var stroke = accentColor || 'var(--border-bright)';
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="var(--surface)" stroke="' + stroke + '" stroke-width="1.5"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:' + (accentColor || 'var(--text-dim)') + '">' + title + '</text>' +
        '<line x1="' + (x + 12) + '" y1="' + (y + 30) + '" x2="' + (x + w - 12) + '" y2="' + (y + 30) + '" stroke="var(--border)" stroke-width="1"/>' +
        '<text class="mono-t" x="' + (x + w / 2) + '" y="' + (y + 54) + '" text-anchor="middle" font-size="11.2" font-weight="700">' + body + '</text>' +
        '<text class="mono-t muted-t" x="' + (x + w / 2) + '" y="' + (y + h - 13) + '" text-anchor="middle" font-size="9.5">' + sub + '</text>'
      );
    }
    function arrow(x1, y1, x2, y2) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
    }

    function draw(k) {
      var g = '', note = '';
      if (k === 'es2') {
        g += box(20, 42, 185, 92, 'DENOMINATORE x²', 'log(1+x) − log(1+sin x)', 'forma 0/0 per x → 0⁺', 'var(--border-bright)');
        g += arrow(205, 88, 238, 88);
        g += box(242, 42, 196, 92, 'SIN E LOG(1+t)', 't = x − x³/6 + o(x³)', 'log: t − t²/2 + t³/3', 'var(--accent)');
        g += arrow(438, 88, 471, 88);
        g += box(475, 42, 196, 92, 'CANCELLAZIONE', 'x e −x²/2 si elidono', '3° ord.: (−1/6+1/3)x³ = +x³/6', 'var(--risk)');
        g += arrow(671, 88, 704, 88);
        g += box(708, 42, 152, 92, 'LIMITE / x²', 'x/6 + o(x) → 0', 'bastava o(x²)!', 'var(--ok)');
        g += '<text class="mono-t muted-t" x="440" y="166" text-anchor="middle" font-size="10">Nota PDF: non omettere t³/3 → log(1+sin x) = x − x²/2 + x³/6 + o(x³) (non −x³/6).</text>';
        note = '<span>$L_2 = \\lim_{x\\to 0^+}\\frac{x^3/6+o(x^3)}{x^2} = 0$.</span><span class="chip ok">ord. 2 sufficiente</span>';
      } else if (k === 'es3') {
        g += box(20, 42, 182, 92, 'DENOMINATORE x⁵', 'arctan(x³) − (arctan x)³', 'forma 0/0 per x → 0⁺', 'var(--border-bright)');
        g += arrow(202, 88, 235, 88);
        g += box(239, 42, 198, 92, 'COMPOSTA t = x³', 'x³ − x⁹/3 + o(x⁹)', 'x⁹ = o(x⁵) → x³ + o(x⁵)', 'var(--accent)');
        g += arrow(437, 88, 470, 88);
        g += box(474, 42, 200, 92, 'CUBO (raccogli x)', 'x³(1 − x²/3 + o(x²))³', '= x³ − x⁵ + o(x⁵)', 'var(--risk)');
        g += arrow(674, 88, 707, 88);
        g += box(711, 42, 149, 92, 'LIMITE / x⁵', 'x⁵ + o(x⁵) / x⁵ → 1', 'x³ si cancella', 'var(--ok)');
        g += '<text class="mono-t muted-t" x="440" y="166" text-anchor="middle" font-size="10">Sviluppare arctan(x³) solo fino a o(x³) non basterebbe dopo la cancellazione dei termini x³.</text>';
        note = '<span>$L_3 = \\lim_{x\\to 0^+}\\frac{x^5+o(x^5)}{x^5} = 1$.</span><span class="chip accent">target x⁵</span>';
      } else {
        g += box(20, 42, 182, 92, 'FORMA 1^∞ INTERNA', '(1+x+x²)^(1/x) − e', 'diviso per x (x → 0⁺)', 'var(--border-bright)');
        g += arrow(202, 88, 235, 88);
        g += box(239, 42, 198, 92, 'LOG(1+x+x²) (2°)', 'x + x²/2 + o(x²)', 'dividi / x → 1 + x/2 + o(x)', 'var(--accent)');
        g += arrow(437, 88, 470, 88);
        g += box(474, 42, 200, 92, 'ISOLA LA COSTANTE e', 'e · e^(x/2 + o(x))', '= e + (e/2)x + o(x)', 'var(--risk)');
        g += arrow(674, 88, 707, 88);
        g += box(711, 42, 149, 92, 'LIMITE / x', '(e/2)x + o(x) → e/2', 'e − e si elide', 'var(--ok)');
        g += '<text class="mono-t muted-t" x="440" y="166" text-anchor="middle" font-size="10">Sapere solo che la potenza tende a e non risolve la sottrazione: serve il termine lineare (e/2)x.</text>';
        note = '<span>$L_4 = \\lim_{x\\to 0^+}\\frac{(e/2)x+o(x)}{x} = \\frac{e}{2}$.</span><span class="chip ok">doppia composizione</span>';
      }
      svgEl.innerHTML = g;
      verdictEl.innerHTML = note;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-t'));
    });
    draw('es2');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Flowchart scelta dell'ordine (sostituisce Mermaid)
     ------------------------------------------------------------- */
  function initFlowSvg() {
    var svgEl = document.getElementById('flow-svg');
    if (!svgEl) return;
    var steps = [
      { x: 18, w: 132, t: '1. Dominio & F.I.', s: 'Controlla 0/0, 1^∞', c: 'var(--border-bright)' },
      { x: 168, w: 132, t: '2. Denominatore', s: 'Osserva xᵐ ed elisioni', c: 'var(--accent)' },
      { x: 318, w: 132, t: '3. Sviluppi', s: 'Maclaurin base', c: 'var(--accent)' },
      { x: 468, w: 132, t: '4. Composizioni', s: 'Aggiorna o(tᵏ)', c: 'var(--accent)' },
      { x: 618, w: 120, t: '5. Basta?', s: 'Termine ≠ ignoto?', c: 'var(--risk)' },
      { x: 756, w: 106, t: '6. Calcola', s: 'Dividi per xᵐ', c: 'var(--ok)' }
    ];
    var s = '';
    steps.forEach(function (st, i) {
      s += '<rect x="' + st.x + '" y="22" width="' + st.w + '" height="62" rx="8" fill="var(--surface)" stroke="' + st.c + '" stroke-width="1.5"/>';
      s += '<text class="mono-t" x="' + (st.x + st.w / 2) + '" y="48" text-anchor="middle" font-size="9.8" font-weight="700" style="fill:' + (st.c === 'var(--border-bright)' ? 'var(--text)' : st.c) + '">' + st.t + '</text>';
      s += '<text class="mono-t muted-t" x="' + (st.x + st.w / 2) + '" y="68" text-anchor="middle" font-size="8.9">' + st.s + '</text>';
      if (i < steps.length - 1) {
        var x2 = steps[i + 1].x - 3;
        s += '<line x1="' + (st.x + st.w) + '" y1="53" x2="' + x2 + '" y2="53" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#ah-accent)"/>';
        if (i === 4) {
          s += '<text class="mono-t" x="' + ((st.x + st.w + x2) / 2) + '" y="44" text-anchor="middle" font-size="8.5" font-weight="700" style="fill:var(--ok)">Sì</text>';
        }
      }
    });
    // Loop back arrow "No → aumenta ordine"
    s += '<path d="M 678 84 L 678 106 L 384 106 L 384 87" fill="none" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#ah-risk)"/>';
    s += '<text class="mono-t" x="531" y="122" text-anchor="middle" font-size="9.2" font-weight="700" style="fill:var(--risk)">No → aumenta l’ordine dello sviluppo</text>';
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Spettro degli ordini in Es. 3
     ------------------------------------------------------------- */
  function initOrderSvg() {
    var svgEl = document.getElementById('order-svg');
    if (!svgEl) return;
    var degs = [
      { lbl: 'x¹', a: '0', b: '0', d: '0', col: 'var(--border-bright)', note: 'assente' },
      { lbl: 'x³', a: '+x³', b: '+x³', d: '0 (eliso)', col: 'var(--risk)', note: 'cancellato' },
      { lbl: 'x⁵', a: '0', b: '−x⁵', d: '+x⁵ ★', col: 'var(--ok)', note: 'sopravvive' },
      { lbl: 'x⁷', a: '0', b: 'O(x⁷)', d: 'o(x⁵)', col: 'var(--border-bright)', note: 'trascurabile' },
      { lbl: 'x⁹', a: '−x⁹/3', b: 'O(x⁹)', d: 'o(x⁵)', col: 'var(--border-bright)', note: 'trascurabile' }
    ];
    var s = '';
    // Row labels
    s += '<text class="mono-t muted-t" x="18" y="34" font-size="9.8" font-weight="700">GRADO</text>';
    s += '<text class="mono-t muted-t" x="18" y="61" font-size="9.8">arctan(x³)</text>';
    s += '<text class="mono-t muted-t" x="18" y="88" font-size="9.8">(arctan x)³</text>';
    s += '<text class="mono-t" x="18" y="116" font-size="9.8" font-weight="700" style="fill:var(--accent)">Differenza</text>';

    var x0 = 132, w = 136, gap = 12;
    degs.forEach(function (dg, i) {
      var x = x0 + i * (w + gap);
      var fillOp = dg.col === 'var(--ok)' ? '0.14' : (dg.col === 'var(--risk)' ? '0.11' : '0.0');
      s += '<rect x="' + x + '" y="14" width="' + w + '" height="114" rx="8" fill="' + (fillOp !== '0.0' ? dg.col : 'var(--surface)') + '" fill-opacity="' + (fillOp !== '0.0' ? fillOp : '1') + '" stroke="' + dg.col + '" stroke-width="' + (dg.col === 'var(--border-bright)' ? '1.1' : '1.6') + '"/>';
      s += '<text class="mono-t" x="' + (x + w / 2) + '" y="34" text-anchor="middle" font-size="11" font-weight="700">' + dg.lbl + '</text>';
      s += '<line x1="' + (x + 10) + '" y1="42" x2="' + (x + w - 10) + '" y2="42" stroke="var(--border)" stroke-width="1"/>';
      s += '<text class="mono-t" x="' + (x + w / 2) + '" y="61" text-anchor="middle" font-size="10.2">' + dg.a + '</text>';
      s += '<text class="mono-t" x="' + (x + w / 2) + '" y="88" text-anchor="middle" font-size="10.2">' + dg.b + '</text>';
      s += '<text class="mono-t" x="' + (x + w / 2) + '" y="116" text-anchor="middle" font-size="10.4" font-weight="700" style="fill:' + (dg.col === 'var(--border-bright)' ? 'var(--text-dim)' : dg.col) + '">' + dg.d + '</text>';
    });
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Verifica numerica dei 3 quozienti per x → 0⁺
     ------------------------------------------------------------- */
  function initPlotSvg() {
    var svgEl = document.getElementById('plot-svg');
    if (!svgEl) return;

    var xMin = 0, xMax = 0.8, yMin = -0.1, yMax = 1.65;
    var padL = 52, padR = 104, padT = 32, padB = 34;
    var W = 880 - padL - padR, H = 198 - padT - padB;
    function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
    function sy(y) { return padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * H; }

    var e = Math.E;
    function q2(x) { return (Math.log(1 + x) - Math.log(1 + Math.sin(x))) / (x * x); }
    function q3(x) { var a = Math.atan(x); return (Math.atan(x * x * x) - a * a * a) / Math.pow(x, 5); }
    function q4(x) { return (Math.pow(1 + x + x * x, 1 / x) - e) / x; }

    var s = '';
    // Grid & axes
    [0, 0.5, 1, e / 2].forEach(function (yv) {
      s += '<line x1="' + padL + '" y1="' + sy(yv).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(yv).toFixed(1) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="' + (yv === 0 ? '' : '4 3') + '"/>';
    });
    s += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';

    // Legend row above plot
    s += '<line x1="60" y1="15" x2="86" y2="15" stroke="var(--ok)" stroke-width="2.4"/>';
    s += '<text class="mono-t" x="92" y="19" font-size="10">q₄(x) → e/2 ≈ 1.359</text>';
    s += '<line x1="255" y1="15" x2="281" y2="15" stroke="var(--accent)" stroke-width="2.4"/>';
    s += '<text class="mono-t" x="287" y="19" font-size="10">q₃(x) → 1</text>';
    s += '<line x1="400" y1="15" x2="426" y2="15" stroke="var(--risk)" stroke-width="2.4"/>';
    s += '<text class="mono-t" x="432" y="19" font-size="10">q₂(x) → 0  (≈ x/6)</text>';

    function plot(fn, xStart, xEnd, n, color) {
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var x = xStart + ((xEnd - xStart) * i) / n;
        pts.push(sx(x).toFixed(1) + ',' + sy(fn(x)).toFixed(1));
      }
      return '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linejoin="round"/>';
    }

    s += plot(q4, 0.012, xMax, 140, 'var(--ok)');
    s += plot(q3, 0.08, xMax, 140, 'var(--accent)');
    s += plot(q2, 0.012, xMax, 140, 'var(--risk)');

    // Limit points on y-axis (hollow = x=0 excluded)
    [
      { y: e / 2, c: 'var(--ok)', lbl: 'e/2' },
      { y: 1, c: 'var(--accent)', lbl: '1' },
      { y: 0, c: 'var(--risk)', lbl: '0' }
    ].forEach(function (o) {
      s += '<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(o.y).toFixed(1) + '" r="4.2" fill="var(--surface)" stroke="' + o.c + '" stroke-width="2.1"/>';
      s += '<text class="mono-t" x="' + (padL - 9) + '" y="' + (sy(o.y) + 4).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" style="fill:' + o.c + '">' + o.lbl + '</text>';
    });

    // Right-end tags
    s += '<text class="mono-t" x="' + (padL + W + 8) + '" y="' + (sy(q4(xMax)) + 4).toFixed(1) + '" font-size="9.6" font-weight="700" style="fill:var(--ok)">Es. 4</text>';
    s += '<text class="mono-t" x="' + (padL + W + 8) + '" y="' + (sy(q3(xMax)) + 4).toFixed(1) + '" font-size="9.6" font-weight="700" style="fill:var(--accent)">Es. 3</text>';
    s += '<text class="mono-t" x="' + (padL + W + 8) + '" y="' + (sy(q2(xMax)) + 4).toFixed(1) + '" font-size="9.6" font-weight="700" style="fill:var(--risk)">Es. 2</text>';

    // X ticks
    [0, 0.2, 0.4, 0.6, 0.8].forEach(function (t) {
      s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 20) + '" text-anchor="middle" font-size="9.4">' + t.toFixed(1) + '</text>';
    });

    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;

    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il significato corretto della scrittura r(x) = o(xⁿ) per x → 0?',
        opts: [
          'r(x) è sempre uguale a 0 per x vicino a 0.',
          'lim (x → 0) di r(x) / xⁿ = 0.',
          'lim (x → 0) di r(x) / xⁿ = 1.',
          'r(x) è necessariamente anche o(x^(n+1)).'
        ],
        answer: 1,
        why: 'o(xⁿ) indica un resto trascurabile rispetto a xⁿ: il rapporto r(x)/xⁿ tende a 0, ma non è detto che r(x) = o(x^(n+1)).'
      },
      {
        q: 'Quanto vale o(x²) / x per x → 0 (con x ≠ 0)?',
        opts: ['o(x²)', 'o(x)', 'o(1)', 'o(x³)'],
        answer: 1,
        why: 'Regola algebrica: o(xⁿ)/xᵐ = o(x^(n−m)), quindi o(x²)/x¹ = o(x).'
      },
      {
        q: 'Qual è lo sviluppo corretto al terzo ordine di log(1 + sin x) per x → 0?',
        opts: [
          'x − x²/2 − x³/6 + o(x³)',
          'x − x²/2 + x³/6 + o(x³)',
          'x − x²/2 + x³/3 + o(x³)',
          'x − x³/6 + o(x³)'
        ],
        answer: 1,
        why: 'Bisogna includere il termine +t³/3 di log(1+t): (−1/6 + 1/3)x³ = +x³/6.'
      },
      {
        q: 'In lim (x → 0⁺) [arctan(x³) − (arctan x)³] / x⁵, quali sono i due sviluppi utili?',
        opts: [
          'Entrambi valgono x³ − x⁵ + o(x⁵).',
          'arctan(x³) = x³ + o(x⁵) e (arctan x)³ = x³ − x⁵ + o(x⁵), limite 1.',
          'arctan(x³) = x³ − x⁵/3 + o(x⁵) e (arctan x)³ = x³ + o(x⁵).',
          'Basta arctan(x³) = x³ + o(x³) perché i termini x³ si elidono.'
        ],
        answer: 1,
        why: 'arctan(x³) = x³ − x⁹/3 + o(x⁹) = x³ + o(x⁵), mentre (arctan x)³ = x³(1 − x²/3 + o(x²))³ = x³ − x⁵ + o(x⁵); la differenza è x⁵ + o(x⁵).'
      },
      {
        q: 'Perché in lim (x → 0⁺) [(1 + x + x²)^(1/x) − e] / x non basta il 1° ordine di log(1 + x + x²)?',
        opts: [
          'Perché 1 + x + x² può essere negativo vicino a 0.',
          'Perché il 1° ordine dà solo che la potenza tende a e, senza il termine lineare (e/2)x che resta dopo la sottrazione −e.',
          'Perché e^t non si può sviluppare per t → 0.',
          'Perché 1/x non è definito per x > 0.'
        ],
        answer: 1,
        why: 'La sottrazione di e cancella la costante: serve log(1+x+x²) = x + x²/2 + o(x²) per ottenere E(x) = 1 + x/2 + o(x) e quindi e/2.'
      },
      {
        q: 'Quanto vale lim (x → 0⁺) [(1 + 2x)^(1/x) − e²] / x ?',
        opts: ['e²', '0', '−2e²', '2e²'],
        answer: 2,
        why: 'log(1+2x)/x = 2 − 2x + o(x), quindi (1+2x)^(1/x) = e²(1 − 2x + o(x)); sottraendo e² e dividendo per x resta −2e².'
      }
    ]);
  }

  function boot() {
    initTayHero();
    initFlowSvg();
    initOrderSvg();
    initPlotSvg();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
