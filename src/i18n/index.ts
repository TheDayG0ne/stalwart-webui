/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ru from './ru.json';

const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

// The fork ships a complete Russian localisation and uses it as the default.
const DEFAULT_LANGUAGE = 'ru';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
  },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: 'en',
  supportedLngs: ['ru', 'en'],
  interpolation: { escapeValue: false },
});

export function setLocale(locale: string | null | undefined) {
  // Only switch to a language we actually ship with a translation for;
  // otherwise keep the fork's default (Russian).
  const lang = (locale ?? '').split('_')[0].split('-')[0].toLowerCase();
  const target = lang === 'en' ? 'en' : lang === 'ru' ? 'ru' : DEFAULT_LANGUAGE;
  i18n.changeLanguage(target);
  const isRtl = RTL_LANGUAGES.includes(target);
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.documentElement.lang = target;
}

export default i18n;
