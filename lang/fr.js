// LANGUAGE FILE · French / Français  (see lang/en.js for notes)
window.LANGS = window.LANGS || {};
window.LANGS.fr = {
  days:   ['DIMANCHE','LUNDI','MARDI','MERCREDI','JEUDI','VENDREDI','SAMEDI'],
  months: ['JANVIER','FÉVRIER','MARS','AVRIL','MAI','JUIN','JUILLET','AOÛT','SEPTEMBRE','OCTOBRE','NOVEMBRE','DÉCEMBRE'],
  dateFmt: (dow, d, mon, mi) => `${dow} ${d} ${mon}`,
  session: 'SESSION', remember: 'RAPPEL', countdown: 'COMPTE À REBOURS',
  days_word: 'jours', finished: "C'est arrivé",
  nowplaying: 'EN LECTURE', agenda: 'AGENDA', agendaEmpty: 'Rien pour l’instant',
  today: "AUJOURD'HUI", tomorrow: 'DEMAIN', sunrise: 'Lever', sunset: 'Coucher',
  weekStart: 1, dow: ['L','M','M','J','V','S','D'],
  monShort: ['JAN','FÉV','MAR','AVR','MAI','JUIN','JUIL','AOÛ','SEP','OCT','NOV','DÉC'],
  periods: [
    { from: 0, label: 'MINUIT' },{ from: 7, label: 'AUBE' },{ from: 9, label: 'MATIN' },
    { from: 14, label: 'MIDI' },{ from: 16, label: 'APRÈS-MIDI' },{ from: 20, label: 'CRÉPUSCULE' },{ from: 22, label: 'NUIT' }
  ],
  weather: {
    0:'Ciel dégagé',1:'Plutôt dégagé',2:'Partiellement nuageux',3:'Couvert',
    45:'Brouillard',48:'Brouillard givrant',51:'Bruine légère',53:'Bruine',55:'Bruine forte',
    61:'Pluie légère',63:'Pluie',65:'Forte pluie',71:'Neige légère',73:'Neige',75:'Forte neige',
    80:'Averses',81:'Averses',82:'Fortes averses',95:'Orage',96:'Orage avec grêle',99:'Violent orage'
  }
};
