/**
 * Simulazioni interattive dedicate alla lezione:
 * Programmazione Laboratorio — 05.3 Array ordinati con sentinella e cifre presenti
 */
(function () {
  'use strict';

  var UI = window.LezioniUI;
  var esc = UI ? UI.esc : function (s) { return String(s); };

  /* ================= FIG. 1: VERIFICATORE ORDINE ================= */
  function initOrder() {
    var modeGroup = document.getElementById('ord-strict-btns');
    var input = document.getElementById('ord-in');
    var strip = document.getElementById('ord-strip');
    var ascCard = document.getElementById('ord-asc-card'), ascV = document.getElementById('ord-asc-v');
    var descCard = document.getElementById('ord-desc-card'), descV = document.getElementById('ord-desc-v');
    var resCard = document.getElementById('ord-res-card'), resV = document.getElementById('ord-res-v');
    var tbody = document.getElementById('ord-tbody');
    var note = document.getElementById('ord-note');
    if (!modeGroup || !input || !strip || !ascCard || !descCard || !resCard || !tbody || !note) return;

    var strict = false;

    function render() {
      var raw = input.value.trim();
      var vals = raw ? raw.split(/[\s,;]+/).filter(Boolean).map(Number).filter(function (v) { return isFinite(v) && Math.floor(v) === v; }) : [];
      var stopIdx = vals.indexOf(-1);
      if (stopIdx !== -1) vals = vals.slice(0, stopIdx);

      var asc = 1, desc = 1;
      var rows = [];
      var checkedUpTo = vals.length > 0 ? 0 : -1;

      for (var i = 1; i < vals.length && (asc || desc); i++) {
        var prev = vals[i - 1];
        var cur = vals[i];
        if (strict) {
          if (prev >= cur) asc = 0;
          if (prev <= cur) desc = 0;
        } else {
          if (prev > cur) asc = 0;
          if (prev < cur) desc = 0;
        }
        checkedUpTo = i;
        rows.push(
          '<tr><td class="num">' + i + '</td><td class="num">' + prev + '</td><td class="num">' + cur +
          '</td><td class="num">' + asc + '</td><td class="num">' + desc + '</td></tr>'
        );
      }

      var cells = vals.map(function (v, idx) {
        var cls = 'mem-cell' + (idx > checkedUpTo ? ' is-skip' : '');
        return '<div class="' + cls + '"><span class="mc-i">[' + idx + ']</span><span class="mc-v">' + v + '</span></div>';
      });
      cells.push('<div class="mem-cell is-stop"><span class="mc-i">[' + vals.length + ']</span><span class="mc-v">STOP</span></div>');
      strip.innerHTML = cells.join('');

      ascCard.className = asc ? 'out-card is-ok' : 'out-card';
      ascV.className = asc ? 'out-big ok-t' : 'out-big dim-t';
      ascV.textContent = String(asc);
      descCard.className = desc ? 'out-card is-ok' : 'out-card';
      descV.className = desc ? 'out-big ok-t' : 'out-big dim-t';
      descV.textContent = String(desc);

      if (asc) {
        resCard.className = 'out-card is-ok';
        resV.className = 'out-big ok-t';
        resV.textContent = strict ? 'Strettamente crescente' : 'Ordine crescente';
      } else if (desc) {
        resCard.className = 'out-card is-accent';
        resV.className = 'out-big accent-t';
        resV.textContent = strict ? 'Strettamente decrescente' : 'Ordine decrescente';
      } else {
        resCard.className = 'out-card is-risk';
        resV.className = 'out-big risk-t';
        resV.textContent = 'Nessun ordine';
      }

      tbody.innerHTML = rows.length
        ? rows.join('')
        : '<tr><td colspan="5" style="color: var(--text-dim);">Meno di 2 dati: nessuna coppia da confrontare, entrambi i flag restano a 1.</td></tr>';

      if (checkedUpTo < vals.length - 1) {
        note.textContent = 'Terminazione anticipata! All’indice ' + checkedUpTo + ' entrambi i flag sono 0; le celle tratteggiate non vengono esaminate.';
      } else if (asc && desc) {
        note.textContent = 'Entrambi i flag valgono 1: per priorità del primo if, ordinamentoArray.c stampa "ordine crescente".';
      } else {
        note.textContent = 'Scansione completata su ' + vals.length + ' dati prima della sentinella STOP (-1).';
      }
    }

    UI.tabs(modeGroup, 'button[data-st]', function (btn) {
      strict = btn.getAttribute('data-st') === 'strict';
      render();
    });
    input.addEventListener('input', render);
    document.querySelectorAll('button[data-od]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = btn.getAttribute('data-od');
        render();
      });
    });
    render();
  }

  /* ================= FIG. 2: CIFRE PRESENTI ================= */
  function initDigitsCheck() {
    var cifre = [3, 3, 0, 7, 4];
    var inN = document.getElementById('cf-in');
    var badge = document.getElementById('cf-badge');
    var arrEl = document.getElementById('cf-arr');
    var tbody = document.getElementById('cf-tbody');
    var note = document.getElementById('cf-note');
    if (!inN || !badge || !arrEl || !tbody || !note) return;

    function drawArr(hitIdx) {
      arrEl.innerHTML = cifre.map(function (v, idx) {
        return '<div class="mem-cell ' + (idx === hitIdx ? 'is-hit' : '') + '"><span class="mc-i">[' + idx + ']</span><span class="mc-v">' + v + '</span></div>';
      }).join('');
    }

    function render() {
      var n0 = Number(inN.value);
      if (inN.value.trim() === '' || !isFinite(n0) || Math.floor(n0) !== n0 || n0 <= 0 || !Number.isSafeInteger(n0)) {
        badge.className = 'chip risk';
        badge.textContent = 'Richiesto intero > 0';
        tbody.innerHTML = '<tr><td colspan="6" style="color: var(--risk);">Il ciclo do-while richiede un intero strettamente positivo e sicuro.</td></tr>';
        note.textContent = 'Valori <= 0 o oltre la precisione sicura vengono rifiutati.';
        drawArr(-1);
        return;
      }

      var num = n0, iter = 0, tutte = 1, lastHit = -1;
      var rows = [];
      while (num > 0 && tutte) {
        iter++;
        var rem = num % 10;
        var found = -1;
        for (var i = 0; i < cifre.length && found === -1; i++) {
          if (cifre[i] === rem) found = i;
        }
        var pres = found !== -1 ? 1 : 0;
        if (!pres) tutte = 0;
        lastHit = found;
        rows.push(
          '<tr><td class="num">' + iter + '</td><td class="num">' + num + '</td><td class="num">' + rem +
          '</td><td>' + (pres ? '<span class="chip ok">indice ' + found + '</span>' : '<span class="chip risk">assente!</span>') +
          '</td><td class="num">' + pres + '</td><td class="num">' + tutte + '</td></tr>'
        );
        num = Math.trunc(num / 10);
      }

      tbody.innerHTML = rows.join('');
      drawArr(lastHit);
      badge.className = tutte ? 'chip ok' : 'chip risk';
      badge.textContent = tutte ? 'Tutte presenti' : 'Non tutte presenti';

      if (tutte) {
        note.textContent = 'Tutte le cifre di ' + n0 + ' compaiono almeno una volta in {3, 3, 0, 7, 4} (ripetizioni ammesse!).';
      } else {
        note.textContent = num > 0
          ? 'Terminazione anticipata! tuttepresenti scende a 0 e il ciclo esce con num = ' + num + ' ancora da analizzare.'
          : 'Almeno una cifra di ' + n0 + ' non è presente in {3, 3, 0, 7, 4}.';
      }
    }

    inN.addEventListener('input', render);
    document.querySelectorAll('button[data-cf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inN.value = btn.getAttribute('data-cf');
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
        q: 'In int values[] = {7, 4, 5, 4, 2, STOP};, quali sono capacità fisica e dati significativi?',
        opts: ['Capacità 5, dati 5', 'Capacità 6, dati 5', 'Capacità 6, dati 6'],
        answer: 1,
        why: 'La sentinella STOP occupa una cella dell’array ma non fa parte dei dati da elaborare.'
      },
      {
        q: 'Perché occorre scrivere while (n < capacita && values[n] != STOP) e non l’inverso?',
        opts: [
          'Per la valutazione in cortocircuito di &&: controlla prima che n sia un indice valido prima di leggere values[n].',
          'Perché != ha precedenza inferiore a <.',
          'Non cambia nulla.'
        ],
        answer: 0,
        why: 'Se STOP mancasse, invertire l’ordine causerebbe un accesso fuori dai limiti.'
      },
      {
        q: 'Perché il ciclo di confronto delle coppie adiacenti in ordinamentoArray.c parte da i = 1?',
        opts: [
          'Per ignorare il primo elemento.',
          'Perché ogni iterazione confronta values[i] con il precedente values[i - 1]; partire da 0 accederebbe a [-1].',
          'Perché in C gli array iniziano da 1.'
        ],
        answer: 1,
        why: 'Per n elementi validi ci sono al massimo n - 1 coppie consecutive.'
      },
      {
        q: 'Perché nella condizione del ciclo si usa (is_ascending || is_descending) e non &&?',
        opts: [
          'Perché basta che almeno uno dei due ordini sia ancora possibile per dover proseguire la verifica.',
          'Perché i due flag sono sempre entrambi uguali a 1.',
          'Perché && non è ammesso nel for.'
        ],
        answer: 0,
        why: 'Con && il ciclo si fermerebbe troppo presto su una sequenza come 1, 3, 2.'
      },
      {
        q: 'Cosa stampa ordinamentoArray.c su una sequenza costante come {5, 5, 5, STOP}?',
        opts: [
          'Nessun ordine.',
          'Ordine crescente (perché entrambi i flag valgono 1 e il primo if controlla is_ascending).',
          'Errore.'
        ],
        answer: 1,
        why: 'Confronti non stretti ammettono elementi uguali e lasciano entrambi i flag a 1.'
      },
      {
        q: 'Con cifre = {3, 3, 0, 7, 4} e num = 3333, cosa restituisce cifrearray.c?',
        opts: [
          'Non tutte presenti (ci sono solo due 3).',
          'Tutte presenti (verifica presenza, non quantità di occorrenze).',
          'Errore di input.'
        ],
        answer: 1,
        why: 'Ogni ricerca interna riparte da i = 0 senza contrassegnare le posizioni già usate.'
      },
      {
        q: 'Quale differenza di inizializzazione distingue presente da tuttepresenti in cifrearray.c?',
        opts: [
          'Entrambi partono da 1 una sola volta.',
          'presente va azzerato (0) prima di ogni nuova cifra; tuttepresenti parte da 1 una sola volta all’inizio.',
          'tuttepresenti va rimesso a 1 dopo ogni cifra trovata.'
        ],
        answer: 1,
        why: 'Dimenticare presente = 0 farebbe saltare la ricerca delle cifre successive alla prima trovata.'
      },
      {
        q: 'Perché in cifrearray.c si salva copianum = num; prima del ciclo while?',
        opts: [
          'Perché le divisioni per 10 riducono num fino a 0 e serve il valore originale per la stampa finale.',
          'Per evitare la divisione per zero.',
          'Per convertire int in double.'
        ],
        answer: 0,
        why: 'Senza copia non sarebbe più disponibile il numero inserito dall’utente.'
      }
    ]);
  }

  function init() {
    initOrder();
    initDigitsCheck();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
