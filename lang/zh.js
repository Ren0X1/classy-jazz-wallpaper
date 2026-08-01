// LANGUAGE FILE · Chinese (Simplified) / 简体中文  (see lang/en.js for notes)
window.LANGS = window.LANGS || {};
window.LANGS.zh = {
  days:   ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'],
  months: ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'],
  dateFmt: (dow, d, mon, mi) => `${mon}${d}日 ${dow}`,
  session: '会话', remember: '提醒', countdown: '倒计时',
  days_word: '天', finished: '时间到',
  nowplaying: '正在播放', agenda: '日程', agendaEmpty: '暂无安排',
  today: '今天', tomorrow: '明天', sunrise: '日出', sunset: '日落',
  weekStart: 1, dow: ['一','二','三','四','五','六','日'],
  monShort: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
  periods: [
    { from: 0, label: '午夜' },{ from: 7, label: '黎明' },{ from: 9, label: '上午' },
    { from: 14, label: '正午' },{ from: 16, label: '下午' },{ from: 20, label: '黄昏' },{ from: 22, label: '夜晚' }
  ],
  weather: {
    0:'晴',1:'大致晴朗',2:'局部多云',3:'阴',
    45:'雾',48:'雾凇',51:'小毛毛雨',53:'毛毛雨',55:'大毛毛雨',
    61:'小雨',63:'中雨',65:'大雨',71:'小雪',73:'中雪',75:'大雪',
    80:'阵雨',81:'阵雨',82:'强阵雨',95:'雷暴',96:'雷暴伴冰雹',99:'强雷暴'
  }
};
