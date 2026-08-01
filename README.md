# 🎷 MIDNIGHT · Classy Jazz Wallpaper

An animated wallpaper for **[Lively Wallpaper](https://github.com/rocksdanister/lively)** with a jazz-bar mood: an analog clock with Roman numerals, time & date, live weather, a monthly calendar, an agenda, and the song currently playing on your PC. 🌙

Designed for **2560×1440**, but it **scales automatically** to any resolution (1080p, 1440p, 4K, ultrawide). 🖥️

![Preview](thumbnail.jpg)

## ✨ Features

- 🕰️ **Analog clock** with Roman numerals and a ticking second hand.
- 🌗 **Dynamic label** that changes with the time of day (Dawn, Morning, Noon, Afternoon, Dusk, Night…), based on hour ranges you can customize.
- 🌤️ **Live weather** (place + temperature + sky conditions) plus today's **sunrise and sunset** times for your location, via [Open-Meteo](https://open-meteo.com/) — no API key.
- 📅 **Monthly calendar** with today highlighted and weekends marked.
- 🗒️ **Agenda / upcoming events**: sorted by date, hides past ones, shows "in X days".
- 🔔 **Rotating reminders** and a configurable **countdown**.
- 🎶 **Real Now Playing**: shows the song playing in Windows (any app) with its real album art spinning like a vinyl, using Lively's native API. The artwork can be turned off.
- 📊 **Subtle audio spectrum** above Now Playing that reacts to the system sound in real time (part of the same module).
- 🌍 **Multi-language** (7 languages (EN, ES, RU, DE, FR, IT, ZH), easy to extend) and configurable **time zone**.
- 📐 **Scales to any resolution** without clipping.
- ⚙️ **Native Lively settings panel** — configure everything from Lively's own UI, no need to edit files.

## 📦 Installation

1. Download or clone this whole folder. It must contain:
   - `wallpaper.html`
   - `config.js`
   - `lang/` (the language files)
   - `LivelyInfo.json`
   - `LivelyProperties.json`
   - `thumbnail.jpg`, `preview.gif`
   - `videoplayback.webm` (the background video)
2. Open **Lively Wallpaper** (version **2.0.6 or newer**).
3. Click **+** → **Choose file** and select the **whole folder** (or drag it onto the Lively window).
   > ⚠️ Important: add the **folder**, not just `wallpaper.html`. If you add only the HTML, Lively won't read `LivelyInfo.json` and the system Now Playing won't be enabled.

> 💡 If Lively shows the error *"A LivelyInfo.json file was found… already packaged"*, it's because you're using the **create/edit** wallpaper option. Use **add/import** (`+`) instead, or drag the folder straight into the library.

## ⚙️ Settings

You have two ways to configure it:

### 🅰️ Lively's native panel (recommended)
Once the wallpaper is running, open its **customize (⚙)** panel in Lively. You get controls for language, time zone, the label, weather (place + coordinates + unit), and toggles for every panel (calendar, agenda, reminders, countdown, Now Playing, album art). Changes apply live.

### 🅱️ `config.js`
Edit `config.js` with any text editor. The shipped values are **placeholders** — replace them with your own:

- 🌍 `language`: `"en"`, `"es"` or `"ru"`.
- 🕓 `timezone`: IANA time zone (`"Europe/London"`, `"America/New_York"`…).
- 🏷️ `venueName`: `"auto"` (changes with the day), a fixed text, or `""` to hide.
- ⏱️ `venuePeriods`: optional custom hour ranges for the label.
- 🌦️ `weather`: `place`, `latitude`, `longitude`, `unit` (`"celsius"`/`"fahrenheit"`). The sunrise/sunset times use these same coordinates.
- ⏳ `countdown`, 🔔 `reminders`.
- 🎶 `nowPlaying`: `showArtwork` (show real album art or keep the vinyl), `spectrum` (subtle audio visualizer), plus a decorative playlist for when nothing is playing.
- 📅 `calendar`, 🗒️ `agenda`.

## 🌍 Languages

Translations live in the **`lang/`** folder — one file per language (`en.js`, `es.js`, `ru.js`, `de.js`, `fr.js`, `it.js`, `zh.js`). Pick one with `language: "en"` (or `"es"`, `"ru"`, `"de"`, `"fr"`, `"it"`, `"zh"`) in `config.js`.

To add a new language: copy `lang/en.js`, translate the values, register it under a new key (e.g. `window.LANGS.de = { ... }`), add a `<script src="lang/de.js"></script>` line in `wallpaper.html` next to the others, and set `language: "de"` in `config.js`.

> 🔤 Note on non-Latin scripts: the display font (Cinzel) is Latin-only, so scripts like Cyrillic automatically fall back to Playfair Display, which is bundled with Cyrillic support.

## 🌅 Sunrise & sunset

The weather panel also shows today's **sunrise and sunset** for your coordinates, pulled from the same Open-Meteo request used for the weather. No extra setup — it uses the `latitude`/`longitude` from `config.js`.

## 🙌 Credits

- ✒️ Fonts: **Cinzel** and **Playfair Display** ([SIL Open Font License](https://openfontlicense.org/)).
- 🌦️ Weather & sun times: **Open-Meteo**.
- 🎶 System Now Playing integration: **Lively Wallpaper**.
