/* Frammento 132 Voigt — «Orgoglio di madre» (pag. 505, T8.3)
   I numeri k sono gli ID interni delle corrispondenze: non vengono mostrati. */
window.Saffo = window.Saffo || {};
Saffo.data = Saffo.data || {};

Saffo.data.fragment132 = {
  id: "frammento-132",
  greek: [
    [
      { t: "Ἔστι", k: 1 }, { t: " " }, { t: "μοι", k: 2 }, { t: " " },
      { t: "κάλα", k: 3 }, { t: " " }, { t: "πάις", k: 4 }, { t: " " },
      { t: "χρυσίοισιν", k: 5 }, { t: " " }, { t: "ἀνθέμοισιν", k: 6 }
    ],
    [
      { t: "ἐμφέρη<ν>", k: 7 }, { t: "· " }, { t: "ἔχοισα", k: 8 }, { t: " " },
      { t: "μόρφαν", k: 9 }, { t: " " }, { t: "Κλέις", k: 10 }, { t: " " },
      { t: "< >", lacuna: true }, { t: " " }, { t: "ἀγαπάτα", k: 11 }, { t: "," }
    ],
    [
      { t: "ἀντὶ", k: 12 }, { t: " " }, { t: "τὰς", k: 13 }, { t: " " },
      { t: "ἐγὼ", k: 14 }, { t: "ὐδὲ", k: 15 }, { t: " " },
      { t: "Λυδίαν", k: 16 }, { t: " " }, { t: "παῖσαν", k: 17 }, { t: " " },
      { t: "οὐδ'", k: 18 }, { t: " " }, { t: "ἐράνναν", k: 19 }, { t: "..." }
    ]
  ],

  /* Nostra traduzione letterale (testo del documento), divisa in tre righe
     allineate ai tre versi greci. I gruppi con `parts` sono espressioni
     composte: il k esterno evidenzia l'intera espressione. */
  literal: [
    /* v. 1 */ [
      { t: "Ho", k: 1 }, { t: " " }, { t: "[mi è]", k: 2 }, { t: " una " },
      { t: "bella", k: 3 }, { t: " " }, { t: "figlia", k: 4 }, { t: "," }
    ],
    /* v. 2 */ [
      { t: "somigliante", k: 7 }, { t: " " }, { t: "a fiori", k: 6 }, { t: " " },
      { t: "d'oro", k: 5 }, { t: " " },
      { k: 8, parts: [
        { t: "nell'aspetto", k: 9 }, { t: " " }, { t: "[per la forma]", k: 9 }
      ] },
      { t: " " }, { t: "simile", k: 7 }, { t: ", " },
      { t: "Cleide", k: 10 }, { t: " " }, { t: "l'amata", k: 11 }, { t: "," }
    ],
    /* v. 3 */ [
      { t: "in cambio", k: 12 }, { t: " " }, { t: "della quale", k: 13 }, { t: " " },
      { t: "io", k: 14 }, { t: " " }, { t: "né", k: 15 }, { t: " " },
      { t: "la Lidia", k: 16 }, { t: " " }, { t: "tutta quanta", k: 17 }, { t: " " },
      { t: "né", k: 18 }, { t: " " }, { t: "l'amabile", k: 19 },
      { t: " [terra/città]..." }
    ]
  ],

  book: "Ho una bella bambina, che somiglia a fiori d'oro, Kleis, il mio tesoro, in cambio della quale io non vorrei tutta quanta la Lidia né l'amabile...",

  /* Legenda sintetica (testo del documento) */
  gloss: {
    1:  { el: "Ἔστι", it: "Ho / c'è" },
    2:  { el: "μοι", it: "a me (dativo di possesso)" },
    3:  { el: "κάλα", it: "bella" },
    4:  { el: "πάις", it: "bambina / figlia" },
    5:  { el: "χρυσίοισιν", it: "d'oro / aurei" },
    6:  { el: "ἀνθέμοισιν", it: "a fiori" },
    7:  { el: "ἐμφέρη<ν>", it: "simile / somigliante" },
    8:  { el: "ἔχοισα", it: "che ha / avente (participio eolico)" },
    9:  { el: "μόρφαν", it: "nell'aspetto / per la forma" },
    10: { el: "Κλέις", it: "Cleide" },
    11: { el: "ἀγαπάτα", it: "l'amata / la diletta" },
    12: { el: "ἀντὶ", it: "in cambio di" },
    13: { el: "τὰς", it: "la quale (relativo)" },
    14: { el: "ἐγὼ", it: "io (separato dalla crasi ἐγὼὐδὲ)" },
    15: { el: "ὐδὲ", it: "né (separato dalla crasi ἐγὼὐδὲ)" },
    16: { el: "Λυδίαν", it: "Lidia" },
    17: { el: "παῖσαν", it: "tutta quanta / intera" },
    18: { el: "οὐδ'", it: "né" },
    19: { el: "ἐράνναν", it: "l'amabile" }
  },

  /* Note filologiche (testo integrale del documento) */
  notes: {
    n1: {
      kicker: "Nota 1",
      text: "Λυδίαν παίσαν ουδ' έράνναν... è oggetto di un verbo perduto col senso di non vorrei avere, ovviamente impossibile stabilire quale sostantivo (quasi certamente un toponimo) abbia come attributo ἑράνναν (= ερατεινήν): alcuni pensano a Sardi, altri alla stessa Lesbo, ma si tratta solo di congetture senza un preciso fondamento."
    },
    v1: {
      kicker: "Nota al v. 1",
      text: "v. 1: Ἔστι μοι è un dativo di possesso (letteralmente \"è a me\" = \"io ho\"). χρυσίοισιν ἀνθέμοισιν è un dativo plurale eolico per \"fiori d'oro\"."
    },
    v2: {
      kicker: "Nota al v. 2",
      text: "v. 2: ἐμφέρη<ν> / ἔχοισα (participio eolico per ἔχουσα, \"che ha/avente\") μόρφαν (\"forma/aspetto\"). Ἀγαπάτα significa \"amata/diletta\"."
    },
    v3: {
      kicker: "Nota al v. 3",
      text: "v. 3: ἐγὼὐδὲ è la crasi per ἐγὼ οὐδέ (\"io né\"). Il verbo principale (con il senso di \"accetterei / vorrei in cambio\") è caduto insieme all'ultima parola (sostantivo femminile riferito all'aggettivo ἐράνναν, \"amabile\")."
    }
  },

  /* Le note che riguardano un verso intero stanno sul numero del verso. */
  verseNotes: {
    1: "v1",
    2: "v2",
    3: "v3"
  },

  /* Note legate a singoli termini (si aprono dal termine, con ✳). */
  noteMap: {
    16: ["n1"], 17: ["n1"], 18: ["n1"], 19: ["n1"]
  },

  /* Note della contestualizzazione (nota1 e nota2 del documento) */
  contextNotes: {
    c1: {
      kicker: "Nota 1",
      text: "La sinestesia è una figura retorica che consiste nell'accostare termini appartenenti a sfere sensoriali diverse (o a domini concettuali differenti)."
    },
    c2: {
      kicker: "Nota 2",
      text: "La priamel è uno schema retorico in cui una rassegna di oggetti, esempi o scelte viene messa in fila per far risaltare, per contrasto o culmine, un termine finale ritenuto superiore o decisivo."
    }
  }
};
