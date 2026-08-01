// =====================================================================
//  WALLPAPER CONFIG  ·  "MIDNIGHT"
//  This file is the fallback for people who use the wallpaper WITHOUT
//  Lively. If you use Lively, you can configure everything from its
//  built-in settings panel (right-click the wallpaper -> Customise);
//  those values are saved by Lively and override this file on load.
//  The values below are placeholders — replace them with your own.
// =====================================================================

window.WALLPAPER_CONFIG = {

  // -------------------------------------------------------------
  // GENERAL
  // -------------------------------------------------------------
  language: "en",              // UI language. Must match a file in /lang
                               // (included: "en", "es", "ru").
  timezone: "Europe/London",   // IANA time zone for the clock and date
                               // e.g. "Europe/London", "America/New_York",
                               //      "America/Mexico_City", "Asia/Tokyo"

  // Big top label. Options:
  //   "auto"        -> changes with the time of day (dawn, noon, night...)
  //   "MIDNIGHT"    -> any fixed text (uppercase)
  //   ""            -> hides it
  venueName: "auto",

  // Advanced (optional): define your own hour ranges for "auto".
  // Leave null to use the ones from the language file. Hours are 0-23.
  //   [ { from: 0, label: "MIDNIGHT" }, { from: 7, label: "DAWN" }, ... ]
  venuePeriods: null,

  // -------------------------------------------------------------
  // WEATHER  ·  free Open-Meteo API (no API key)
  //  Also shows today's sunrise / sunset for these coordinates.
  // -------------------------------------------------------------
  weather: {
    enabled: true,
    place: "London",           // place name shown on screen
    latitude: 51.5074,         // coordinates used to query the weather
    longitude: -0.1278,
    unit: "celsius",           // "celsius" or "fahrenheit"
    updateMinutes: 10
  },

  // -------------------------------------------------------------
  // COUNTDOWN  (bottom-right corner)
  // -------------------------------------------------------------
  countdown: {
    enabled: true,
    label: "New Year",
    targetDate: "2027-01-01T00:00:00",   // "YYYY-MM-DDTHH:MM:SS"
    finishedText: "Happy New Year!"      // text shown once reached
  },

  // -------------------------------------------------------------
  // REMINDERS  (top-right corner, they rotate)
  // -------------------------------------------------------------
  reminders: {
    enabled: true,
    rotationSeconds: 10,
    items: [
      "Water the plants",
      "Reply to pending emails",
      "Back up the laptop"
    ]
  },

  // -------------------------------------------------------------
  // NOW PLAYING  (right panel)
  //  Shows the REAL song playing on Windows (any app: Spotify, browser,
  //  media players...) via Lively's API, with its real album art
  //  spinning like a vinyl. When nothing is playing, this decorative
  //  list rotates instead.
  //  (Requires opening the wallpaper in Lively with the full folder,
  //   including LivelyInfo.json, which enables "--system-nowplaying".)
  // -------------------------------------------------------------
  nowPlaying: {
    enabled: true,
    showArtwork: true,         // true  -> show the real album art
                               // false -> always keep the vinyl (no art)
    spectrum: true,            // subtle audio spectrum above (reacts to system sound)
    rotationSeconds: 20,
    tracks: [
      { title: "So What", artist: "Miles Davis" },
      { title: "Take Five", artist: "Dave Brubeck" },
      { title: "My Favorite Things", artist: "John Coltrane" },
      { title: "Feeling Good", artist: "Nina Simone" }
    ]
  },

  // -------------------------------------------------------------
  // MONTHLY CALENDAR  (right panel)
  //  Marks today and highlights weekends.
  //  Uses the language and time zone set above.
  // -------------------------------------------------------------
  calendar: {
    enabled: true
  },

  // -------------------------------------------------------------
  // AGENDA / UPCOMING EVENTS  (right panel)
  //  Sorts by date, hides past ones and shows "in X days".
  //  Date is optional; if set, use "YYYY-MM-DD".
  // -------------------------------------------------------------
  agenda: {
    enabled: true,
    max: 3,                    // max number of events to show
    items: [
      { date: "2027-01-01", text: "Dentist appointment" },
      { date: "2027-01-10", text: "Dinner with friends" },
      { date: "2027-01-20", text: "Weekend getaway" }
    ]
  }

};
