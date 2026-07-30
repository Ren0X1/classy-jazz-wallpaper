// =====================================================================
//  CONFIGURACION DEL WALLPAPER  ·  "MIDNIGHT"
//  Edita SOLO este fichero. No hace falta tocar fondo.html.
//  Como el wallpaper no se puede clickar, todo se configura aqui.
// =====================================================================

window.WALLPAPER_CONFIG = {

  // -------------------------------------------------------------
  // GENERAL
  // -------------------------------------------------------------
  language: "es",              // idioma de textos: "es" o "en"
  timezone: "Europe/Madrid",   // zona horaria IANA del reloj y la fecha
                               // ej: "Europe/Madrid", "America/New_York",
                               //     "America/Mexico_City", "Asia/Tokyo"

  // Rotulo grande de arriba. Opciones:
  //   "auto"        -> cambia con el momento del dia (amanecer, tarde, noche...)
  //   "MIDNIGHT"    -> un texto fijo cualquiera (solo mayusculas)
  //   ""            -> lo oculta
  venueName: "auto",

  // Avanzado (opcional): define tus propios tramos horarios para "auto".
  // Deja null para usar los de por defecto. Las horas son 0-23.
  //   [ { from: 0, es: "MEDIANOCHE", en: "MIDNIGHT" }, { from: 6, es: "AMANECER", en: "DAWN" }, ... ]
  venuePeriods: null,

  // Con venueName "auto": si esta activo, el rotulo usa la salida y puesta
  // de sol REALES de tu ubicacion (via el clima) en vez de horas fijas.
  venueSolar: true,

  // -------------------------------------------------------------
  // CLIMA  ·  API gratuita Open-Meteo (sin API key)
  // -------------------------------------------------------------
  weather: {
    enabled: true,
    place: "Olvera",           // nombre del lugar que se muestra en pantalla
    latitude: 36.9348951,         // coordenadas para consultar el clima
    longitude: -5.2601194,
    unit: "celsius",           // "celsius" o "fahrenheit"
    updateMinutes: 10
  },

  // -------------------------------------------------------------
  // CUENTA ATRAS  (esquina inferior derecha)
  // -------------------------------------------------------------
  countdown: {
    enabled: true,
    label: "GTA VI",
    targetDate: "2026-11-19T07:00:00",   // "AAAA-MM-DDTHH:MM:SS"
    textoFinalizado: "El momento ha llegado"
  },

  // -------------------------------------------------------------
  // RECORDATORIOS  (esquina superior derecha, rotan)
  // -------------------------------------------------------------
  reminders: {
    enabled: true,
    rotationSeconds: 10,
    items: [
      "Guardia Fin de mes Viernes 31",
      "Ir a ver la nueva peli de Nolan"
    ]
  },

  // -------------------------------------------------------------
  // SONANDO / NOW PLAYING  (panel derecho)
  //  Muestra la CANCION REAL que suena en Windows (cualquier app:
  //  Spotify, navegador, reproductores...) gracias a la API de Lively,
  //  con su caratula real girando como vinilo.
  //  Cuando NO hay nada sonando, muestra esta lista decorativa que rota.
  //  (Requiere abrir el wallpaper con Lively y la carpeta completa,
  //   incluido LivelyInfo.json, que activa "--system-nowplaying".)
  // -------------------------------------------------------------
  nowPlaying: {
    enabled: true,
    showArtwork: true,         // true  -> muestra la caratula real de la cancion
                               // false -> deja siempre el vinilo (sin caratula)
    rotationSeconds: 20,
    tracks: [
      { title: "So What", artist: "Miles Davis" },
      { title: "Take Five", artist: "Dave Brubeck" },
      { title: "My Favorite Things", artist: "John Coltrane" },
      { title: "Feeling Good", artist: "Nina Simone" }
    ]
  },

  // -------------------------------------------------------------
  // CALENDARIO MENSUAL  (panel derecho)
  //  Marca el dia de hoy y resalta los fines de semana.
  //  Usa el idioma y la zona horaria de arriba.
  // -------------------------------------------------------------
  calendar: {
    enabled: true
  },

  // -------------------------------------------------------------
  // AGENDA / PROXIMOS EVENTOS  (panel derecho)
  //  Ordena por fecha, oculta los pasados y muestra "en X dias".
  //  La fecha es opcional; si la pones, formato "AAAA-MM-DD".
  // -------------------------------------------------------------
  agenda: {
    enabled: true,
    max: 3,                    // cuantos eventos mostrar como maximo
    items: [
      { date: "2026-07-31", text: "Guardia Fin de mes" },
      { date: "2026-07-31", text: "Ir a ver La Odisea" }
    ]
  }

};
