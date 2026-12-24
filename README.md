# Saffo: la decima Musa

Edizione digitale interattiva dedicata a Saffo e ai frammenti **132** e **98a-b Voigt**.
Sito statico, senza dipendenze esterne e senza fase di compilazione: HTML, CSS, JavaScript e font sono tutti nella cartella.

---

## 1. Avviare il sito in locale

**Modo più semplice:** fai doppio clic su `index.html`. Si apre nel browser e funziona subito (non servono server, Node o Python: gli script sono classici e non usano moduli ES).

**Con un server locale (consigliato per la presentazione):**

```bash
# se hai Python
py -m http.server 8000        # Windows
python3 -m http.server 8000   # macOS / Linux
# poi apri  http://localhost:8000
```

In alternativa usa l'estensione *Live Server* di VS Code o qualunque server statico.
Il sito funziona sia da `file://` sia da `http://localhost`.

---

## 2. Pubblicare online

Il progetto è un sito statico: puoi caricare l'intera cartella su qualunque hosting.

- **GitHub Pages**: crea un repository, carica tutti i file, poi *Settings → Pages → Deploy from a branch* (`main` / cartella `/`).
- **Netlify Drop**: vai su <https://app.netlify.com/drop> e trascina la cartella del progetto.
- **Cloudflare Pages** o **Vercel**: importa il repository e lascia vuoti i comandi di build; la cartella di output è `/`.
- **Hosting scolastico / arco**: copia la cartella via FTP.

Non serve alcun backend. I link esterni si aprono in una nuova scheda.

---

## 3. Inserire il videopodcast definitivo

Tutto si configura in **`js/config.js`**, oggetto `Saffo.config.video` (in cima al file):

```js
video: {
  src: "assets/video/videopodcast.mp4",  // file locale (MP4 H.264 consigliato) oppure URL https
  type: "video/mp4",
  poster: "assets/video/poster.jpg",     // facoltativo: immagine di copertina
  embedUrl: "",                          // alternativa: URL di incorporamento (YouTube, Drive, ...)
  title: "Videopodcast — Saffo: la decima Musa"
}
```

- **File locale**: copia il video in `assets/video/` e scrivi il nome in `src`.
- **Video su internet**: metti l'URL completo in `src` (deve puntare a un file video riproducibile, `.mp4`/`.webm`).
- **YouTube / Vimeo / Drive**: metti l'URL di incorporamento in `embedUrl` (es. `https://www.youtube.com/embed/ID_VIDEO`). Se `embedUrl` non è vuoto, sostituisce `src`.
- Finché `src` ed `embedUrl` sono vuoti, la pagina mostra un segnaposto esplicito (nessun finto pulsante di riproduzione).

Con un file configurato il player HTML5 espone i controlli nativi: avvio, pausa, volume, schermo intero, uscita senza ricaricare la pagina. In più compare il pulsante dorato **«Schermo intero»** che porta in fullscreen l'intera cornice. Con `embedUrl` si usano i controlli del servizio scelto (il pulsante aggiuntivo viene nascosto).

> Nota: il video con estensione `.mp4` deve essere codificato in H.264 + AAC per essere letto da Chrome, Edge, Firefox e Safari.

---

## 4. Modificare i tre riassunti di SaffoAI

In **`js/config.js`**, oggetto `Saffo.config.saffoAI`:

```js
summaries: [
  `Primo riassunto...`,
  `Secondo riassunto...`,
  `Terzo riassunto...`
]
```

- I tre testi attuali sono **provvisori**: descrivono solo i temi già presenti nei frammenti, senza inventare contenuti specifici del video. Sostituiscili con i riassunti definitivi quando il videopodcast sarà pronto (i nomi delle persone non compaiono: i crediti stanno solo nel piè di pagina).
- La pagina sceglie un riassunto a caso e non ripete mai due volte di seguito lo stesso.
- Prima della scrittura c'è una fase di «pensiero» di **2–3 secondi** (`thinkingMin` / `thinkingMax`, in millisecondi): compaiono a rotazione alcune scritte (stile «Pensando», «Elucubrando», «Sondando», «Tagliando a julienne», «Facendo il moonwalk»…) con i secondi che scorrono. L'elenco completo delle scritte è `thinkingTerms` (76 voci): puoi cambiarle o aggiungerne.
- La scrittura progressiva dura poi **3,5–4,5 secondi** (`durationMin` / `durationMax`).
- Non c'è nessuna IA e nessuna chiamata di rete: tutto è simulato in `js/ui/saffoai.js`. La frase di avvertenza sulla simulazione è stata rimossa su richiesta dell'autore.
- Il pulsante **«Copia riassunto»** usa gli appunti del browser e mostra «Riassunto copiato!» (con un metodo alternativo per i contesti non sicuri come `file://`).

---

## 5. Struttura del progetto

```
index.html                  Struttura e testi discorsivi della pagina
css/
  fonts.css                 @font-face dei font locali (generato)
  base.css                  Palette, tipografia, reset, animazioni, reduced-motion
  components.css            Post-it, edizione interattiva, note, glossario, puntini
  sections.css              Apertura, biografia, frammenti, transizione, raccordo, cinema, SaffoAI, footer
js/
  config.js                 VIDEO + tre riassunti SaffoAI + durate + scritte del «pensiero»
  data/
    epigram.js              Epigramma greco/italiano con ID di corrispondenza
    fragment132.js          Greco, traduzioni a righe, legenda, note di verso e di parola
    fragment98.js           Greco (98a/98b), traduzioni a righe, legenda, note al testo, nota esimnete
  ui/
    epigram.js              Post-it rosa: apertura solo con clic/tap/Invio sul titolo, parole bidirezionali
    interlinear.js          Corrispondenze greco ↔ italiano, righe allineate, note ai versi
    notes.js                Popup delle note: senza ×, si chiude uscendo col cursore / clic fuori / Esc
    petals.js               Canvas: stelle e petali dell'apertura
    video.js                Player video configurabile + schermo intero
    saffoai.js              Fase «pensiero», scrittura progressiva e copia del riassunto
    reveal.js               Transizioni allo scorrimento, sequenza ghirlanda, barra di lettura, puntini
  main.js                   Avvio
assets/
  fonts/                    39 file WOFF2 (GFS Didot, EB Garamond, Gentium Plus — licenza SIL OFL 1.1)
  svg/                      Illustrazioni vettoriali originali (fiori d'oro, ghirlanda, mitra, fascia, tralci, lira, stella)
  video/                    Cartella dove inserire il videopodcast (vedi README interno)
  favicon.svg
README.md                   Questo file
NOTE-FILOLOGICHE.md         Commento tecnico su incongruenze e scelte editoriali
```

### Come funzionano i dati dei frammenti

In `js/data/fragment132.js` e `fragment98.js`:

- `greek`: versi come elenco di parti. Ogni parte con `k` è una parola cliccabile; `k` è l'**ID interno** del documento e non viene mostrato. Le etichette `{ part: "(98a)" }` occupano una riga in entrambe le colonne.
- `literal`: nostra traduzione letterale divisa in **righe, una per verso** (stesse parole, stessi ID, solo interruzioni di riga). Su desktop e LIM le tre colonne sono un'unica griglia: ogni verso greco e la sua riga italiana sono allineati; su tablet e telefono le colonne si impilano.
- `book`: traduzione del libro (non interattiva, per scelta).
- `verseNotes`: note che riguardano un verso intero; si aprono dal ✳ accanto al numero del verso.
- `notes` + `noteMap`: note legate a singoli termini (si aprono dal termine, con ✳). Per il fr. 98 sono le varianti del papiro.
- `gloss`: legenda sintetica mostrata nella barra sotto l'edizione.
- `contextNotes`: note della contestualizzazione (`c1` sinestesia, `c2` priamel, `c3` esimnete). I termini corrispondenti nel testo sono sottolineati: la nota si apre passando il cursore (o con clic/tap/Invio) e si chiude spostando il cursore fuori dalla nota.

Le parole italiane della traduzione letterale e quelle del post-it sono cliccabili: illuminano il corrispettivo greco (e viceversa). Per modificare o aggiungere corrispondenze basta cambiare i `k` nei dati: non ci sono numeri visibili nella pagina.

### Transizioni

- Tutte le comparse usano `IntersectionObserver` con soglia ~15%, una sola volta, dissolvenza + 10 px, 400–800 ms (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **132 → 98a-b**: unica sequenza illustrativa (fiori d'oro → petali → ghirlanda sul confine, velo scuro che sfuma nel lilla), circa 3 secondi, non blocca lo scorrimento; la ghirlanda è `assets/svg/ghirlanda.svg`.
- **Raccordo**: riflesso dorato unico da sinistra a destra, mascherato con la sagoma di `assets/svg/mitra-fascia.svg`.
- Con `prefers-reduced-motion: reduce` ogni spostamento, maschera e sequenza è annullato e i contenuti sono subito visibili.

---

## 6. Cosa richiede intervento manuale / note sulla consegna

1. **Videopodcast**: il file/collegamento definitivo non era disponibile. La sezione è pronta e mostra un segnaposto; inserisci la sorgente in `js/config.js` (`video.src` o `video.embedUrl`). La riproduzione reale, il volume e il fullscreen non sono stati provati con un video definitivo.
2. **Riassunti SaffoAI**: i tre testi in `js/config.js` sono provvisori e vanno sostituiti con i riassunti del video definitivo.
3. **Link**: la pagina usa i link indicati dall'autore: Antologia Palatina 9.506 su Anthologia Graeca, Wikipedia per la *Repubblica*, Studocu per il *libro X*, link `share.google` per Isola di Lesbo, Ereso, Mitilene e Sicilia. Studocu risponde 403 ai controlli automatici perché blocca i bot: si apre normalmente da browser. Se servono modifiche, sono in `index.html` (sezione `#apertura` e riga «Luoghi» della scheda biografica).
4. **Prove**: verificate in Chrome (desktop 1440×900, mobile simulato 390×844 con touch, larghezze 320–1920 senza overflow, tastiera, `prefers-reduced-motion`, copia reale negli appunti). Firefox, Safari ed Edge non sono stati provati direttamente: il codice usa funzioni supportate dalle versioni moderne (con fallback per la copia negli appunti e senza moduli ES).
5. **Contenuti**: per incongruenze nei documenti e scelte fatte vedi `NOTE-FILOLOGICHE.md`.
