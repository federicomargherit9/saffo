CARTELLA VIDEO — Videopodcast «Saffo: la decima Musa»

1. Copia qui il file definitivo del videopodcast, per esempio:
      videopodcast.mp4        (H.264 + AAC, consigliato .mp4)
   ed eventualmente l'immagine di copertina:
      poster.jpg

2. Apri js/config.js e compila:
      video: {
        src: "assets/video/videopodcast.mp4",
        type: "video/mp4",
        poster: "assets/video/poster.jpg",
        embedUrl: "",
        title: "Videopodcast — Saffo: la decima Musa"
      }

   In alternativa, per un video ospitato online (YouTube, Drive, ...):
      src: "https://.../videopodcast.mp4"
   oppure:
      embedUrl: "https://www.youtube.com/embed/ID_VIDEO"

Finché src ed embedUrl sono vuoti, la pagina mostra un segnaposto esplicito.
