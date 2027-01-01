/* Unità 09.4 — Studio di funzioni logaritmiche */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  function f1(x) { return Math.log((x - 2) / (x * x - 1)); }
  function f2(x) { return Math.log(x / (x * x + 1)); }

  /* -------------------------------------------------------------
     Fig. 1 — Grafico interattivo: f, F e confronto con −ln x
     ------------------------------------------------------------- */
  function initLogHero() {
    var chips = document.getElementById('log-chips');
    var svgEl = document.getElementById('log-svg');
    var verdictEl = document.getElementById('log-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    function draw(mode) {
      var xMin = mode === 'F' ? -0.35 : (mode === 'cmp' ? -0.2 : -1.55);
      var xMax = 8.4;
      var yMin = -4.2, yMax = 3.2;
      var padL = 48, padR = 26, padT = 30, padB = 34;
      var W = 880 - padL - padR, H = 264 - padT - padB;
      function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
      function sy(y) {
        var yc = Math.max(yMin, Math.min(yMax, y));
        return padT + ((yMax - yc) / (yMax - yMin)) * H;
      }
      function plot(fn, a, b, n, color, dash, width) {
        var pts = [];
        for (var i = 0; i <= n; i++) {
          var x = a + ((b - a) * i) / n;
          var y = fn(x);
          if (!isFinite(y) || y < yMin - 0.1 || y > yMax + 0.1) continue;
          pts.push(sx(x).toFixed(1) + ',' + sy(y).toFixed(1));
        }
        if (pts.length < 2) return '';
        return '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 2.4) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linejoin="round"/>';
      }

      var s = '';
      // Grid & axes
      s += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.3"/>';
      s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--border-bright)" stroke-width="1.2"/>';

      // Asymptote & curve rendering
      var note = '';
      if (mode === 'f') {
        // Excluded strip [1, 2]
        s += '<rect x="' + sx(1).toFixed(1) + '" y="' + padT + '" width="' + (sx(2) - sx(1)).toFixed(1) + '" height="' + H + '" fill="var(--risk)" fill-opacity="0.08"/>';
        [-1, 1, 2].forEach(function (xv) {
          s += '<line x1="' + sx(xv).toFixed(1) + '" y1="' + padT + '" x2="' + sx(xv).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--risk)" stroke-width="1.3" stroke-dasharray="4 3"/>';
          s += '<text class="mono-t" x="' + sx(xv).toFixed(1) + '" y="' + (padT - 8) + '" text-anchor="middle" font-size="9" style="fill:var(--risk)">x=' + xv + '</text>';
        });
        s += plot(function (x) { return -Math.log(x); }, 2.02, xMax, 120, 'var(--text-dim)', '5 4', 1.4);
        s += plot(f1, -0.96, 0.96, 150, 'var(--ok)', '', 2.5);
        s += plot(f1, 2.03, xMax, 180, 'var(--accent)', '', 2.5);
        // Key points A, B, C, (0, ln 2)
        var a = 2 - Math.sqrt(3), b = 2 + Math.sqrt(3), c = 6.258227;
        [
          { x: 0, y: Math.log(2), lbl: '(0, ln 2)', dx: -8, dy: -8, anc: 'end', col: 'var(--ok)' },
          { x: a, y: f1(a), lbl: 'A min', dx: 6, dy: 14, anc: 'start', col: 'var(--ok)' },
          { x: b, y: f1(b), lbl: 'B max', dx: 0, dy: -9, anc: 'middle', col: 'var(--accent)' },
          { x: c, y: f1(c), lbl: 'C flesso', dx: 0, dy: -10, anc: 'middle', col: 'var(--risk)' }
        ].forEach(function (pt) {
          s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + sy(pt.y).toFixed(1) + '" r="4.1" fill="' + pt.col + '" stroke="var(--surface)" stroke-width="1.3"/>';
          s += '<text class="mono-t halo" x="' + (sx(pt.x) + pt.dx).toFixed(1) + '" y="' + (sy(pt.y) + pt.dy).toFixed(1) + '" text-anchor="' + pt.anc + '" font-size="9.2" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
        });
        s += '<text class="mono-t muted-t" x="' + (sx(7.8) - 2).toFixed(1) + '" y="' + (sy(-Math.log(7.8)) + 16).toFixed(1) + '" text-anchor="end" font-size="9">−ln x</text>';
        note = '<span>$D_f=(-1,1)\\cup(2,+\\infty)$ · min $A\\approx(0{,}27;0{,}62)$, max $B\\approx(3{,}73;-2{,}01)$, flesso $C\\approx(6{,}26;-2{,}19)$.</span><span class="chip ok">2 rami</span>';
      } else if (mode === 'F') {
        s += '<line x1="' + sx(0).toFixed(1) + '" y1="' + padT + '" x2="' + sx(0).toFixed(1) + '" y2="' + (padT + H) + '" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="4 3"/>';
        s += '<text class="mono-t" x="' + (sx(0) + 6).toFixed(1) + '" y="' + (padT - 8) + '" font-size="9" style="fill:var(--risk)">AV x=0</text>';
        s += plot(function (x) { return -Math.log(x); }, 0.08, xMax, 150, 'var(--text-dim)', '5 4', 1.4);
        s += plot(f2, 0.018, xMax, 220, 'var(--accent)', '', 2.6);
        var d = Math.sqrt(2 + Math.sqrt(5));
        [
          { x: 1, y: f2(1), lbl: 'M=(1, −ln 2)', dx: 8, dy: -9, anc: 'start', col: 'var(--ok)' },
          { x: d, y: f2(d), lbl: 'P flesso ≈ 2.06', dx: 10, dy: 14, anc: 'start', col: 'var(--risk)' }
        ].forEach(function (pt) {
          s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + sy(pt.y).toFixed(1) + '" r="4.2" fill="' + pt.col + '" stroke="var(--surface)" stroke-width="1.3"/>';
          s += '<text class="mono-t halo" x="' + (sx(pt.x) + pt.dx).toFixed(1) + '" y="' + (sy(pt.y) + pt.dy).toFixed(1) + '" text-anchor="' + pt.anc + '" font-size="9.4" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
        });
        s += '<text class="mono-t muted-t" x="' + sx(0.42).toFixed(1) + '" y="' + (sy(-Math.log(0.42)) - 4).toFixed(1) + '" font-size="9">−ln x</text>';
        note = '<span>$D_F=(0,+\\infty)$ · sempre negativa · max glob. $M=(1,-\\ln 2)$, flesso $d=\\sqrt{2+\\sqrt{5}}$.</span><span class="chip accent">1 ramo</span>';
      } else {
        s += plot(function (x) { return -Math.log(x); }, 0.08, xMax, 150, 'var(--text-dim)', '5 4', 1.6);
        s += plot(f1, 2.03, xMax, 180, 'var(--ok)', '', 2.4);
        s += plot(f2, 0.02, xMax, 200, 'var(--accent)', '', 2.4);
        s += '<text class="mono-t" x="' + sx(5.6).toFixed(1) + '" y="' + (sy(-Math.log(5.6)) - 10).toFixed(1) + '" font-size="9.5" style="fill:var(--text-dim)">−ln x</text>';
        s += '<text class="mono-t" x="' + sx(3.4).toFixed(1) + '" y="' + (sy(f1(3.4)) + 16).toFixed(1) + '" font-size="9.5" font-weight="700" style="fill:var(--ok)">f(x)</text>';
        s += '<text class="mono-t" x="' + sx(1.4).toFixed(1) + '" y="' + (sy(f2(1.4)) - 10).toFixed(1) + '" font-size="9.5" font-weight="700" style="fill:var(--accent)">F(x)</text>';
        note = '<span>Per $x\\to+\\infty$: $f(x)+\\ln x\\to 0$, $F(x)+\\ln x\\to 0$ e $f(x)-F(x)\\to 0$.</span><span class="chip ok">stessa coda</span>';
      }

      // Axis ticks
      for (var xt = Math.ceil(xMin); xt <= Math.floor(xMax); xt++) {
        if (xt === 0) continue;
        s += '<text class="mono-t muted-t" x="' + sx(xt).toFixed(1) + '" y="' + (padT + H + 20) + '" text-anchor="middle" font-size="9.2">' + xt + '</text>';
      }
      [-3, -2, -1, 1, 2].forEach(function (yt) {
        s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(yt) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9">' + yt + '</text>';
      });

      svgEl.innerHTML = s;
      verdictEl.innerHTML = note;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-g'));
    });
    draw('f');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Retta reale Es. 1: D_f, segno e punti critici
     ------------------------------------------------------------- */
  function initEs1SignSvg() {
    var svgEl = document.getElementById('es1-sign-svg');
    if (!svgEl) return;
    function sx(x) { return 48 + ((x + 2.2) / 10.6) * 784; }
    var y = 60, s = '';
    // Base axis
    s += '<line x1="36" y1="' + y + '" x2="852" y2="' + y + '" stroke="var(--border-bright)" stroke-width="1.6" marker-end="url(#ah-main)"/>';
    // Admitted segments
    s += '<rect x="' + sx(-1).toFixed(1) + '" y="' + (y - 22) + '" width="' + (sx(1) - sx(-1)).toFixed(1) + '" height="44" rx="5" fill="var(--ok)" fill-opacity="0.14" stroke="var(--ok)" stroke-width="1.4"/>';
    s += '<rect x="' + sx(2).toFixed(1) + '" y="' + (y - 22) + '" width="' + (842 - sx(2)).toFixed(1) + '" height="44" rx="5" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.4"/>';
    s += '<text class="mono-t" x="' + ((sx(-1) + sx(1)) / 2).toFixed(1) + '" y="' + (y - 30) + '" text-anchor="middle" font-size="9.6" font-weight="700" style="fill:var(--ok)">f &gt; 0 · convessa</text>';
    s += '<text class="mono-t" x="' + ((sx(2) + 842) / 2).toFixed(1) + '" y="' + (y - 30) + '" text-anchor="middle" font-size="9.6" font-weight="700" style="fill:var(--accent)">f &lt; 0 · ramo destro</text>';
    s += '<text class="mono-t muted-t" x="' + ((sx(-2.2) + sx(-1)) / 2).toFixed(1) + '" y="' + (y - 10) + '" text-anchor="middle" font-size="9">non def.</text>';
    s += '<text class="mono-t muted-t" x="' + ((sx(1) + sx(2)) / 2).toFixed(1) + '" y="' + (y - 10) + '" text-anchor="middle" font-size="9">non def.</text>';

    // Holes -1, 1, 2
    [-1, 1, 2].forEach(function (xv) {
      s += '<circle cx="' + sx(xv).toFixed(1) + '" cy="' + y + '" r="5" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.1"/>';
      s += '<text class="mono-t" x="' + sx(xv).toFixed(1) + '" y="' + (y + 38) + '" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--risk)">' + xv + '</text>';
    });
    // Critical points a, b, c
    [
      { x: 2 - Math.sqrt(3), lbl: 'a≈0.27 (min)', col: 'var(--ok)' },
      { x: 2 + Math.sqrt(3), lbl: 'b≈3.73 (max)', col: 'var(--accent)' },
      { x: 6.258227, lbl: 'c≈6.26 (flesso)', col: 'var(--risk)' }
    ].forEach(function (pt) {
      s += '<circle cx="' + sx(pt.x).toFixed(1) + '" cy="' + y + '" r="4.2" fill="' + pt.col + '"/>';
      s += '<text class="mono-t" x="' + sx(pt.x).toFixed(1) + '" y="' + (y + 38) + '" text-anchor="middle" font-size="9" font-weight="700" style="fill:' + pt.col + '">' + pt.lbl + '</text>';
    });
    s += '<text class="mono-t muted-t" x="' + sx(-1.6).toFixed(1) + '" y="' + (y + 18) + '" text-anchor="middle" font-size="8.8">f′: − / +</text>';
    s += '<text class="mono-t" x="' + sx(0.27).toFixed(1) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="9" style="fill:var(--ok)">↘ min ↗</text>';
    s += '<text class="mono-t" x="' + sx(3.73).toFixed(1) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="9" style="fill:var(--accent)">↗ max ↘</text>';
    s += '<text class="mono-t" x="' + sx(6.26).toFixed(1) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="9" style="fill:var(--risk)">∩ → ∪</text>';
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Funzione ausiliaria H(x) per x > 2
     ------------------------------------------------------------- */
  function initHSvg() {
    var svgEl = document.getElementById('h-svg');
    if (!svgEl) return;
    var xMin = 2, xMax = 10, yMin = -1.2, yMax = 1.2;
    var padL = 50, padR = 26, padT = 22, padB = 30;
    var W = 880 - padL - padR, H = 166 - padT - padB;
    function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * W; }
    function sy(y) { return padT + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * H; }
    function hv(x) {
      var a = (x - 2) / (x - 1), b = (x - 2) / (x + 1);
      return a * a + b * b - 1;
    }
    var s = '';
    // Horizontal lines y = -1, 0, 1
    [-1, 0, 1].forEach(function (yv) {
      s += '<line x1="' + padL + '" y1="' + sy(yv).toFixed(1) + '" x2="' + (padL + W) + '" y2="' + sy(yv).toFixed(1) + '" stroke="' + (yv === 0 ? 'var(--border-bright)' : 'var(--border)') + '" stroke-width="' + (yv === 0 ? '1.3' : '1') + '" stroke-dasharray="' + (yv === 0 ? '' : '4 3') + '"/>';
      s += '<text class="mono-t muted-t" x="' + (padL - 8) + '" y="' + (sy(yv) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.2">' + (yv > 0 ? '+1' : yv) + '</text>';
    });
    // Curve
    var pts = [];
    for (var i = 0; i <= 180; i++) {
      var x = 2.02 + ((xMax - 2.02) * i) / 180;
      pts.push(sx(x).toFixed(1) + ',' + sy(hv(x)).toFixed(1));
    }
    s += '<path d="M ' + pts.join(' L ') + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>';
    // Bracket 6 < c < 7 and zero c
    var c = 6.258227;
    s += '<circle cx="' + sx(6).toFixed(1) + '" cy="' + sy(hv(6)).toFixed(1) + '" r="3.4" fill="var(--risk)"/>';
    s += '<circle cx="' + sx(7).toFixed(1) + '" cy="' + sy(hv(7)).toFixed(1) + '" r="3.4" fill="var(--ok)"/>';
    s += '<circle cx="' + sx(c).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.6" fill="var(--surface)" stroke="var(--risk)" stroke-width="2.2"/>';
    s += '<text class="mono-t halo" x="' + sx(c).toFixed(1) + '" y="' + (sy(0) - 11).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--risk)">c ≈ 6.258</text>';
    s += '<text class="mono-t muted-t" x="' + sx(3.7).toFixed(1) + '" y="' + (sy(-0.4) + 18).toFixed(1) + '" text-anchor="middle" font-size="9.2" style="fill:var(--risk)">f″ &lt; 0 (concava)</text>';
    s += '<text class="mono-t muted-t" x="' + sx(8.5).toFixed(1) + '" y="' + (sy(0.32) - 10).toFixed(1) + '" text-anchor="middle" font-size="9.2" style="fill:var(--ok)">f″ &gt; 0 (convessa)</text>';
    [2, 4, 6, 7, 8, 10].forEach(function (t) {
      s += '<text class="mono-t muted-t" x="' + sx(t).toFixed(1) + '" y="' + (padT + H + 19) + '" text-anchor="middle" font-size="9.2">' + t + '</text>';
    });
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Tabella grafica F' / F'' per Es. 2 su (0, +∞)
     ------------------------------------------------------------- */
  function initEs2SignSvg() {
    var svgEl = document.getElementById('es2-sign-svg');
    if (!svgEl) return;
    var cols = [
      { x: 148, w: 224, hdr: '(0, 1)', fp: '+', fpp: '−', shape: 'Cresc. e concava (↗ ∩)', col: 'var(--ok)' },
      { x: 384, w: 224, hdr: '(1, d ≈ 2.06)', fp: '−', fpp: '−', shape: 'Decr. e concava (↘ ∩)', col: 'var(--risk)' },
      { x: 620, w: 236, hdr: '(d, +∞)', fp: '−', fpp: '+', shape: 'Decr. e convessa (↘ ∪)', col: 'var(--accent)' }
    ];
    var s = '';
    s += '<text class="mono-t muted-t" x="20" y="34" font-size="9.8" font-weight="700">Intervallo</text>';
    s += '<text class="mono-t muted-t" x="20" y="61" font-size="9.8">Segno F′</text>';
    s += '<text class="mono-t muted-t" x="20" y="88" font-size="9.8">Segno F″</text>';
    s += '<text class="mono-t muted-t" x="20" y="114" font-size="9.8">Forma</text>';
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="14" width="' + c.w + '" height="110" rx="8" fill="' + c.col + '" fill-opacity="0.09" stroke="' + c.col + '" stroke-width="1.4"/>';
      s += '<text class="mono-t" x="' + (c.x + c.w / 2) + '" y="34" text-anchor="middle" font-size="10.4" font-weight="700">' + c.hdr + '</text>';
      s += '<line x1="' + (c.x + 12) + '" y1="42" x2="' + (c.x + c.w - 12) + '" y2="42" stroke="var(--border)" stroke-width="1"/>';
      s += '<text class="mono-t" x="' + (c.x + c.w / 2) + '" y="61" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + (c.fp === '+' ? 'var(--ok)' : 'var(--risk)') + '">' + c.fp + '</text>';
      s += '<text class="mono-t" x="' + (c.x + c.w / 2) + '" y="88" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:' + (c.fpp === '+' ? 'var(--ok)' : 'var(--risk)') + '">' + c.fpp + '</text>';
      s += '<text class="mono-t" x="' + (c.x + c.w / 2) + '" y="114" text-anchor="middle" font-size="9.5" style="fill:var(--text)">' + c.shape + '</text>';
    });
    // Boundary labels 1 (max) and d (flesso)
    s += '<text class="mono-t halo" x="378" y="13" text-anchor="middle" font-size="8.6" font-weight="700" style="fill:var(--ok)">M max</text>';
    s += '<text class="mono-t halo" x="614" y="13" text-anchor="middle" font-size="8.6" font-weight="700" style="fill:var(--risk)">P flesso</text>';
    svgEl.innerHTML = s;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;

    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è il dominio naturale di f(x) = ln((x − 2) / (x² − 1))?',
        opts: [
          '(2, +∞), perché numeratore e denominatore devono essere entrambi positivi.',
          '(−1, 1) ∪ (2, +∞), dove numeratore e denominatore hanno lo stesso segno.',
          'ℝ \\ {−1, 1, 2}.',
          '(−∞, −1) ∪ (1, 2).'
        ],
        answer: 1,
        why: 'Anche su (−1, 1) entrambi sono negativi, quindi il loro quoziente è strettamente positivo.'
      },
      {
        q: 'Quando vale ln(g(x)) = 0 (nel campo reale)?',
        opts: ['Quando g(x) = 0.', 'Quando g(x) = 1.', 'Quando g(x) = e.', 'Quando g(x) > 0.'],
        answer: 1,
        why: 'g(x) = 0 non appartiene nemmeno al dominio; il logaritmo si annulla esattamente quando l’argomento vale 1.'
      },
      {
        q: 'Perché y = −ln x NON è un asintoto obliquo per f(x) ed F(x) quando x → +∞?',
        opts: [
          'Perché f(x) + ln x non tende a 0.',
          'Perché un asintoto obliquo deve essere una retta (y = mx + q con m ≠ 0), non una curva logaritmica.',
          'Perché −ln x tende a +∞.',
          'Perché f(x)/x tende a 1.'
        ],
        answer: 1,
        why: 'f(x) ~ −ln x descrive bene la crescita lenta a −∞, ma f(x)/x → 0: non esiste alcuna retta obliqua asintotica.'
      },
      {
        q: 'Qual è la scorciatoia corretta per derivare f(x) = ln((x − 2)/(x² − 1)) su tutto D = (−1, 1) ∪ (2, +∞)?',
        opts: [
          'Scrivere ln(x − 2) − ln(x² − 1) e derivare.',
          'Scrivere ln|x − 2| − ln|x − 1| − ln|x + 1| e ottenere 1/(x−2) − 1/(x−1) − 1/(x+1).',
          'Derivare solo il numeratore diviso il denominatore.',
          'Non si può derivare su (−1, 1).'
        ],
        answer: 1,
        why: 'I valori assoluti rendono valida la scomposizione anche su (−1, 1), dove x − 2 < 0 e x² − 1 < 0.'
      },
      {
        q: 'In f(x) = ln((x − 2)/(x² − 1)), i punti A(2 − √3) e B(2 + √3) sono estremi globali su tutto il dominio?',
        opts: [
          'Sì, entrambi globali.',
          'No: sono globali solo ciascuno sul proprio ramo (sup f = +∞ e inf f = −∞ sull’intero dominio).',
          'Solo A è globale.',
          'Solo B è globale.'
        ],
        answer: 1,
        why: 'Sul ramo centrale f → +∞ ai bordi; sul ramo destro f → −∞ a 2⁺ e +∞.'
      },
      {
        q: 'Per F(x) = ln(x/(x² + 1)) su (0, +∞), quali sono il massimo globale e il flesso?',
        opts: [
          'Max in (1, −ln 2) e nessun flesso.',
          'Max in (1, −ln 2) e flesso in d = √(2 + √5) ≈ 2.058.',
          'Min in (1, −ln 2) e flesso in x = 2.',
          'Nessun massimo e flesso in x = 1.'
        ],
        answer: 1,
        why: 'F′ = (1 − x²)/(x(1+x²)) dà il massimo globale in x = 1; F″ = (x⁴ − 4x² − 1)/(x²(1+x²)²) cambia segno in d = √(2 + √5).'
      }
    ]);
  }

  function boot() {
    initLogHero();
    initEs1SignSvg();
    initHSvg();
    initEs2SignSvg();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
