// =====================================================================
//  LANGUAGE FILE · Spanish / Español
//  See lang/en.js for the notes on each field.
// =====================================================================

window.LANGS = window.LANGS || {};
window.LANGS.es = {
  days:   ['DOMINGO','LUNES','MARTES','MIÉRCOLES','JUEVES','VIERNES','SÁBADO'],
  months: ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'],
  dateFmt: (dow, d, mon, mi) => `${dow} ${d} DE ${mon}`,

  session: 'SESIÓN',
  remember: 'RECUERDA',
  countdown: 'CUENTA ATRÁS',
  days_word: 'días',
  finished: 'Ya está aquí',

  nowplaying: 'SONANDO',
  agenda: 'AGENDA',
  agendaEmpty: 'Nada por ahora',
  today: 'HOY',
  tomorrow: 'MAÑANA',
  sunrise: 'Amanece',
  sunset: 'Anochece',

  weekStart: 1,
  dow: ['L','M','X','J','V','S','D'],
  monShort: ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'],

  periods: [
    { from: 0,  label: 'MEDIANOCHE' },
    { from: 7,  label: 'AMANECER'   },
    { from: 9,  label: 'MAÑANA'     },
    { from: 14, label: 'MEDIODÍA'   },
    { from: 16, label: 'TARDE'      },
    { from: 20, label: 'ATARDECER'  },
    { from: 22, label: 'NOCHE'      }
  ],

  weather: {
    0:'Cielo despejado',1:'Casi despejado',2:'Parcialmente nuboso',3:'Nuboso',
    45:'Niebla',48:'Niebla helada',51:'Llovizna ligera',53:'Llovizna',55:'Llovizna intensa',
    61:'Lluvia ligera',63:'Lluvia',65:'Lluvia intensa',71:'Nieve ligera',73:'Nieve',75:'Nieve intensa',
    80:'Chubascos',81:'Chubascos',82:'Chubascos fuertes',95:'Tormenta',96:'Tormenta con granizo',99:'Tormenta fuerte'
  }
};
