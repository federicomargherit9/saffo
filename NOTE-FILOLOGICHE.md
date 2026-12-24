# Note filologiche e tecniche

Commento tecnico separato sulle incongruenze riscontrate nei documenti forniti, sui punti ambigui e sulle scelte fatte nella pagina. Nessuna incongruenza è stata corretta in silenzio: i testi mostrati seguono i documenti; qui sotto trovi dove si trova ogni punto. In fondo (§ 12) sono elencate le modifiche richieste dall'autore con il file `Saffo_modifiche1.txt`.

---

## 1. Confronto con la traduzione di Giuseppe Frappa

- **Dove**: `Aurasaffi (1).pdf`, sezione «CONFRONTO TRA TRADUZIONI» («del libro», «di Giuseppe Frappa»).
- **Problema**: nel documento si prevede il confronto con la traduzione di Giuseppe Frappa, ma **nessun testo di Frappa è fornito**. I testi presenti nelle tabelle sono soltanto «Nostra traduzione (letterale)» e «Traduzione del libro».
- **Scelta**: la pagina presenta le tre colonne richieste dal prompt (greco, nostra traduzione letterale, traduzione del libro). Non è stata inventata alcuna traduzione alternativa attribuita a Frappa.

---

## 2. Frammento 132: traduzione letterale della tabella ≠ traduzione numerata

- **Dove**: `Aurasaffi (1).pdf`, tabella del fr. 132 («Nostra traduzione (letterale)») e blocco «Traduzione italiana con corrispondenze numeriche».
- **Testo della tabella (mostrato nella pagina)**:
  «Ho [mi è] una bella figlia, somigliante a fiori d'oro nell'aspetto [per la forma] simile, Cleide l'amata, in cambio della quale io né la Lidia tutta quanta né l'amabile [terra/città]...»
- **Testo numerato del documento**:
  "Ho1 (a me2) una bella3 figlia4, somigliante7 a fiori6 d'oro5 nell'aspetto9 (avente8 / che ha8 l'aspetto9), Cleide10 l'amata11, in cambio di12 la quale13 io14 né15 (la) Lidia16 tutta quanta17 né18 l'amabile19..."
- **Differenze**:
  1. «[mi è]» (tabella) vs «a me» (numerato), entrambi per `μοι` (ID 2).
  2. «in cambio della quale» (tabella) vs «in cambio di / la quale» (numerato): l'italiano contrae «di + la» in «della».
  3. La tabella non ha una resa esplicita del participio `ἔχοισα` (ID 8), che nel numerato è «avente / che ha»; al suo posto c'è «nell'aspetto [per la forma]».
  4. La tabella aggiunge «[terra/città]» dopo «l'amabile»: integrazione editoriale **senza ID** nel numerato.
- **Scelta**: la colonna «Nostra traduzione letterale» riporta il testo della tabella **alla lettera**. Le corrispondenze seguono il numerato:
  - ID 7 (`ἐμφέρη<ν>`) → evidenzia sia «somigliante» sia «simile» (entrambe le occorrenze);
  - ID 8 (`ἔχοισα`) → evidenzia l'espressione composta «nell'aspetto [per la forma]» (l'ID 9 evidenzia i due gloss «nell'aspetto» e «[per la forma]»);
  - ID 12 (`ἀντὶ`) → «in cambio»; ID 13 (`τὰς`) → «della quale»;
  - «[terra/città]» resta non evidenziabile (non ha ID nel documento).
- **Da verificare**: se preferisci la resa numerata anche a schermo («avente / che ha l'aspetto»), va modificato `literal` in `js/data/fragment132.js`.

---

## 3. Frammento 132: grafie dei testi greci e delle note

- **Dove**: `Aurasaffi (1).pdf`, blocco «Testo Greco numerato», note 1, v. 1–3, legenda.
- **Punti**:
  - Il testo numerato ha `ἀγαπάτα` in minuscolo; la nota al v. 2 scrive `Ἀγαπάτα` con la maiuscola. Entrambe le grafie sono riportate come nel documento.
  - La crasi `ἐγὼὐδὲ` è divisa in due ID nel documento (`ἐγὼ` = 14, `ὐδὲ` = 15). Nella pagina i due pulsanti sono affiancati senza spazio, così il testo si legge `ἐγὼὐδὲ` come nel documento, ma ciascuna metà è selezionabile.
  - La nota 1 comincia con «Λυδίαν παίσαν ουδ' έράνναν...» (senza iota sottoscritto in `παίσαν`, con accento acuto su `έράνναν`) e contiene «ἑράνναν (= ερατεινήν)»; il testo del frammento ha invece `παῖσαν`, `οὐδ'`, `ἐράνναν`. La nota è citata **verbatim**.
  - `ἐμφέρη<ν>` e la lacuna `Κλέις < > ἀγαπάτα` conservano parentesi angolari e spaziatura del documento.
- **Scelta**: nessuna normalizzazione; tutte le grafie sono quelle dei PDF.

---

## 4. Frammento 98a-b: segni di impaginazione e punteggiatura

- **Dove**: `Aurasaffi (1).pdf`, «Testo Greco numerato» del fr. 98.
- **Punti**:
  - Nel greco numerato compaiono i segni `(b)` prima di `σοὶ` e `(a) 3` prima di `μιτράνιαν`. Sono segni di impaginazione/rifusione del PDF (il testo passa dalla colonna di 98a a quella di 98b), non fanno parte del frammento: **omessi**, come chiede il prompt di non riportare i riferimenti interni. La divisione mostrata è quella del prompt: blocco `(98a)` e blocco `(98b)`.
  - Nel greco numerato manca la virgola dopo `Κλέι` in 98a (`(Κλέι35) (ποικίλαν36)`), mentre il testo poetico del prompt e della tabella ha `Κλέι, ποικίλαν`. La pagina segue il testo poetico con la virgola.
  - In 98b il prompt e la tabella hanno `Κλέι, ποικίλαν` (con virgola), come il numerato (`(Κλέι42), (ποικίλαν43)`).

---

## 5. Frammento 98a-b: traduzione letterale e ID mancante

- **Dove**: `Aurasaffi (1).pdf`, tabella del fr. 98, «Traduzione italiana con corrispondenze numeriche», legenda.
- **Punto principale**: il numero **33** (`δ'` = «ma / e») compare nella legenda ma **non è collocato in nessun punto della traduzione numerata** (si salta da 32 a 34), e nemmeno la traduzione della tabella ha un «ma/e» in quel punto («Tu, Kleis, [mi hai chiesto] poco fa una mitra...»). La parola `δ'` è quindi selezionabile ma non ha un corrispettivo italiano da illuminare: la pagina mostra la sua voce di legenda e la nota «non reso nella traduzione letterale».
- **Altre differenze minori tra tabella e numerato** (risolte mappando gli ID del numerato sul testo della tabella):
  - numerato: `era già18` → ID 18 su «era già»;
  - numerato: `(questo19 che fosse17)` vs tabella «[questo essere assai]» → ID 19 su «questo», ID 17 su «essere» («assai» senza ID);
  - numerato: `una mitra32` e `(questa mitra) variopinta43` vs tabella «[questa mitra] variopinta» → ID 48 su «questa mitra», ID 43 su «variopinta»;
  - numerato: `(questa) mitra48` → ID 48 anche su «[questa] mitra» (seconda occorrenza);
  - numerato: `(donde ci sarà46,47)` → ID 46 su «dove» e «donde», ID 47 su «trovartela» e «ci sarà»;
  - numerato: `che ai suoi6 tempi7` → ID 6 su «ai suoi», ID 7 su «tempi»;
  - `[mi hai chiesto]` non ha ID nel numerato (è integrazione del traduttore): resta non evidenziabile.
- **Legenda**: tutti i 51 termini hanno la voce di legenda come nel documento; è mostrata nella barra sotto l'edizione quando si seleziona il termine.
- **Note al testo**: le cinque note del fr. 98 (`κόσμον`, `φόβαις`, `τὰς`, `κόμας`, `μιτράναν`) restano legate ai rispettivi termini con il ✳; non riguardano versi interi.

---

## 6. Refuso nel testo di contestualizzazione del fr. 98 (corretto su indicazione dell'autore)

- **Dove**: `Aurasaffi (1).pdf`, contestualizzazione fr. 98: «(identificato quasi **unanimamente** con l'esimnete Pittaco...)».
- **Nota**: era un refuso per «unanimemente». Su indicazione dell'autore (file `Saffo_modifiche1.txt`) la pagina ora scrive **«unanimemente»**.

---

## 7. Note: numerazione interna, note ai versi, note della contestualizzazione

- **Dove**: `Aurasaffi (1).pdf`, contestualizzazione del fr. 132 («sinestesica(nota1)», «priamel(nota2)», «(nota1): ...», «(nota2): ...») e note «al v. 1/2/3».
- **Scelta (aggiornata su richiesta dell'autore)**:
  - I richiami `(nota1)/(nota2)` non compaiono più come asterischi separati: le espressioni **«immagine sinestesica»** e **«priamel»** sono sottolineate e la nota si apre passando il cursore sopra (oppure con clic/tap/Invio). Il testo delle due note è quello del documento, integrale.
  - Le note che riguardano un verso intero («Nota al v. 1», «Nota al v. 2», «Nota al v. 3» del fr. 132) si aprono ora dal **numero del verso** (con ✳ cliccabile). La nota 1 sulla frase `Λυδίαν παίσαν ουδ' έράνναν...` resta invece legata ai singoli termini 16–19, che conservano il ✳.
  - Nuova nota su **«esimnete»** nel fr. 98, aggiunta dall'autore: «Nell'antica Grecia, l'esimneta (o esimnete, dal greco αἰσυμνήτης) era un magistrato supremo dotato di pieni poteri, nominato in periodi di grave crisi interna o lotte civili per ristabilire l'ordine e la pace sociale.» Testo non presente nei PDF originali; è mostrato nello stesso stile delle altre note (termine sottolineato, nota al passaggio del cursore).
- **Note del fr. 98**: il documento non contiene note discorsive per il fr. 98, ma solo la legenda. Le uniche informazioni aggiuntive per termine sono le lezioni del papiro: `κόσμον` (κλόσμον), `φόβαις` (φόβοως), `τὰς` (τατος), `κόμας` (κόμαως), `μιτράναν` (μλιτράναν). Sono mostrate come note al testo apribili; nulla è stato aggiunto.

---

## 8. Link (aggiornati su indicazione dell'autore)

- **Dove**: `Aurasaffi.pdf` («devono essere rispettati i link annessi»). Gli URL non erano estraibili dai PDF; l'autore li ha forniti con `Saffo_modifiche1.txt`.
- **Link usati nella pagina** (verificati; il link Studocu risponde 403 ai controlli automatici perché il sito blocca i bot: va aperto in un browser normale):
  - Antologia Palatina (9.506) → <https://anthologiagraeca.org/passages/urn:cts:greekLit:tlg7000.tlg001.ag:9.506/>
  - Repubblica → <https://it.wikipedia.org/wiki/Repubblica_(Platone)>
  - libro X → <https://www.studocu.com/it/document/universita-ca-foscari-venezia/estetica-i-a/2-platone-repubblica-x-mimesis/10893723> (sostituisce il precedente collegamento a filosofia.net, su indicazione dell'autore; `studocu.com` senza `www` reindirizza a `www.studocu.com`)
  - Isola di Lesbo → <https://share.google/IdrEbFabVhTzxHcdH>
  - Ereso → <https://share.google/VwNzZw9XGzvnlxvU2>
  - Mitilene → <https://share.google/jnSK9phmaOXDSoJjL> (collegato entrambe le volte in cui compare)
  - Sicilia → <https://share.google/CQVOXDewKiVkJlYjA>

---

## 9. Epigramma: numeri 1–11 e parentesi

- **Dove**: `Aurasaffi.pdf` (post-it iniziale con `(ἐννέα1) (τὰς Μούσας2)...` e «Alcuni4 (dicono che3)...»).
- **Scelta**: come richiesto, i numeri e le parentesi di raggruppamento non compaiono; gli ID sono usati per evidenziare in giallo il termine greco e la sua resa italiana nel post-it. Ora l'evidenziazione funziona in entrambe le direzioni (clic sulla parola greca o su quella italiana). Il post-it si apre solo con un clic/tap sul titolo (o Invio da tastiera), non passando il cursore.

---

## 10. Biografia e date

- **Dove**: `Aurasaffi.pdf` («630/612 a.C - 570 a.C.») vs prompt («630/612 a.C. - 570 a.C.»).
- **Scelta**: usata la forma del prompt. Tutte le altre voci biografiche coincidono tra i due documenti.

---

## 11. Riferimenti numerici, nomi e crediti

- I riferimenti «Pagina 505 — T8.3» e «Pagina 505 — T8.4» sono mostrati come da prompt; i numeri di verso accanto al greco sono un elemento editoriale (servono a seguire le note «v. 1/2/3» e non sostituiscono gli ID interni, che non compaiono).
- Su richiesta dell'autore sono stati **rimossi tutti i riferimenti alle persone** dal corpo della pagina, dalla sezione videopodcast (il sottotitolo «di Greta Lucidi, con il contributo di Cinzia» non è più presente), dai riassunti SaffoAI e dal piè di pagina. Gli unici crediti sono nel piè di pagina: «Realizzato con amore da Federico, Greta e Cinzia. Nessun neurone è stato maltrattato durante la realizzazione di questo elaborato. 6/7.01.2027».
- È stata rimossa la frase di avvertenza «SaffoAI è una simulazione: nessuna intelligenza artificiale, solo tre riassunti preparati a mano.», su richiesta dell'autore. La nota «Riassunto generato da SaffoAI» resta come etichetta del pannello.
- I tre riassunti SaffoAI in `js/config.js` sono provvisori e non attribuiscono al video contenuti specifici non documentati: vanno sostituiti quando il videopodcast sarà definitivo.
- Il collegamento tra i testi e il video («Saffo che gira u i i ai», «approfondimento su Pittaco») è indicato solo in `Aurasaffi (1).pdf` come contenuto del video: la pagina non lo anticipa e lascia la sezione video pronta per il file definitivo.

---

## 12. Modifiche richieste dall'autore (`Saffo_modifiche1.txt`) e scelte tecniche

1. **Post-it**: si apre solo cliccando/toccando il titolo (non più al passaggio del cursore); il sottotitolo dice «Clicca sul titolo».
2. **Corrispondenze bidirezionali**: in tutti i testi interattivi (epigramma, fr. 132, fr. 98) anche il clic sulla parola italiana evidenzia il corrispettivo greco; la traduzione del libro resta non interattiva perché non ha corrispondenze parola per parola.
3. **Contestualizzazione fr. 132**: il primo paragrafo è stato eliminato; resta solo il paragrafo sul fr. 132 Voigt. La nota 1 sulla frase finale del v. 3 resta sul testo; le note «al v. 1/2/3» sono passate sui numeri di verso.
4. **Allineamento traduzioni/versi**: la traduzione letterale è stata divisa in righe in corrispondenza dei versi greci **senza modificare parole, ordine o ID** (fr. 132: 3 righe; fr. 98: 9 righe, di cui 7 per 98a e 2 per 98b). Solo aggiunte di virgola/punto dove il periodo prosegue alla riga successiva (es. «figlia,» / «l'amata,»), senza cambiare il testo. Su desktop/LIM le righe sono allineate in una griglia unica; sotto 901 px le colonne tornano impilate.
5. **Note senza ×**: il popup delle note non ha più il pulsante di chiusura; si chiude spostando il cursore fuori dalla nota (con un breve margine per entrare nel popup), con un clic/tap fuori o con Esc. Il post-it dell'epigramma conserva la sua × perché si apre e resta aperto fino a chiusura esplicita.
6. **Transizioni**: implementate secondo le specifiche (soglia ~15%, 400–800 ms, dissolvenza + 10 px, sequenza fiori→petali→ghirlanda solo tra 132 e 98a-b, riflesso mascherato nella mitra, ingresso sobrio della sala di proiezione, puntini sincronizzati con alone dorato). Il sottotitolo della sala di proiezione non è stato inserito perché in contrasto con la richiesta di rimuovere i nomi delle persone.
7. **Ghirlanda**: `assets/svg/ghirlanda.svg` è un'illustrazione vettoriale originale creata per questa transizione; non è un asset dei PDF.
8. **Rifiniture successive**: nel riquadro del metro del fr. 98 la scansione del cretico è ora «(— ∪ —)» (prima «(--)», su indicazione dell'autore); i numeri di verso dell'edizione (sfondo carta crema) hanno un bronzo più scuro (#7d5c26 per il fr. 132, #6f5289 per il fr. 98) e la ✳ un terracotta più scuro (#a9502f), per una lettura più chiara senza cambiare la palette. Il link al libro X è esattamente l'URL fornito dall'autore.
