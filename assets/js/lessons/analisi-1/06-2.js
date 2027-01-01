/* Unità 06.2 — Regole di derivazione: somma, prodotto, quoziente e composizione */
(function () {
  'use strict';

  function fmtIt(v, d) {
    return Number(v).toFixed(d).replace('.', ',');
  }

  /* -------------------------------------------------------------
     Fig. 1 — Rettangolo di Leibniz: fg + gΔf + fΔg + ΔfΔg
     ------------------------------------------------------------- */
  function initLeibnizRect() {
    var slider = document.getElementById('dl-slider');
    var valEl = document.getElementById('dl-val');
    var infoEl = document.getElementById('dl-info');
    var svgEl = document.getElementById('leib-svg');
    if (!slider || !svgEl) return;

    function draw() {
      var h = parseFloat(slider.value);
      if (valEl) valEl.textContent = fmtIt(h, 2);

      // Visual sides (scaled for clear diagram)
      var f = 220, gS = 112;
      var df = f * h * 0.65;
      var dg = gS * h * 0.72;
      var x0 = 96, y0 = 32;

      var ratioCorner = (df * dg) / (h * 2000);
      if (infoEl) infoEl.textContent = 'Δf·Δg / h ≈ ' + fmtIt(ratioCorner, 3) + ' → 0';

      var s = '';
      // Base rectangle f * g
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + f + '" height="' + gS + '" fill="var(--surface-2)" stroke="var(--border-bright)" stroke-width="1.5"/>';
      s += '<text class="mono-t" x="' + (x0 + f / 2) + '" y="' + (y0 + gS / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--text)">f · g</text>';

      // Strip g * Δf (right)
      s += '<rect x="' + (x0 + f) + '" y="' + y0 + '" width="' + df.toFixed(1) + '" height="' + gS + '" fill="var(--accent)" opacity="0.28" stroke="var(--accent)" stroke-width="1.4"/>';
      if (df > 28) {
        s += '<text class="mono-t" x="' + (x0 + f + df / 2).toFixed(1) + '" y="' + (y0 + gS / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--accent)">gΔf</text>';
      }

      // Strip f * Δg (bottom)
      s += '<rect x="' + x0 + '" y="' + (y0 + gS) + '" width="' + f + '" height="' + dg.toFixed(1) + '" fill="var(--ok)" opacity="0.28" stroke="var(--ok)" stroke-width="1.4"/>';
      if (dg > 18) {
        s += '<text class="mono-t" x="' + (x0 + f / 2) + '" y="' + (y0 + gS + dg / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ok)">fΔg</text>';
      }

      // Corner Δf * Δg (o(h))
      s += '<rect x="' + (x0 + f) + '" y="' + (y0 + gS) + '" width="' + df.toFixed(1) + '" height="' + dg.toFixed(1) + '" fill="var(--risk)" opacity="0.45" stroke="var(--risk)" stroke-width="1.4"/>';

      // Side labels
      s += '<text class="mono-t muted-t" x="' + (x0 + f / 2) + '" y="' + (y0 - 10) + '" text-anchor="middle" font-size="11">f(x₀)</text>';
      s += '<text class="mono-t" x="' + (x0 + f + df / 2).toFixed(1) + '" y="' + (y0 - 10) + '" text-anchor="middle" font-size="10.5" style="fill:var(--accent)">Δf</text>';
      s += '<text class="mono-t muted-t" x="' + (x0 - 12) + '" y="' + (y0 + gS / 2 + 4) + '" text-anchor="end" font-size="11">g(x₀)</text>';
      s += '<text class="mono-t" x="' + (x0 - 12) + '" y="' + (y0 + gS + dg / 2 + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" style="fill:var(--ok)">Δg</text>';

      // Legend card on right
      var lx = 470;
      s += '<rect x="' + lx + '" y="26" width="380" height="176" rx="10" fill="var(--surface-2)" stroke="var(--border)" stroke-width="1.2"/>';
      s += '<text class="mono-t" x="' + (lx + 20) + '" y="52" font-size="11" font-weight="700" style="fill:var(--text-dim)">INCREMENTO DI  f · g</text>';
      s += '<rect x="' + (lx + 20) + '" y="68" width="14" height="14" rx="3" fill="var(--accent)" opacity="0.45" stroke="var(--accent)"/>';
      s += '<text x="' + (lx + 42) + '" y="79" font-size="12" style="fill:var(--text)">g · Δf  ÷ h  →  f\'(x₀) g(x₀)</text>';
      s += '<rect x="' + (lx + 20) + '" y="98" width="14" height="14" rx="3" fill="var(--ok)" opacity="0.45" stroke="var(--ok)"/>';
      s += '<text x="' + (lx + 42) + '" y="109" font-size="12" style="fill:var(--text)">f · Δg  ÷ h  →  f(x₀) g\'(x₀)</text>';
      s += '<rect x="' + (lx + 20) + '" y="128" width="14" height="14" rx="3" fill="var(--risk)" opacity="0.55" stroke="var(--risk)"/>';
      s += '<text x="' + (lx + 42) + '" y="139" font-size="12" style="fill:var(--text)">Δf · Δg  =  o(h)  (÷ h → 0)</text>';
      s += '<line x1="' + (lx + 20) + '" y1="158" x2="' + (lx + 360) + '" y2="158" stroke="var(--border)"/>';
      s += '<text class="mono-t" x="' + (lx + 20) + '" y="182" font-size="12.5" font-weight="700" style="fill:var(--accent)">(f · g)\' = f\'g + fg\'</text>';

      svgEl.innerHTML = s;
    }

    slider.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------------
     Verifica rapida (6 domande — solo Unicode)
     ------------------------------------------------------------- */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Qual è la derivata di F(x) = eˣ sin x secondo la regola di Leibniz?',
        opts: ['eˣ cos x', 'eˣ(sin x + cos x)', 'eˣ(sin x − cos x)'],
        answer: 1,
        why: '(eˣ)\' sin x + eˣ (sin x)\' = eˣ sin x + eˣ cos x = eˣ(sin x + cos x).'
      },
      {
        q: 'Qual è l\'esponente corretto in d/dx (∛x) = (1/3) x^? per x ≠ 0?',
        opts: ['2/3', '−2/3', '−1/3'],
        answer: 1,
        why: '1/3 − 1 = −2/3, quindi (∛x)\' = 1 / (3 ∛(x²)).'
      },
      {
        q: 'Qual è la derivata del quoziente f / g dove g ≠ 0?',
        opts: ['f\' / g\'', '(f\'g + fg\') / g²', '(f\'g − fg\') / g²'],
        answer: 2,
        why: 'Al numeratore compare il segno MENO e al denominatore g².'
      },
      {
        q: 'Qual è la derivata di G(x) = sin(x²) (composizione, non prodotto)?',
        opts: ['2x sin x + x² cos x', '2x cos(x²)', 'cos(2x)'],
        answer: 1,
        why: 'Per la regola della catena si deriva sin in x² ottenendo cos(x²), e si moltiplica per (x²)\' = 2x.'
      },
      {
        q: 'Qual è la derivata corretta di F(x) = cos(log x − √x) per x > 0?',
        opts: ['−sin(log x − √x) · (1/x − 1/(2√x))', 'sin(log x − √x) · (1/x − 1/(2x))', '−sin(1/x − 1/(2√x))'],
        answer: 0,
        why: '(cos u)\' = −sin(u) · u\', con u\' = 1/x − 1/(2√x).'
      },
      {
        q: 'Quanto vale la derivata di F(x) = log √(x² + 3)?',
        opts: ['1 / √(x² + 3)', 'x / (x² + 3)', '2x / √(x² + 3)'],
        answer: 1,
        why: 'Riscrivendo come (1/2) log(x² + 3) si ottiene subito (1/2) · 2x/(x² + 3) = x/(x² + 3).'
      }
    ]);
  }

  initLeibnizRect();
  initQuiz();
})();
