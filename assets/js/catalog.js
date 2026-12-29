/**
 * Registro centrale dei corsi, moduli e lezioni — Università di Verona.
 * Per aggiungere una nuova unità, aggiungi un oggetto in `lessons`
 * dentro il modulo del corso corrispondente (o crea un nuovo modulo).
 * Usare uno script globale garantisce il funzionamento anche aprendo index.html via file://.
 */
window.LEZIONI_CATALOG = {
  siteTitle: "Università di Verona",
  siteShort: "UV",
  programLabel: "Laurea in Informatica · Dispense visive e interattive",
  siteSubtitle: "Raccolta modulare dei corsi universitari con diagrammi interattivi, simulazioni passo-passo e verifiche pratiche.",
  courses: [
    {
      id: "programmazione-1",
      code: "PROG I",
      title: "Programmazione I",
      shortTitle: "Programmazione I",
      area: "Informatica",
      folder: "corsi/programmazione-1",
      description: "Dai fondamenti dell'informatica e degli algoritmi alle strutture di controllo, variabili, logica booleana e programmazione in linguaggio C.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Algoritmi e risoluzione dei problemi",
          description: "Dai fondamenti dell'informatica e degli algoritmi alla loro rappresentazione grafica, tracing ed esercizi avanzati.",
          lessons: [
            {
              id: "programmazione-1/01.1",
              code: "01.1",
              title: "Fondamenti dell'informatica e degli algoritmi",
              href: "corsi/programmazione-1/01-1-fondamenti-informatica-algoritmi.html",
              slides: "Slide 1–14 e 58–61",
              summary: "Dato e informazione, calcolatore, definizione e proprietà degli algoritmi, specifica–algoritmo–programma, flusso di controllo vs esecuzione e architettura dell'esecutore.",
              sections: 9,
              figures: 13,
              readTime: "18 min",
              status: "available",
              topics: ["informatica", "dati", "algoritmo", "diagramma di flusso", "cpu", "bus", "memoria", "proprietà"]
            },
            {
              id: "programmazione-1/01.2",
              code: "01.2",
              title: "Variabili, diagrammi di flusso e sequenza",
              href: "corsi/programmazione-1/01-2-variabili-diagrammi-flusso-sequenza.html",
              slides: "Slide 15–24 + 6 esercizi",
              summary: "Variabili e costanti, assegnamento, operatori aritmetici (/ e %), confronto e logici, Leggi/Scrivi, blocchi dei diagrammi di flusso e sei esercizi svolti sulla sequenza.",
              sections: 8,
              figures: 10,
              readTime: "22 min",
              status: "available",
              topics: ["variabili", "costanti", "assegnamento", "operatori", "divisione intera", "modulo", "leggi", "scrivi", "diagramma di flusso", "sequenza", "esercizi"]
            },
            {
              id: "programmazione-1/01.3",
              code: "01.3",
              title: "Algebra di Boole",
              href: "corsi/programmazione-1/01-3-algebra-di-boole.html",
              slides: "Slide 62–74",
              summary: "Valori di verità, variabili logiche, operatori AND/OR/NOT, intervalli e condizioni composte, precedenza, tabelle di verità, equivalenza, leggi di De Morgan e proprietà booleane.",
              sections: 10,
              figures: 9,
              readTime: "20 min",
              status: "available",
              topics: ["algebra di boole", "and", "or", "not", "tabelle di verità", "de morgan", "equivalenza", "proprietà", "condizioni", "intervalli"]
            },
            {
              id: "programmazione-1/01.4",
              code: "01.4",
              title: "Selezione",
              href: "corsi/programmazione-1/01-4-selezione.html",
              slides: "Slide 25–27 + 10 esercizi",
              summary: "Selezione semplice, doppia e annidata, condizioni semplici e composte, casi limite, validazione dell'input e dieci esercizi svolti con diagrammi di flusso interattivi.",
              sections: 5,
              figures: 4,
              readTime: "25 min",
              status: "available",
              topics: ["selezione", "semplice", "doppia", "annidata", "casi limite", "valore assoluto", "equazione", "anno bisestile", "terna pitagorica", "triangolo"]
            },
            {
              id: "programmazione-1/01.5",
              code: "01.5",
              title: "Iterazione e programmazione strutturata",
              href: "corsi/programmazione-1/01-5-iterazione-programmazione-strutturata.html",
              slides: "Slide 28–34 + 6 esercizi",
              summary: "Cicli a condizione iniziale (while) e finale (do...while), contatori e accumulatori, terminazione, teorema di Böhm-Jacopini e sei esercizi svolti con tracing interattivo.",
              sections: 7,
              figures: 6,
              readTime: "26 min",
              status: "available",
              topics: ["iterazione", "ciclo", "while", "do-while", "contatore", "accumulatore", "terminazione", "bohm-jacopini", "fattoriale", "somma"]
            },
            {
              id: "programmazione-1/01.6",
              code: "01.6",
              title: "Tracing e verifica degli algoritmi",
              href: "corsi/programmazione-1/01-6-tracing-verifica-algoritmi.html",
              slides: "Slide 35–57",
              summary: "Tracing passo per passo, moltiplicazione mediante somme ripetute, quattro raffinamenti successivi (da do...while a tutti gli interi), invariante del ciclo e verifica dei casi limite.",
              sections: 10,
              figures: 5,
              readTime: "24 min",
              status: "available",
              topics: ["tracing", "verifica", "somme ripetute", "raffinamento successivo", "do-while", "while", "segno", "invariante", "casi limite"]
            },
            {
              id: "programmazione-1/01.7",
              code: "01.7",
              title: "Algoritmi ed esercizi avanzati",
              href: "corsi/programmazione-1/01-7-algoritmi-esercizi-avanzati.html",
              slides: "Esercitazioni PDF (03–04)",
              summary: "Strategie risolutive fondamentali e 11 algoritmi completi: media, massimo, somma tra estremi, MCD/mcm, sentinella, numeri primi, filtro vocali, frequenza massimo, terne consecutive, distributore e potenze.",
              sections: 13,
              figures: 12,
              readTime: "35 min",
              status: "available",
              topics: ["media", "massimo", "minimo", "sentinella", "mcd", "mcm", "numero primo", "vocali", "frequenza", "terne pitagoriche", "finestra scorrevole", "distributore", "potenza"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "02",
          code: "Modulo 02",
          title: "Il linguaggio C",
          description: "Introduzione al linguaggio C, struttura di un programma, tipi di dato, input/output, cast, costanti simboliche e primi esercizi completi compilabili.",
          lessons: [
            {
              id: "programmazione-1/02.1",
              code: "02.1",
              title: "Introduzione al linguaggio C",
              href: "corsi/programmazione-1/02-1-introduzione-linguaggio-c.html",
              slides: "PDF 01 (pag. 1–23, 59–61)",
              summary: "Caratteristiche del C, compilazione, Hello World anatomizzato, commenti e indentazione, macchina astratta (CPU/BUS/memoria/stdin/stdout), area del cerchio e sintassi vs semantica.",
              sections: 9,
              figures: 5,
              readTime: "22 min",
              status: "available",
              topics: ["linguaggio c", "hello world", "main", "stdio.h", "printf", "scanf", "macchina astratta", "sintassi", "semantica", "compilazione"]
            },
            {
              id: "programmazione-1/02.2",
              code: "02.2",
              title: "Primi programmi ed esercizi in C (1.4–1.8)",
              href: "corsi/programmazione-1/02-2-primi-programmi-esercizi-c.html",
              slides: "PDF 04 (pag. 4–6, Es. 1.4–1.8)",
              summary: "Corrispondenza pseudocodice–C, tipi e specificatori, divisione e cast, #define, compilazione GCC e cinque programmi completi: radianti, velocità, distributore con monete, parte intera/decimale e pari/dispari.",
              sections: 10,
              figures: 6,
              readTime: "28 min",
              status: "available",
              topics: ["c17", "tipi di dato", "scanf", "printf", "cast", "define", "gcc", "radianti", "velocità", "distributore", "pari dispari"]
            },
            {
              id: "programmazione-1/02.3",
              code: "02.3",
              title: "Variabili, tipi di dato, costanti e operatori",
              href: "corsi/programmazione-1/02-3-variabili-tipi-costanti-operatori.html",
              slides: "PDF 01 (pag. 24–43, 52–58)",
              summary: "Dichiarazione e nomi, tipi int/float/double/char, IEEE 754, ASCII ed escape, macro #define, precedenza e associatività, conversioni implicite, cast esplicito e operazioni sui caratteri.",
              sections: 10,
              figures: 5,
              readTime: "30 min",
              status: "available",
              topics: ["variabili", "tipi", "int", "float", "double", "char", "ascii", "escape", "define", "precedenza", "associatività", "cast", "conversioni"]
            },
            {
              id: "programmazione-1/02.4",
              code: "02.4",
              title: "Input, output e programmazione sequenziale",
              href: "corsi/programmazione-1/02-4-input-output-programmazione-sequenziale.html",
              slides: "PDF 01 (pag. 44–51, 59–61) · PDF 02",
              summary: "Modello IPO, printf e specificatori, scanf e operatore &, differenza tra %f e %lf, buffer con %c, errori sintattici/logici/runtime e nove esercizi sequenziali svolti e interattivi.",
              sections: 6,
              figures: 7,
              readTime: "34 min",
              status: "available",
              topics: ["ipo", "printf", "scanf", "indirizzo", "lf", "buffer", "c", "sequenziale", "errori", "cerchio", "fahrenheit", "minuti", "secondi", "media", "portafoglio"]
            },
            {
              id: "programmazione-1/02.5",
              code: "02.5",
              title: "Strutture di selezione",
              href: "corsi/programmazione-1/02-5-strutture-di-selezione.html",
              slides: "PDF 01_strutture_controllo (pag. 1–15)",
              summary: "Costrutti if, if-else, else if e selezioni annidate, valori di verità (0 / ≠0), operatori relazionali e logici (&&, ||, !), corto circuito, precedenza, dangling else ed errori classici.",
              sections: 11,
              figures: 6,
              readTime: "30 min",
              status: "available",
              topics: ["selezione", "if", "else", "else if", "annidamento", "relazionali", "logici", "corto circuito", "precedenza", "dangling else", "valore assoluto", "voto"]
            },
            {
              id: "programmazione-1/02.6",
              code: "02.6",
              title: "Esercizi sulle strutture di selezione (1–10)",
              href: "corsi/programmazione-1/02-6-esercizi-strutture-selezione.html",
              slides: "PDF 02 (3 es.) · PDF 03 (7 es.)",
              summary: "Tutti i dieci esercizi condizionali in C: multipli con corto circuito, caratteri consecutivi, triangolo, valore assoluto, anno bisestile, esame, massimo, segno, equazione 1° grado e voto.",
              sections: 2,
              figures: 2,
              readTime: "32 min",
              status: "available",
              topics: ["esercizi", "multipli", "caratteri consecutivi", "triangolo", "valore assoluto", "bisestile", "promosso", "maggiore", "segno", "equazione", "voto"]
            }
          ],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "analisi-1",
      code: "AN I",
      title: "Analisi I",
      shortTitle: "Analisi I",
      area: "Matematica",
      folder: "corsi/analisi-1",
      description: "Numeri reali, successioni, limiti, continuità, calcolo differenziale e integrale per funzioni di una variabile reale.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Analisi I (definizioni, grafici dinamici, dimostrazioni guidate ed esercizi svolti).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "algebra-lineare",
      code: "ALG L",
      title: "Algebra Lineare",
      shortTitle: "Algebra Lineare",
      area: "Matematica",
      folder: "corsi/algebra-lineare",
      description: "Vettori, matrici, sistemi lineari, spazi vettoriali, applicazioni lineari, autovalori, autovettori e diagonalizzazione.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Algebra Lineare (matrici, riduzioni di Gauss, visualizzazioni geometriche ed esercizi).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "matematica-di-base",
      code: "MAT B",
      title: "Matematica di Base",
      shortTitle: "Matematica di Base",
      area: "Matematica",
      folder: "corsi/matematica-di-base",
      description: "Insiemi, logica proposizionale, relazioni, funzioni, induzione, combinatoria elementare e basi di aritmetica.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Matematica di Base (teoria degli insiemi, dimostrazioni per induzione ed esercizi).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "easo",
      code: "EASO",
      title: "Elementi di architettura e sistemi operativi (EASO)",
      shortTitle: "EASO",
      area: "Sistemi",
      folder: "corsi/easo",
      description: "Architettura degli elaboratori, rappresentazione binaria, CPU, gerarchia di memoria, processi, scheduling e gestione delle risorse.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Elementi di architettura e sistemi operativi (EASO).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    }
  ]
};
