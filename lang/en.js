// =====================================================================
//  LANGUAGE FILE · English
//  To add a new language, copy this file, translate the values and
//  register it under a new key (e.g. window.LANGS.de = { ... }).
//  Then set  language: "de"  in config.js.
//
//  Notes:
//   - days:  index 0 = Sunday ... 6 = Saturday
//   - months / monShort: index 0 = January ... 11 = December
//   - dow (calendar headers): must start on the same day as weekStart
//   - weekStart: 0 = week starts on Sunday, 1 = starts on Monday
//   - periods: the top label by hour ("from" is 0-23). The label shown
//     is the last one whose "from" is <= current hour.
// =====================================================================

window.LANGS = window.LANGS || {};
window.LANGS.en = {
  days:   ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'],
  months: ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'],
  // (dow, dayNumber, monthName, monthIndex) -> date string
  dateFmt: (dow, d, mon, mi) => `${dow} ${mon} ${d}`,

  session: 'SESSION',
  remember: 'REMINDER',
  countdown: 'COUNTDOWN',
  days_word: 'days',
  finished: 'It is here',

  nowplaying: 'NOW PLAYING',
  agenda: 'AGENDA',
  agendaEmpty: 'Nothing yet',
  today: 'TODAY',
  tomorrow: 'TOMORROW',
  sunrise: 'Sunrise',
  sunset: 'Sunset',

  weekStart: 0,
  dow: ['S','M','T','W','T','F','S'],
  monShort: ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],

  // top label by hour of day
  periods: [
    { from: 0,  label: 'MIDNIGHT'  },
    { from: 7,  label: 'DAWN'      },
    { from: 9,  label: 'MORNING'   },
    { from: 14, label: 'NOON'      },
    { from: 16, label: 'AFTERNOON' },
    { from: 20, label: 'DUSK'      },
    { from: 22, label: 'NIGHT'     }
  ],

  // Open-Meteo weather codes -> text
  weather: {
    0:'Clear sky',1:'Mostly clear',2:'Partly cloudy',3:'Overcast',
    45:'Fog',48:'Freezing fog',51:'Light drizzle',53:'Drizzle',55:'Heavy drizzle',
    61:'Light rain',63:'Rain',65:'Heavy rain',71:'Light snow',73:'Snow',75:'Heavy snow',
    80:'Showers',81:'Showers',82:'Heavy showers',95:'Thunderstorm',96:'Storm with hail',99:'Severe storm'
  }
};
