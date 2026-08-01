// LANGUAGE FILE · German / Deutsch  (see lang/en.js for notes)
window.LANGS = window.LANGS || {};
window.LANGS.de = {
  days:   ['SONNTAG','MONTAG','DIENSTAG','MITTWOCH','DONNERSTAG','FREITAG','SAMSTAG'],
  months: ['JANUAR','FEBRUAR','MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPTEMBER','OKTOBER','NOVEMBER','DEZEMBER'],
  dateFmt: (dow, d, mon, mi) => `${dow}, ${d}. ${mon}`,
  session: 'SITZUNG', remember: 'ERINNERUNG', countdown: 'COUNTDOWN',
  days_word: 'Tage', finished: 'Es ist da',
  nowplaying: 'LÄUFT GERADE', agenda: 'TERMINE', agendaEmpty: 'Noch nichts',
  today: 'HEUTE', tomorrow: 'MORGEN', sunrise: 'Aufgang', sunset: 'Untergang',
  weekStart: 1, dow: ['Mo','Di','Mi','Do','Fr','Sa','So'],
  monShort: ['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'],
  periods: [
    { from: 0, label: 'MITTERNACHT' },{ from: 7, label: 'MORGENDÄMMERUNG' },
    { from: 9, label: 'MORGEN' },{ from: 14, label: 'MITTAG' },
    { from: 16, label: 'NACHMITTAG' },{ from: 20, label: 'ABENDDÄMMERUNG' },{ from: 22, label: 'NACHT' }
  ],
  weather: {
    0:'Klarer Himmel',1:'Überwiegend klar',2:'Teilweise bewölkt',3:'Bedeckt',
    45:'Nebel',48:'Reifnebel',51:'Leichter Nieselregen',53:'Nieselregen',55:'Starker Nieselregen',
    61:'Leichter Regen',63:'Regen',65:'Starker Regen',71:'Leichter Schnee',73:'Schnee',75:'Starker Schnee',
    80:'Schauer',81:'Schauer',82:'Heftige Schauer',95:'Gewitter',96:'Gewitter mit Hagel',99:'Schweres Gewitter'
  }
};
