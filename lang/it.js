// LANGUAGE FILE · Italian / Italiano  (see lang/en.js for notes)
window.LANGS = window.LANGS || {};
window.LANGS.it = {
  days:   ['DOMENICA','LUNEDÌ','MARTEDÌ','MERCOLEDÌ','GIOVEDÌ','VENERDÌ','SABATO'],
  months: ['GENNAIO','FEBBRAIO','MARZO','APRILE','MAGGIO','GIUGNO','LUGLIO','AGOSTO','SETTEMBRE','OTTOBRE','NOVEMBRE','DICEMBRE'],
  dateFmt: (dow, d, mon, mi) => `${dow} ${d} ${mon}`,
  session: 'SESSIONE', remember: 'PROMEMORIA', countdown: 'CONTO ALLA ROVESCIA',
  days_word: 'giorni', finished: 'È arrivato',
  nowplaying: 'IN RIPRODUZIONE', agenda: 'AGENDA', agendaEmpty: 'Niente per ora',
  today: 'OGGI', tomorrow: 'DOMANI', sunrise: 'Alba', sunset: 'Tramonto',
  weekStart: 1, dow: ['L','M','M','G','V','S','D'],
  monShort: ['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'],
  periods: [
    { from: 0, label: 'MEZZANOTTE' },{ from: 7, label: 'ALBA' },{ from: 9, label: 'MATTINO' },
    { from: 14, label: 'MEZZOGIORNO' },{ from: 16, label: 'POMERIGGIO' },{ from: 20, label: 'TRAMONTO' },{ from: 22, label: 'NOTTE' }
  ],
  weather: {
    0:'Sereno',1:'Quasi sereno',2:'Parzialmente nuvoloso',3:'Coperto',
    45:'Nebbia',48:'Nebbia gelata',51:'Pioviggine leggera',53:'Pioviggine',55:'Pioviggine intensa',
    61:'Pioggia leggera',63:'Pioggia',65:'Pioggia intensa',71:'Neve leggera',73:'Neve',75:'Neve intensa',
    80:'Rovesci',81:'Rovesci',82:'Forti rovesci',95:'Temporale',96:'Temporale con grandine',99:'Forte temporale'
  }
};
