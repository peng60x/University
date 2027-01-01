/* Unità 08.3 — Integrazione per sostituzione: teorema, cambio di variabile ed esempi */
(function () {
  'use strict';

  function renderMath(el) {
    if (window.LezioniCore && window.LezioniCore.renderMath) window.LezioniCore.renderMath(el);
  }

  /* -------------------------------------------------------------
     Fig. 1 — Confronto affiancato prima/dopo la sostituzione
     ------------------------------------------------------------- */
  function initSubHero() {
    var chips = document.getElementById('sub-chips');
    var svgEl = document.getElementById('sub-svg');
    var verdictEl = document.getElementById('sub-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var specs = {
      ex1: {
        lTitle: 'In x: ∫(0 → √π) x sin(x²) dx',
        rTitle: 'In u = x²: ½ ∫(0 → π) sin u du',
        xA: 0, xB: Math.sqrt(Math.PI), xMin: -0.1, xMax: 1.9, yMin1: -0.2, yMax1: 1.6,
        f1: function (x) { return x * Math.sin(x * x); },
        uA: 0, uB: Math.PI, uMin: -0.2, uMax: 3.35, yMin2: -0.15, yMax2: 0.72,
        f2: function (u) { return 0.5 * Math.sin(u); },
        col: 'var(--ok)',
        lTicks: [['0', 0], ['√π', Math.sqrt(Math.PI)]],
        rTicks: [['0', 0], ['π', Math.PI]],
        msg: '<span>$u = x^2,\\; x\\,dx = \\tfrac{1}{2}du,\\; [0,\\sqrt{\\pi}] \\mapsto [0,\\pi]$. Stessa area positiva!</span><span class="chip ok">Area = +1</span>'
      },
      ex2: {
        lTitle: 'In x: ∫(1/π → 2/π) cos(1/x)/x² dx',
        rTitle: 'In ξ = 1/x: ∫(π/2 → π) cos ξ dξ',
        xA: 1 / Math.PI, xB: 2 / Math.PI, xMin: 0.25, xMax: 0.7, yMin1: -6.0, yMax1: 0.8,
        f1: function (x) { return Math.cos(1 / x) / (x * x); },
        uA: Math.PI / 2, uB: Math.PI, uMin: 1.35, uMax: 3.35, yMin2: -1.25, yMax2: 0.25,
        f2: function (u) { return Math.cos(u); },
        col: 'var(--risk)',
        lTicks: [['1/π', 1 / Math.PI], ['2/π', 2 / Math.PI]],
        rTicks: [['π/2', Math.PI / 2], ['π', Math.PI]],
        msg: '<span>$\\xi = 1/x,\\; dx/x^2 = -d\\xi,\\; [1/\\pi,2/\\pi] \\mapsto [\\pi,\\pi/2]$. Doppio segno meno $\\Rightarrow$</span><span class="chip risk">Area = −1</span>'
      }
    };

    function drawPanel(x0, title, a, b, xMin, xMax, yMin, yMax, fn, col, ticks) {
      var pw = 402, y0 = 14, ph = 182;
      var pL = 32, pR = 24, pT = 38, pB = 30;
      var xm = function (x) { return x0 + pL + ((x - xMin) / (xMax - xMin)) * (pw - pL - pR); };
      var ym = function (y) {
        var yc = Math.max(yMin, Math.min(yMax, y));
        return y0 + ph - pB - ((yc - yMin) / (yMax - yMin)) * (ph - pT - pB);
      };
      var s = '';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>';
      s += '<text class="mono-t" x="' + (x0 + pw / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="11" font-weight="700">' + title + '</text>';
      s += '<line x1="' + (x0 + pL) + '" y1="' + ym(0).toFixed(1) + '" x2="' + (x0 + pw - pR) + '" y2="' + ym(0).toFixed(1) + '" stroke="var(--border-bright)" stroke-width="1.1"/>';

      var poly = [xm(a).toFixed(1) + ',' + ym(0).toFixed(1)];
      var curve = [];
      for (var i = 0; i <= 80; i++) {
        var x = a + ((b - a) * i) / 80;
        var y = fn(x);
        poly.push(xm(x).toFixed(1) + ',' + ym(y).toFixed(1));
        curve.push(xm(x).toFixed(1) + ',' + ym(y).toFixed(1));
      }
      poly.push(xm(b).toFixed(1) + ',' + ym(0).toFixed(1));
      s += '<polygon points="' + poly.join(' ') + '" fill="' + col + '" fill-opacity="0.22"/>';
      s += '<polyline points="' + curve.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>';

      ticks.forEach(function (tk) {
        s += '<text class="mono-t muted-t" x="' + xm(tk[1]).toFixed(1) + '" y="' + (y0 + ph - 10) + '" text-anchor="middle" font-size="10">' + tk[0] + '</text>';
      });
      return s;
    }

    function draw(k) {
      var s = specs[k];
      var g = '';
      g += drawPanel(16, s.lTitle, s.xA, s.xB, s.xMin, s.xMax, s.yMin1, s.yMax1, s.f1, s.col, s.lTicks);
      g += '<line x1="424" y1="105" x2="454" y2="105" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#ah-accent)"/>';
      g += '<text class="mono-t" x="439" y="96" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--accent)">=</text>';
      g += drawPanel(460, s.rTitle, s.uA, s.uB, s.uMin, s.uMax, s.yMin2, s.yMax2, s.f2, s.col, s.rTicks);
      svgEl.innerHTML = g;
      verdictEl.innerHTML = s.msg;
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]');
      if (!b) return;
      chips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      draw(b.getAttribute('data-s'));
    });
    draw('ex1');
  }

  /* -------------------------------------------------------------
     Fig. 2 — Schema dimostrazione teorema di sostituzione
     ------------------------------------------------------------- */
  function initProofSvg() {
    var svgEl = document.getElementById('proof-svg');
    if (!svgEl) return;
    var nodes = [
      { t: '1. Primitiva F', s: 'F\' = f (FTC)', c: 'var(--accent)' },
      { t: '2. Catena', s: '(F∘g)\' = (f∘g)·g\'', c: 'var(--accent)' },
      { t: '3. Valuta su [p,q]', s: 'F(g(q)) − F(g(p))', c: 'var(--ok)' },
      { t: '4. Riscrivi in u', s: '∫_{g(p)}^{g(q)} f(u) du', c: 'var(--ok)' }
    ];
    var bw = 188, gap = 26, x0 = 25;
    var g = '';
    nodes.forEach(function (nd, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="22" width="' + bw + '" height="74" rx="9" fill="var(--surface)" stroke="' + nd.c + '" stroke-width="1.6"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="50" text-anchor="middle" font-size="11" font-weight="700" style="fill:' + nd.c + '">' + nd.t + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="72" text-anchor="middle" font-size="9.8">' + nd.s.replace('_{g(p)}^{g(q)}', ' g(p)→g(q)') + '</text>';
      if (i < 3) {
        g += '<line x1="' + (x + bw + 3) + '" y1="59" x2="' + (x + bw + gap - 4) + '" y2="59" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 3 — Doppio segno meno nell'Es. 2
     ------------------------------------------------------------- */
  function initDblSvg() {
    var svgEl = document.getElementById('dbl-svg');
    if (!svgEl) return;
    var boxes = [
      { t: 'Originale (in x)', s: '∫ (1/x²) cos(1/x) dx', sub: 'estremi: 1/π → 2/π', c: 'var(--accent)' },
      { t: 'Dopo ξ = 1/x', s: '− ∫ cos ξ dξ', sub: 'segno − e π → π/2', c: 'var(--risk)' },
      { t: 'Riordina estremi', s: '+ ∫ cos ξ dξ = −1', sub: 'π/2 → π: sin π − sin(π/2)', c: 'var(--ok)' }
    ];
    var bw = 248, gap = 36, x0 = 32;
    var g = '';
    boxes.forEach(function (b, i) {
      var x = x0 + i * (bw + gap);
      g += '<rect x="' + x + '" y="20" width="' + bw + '" height="82" rx="9" fill="var(--surface)" stroke="' + b.c + '" stroke-width="1.7"/>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="44" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:' + b.c + '">' + b.t + '</text>';
      g += '<text class="mono-t" x="' + (x + bw / 2) + '" y="67" text-anchor="middle" font-size="11.5" font-weight="700">' + b.s + '</text>';
      g += '<text class="mono-t muted-t" x="' + (x + bw / 2) + '" y="88" text-anchor="middle" font-size="9.5">' + b.sub + '</text>';
      if (i < 2) {
        g += '<line x1="' + (x + bw + 4) + '" y1="61" x2="' + (x + bw + gap - 5) + '" y2="61" stroke="var(--accent)" stroke-width="2" marker-end="url(#ah-accent)"/>';
      }
    });
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Fig. 4 — Sostituzione diretta vs mancata derivata interna
     ------------------------------------------------------------- */
  function initOkNoSvg() {
    var svgEl = document.getElementById('okno-svg');
    if (!svgEl) return;
    var g = '';
    g += '<rect x="24" y="16" width="404" height="78" rx="9" fill="var(--ok-dim)" stroke="var(--ok)" stroke-width="1.6"/>';
    g += '<text class="mono-t" x="44" y="42" font-size="11.5" font-weight="700" style="fill:var(--ok)">✓  SOSTITUZIONE DIRETTA</text>';
    g += '<text class="mono-t" x="44" y="65" font-size="11">∫ 2x cos(x²+1) dx  →  ∫ cos u du</text>';
    g += '<text class="mono-t muted-t" x="44" y="83" font-size="9.5">du = 2x dx è presente esattamente nell\'integranda</text>';

    g += '<rect x="452" y="16" width="404" height="78" rx="9" fill="var(--risk-dim)" stroke="var(--risk)" stroke-width="1.6"/>';
    g += '<text class="mono-t" x="472" y="42" font-size="11.5" font-weight="700" style="fill:var(--risk)">✗  NON SI SEMPLIFICA</text>';
    g += '<text class="mono-t" x="472" y="65" font-size="11">∫ cos(x²) dx  ≠  ∫ cos u du</text>';
    g += '<text class="mono-t muted-t" x="472" y="83" font-size="9.5">manca il fattore g\'(x) = 2x del differenziale</text>';
    svgEl.innerHTML = g;
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quali elementi vanno trasformati applicando u = g(x) a un integrale definito?',
        opts: [
          'Solo l\'argomento g(x) in u.',
          'Solo la funzione composta e dx.',
          'Funzione composta f(u), differenziale du = g\'(x) dx ed entrambi gli estremi g(p), g(q).',
          'Solo gli estremi.'
        ],
        answer: 2,
        why: 'Il teorema dice ∫ₚ^q f(g(x))g\'(x) dx = ∫(g(p)→g(q)) f(u) du.'
      },
      {
        q: 'Nel teorema di sostituzione, g(x) deve essere necessariamente monotona o iniettiva?',
        opts: [
          'Sì, sempre strettamente crescente.',
          'Sì, altrimenti la dimostrazione fallisce.',
          'No: bastano derivabilità e continuità di g\' (con g([p,q]) ⊆ [a,b]).',
          'Solo se gli estremi sono positivi.'
        ],
        answer: 2,
        why: 'Per esempio ∫₋₁¹ 2x cos(x²) dx = ∫₁¹ cos u du = 0 anche se u = x² non è iniettiva.'
      },
      {
        q: 'Quanto vale ∫₀^√π x·sin(x²) dx ?',
        opts: ['0', '1/2', '1', '2'],
        answer: 2,
        why: 'Con u = x² e x dx = (1/2) du si ottiene (1/2) ∫₀^π sin u du = (1/2)[−cos u]₀^π = 1.'
      },
      {
        q: 'Con ξ = 1/x, come si trasforma ∫(1/π → 2/π) (1/x²) cos(1/x) dx ?',
        opts: [
          '+∫(π → π/2) cos ξ dξ',
          '−∫(π → π/2) cos ξ dξ = +∫(π/2 → π) cos ξ dξ = −1',
          '+∫(π/2 → π) cos ξ dξ = +1',
          '−∫(1/π → 2/π) cos ξ dξ'
        ],
        answer: 1,
        why: 'Il differenziale dà −dξ e gli estremi si invertono in π → π/2; sin π − sin(π/2) = 0 − 1 = −1.'
      },
      {
        q: 'Qual è la primitiva di g\'(x)/g(x) (con g ≠ 0 su un intervallo)?',
        opts: ['1/g(x) + C', 'log|g(x)| + C', '(g(x))²/2 + C', 'arctan(g(x)) + C'],
        answer: 1,
        why: 'Ponendo u = g(x), si ottiene ∫ (1/u) du = log|u| + C = log|g(x)| + C.'
      },
      {
        q: 'Quanto vale ∫₀¹ 2/(1 + 4x²) dx ?',
        opts: ['arctan 1', 'arctan 2', '2 arctan 2', 'π/4'],
        answer: 1,
        why: 'Ponendo u = 2x, du = 2 dx e [0,1] → [0,2], si ottiene ∫₀² du/(1+u²) = [arctan u]₀² = arctan 2.'
      }
    ]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSubHero();
    initProofSvg();
    initDblSvg();
    initOkNoSvg();
    initQuiz();
  });
})();
