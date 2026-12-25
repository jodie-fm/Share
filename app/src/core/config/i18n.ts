import i18next from 'i18next';
import { initReactI18next } from 'react-i18next/initReactI18next';
import deCommon from '../../shared/assets/locales/de/common.i18n.json';
import enCommon from '../../shared/assets/locales/en/common.i18n.json';

const resources = {
  de: {
    common: deCommon,
  },
  en: {
    common: enCommon,
  },
};

const lng = Intl.DateTimeFormat().resolvedOptions().locale.replace(/-.*/, '');

i18next
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    lng,
    ns: ['common'],
    defaultNS: 'common',
    load: 'languageOnly',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
    resources,
  });

export default i18next;
