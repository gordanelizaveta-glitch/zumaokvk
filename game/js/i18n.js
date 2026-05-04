// js/i18n.js
(function () {
  const DICT = {
    ru: {
      play: 'Играть',
      menu: 'Меню',
      sound: 'Звук',
      music: 'Музыка',
    },
    en: {
      play: 'Play',
      menu: 'Menu',
      sound: 'Sound',
      music: 'Music',
    },
    tr: {
      play: 'Oyna',
      menu: 'Menü',
      sound: 'Ses',
      music: 'Müzik',
    },
  };

  function normalizeLang(l) {
    l = (l || 'ru').toLowerCase();
    return DICT[l] ? l : (l.slice(0, 2) && DICT[l.slice(0, 2)] ? l.slice(0, 2) : 'ru');
  }

  window.I18N = {
    lang: 'ru',
    setLang(l) { this.lang = normalizeLang(l); },
    t(key) {
      const l = this.lang || 'ru';
      return (DICT[l] && DICT[l][key]) || (DICT.ru && DICT.ru[key]) || key;
    }
  };
})();
