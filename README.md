# MIDNIGHT · Classy Jazz Wallpaper

An animated wallpaper for **[Lively Wallpaper](https://github.com/rocksdanister/lively)** with a jazz-bar mood: an analog clock with Roman numerals, time & date, live weather, a monthly calendar, an agenda, and the song currently playing on your PC.

Designed for **2560×1440**, but it **scales automatically** to any resolution (1080p, 1440p, 4K, ultrawide).

![Preview](thumbnail.jpg)

## Features

- **Analog clock** with Roman numerals and a ticking second hand.
- **Dynamic label** that changes with the time of day (Dawn, Noon, Afternoon, Dusk, Night…). It can follow the **real sunrise/sunset** of your location.
- **Live weather** (place + temperature + sky conditions) via [Open-Meteo](https://open-meteo.com/), no API key.
- **Monthly calendar** with today highlighted and weekends marked.
- **Agenda / upcoming events**: sorted by date, hides past ones, shows "in X days".
- **Rotating reminders** and a configurable **countdown**.
- **Real Now Playing**: shows the song playing in Windows (any app) with its real album art spinning like a vinyl, using Lively's native API. The artwork can be turned off.
- **Multi-language** (Spanish / English) and configurable **time zone**.
- **Scales to any resolution** without clipping.
- **Native Lively settings panel** — configure everything from Lively's own UI, no need to edit files.

## Installation

1. Download or clone this whole folder. It must contain:
   - `fondo.html`
   - `config.js`
   - `LivelyInfo.json`
   - `LivelyProperties.json`
   - `thumbnail.jpg`, `preview.gif`
   - `videoplayback.webm` (the background video)
2. Open **Lively Wallpaper** (version **2.0.6 or newer**).
3. Click **+** → **Choose file** and select the **whole folder** (or drag it onto the Lively window).
   > Important: add the **folder**, not just `fondo.html`. If you add only the HTML, Lively won't read `LivelyInfo.json` and the system Now Playing won't be enabled.

> If Lively shows the error *"A LivelyInfo.json file was found… already packaged"*, it's because you're using the **create/edit** wallpaper option. Use **add/import** (`+`) instead, or drag the folder straight into the library.

## Settings

You have two ways to configure it:

### A) Lively's native panel (recommended)
Once the wallpaper is running, open its **customize (⚙)** panel in Lively. You get controls for language, time zone, the label, weather (place + coordinates + unit), and toggles for every panel (calendar, agenda, reminders, countdown, Now Playing, album art). Changes apply live.

### B) `config.js`
Edit `config.js` with any text editor:

- `language`: `"es"` or `"en"`.
- `timezone`: IANA time zone (`"Europe/Madrid"`, `"America/New_York"`…).
- `venueName`: `"auto"` (changes with the day), a fixed text, or `""` to hide.
- `venueSolar`: `true` to drive the label from **real sunrise/sunset**; `false` to use fixed hours.
- `venuePeriods`: optional custom hour ranges for the fixed mode.
- `weather`: `place`, `latitude`, `longitude`, `unit` (`"celsius"`/`"fahrenheit"`).
- `countdown`, `reminders`.
- `nowPlaying`: `showArtwork` (show real album art or keep the vinyl) plus a decorative playlist for when nothing is playing.
- `calendar`, `agenda`.

## How the real sunrise/sunset label works

When `venueName` is `"auto"` and `venueSolar` is on, the wallpaper reads today's **sunrise and sunset** for your coordinates from the same Open-Meteo request used for the weather. The label is then anchored to the real light of the day (dawn around sunrise, dusk around sunset, night after), so it stays in sync with the sky all year long. If there's no internet, it falls back to fixed hour ranges.

## Credits

- Fonts: **Cinzel** and **Playfair Display** ([SIL Open Font License](https://openfontlicense.org/)).
- Weather & sun times: **Open-Meteo**.
- System Now Playing integration: **Lively Wallpaper**.
