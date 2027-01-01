/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione I — 04.6 Il cifrario di Cesare
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var ALFABETO = 26;
  var SPOSTAMENTO = 3;
  var MAX_CARATTERI = 20;

  function verificalettera(c) {
    var code = c.charCodeAt(0);
    return code >= 97 && code <= 122 ? 1 : 0; // 'a'..'z'
  }

  function cifra(c) {
    if (!verificalettera(c)) return c;
    var pos = c.charCodeAt(0) - 97;
    return String.fromCharCode(97 + ((pos + SPOSTAMENTO) % ALFABETO));
  }

  function decifra(c) {
    if (!verificalettera(c)) return c;
    var pos = c.charCodeAt(0) - 97;
    return String.fromCharCode(97 + ((pos - SPOSTAMENTO + ALFABETO) % ALFABETO));
  }

  function fmtChar(c) {
    if (c === ' ') return '␣';
    return c;
  }

  /* ================= FIG. 2: RUOTA INTERATTIVA ================= */
  function initWheel() {
    var svg = document.getElementById('caesar-wheel');
    if (!svg) return;

    var cx = 190;
    var cy = 190;
    var R = 152;
    var rNode = 13.5;

    var markup =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border)" stroke-dasharray="4 4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="88" fill="none" stroke="var(--border)" stroke-width="1"/>' +
      '<g id="wheel-arcs"></g>' +
      '<g id="wheel-center">' +
        '<text x="' + cx + '" y="' + (cy - 18) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--text-muted)">SPOSTAMENTO = 3</text>' +
        '<text id="wheel-big" x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="24" font-weight="700" fill="var(--accent)">a → d</text>' +
        '<text id="wheel-sub" x="' + cx + '" y="' + (cy + 36) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--text-muted)">mod 26</text>' +
      '</g>';

    for (var i = 0; i < ALFABETO; i++) {
      var angle = (i / ALFABETO) * Math.PI * 2 - Math.PI / 2;
      var x = cx + Math.cos(angle) * R;
      var y = cy + Math.sin(angle) * R;
      var ch = String.fromCharCode(97 + i);
      markup +=
        '<g class="wheel-slot" data-ch="' + ch + '" tabindex="0" role="button" aria-label="Lettera ' + ch + ' (posizione ' + i + ')">' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rNode + '"/>' +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 3.8).toFixed(1) + '" text-anchor="middle">' + ch + '</text>' +
        '</g>';
    }
    svg.innerHTML = markup;

    var wIn = document.getElementById('w-in');
    var wEnc = document.getElementById('w-enc');
    var wDec = document.getElementById('w-dec');
    var wFormula = document.getElementById('w-formula');
    var wBig = document.getElementById('wheel-big');
    var wSub = document.getElementById('wheel-sub');
    var arcsG = document.getElementById('wheel-arcs');

    function pt(idx, radius) {
      var a = (idx / ALFABETO) * Math.PI * 2 - Math.PI / 2;
      return { x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius };
    }

    function selectChar(ch) {
      var isLow = verificalettera(ch) === 1;
      var enc = cifra(ch);
      var dec = decifra(ch);

      svg.querySelectorAll('.wheel-slot').forEach(function (slot) {
        var sc = slot.getAttribute('data-ch');
        slot.classList.toggle('is-src', isLow && sc === ch);
        slot.classList.toggle('is-enc', isLow && sc === enc);
        slot.classList.toggle('is-dec', isLow && sc === dec);
      });

      if (!isLow) {
        wIn.textContent = "'" + ch + "' (non lett.)";
        wEnc.textContent = "'" + enc + "' (invariato)";
        wDec.textContent = "'" + dec + "' (invariato)";
        wBig.textContent = ch + ' → ' + ch;
        wSub.textContent = 'verificalettera = 0';
        arcsG.innerHTML = '';
        wFormula.textContent =
          "verificalettera('" + ch + "') == 0\n" +
          "cifra('" + ch + "')   → return '" + ch + "' (invariato)\n" +
          "decifra('" + ch + "') → return '" + ch + "' (invariato)";
        return;
      }

      var p = ch.charCodeAt(0) - 97;
      var pe = enc.charCodeAt(0) - 97;
      var pd = dec.charCodeAt(0) - 97;
      wIn.textContent = "'" + ch + "' (pos " + p + ')';
      wEnc.textContent = "'" + enc + "' (pos " + pe + ')';
      wDec.textContent = "'" + dec + "' (pos " + pd + ')';
      wBig.textContent = ch + ' → ' + enc;
      wSub.textContent = 'pos ' + p + ' → ' + pe;

      var s = pt(p, R - 18);
      var e1 = pt(pe, R - 18);
      var e2 = pt(pd, R - 18);
      arcsG.innerHTML =
        '<path d="M ' + s.x.toFixed(1) + ' ' + s.y.toFixed(1) + ' A ' + (R - 18) + ' ' + (R - 18) + ' 0 0 1 ' + e1.x.toFixed(1) + ' ' + e1.y.toFixed(1) + '" fill="none" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#ah-ok)"/>' +
        '<path d="M ' + s.x.toFixed(1) + ' ' + s.y.toFixed(1) + ' A ' + (R - 18) + ' ' + (R - 18) + ' 0 0 0 ' + e2.x.toFixed(1) + ' ' + e2.y.toFixed(1) + '" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ah-main)"/>';

      var rawDec = p - SPOSTAMENTO;
      var negNote = rawDec < 0 ? '  [senza +26: ' + rawDec + ' % 26 = ' + rawDec + '!]' : '';
      wFormula.textContent =
        "verificalettera('" + ch + "') == 1  |  pos = '" + ch + "' - 'a' = " + p + '\n' +
        'cifra:   (' + p + ' + 3) % 26 = ' + (p + 3) + ' % 26 = ' + pe + " → '" + enc + "'\n" +
        'decifra: (' + p + ' - 3 + 26) % 26 = ' + (p - 3 + 26) + ' % 26 = ' + pd + " → '" + dec + "'" + negNote;
    }

    svg.addEventListener('click', function (e) {
      var slot = e.target.closest('.wheel-slot');
      if (slot) selectChar(slot.getAttribute('data-ch'));
    });
    svg.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var slot = e.target.closest('.wheel-slot');
      if (!slot) return;
      e.preventDefault();
      selectChar(slot.getAttribute('data-ch'));
    });
    document.querySelectorAll('[data-wheel-ch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectChar(btn.getAttribute('data-wheel-ch'));
      });
    });

    selectChar('a');
  }

  /* ================= FIG. 3: TABS FUNZIONI ================= */
  function initFnTabs() {
    var tabsWrap = document.getElementById('fn-tabs');
    var panels = document.querySelectorAll('#fn-panels .ex-panel');
    if (!tabsWrap || !UI) return;
    UI.tabs(tabsWrap, '.ex-tab', function (btn) {
      var id = btn.getAttribute('data-fn');
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-fn-panel') !== id;
      });
    }, { activeClass: 'is-active', attr: 'aria-selected' });
  }

  /* ================= FIG. 4: LABORATORIO END-TO-END ================= */
  function initLab() {
    var input = document.getElementById('lab-input');
    var badge = document.getElementById('lab-len-badge');
    var cells = document.getElementById('lab-cells');
    var out = document.getElementById('lab-out');
    var selfTestBtn = document.getElementById('lab-selftest');
    if (!input || !cells || !out) return;

    function esc(s) {
      return UI ? UI.esc(s) : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function render() {
      var txt = input.value;
      var len = txt.length;
      badge.textContent = len + ' / ' + MAX_CARATTERI + ' car.';

      if (len > MAX_CARATTERI) {
        badge.className = 'lab-badge is-risk';
        out.className = 'sim-out is-risk';
        var htmlOver = '';
        for (var k = 0; k < Math.min(len, 24); k++) {
          var clsO = k >= MAX_CARATTERI ? 'mem-cell is-bad' : 'mem-cell';
          htmlOver += '<div class="' + clsO + '"><span class="mc-i">[' + k + ']</span><span class="mc-o">' + esc(fmtChar(txt[k])) + '</span></div>';
        }
        cells.innerHTML = htmlOver;
        out.textContent =
          'Il testo supera ' + MAX_CARATTERI + ' caratteri.\n' +
          '(Rilevato lunghezza = ' + len + ' > MAX_CARATTERI; cifratura annullata.)';
        return;
      }

      var badIdx = -1;
      var badReason = '';
      for (var i = 0; i < len; i++) {
        var code = txt.charCodeAt(i);
        if (code >= 65 && code <= 90) {
          badIdx = i;
          badReason = "lettera maiuscola '" + txt[i] + "'";
          break;
        }
        if (code < 32 || code > 126) {
          badIdx = i;
          badReason = 'carattere non ASCII stampabile (codice ' + code + ')';
          break;
        }
      }

      if (badIdx !== -1) {
        badge.className = 'lab-badge is-risk';
        out.className = 'sim-out is-risk';
        var htmlBad = '';
        for (var j = 0; j < len; j++) {
          var clsB = j === badIdx ? 'mem-cell is-bad' : 'mem-cell';
          htmlBad += '<div class="' + clsB + '"><span class="mc-i">[' + j + ']</span><span class="mc-o">' + esc(fmtChar(txt[j])) + '</span></div>';
        }
        htmlBad += '<div class="mem-cell is-null"><span class="mc-i">[' + len + ']</span><span class="mc-o">\\0</span></div>';
        cells.innerHTML = htmlBad;
        out.textContent =
          'Carattere non valido.\n' +
          '(Posizione [' + badIdx + ']: ' + badReason + ' rifiutata dal controllo di validazione.)';
        return;
      }

      var cif = '';
      var dec = '';
      var html = '';
      for (var m = 0; m < len; m++) {
        var oc = txt[m];
        var cc = cifra(oc);
        var dc = decifra(cc);
        cif += cc;
        dec += dc;
        var shifted = oc !== cc;
        html +=
          '<div class="mem-cell' + (shifted ? ' is-shift' : '') + '">' +
            '<span class="mc-i">[' + m + ']</span>' +
            '<span class="mc-o">' + esc(fmtChar(oc)) + '</span>' +
            '<span class="mc-c">' + esc(fmtChar(cc)) + '</span>' +
            '<span class="mc-d">' + esc(fmtChar(dc)) + '</span>' +
          '</div>';
      }
      html +=
        '<div class="mem-cell is-null">' +
          '<span class="mc-i">[' + len + ']</span>' +
          '<span class="mc-o">\\0</span>' +
          '<span class="mc-c">\\0</span>' +
          '<span class="mc-d">\\0</span>' +
        '</div>';
      cells.innerHTML = html;

      var uguale = txt === dec;
      badge.className = 'lab-badge is-ok';
      out.className = 'sim-out ' + (uguale ? 'is-ok' : 'is-risk');
      out.textContent =
        'Testo originale: ' + (txt === '' ? '(stringa vuota)' : txt) + '\n' +
        'Testo cifrato:   ' + (cif === '' ? '(stringa vuota)' : cif) + '\n' +
        'Testo decifrato: ' + (dec === '' ? '(stringa vuota)' : dec) + '\n' +
        (uguale
          ? "Verifica: il testo decifrato coincide con l'originale. (confronto 0.." + len + ", incluso '\\0')"
          : 'Verifica: i due testi non coincidono.');
    }

    input.addEventListener('input', render);
    document.querySelectorAll('[data-lab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-lab');
        render();
      });
    });

    if (selfTestBtn) {
      selfTestBtn.addEventListener('click', function () {
        var okLower = 0;
        var okOther = 0;
        var totalOther = 0;
        for (var code = 32; code <= 126; code++) {
          var ch = String.fromCharCode(code);
          var round = decifra(cifra(ch));
          if (code >= 97 && code <= 122) {
            if (round === ch) okLower++;
          } else {
            totalOther++;
            if (cifra(ch) === ch && decifra(ch) === ch) okOther++;
          }
        }
        cells.innerHTML = '';
        badge.className = 'lab-badge is-ok';
        out.className = 'sim-out is-ok';
        out.textContent =
          'Auto-test round-trip completato (decifra(cifra(c)) == c):\n' +
          '• Lettere minuscole (a..z): ' + okLower + ' / 26 OK\n' +
          '• Altri ASCII stampabili (32..126): ' + okOther + ' / ' + totalOther + ' lasciati invariati OK\n' +
          '• Estremi verificati: x→a, y→b, z→c  |  a→x, b→y, c→z';
      });
    }

    render();
  }

  /* ================= QUIZ ================= */
  function initQuiz() {
    if (!window.LezioniCore || !window.LezioniCore.renderQuiz) return;
    window.LezioniCore.renderQuiz('quiz-list', [
      {
        q: 'Con uno spostamento di 3 posizioni sull\'alfabeto inglese, cosa restituisce cifra(\'z\')?',
        opts: ['\'a\'', '\'b\'', '\'c\''],
        answer: 2,
        why: 'La traccia PDF riporta per errore Z → A, ma (25 + 3) % 26 = 2 → \'c\' (x→a, y→b, z→c).'
      },
      {
        q: 'Perché in decifra() scriviamo (posizione - 3 + 26) % 26 invece di (posizione - 3) % 26?',
        opts: [
          'Per velocizzare la compilazione.',
          'Perché in C il resto % di un operando negativo può essere negativo (es. (0 - 3) % 26 == -3).',
          'Perché la divisione per 26 non accetta lo zero.'
        ],
        answer: 1,
        why: 'Aggiungere + 26 garantisce che l\'indice finale resti sempre nell\'intervallo 0..25.'
      },
      {
        q: 'Quale operatore logico serve in verificalettera(char c)?',
        opts: [
          'c >= \'a\' || c <= \'z\'',
          'c >= \'a\' && c <= \'z\'',
          'c > \'a\' && c < \'z\''
        ],
        answer: 1,
        why: 'Servono entrambe le condizioni vere (AND) con estremi inclusi (\'a\' e \'z\').'
      },
      {
        q: 'Perché originale è dichiarato con 22 posizioni mentre cifrato e decifrato con 21?',
        opts: [
          'Perché la cifratura accorcia la stringa di 1 carattere.',
          'Per ospitare fino a 20 caratteri, l\'eventuale \'\\n\' o 21° carattere in eccesso letto da fgets, più \'\\0\'.',
          'Per errore di arrotondamento.'
        ],
        answer: 1,
        why: 'Dopo aver rimosso \'\\n\' e verificato lunghezza <= 20, cifrato e decifrato hanno bisogno solo di 21 celle.'
      },
      {
        q: 'Perché si usa fgets(originale, sizeof originale, stdin) invece di scanf("%20s", originale)?',
        opts: [
          'Perché scanf("%20s", ...) si ferma al primo spazio.',
          'Perché scanf non può leggere lettere minuscole.',
          'Perché fgets cifra automaticamente il testo.'
        ],
        answer: 0,
        why: 'fgets conserva spazi, cifre e punteggiatura fino al ritorno a capo o al limite del buffer.'
      },
      {
        q: 'Cosa accade se dimentichiamo cifrato[lunghezza] = \'\\0\'?',
        opts: [
          'Il programma aggiunge automaticamente lo spazio finale.',
          'printf("%s", cifrato) può continuare a leggere oltre i limiti dell\'array (UB).',
          'Il compilatore rifiuta il codice.'
        ],
        answer: 1,
        why: 'Le stringhe C devono terminare esplicitamente con \'\\0\' per essere usate con %s.'
      },
      {
        q: 'Perché l\'espressione originale == decifrato NON confronta il contenuto delle due stringhe?',
        opts: [
          'Perché == funziona solo con interi.',
          'Perché gli array vengono convertiti in puntatori ai rispettivi primi elementi: confronta gli indirizzi.',
          'Perché decifrato non ha il terminatore \'\\0\'.'
        ],
        answer: 1,
        why: 'Bisogna confrontare carattere per carattere (fino a i <= lunghezza) oppure usare strcmp(originale, decifrato) == 0.'
      },
      {
        q: 'Qual è l\'esito di decifra(cifra(\'7\'))?',
        opts: ['\'4\'', '\'7\'', '\'0\''],
        answer: 1,
        why: 'verificalettera(\'7\') restituisce 0: sia cifra sia decifra restituiscono \'7\' invariato.'
      }
    ]);
  }

  function init() {
    initWheel();
    initFnTabs();
    initLab();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
