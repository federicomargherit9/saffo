/* ==========================================================================
   CONFIGURAZIONE — Saffo: la decima Musa
   --------------------------------------------------------------------------
   1) VIDEO: inserisci qui il file o il collegamento definitivo del videopodcast.
      - Video locale:  src: "assets/video/videopodcast.mp4"  (e type: "video/mp4")
      - Video web:     src: "https://.../videopodcast.mp4"
      - Alternativa:   embedUrl: "https://www.youtube.com/embed/ID_VIDEO"
        (se compili embedUrl, ha la precedenza su src)
   2) SAFFOAI: modifica qui i TRE riassunti (sono provvisori finché il
      videopodcast non è definitivo) e le scritte della fase «pensiero».
   ========================================================================== */

window.Saffo = window.Saffo || {};

Saffo.config = {
  video: {
    src: "",           /* <— INSERISCI QUI IL FILE DEL VIDEOPODCAST */
    type: "video/mp4",
    poster: "",        /* <— facoltativo: immagine di copertina */
    embedUrl: "",      /* <— alternativa: URL di incorporamento (YouTube, Drive, ...) */
    title: "Videopodcast — Saffo: la decima Musa"
  },

  saffoAI: {
    /* Tre riassunti del videopodcast. Sono PROVVISORI: sostituiscili con i
       testi definitivi quando il contenuto del video sarà pronto.
       La pagina ne sceglie uno a caso (mai lo stesso due volte di seguito). */
    summaries: [
      `Il videopodcast entra nel mondo di Saffo a partire dal frammento 132 Voigt, «Orgoglio di madre». Qui la poetessa paragona la figlia Cleide a un fiore d'oro e ci dice che il suo affetto vale più dell'intera Lidia. Il racconto si sposta poi al frammento 98a-b Voigt, «La moda antica»: la voce della madre di Saffo rievoca il nastro purpureo delle ragazze brune e le ghirlande di fiori delle chiome bionde. Tra costumi, legami familiari e tensioni politiche, il video mostra come oggetti quotidiani, come una fascia per capelli, possano aprire uno squarcio sul mondo di Saffo.`,

      `Perché una semplice fascia per capelli può raccontare un'intera epoca? È la domanda che attraversa il videopodcast. Passando tra i versi del frammento 132 e del frammento 98a-b Voigt, il racconto intreccia due immagini di Saffo: la madre che guarda la figlia Cleide come un fiore d'oro, e la donna che, impossibilitata a procurarsi una mitra variopinta da Sardi, allude al «Mitilenese» e alle tensioni politiche di Lesbo. Un viaggio tra poesia, moda antica e potere, per riscoprire, dietro pochi frammenti, la vita di una donna e del suo tempo.`,

      `«E se una semplice fascia per capelli potesse raccontarci tutto questo?» Il videopodcast attraversa l'opera di Saffo con uno sguardo insieme poetico e storico. Al centro ci sono due frammenti: il 132 Voigt, dedicato all'orgoglio di madre e all'amore per la figlia Cleide, e il 98a-b Voigt, la «moda antica» delle ghirlande di fiori, dei nastri purpurei e delle mitre provenienti da Sardi. Tra immagini e suggestioni, il video ci invita a leggere la poesia di Saffo come qualcosa di vivo, ancora capace di parlare a noi.`
    ],

    /* Fase iniziale in stile «pensiero»: durata in millisecondi (2–3 secondi). */
    thinkingMin: 2000,
    thinkingMax: 3000,

    /* Scritte che compaiono a rotazione durante la fase di «pensiero».
       Se vuoi cambiarle o aggiungerne, modifica questo elenco. */
    thinkingTerms: [
      "Pensando", "Elucubrando", "Sondando", "Calcolando", "Cerebrando",
      "Cogitando", "Computando", "Considerando", "Contemplando", "Decifrando",
      "Deliberando", "Deducendo", "Meditando", "Ponderando", "Ruminando",
      "Infornando", "Sbollentando", "Infondendo", "Caramellando", "Cucinando",
      "Fermentando", "Flambando", "Tagliando a julienne", "Marinando",
      "Percolando", "Saltando in padella", "Sobbollendo", "Stufando",
      "Sbattendo con la frusta", "Ballando il boogie", "Scavando cunicoli",
      "Scendendo a cascata", "Catapultando", "Saltellando", "Gironzolando",
      "Galoppando", "Serpeggiando", "Facendo il moonwalk", "Ciondolando",
      "Dimenandosi", "Ballettando", "Vagando", "Facendo boop", "Sdolcinando",
      "Claudeggiando", "Ricombinando a caso", "Tergiversando", "Scombussolando",
      "Scarabocchiando", "Perdendo tempo con stile", "Blaterando", "Starnazzando",
      "Bighellonando", "Armeggiando", "Pontificando", "Combinando marachelle",
      "Entrando in sintonia", "Cosando il coso", "Ondeggiando", "Facendo magie",
      "Portando a termine", "Mettendo in moto", "Concretizzando", "Progettando",
      "Avviando da zero", "Sfornando", "Aggregando", "Componendo",
      "Architettando", "Forgiando a mano", "Creando", "Cristallizzando",
      "Forgiando", "Manifestando", "Orchestrando", "Trasmutando"
    ],

    /* Durata della scrittura progressiva del riassunto (millisecondi), 3–5 s. */
    durationMin: 3500,
    durationMax: 4500
  }
};
