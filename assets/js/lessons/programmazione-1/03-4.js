/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 03.4 Polinomi e istogrammi verticali
 */
(function () {
  'use strict';

  function parseCoeffs(raw) {
    var nums = (raw || '').split(/[,\s]+/).filter(Boolean).map(function (t) {
      return parseFloat(t);
    }).filter(function (v) { return isFinite(v); });
    return nums.length ? nums.slice(0, 9) : [0];
  }

  function fmtG(v) {
    if (Object.is(v, -0) || Math.abs(v) < 1e-12) return '0';
    return Number(v.toPrecision(6)).toString();
  }

  function fmtPoly(coeffs) {
    var terms = [];
    for (var i = 0; i < coeffs.length; i++) {
      var c = coeffs[i];
      if (Math.abs(c) < 1e-12) continue;
      var abs = fmtG(Math.abs(c));
      var xPart = i === 0 ? '' : (i === 1 ? 'x' : 'x^' + i);
      var mag = (i > 0 && abs === '1') ? xPart : abs + xPart;
      if (terms.length === 0) terms.push((c < 0 ? '-' : '') + mag);
      else terms.push((c < 0 ? ' − ' : ' + ') + mag);
    }
    return terms.length ? terms.join('') : '0';
  }

  /* Fig. 1 — Prodotto polinomiale e matrice dei termini */
  function initPolySim() {
    var pInp = document.getElementById('poly-p');
    var qInp = document.getElementById('poly-q');
    var mat = document.getElementById('poly-matrix');
    var out = document.getElementById('poly-out');
    if (!pInp || !qInp || !mat || !out) return;

    function render() {
      var p = parseCoeffs(pInp.value);
      var q = parseCoeffs(qInp.value);
      var n = p.length - 1;
      var m = q.length - 1;
      var leadZeroWarn = (n > 0 && p[n] === 0) || (m > 0 && q[m] === 0);
      var res = new Array(n + m + 1).fill(0);

      var html = '<table class="poly-grid"><thead><tr><th>P \\ Q</th>';
      for (var j = 0; j <= m; j++) {
        html += '<th>' + fmtG(q[j]) + (j === 0 ? '' : (j === 1 ? 'x' : 'x<sup>' + j + '</sup>')) + '</th>';
      }
      html += '</tr></thead><tbody>';

      for (var i = 0; i <= n; i++) {
        html += '<tr><th>' + fmtG(p[i]) + (i === 0 ? '' : (i === 1 ? 'x' : 'x<sup>' + i + '</sup>')) + '</th>';
        for (var c = 0; c <= m; c++) {
          var prod = p[i] * q[c];
          var deg = i + c;
          res[deg] += prod;
          var cls = deg % 2 === 0 ? 'is-diag-even' : 'is-diag-odd';
          html += '<td class="' + cls + '">' + fmtG(prod) + (deg === 0 ? '' : (deg === 1 ? 'x' : 'x<sup>' + deg + '</sup>')) + '</td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table>';
      mat.innerHTML = html;

      var lines = res.map(function (val, k) {
        return 'x^' + k + ': ' + fmtG(val);
      }).join('   ');
      out.textContent =
        'P(x) = ' + fmtPoly(p) + '  (grado ' + n + ')\n' +
        'Q(x) = ' + fmtPoly(q) + '  (grado ' + m + ')\n' +
        'P(x)·Q(x) = ' + fmtPoly(res) + '  (' + ((n + 1) * (m + 1)) + ' prodotti)\n' +
        'risultato[0..' + (n + m) + ']: ' + lines +
        (leadZeroWarn ? '\nNota: il coefficiente di grado massimo non deve essere 0 (per grado > 0).' : '');
    }

    pInp.addEventListener('input', render);
    qInp.addEventListener('input', render);
    document.querySelectorAll('[data-poly]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pair = b.getAttribute('data-poly').split('|');
        pInp.value = pair[0];
        qInp.value = pair[1];
        render();
      });
    });
    render();
  }

  /* Fig. 2 — Generatore doppio istogramma verticale */
  function initHistograms() {
    var inputs = [0, 1, 2, 3, 4].map(function (i) { return document.getElementById('h-' + i); });
    var downCard = document.getElementById('hist-down-card');
    var upCard = document.getElementById('hist-up-card');
    var downBars = document.getElementById('hist-down-bars');
    var upBars = document.getElementById('hist-up-bars');
    var downAscii = document.getElementById('hist-down-ascii');
    var upAscii = document.getElementById('hist-up-ascii');
    var meta = document.getElementById('hist-meta');
    if (!inputs[0] || !downAscii || !upAscii) return;

    function padLeft(s, w) {
      s = String(s);
      while (s.length < w) s = ' ' + s;
      return s;
    }

    function render() {
      var vals = inputs.map(function (el) {
        var v = parseInt(el.value, 10);
        return isNaN(v) || v < 0 ? 0 : v;
      });
      var maxVal = Math.max.apply(null, vals);
      var sum = vals.reduce(function (a, b) { return a + b; }, 0);
      var width = 1;
      for (var t = maxVal; t >= 10; t = Math.trunc(t / 10)) width++;

      var header = vals.map(function (v) { return padLeft(v, width); }).join(' ');
      var shownMax = Math.min(maxVal, 20);
      var truncated = maxVal > 20;

      var downLines = [header];
      for (var liv = 1; liv <= shownMax; liv++) {
        downLines.push(vals.map(function (v) { return padLeft(v >= liv ? '*' : '', width); }).join(' '));
      }
      if (truncated) downLines.push('... (' + (maxVal - 20) + ' righe omesse in anteprima)');
      downAscii.textContent = downLines.join('\n');

      var upLines = [];
      if (truncated) upLines.push('... (' + (maxVal - 20) + ' righe omesse in anteprima)');
      for (var lv = shownMax; lv >= 1; lv--) {
        upLines.push(vals.map(function (v) { return padLeft(v >= lv ? '*' : '', width); }).join(' '));
      }
      upLines.push(header);
      upAscii.textContent = upLines.join('\n');

      var denom = maxVal > 0 ? maxVal : 1;
      downBars.innerHTML = vals.map(function (v) {
        var h = Math.round((v / denom) * 96);
        return '<div class="hist-col"><span class="hist-lbl">' + v + '</span><div class="hist-bar-fill" style="height:' + h + 'px;"></div></div>';
      }).join('');
      upBars.innerHTML = vals.map(function (v) {
        var h = Math.round((v / denom) * 96);
        return '<div class="hist-col"><div class="hist-bar-fill" style="height:' + h + 'px;"></div><span class="hist-lbl">' + v + '</span></div>';
      }).join('');

      meta.textContent =
        'massimo = ' + maxVal + ' · larghezza colonna (%*d) = ' + width +
        ' · asterischi totali (= somma) = ' + sum;
    }

    inputs.forEach(function (el) { el.addEventListener('input', render); });
    document.querySelectorAll('[data-h]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-h').split(' ');
        parts.forEach(function (p, i) { if (inputs[i]) inputs[i].value = p; });
        render();
      });
    });
    document.querySelectorAll('[data-ho]').forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-ho');
        document.querySelectorAll('[data-ho]').forEach(function (x) { x.classList.toggle('is-playing', x === b); });
        downCard.hidden = mode === 'up';
        upCard.hidden = mode === 'down';
      });
    });
    render();
  }

  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Quale capacità minima serve per l\'array risultato nel prodotto di due polinomi di grado massimo 8?',
        opts: ['16', '17 (da x^0 a x^16)', '9'],
        answer: 1,
        why: 'Il grado massimo del prodotto è 8 + 8 = 16; includendo il termine noto x^0 occorrono 17 elementi.'
      },
      {
        q: 'Perché nel prodotto polinomiale si scrive risultato[i + j] += p[i] * q[j]; anziché = ?',
        opts: [
          'Perché più coppie (i, j) possono avere la stessa somma i + j e devono sommarsi nello stesso coefficiente.',
          'Solo per velocità.',
          'Perché = non funziona con double.'
        ],
        answer: 0,
        why: 'Esempio: in (2+3x)(4+5x) sia (0,1) sia (1,0) contribuiscono a x^1: 10 + 12 = 22.'
      },
      {
        q: 'Quale unica modifica trasforma l\'istogramma verso il basso in quello verso l\'alto?',
        opts: [
          'Cambiare v[j] >= livello in v[j] > livello.',
          'Invertire il ciclo dei livelli (da massimo a 1) e spostare la riga dei valori in fondo.',
          'Usare una matrice bidimensionale.'
        ],
        answer: 1,
        why: 'La condizione per stampare \'*\' resta v[j] >= livello in entrambi i casi.'
      },
      {
        q: 'A cosa serve il formato printf("%*d", larghezza, v[j]) negli istogrammi?',
        opts: [
          'A moltiplicare v[j] per larghezza.',
          'A specificare dinamicamente la larghezza minima della colonna per allineare numeri con più cifre.',
          'A stampare l\'indirizzo della variabile.'
        ],
        answer: 1,
        why: 'Insieme a %*s per "*" e "", mantiene tutte le colonne perfettamente allineate anche con 10 o 100.'
      },
      {
        q: 'Quanti asterischi compaiono complessivamente nell\'istogramma per l\'input 1 4 5 2 1?',
        opts: ['5', '13', '25'],
        answer: 1,
        why: 'La somma delle altezze è 1 + 4 + 5 + 2 + 1 = 13 asterischi, in entrambi gli orientamenti.'
      },
      {
        q: 'Come si rappresenta correttamente il polinomio P(x) = 5 − 2x³ in un array?',
        opts: ['{5, -2}', '{5, 0, 0, -2}', '{-2, 0, 0, 5}'],
        answer: 1,
        why: 'I coefficienti nulli intermedi di x e x² non vanno saltati, perché l\'indice corrisponde all\'esponente.'
      }
    ]);
  }

  function init() {
    initPolySim();
    initHistograms();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
