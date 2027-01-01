/**
 * Simulazioni interattive dedicate alla lezione:
 * Analisi I — 01.4 Quantificatori logici e negazioni
 */
(function () {
  'use strict';

  var esc = function (s) {
    return window.LezioniUI ? window.LezioniUI.esc(s) : String(s);
  };

  function renderMath(el) {
    if (window.LezioniCore && typeof window.LezioniCore.renderMath === 'function') {
      window.LezioniCore.renderMath(el);
    }
  }

  /* -------------------------------------------------------------
     Fig. 2 — Valutatore sui 4 esempi del PDF in Z
     ------------------------------------------------------------- */
  function initEvaluator() {
    var chips = document.getElementById('ev-chips');
    var svgEl = document.getElementById('ev-svg');
    var verdictEl = document.getElementById('ev-verdict');
    if (!chips || !svgEl || !verdictEl) return;

    var CASES = [
      {
        label: '∀n ∈ ℤ, n ≥ 5',
        test: function (n) { return n >= 5; },
        truth: false,
        chip: 'Falsa',
        cls: 'risk',
        highlight: function (n) { return n === 0 || n === 1 || n === -3; },
        why: 'Controesempio sufficiente: $n = 0$ (o $1, -3$) non soddisfa $n \\ge 5$.',
        legend: 'rossi = controesempi · verdi = soddisfano n ≥ 5'
      },
      {
        label: '∃n ∈ ℤ : n ≥ 5',
        test: function (n) { return n >= 5; },
        truth: true,
        chip: 'Vera',
        cls: 'ok',
        highlight: function (n) { return n === 5; },
        why: 'Basta un solo esempio valido: $n = 5$ (oppure $6, 7, \\ldots$).',
        legend: 'ne basta uno verde: es. n = 5'
      },
      {
        label: '∃!n ∈ ℤ : n ≥ 5',
        test: function (n) { return n >= 5; },
        truth: false,
        chip: 'Falsa',
        cls: 'risk',
        highlight: function (n) { return n >= 5; },
        why: 'Esistenza soddisfatta, ma manca l\'unicità: infiniti interi ($5, 6, 7, \\ldots$) soddisfano $n \\ge 5$.',
        legend: 'troppi elementi verdi (più di 1 → unicità violata)'
      },
      {
        label: '∃!n ∈ ℤ : n + 3 = 5',
        test: function (n) { return n + 3 === 5; },
        truth: true,
        chip: 'Vera',
        cls: 'ok',
        highlight: function (n) { return n === 2; },
        why: 'Esiste un unico intero soluzione: $n = 2$ (nessun altro valore soddisfa $n + 3 = 5$).',
        legend: 'esattamente 1 elemento verde: n = 2'
      }
    ];

    function draw(idx) {
      var c = CASES[idx];
      var g = '<line x1="36" y1="68" x2="844" y2="68" stroke="var(--border-bright)" stroke-width="1.3"/>';
      for (var n = -3; n <= 8; n++) {
        var x = 66 + (n + 3) * 68;
        var ok = c.test(n);
        var isHi = c.highlight(n);
        var fill = ok ? 'var(--ok)' : 'var(--surface)';
        var stroke = ok ? 'var(--ok)' : (isHi && !c.truth ? 'var(--risk)' : 'var(--border-bright)');
        if (idx === 2 && ok) {
          fill = 'var(--warn)';
          stroke = 'var(--warn)';
        }
        g += '<g>';
        if (isHi && (idx === 0 || idx === 1 || idx === 3)) {
          g += '<circle cx="' + x + '" cy="68" r="21" fill="none" stroke="' + (c.truth ? 'var(--ok)' : 'var(--risk)') + '" stroke-width="1.6" stroke-dasharray="3 2"/>';
        }
        g += '<circle cx="' + x + '" cy="68" r="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        g += '<text class="mono-t" x="' + x + '" y="72.5" text-anchor="middle" font-size="12" font-weight="600" style="fill:' + (ok ? 'var(--bg)' : 'var(--text-dim)') + '">' + (ok ? '✓' : '✕') + '</text>';
        g += '<text class="mono-t muted-t" x="' + x + '" y="106" text-anchor="middle" font-size="11">' + String(n).replace('-', '−') + '</text>';
        g += '</g>';
      }
      g += '<text class="mono-t muted-t" x="440" y="24" text-anchor="middle" font-size="11">' + esc(c.label) + ' &nbsp;·&nbsp; ' + esc(c.legend) + '</text>';
      g += '<text class="mono-t muted-t" x="440" y="132" text-anchor="middle" font-size="10.5">porzione visualizzata di ℤ: −3, −2, …, 8 (prosegue indefinitamente)</text>';
      svgEl.innerHTML = g;

      verdictEl.innerHTML = '<span>' + c.why + '</span><span class="chip ' + c.cls + '">' + esc(c.chip) + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ev]');
      if (!btn) return;
      chips.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      draw(parseInt(btn.getAttribute('data-ev'), 10));
    });
    draw(0);
  }

  /* -------------------------------------------------------------
     Fig. 3 — Macchina della negazione
     ------------------------------------------------------------- */
  function initNegationMachine() {
    var chips = document.getElementById('neg-chips');
    var flipBtn = document.getElementById('neg-flip-btn');
    var tokensEl = document.getElementById('neg-tokens');
    var verdictEl = document.getElementById('neg-verdict');
    if (!chips || !flipBtn || !tokensEl || !verdictEl) return;

    var idx = 0;
    var negated = false;

    var PROPS = [
      {
        orig: [
          { t: '$\\forall$', r: 'quantificatore' },
          { t: '$n \\in \\mathbb{Z},$', r: 'variabile', fixed: true },
          { t: '$n \\ge 5$', r: 'proprietà', prop: true }
        ],
        neg: [
          { t: '$\\exists$', r: 'scambiato', flip: true },
          { t: '$n \\in \\mathbb{Z}:$', r: 'invariata', fixed: true },
          { t: '$n &lt; 5$', r: 'negata', prop: true, flip: true }
        ],
        vOrig: 'Originale: <strong>Falsa</strong> (controesempio $n = 0$).',
        vNeg: 'Negata: <strong>Vera</strong> (esempio valido $n = 4$).',
        cOrig: 'risk', cNeg: 'ok'
      },
      {
        orig: [
          { t: '$\\exists$', r: 'quantificatore' },
          { t: '$n \\in \\mathbb{Z}:$', r: 'variabile', fixed: true },
          { t: '$n \\ge 5$', r: 'proprietà', prop: true }
        ],
        neg: [
          { t: '$\\forall$', r: 'scambiato', flip: true },
          { t: '$n \\in \\mathbb{Z},$', r: 'invariata', fixed: true },
          { t: '$n &lt; 5$', r: 'negata', prop: true, flip: true }
        ],
        vOrig: 'Originale: <strong>Vera</strong> (esempio valido $n = 5$).',
        vNeg: 'Negata: <strong>Falsa</strong> (controesempio $n = 5$).',
        cOrig: 'ok', cNeg: 'risk'
      },
      {
        orig: [
          { t: '$\\forall$', r: 'quantif. 1' },
          { t: '$n \\in \\mathbb{Z},$', r: 'var. 1', fixed: true },
          { t: '$\\exists$', r: 'quantif. 2' },
          { t: '$k \\in \\mathbb{Z}:$', r: 'var. 2', fixed: true },
          { t: '$k &gt; n$', r: 'proprietà', prop: true }
        ],
        neg: [
          { t: '$\\exists$', r: 'scambiato', flip: true },
          { t: '$n \\in \\mathbb{Z}:$', r: 'ordine fissato', fixed: true },
          { t: '$\\forall$', r: 'scambiato', flip: true },
          { t: '$k \\in \\mathbb{Z},$', r: 'ordine fissato', fixed: true },
          { t: '$k \\le n$', r: 'negata', prop: true, flip: true }
        ],
        vOrig: 'Originale: <strong>Vera</strong> (basta scegliere $k = n + 1$).',
        vNeg: 'Negata: <strong>Falsa</strong> (nessun intero è $\\ge$ di tutti gli altri).',
        cOrig: 'ok', cNeg: 'risk'
      }
    ];

    function render() {
      var p = PROPS[idx];
      var list = negated ? p.neg : p.orig;
      tokensEl.innerHTML = list.map(function (tok) {
        var cls = 'neg-tok' + (tok.fixed ? ' is-fixed' : '') + (tok.prop ? ' is-prop' : '') + (tok.flip ? ' is-flipped' : '');
        return '<div class="' + cls + '"><span>' + tok.t + '</span><small>' + esc(tok.r) + '</small></div>';
      }).join('');
      renderMath(tokensEl);

      flipBtn.setAttribute('aria-pressed', String(negated));
      flipBtn.textContent = negated ? 'Torna all\'originale' : 'Applica ¬ (Nega)';

      var txt = negated ? p.vNeg : p.vOrig;
      var clsC = negated ? p.cNeg : p.cOrig;
      var chipLbl = negated ? (p.cNeg === 'ok' ? 'Vera (¬)' : 'Falsa (¬)') : (p.cOrig === 'ok' ? 'Vera' : 'Falsa');
      verdictEl.innerHTML = '<span>' + txt + '</span><span class="chip ' + clsC + '">' + chipLbl + '</span>';
      renderMath(verdictEl);
    }

    chips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ng]');
      if (!btn) return;
      idx = parseInt(btn.getAttribute('data-ng'), 10);
      negated = false;
      chips.querySelectorAll('.ex-chip').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      render();
    });
    flipBtn.addEventListener('click', function () {
      negated = !negated;
      render();
    });
    render();
  }

  /* -------------------------------------------------------------
     Fig. 4 — Ordine dei quantificatori (gioco ∀n∃k vs ∃k∀n)
     ------------------------------------------------------------- */
  function initOrderGames() {
    var aChips = document.getElementById('ord-a-chips');
    var aSvg = document.getElementById('ord-a-svg');
    var aVer = document.getElementById('ord-a-verdict');
    var bChips = document.getElementById('ord-b-chips');
    var bSvg = document.getElementById('ord-b-svg');
    var bVer = document.getElementById('ord-b-verdict');

    function drawPair(svgEl, leftVal, rightVal, leftLbl, rightLbl, isWin) {
      var col = isWin ? 'var(--ok)' : 'var(--risk)';
      var mk = isWin ? 'ah-ok' : 'ah-risk';
      var g = '<line x1="32" y1="68" x2="388" y2="68" stroke="var(--border-bright)" stroke-width="1.4"/>';
      g += '<circle cx="128" cy="68" r="8" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.8"/>';
      g += '<text class="mono-t accent-t" x="128" y="96" text-anchor="middle" font-size="11.5" font-weight="600">' + esc(leftLbl) + '</text>';
      g += '<text class="mono-t muted-t" x="128" y="48" text-anchor="middle" font-size="10">' + (isWin ? '1° scelto' : '1° fissato') + '</text>';

      g += '<path d="M 140 68 H 280" fill="none" stroke="' + col + '" stroke-width="2.2" marker-end="url(#' + mk + ')"/>';
      g += '<text class="mono-t halo" x="210" y="56" text-anchor="middle" font-size="10.5" font-weight="600" style="fill:' + col + '">' + (isWin ? '+1 → k > n' : '+1 → n > k ✕') + '</text>';

      g += '<rect x="284" y="60" width="16" height="16" rx="3" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>';
      g += '<text class="mono-t" x="292" y="96" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:' + col + '">' + esc(rightLbl) + '</text>';
      g += '<text class="mono-t muted-t" x="292" y="48" text-anchor="middle" font-size="10">' + (isWin ? '2° risposta' : 'controesempio') + '</text>';
      svgEl.innerHTML = g;
    }

    function updateA(n) {
      var k = n + 1;
      drawPair(aSvg, n, k, 'n = ' + String(n).replace('-', '−'), 'k = ' + String(k).replace('-', '−'), true);
      aVer.innerHTML = '<span>Scegliamo $k = n + 1 = ' + k + '$: vale $' + k + ' &gt; ' + n + '$.</span><span class="chip ok">Soddisfatta</span>';
      renderMath(aVer);
    }

    function updateB(k) {
      var n = k + 1;
      drawPair(bSvg, k, n, 'k = ' + String(k).replace('-', '−'), 'n = ' + String(n).replace('-', '−'), false);
      bVer.innerHTML = '<span>Scegliamo $n = k + 1 = ' + n + '$: viola $' + k + ' &gt; ' + n + '$.</span><span class="chip risk">Smentita</span>';
      renderMath(bVer);
    }

    if (aChips && aSvg && aVer) {
      aChips.addEventListener('click', function (e) {
        var b = e.target.closest('[data-na]');
        if (!b) return;
        aChips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        updateA(parseInt(b.getAttribute('data-na'), 10));
      });
      updateA(3);
    }
    if (bChips && bSvg && bVer) {
      bChips.addEventListener('click', function (e) {
        var b = e.target.closest('[data-kb]');
        if (!b) return;
        bChips.querySelectorAll('.ex-chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        updateB(parseInt(b.getAttribute('data-kb'), 10));
      });
      updateB(3);
    }
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Cosa serve per dimostrare che la proposizione ∀n ∈ ℤ, n ≥ 5 è FALSA?',
        opts: ['Dimostrare che nessun intero è ≥ 5.', 'Trovare anche un solo controesempio, come n = 0.', 'Trovare infiniti esempi veri.'],
        answer: 1,
        why: 'Per falsificare una proposizione universale (∀) è sufficiente un solo controesempio.'
      },
      {
        q: 'Qual è il valore di verità di ∃!n ∈ ℤ : n ≥ 5?',
        opts: ['Vera, perché n = 5 soddisfa n ≥ 5.', 'Falsa, perché esistono infiniti interi che soddisfano n ≥ 5 (manca l\'unicità).', 'Indecidibile.'],
        answer: 1,
        why: 'Il simbolo ∃! richiede sia esistenza sia unicità: qui esistono 5, 6, 7, … quindi l\'unicità fallisce.'
      },
      {
        q: 'Qual è la negazione corretta di ∀n ∈ ℤ, n ≥ 5?',
        opts: ['∀n ∈ ℤ, n < 5', '∃n ∈ ℤ : n < 5', '∃n ∈ ℤ : n ≤ 5'],
        answer: 1,
        why: 'Si scambia ∀ con ∃ e si nega n ≥ 5 ottenendo n < 5 (stretto).'
      },
      {
        q: 'Qual è la negazione della proprietà x > a?',
        opts: ['x < a', 'x ≤ a', 'x ≠ a'],
        answer: 1,
        why: 'Bisogna prestare attenzione anche all\'uguaglianza: se x non è strettamente maggiore di a, allora x ≤ a.'
      },
      {
        q: 'Perché ∀n ∈ ℤ, ∃k ∈ ℤ : k > n è vera, mentre ∃k ∈ ℤ : ∀n ∈ ℤ, k > n è falsa?',
        opts: ['Non c\'è differenza: sono entrambe vere.', 'Nella prima k può dipendere da n (basta k = n+1); nella seconda uno stesso k dovrebbe superare tutti gli interi.', 'Nella seconda k non può essere positivo.'],
        answer: 1,
        why: 'L\'ordine dei quantificatori decide le dipendenze tra le variabili.'
      },
      {
        q: 'Qual è la negazione di ∀n ∈ ℤ, ∃k ∈ ℤ : k > n?',
        opts: ['∃n ∈ ℤ : ∀k ∈ ℤ, k ≤ n', '∀n ∈ ℤ, ∃k ∈ ℤ : k ≤ n', '∃n ∈ ℤ : ∀k ∈ ℤ, k < n'],
        answer: 0,
        why: 'Si scambia ∀ con ∃ e ∃ con ∀ mantenendo l\'ordine delle variabili, e si nega k > n in k ≤ n.'
      }
    ]);
  }

  initEvaluator();
  initNegationMachine();
  initOrderGames();
  initQuiz();
})();
