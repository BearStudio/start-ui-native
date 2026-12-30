import { InitOptions } from 'i18next';

import { DEFAULT_LANGUAGE_KEY, DEFAULT_NAMESPACE } from '@/lib/i18n/constants';

import locales from '@/locales';

export const i18nConfig = (
  language: keyof typeof locales | undefined
): InitOptions => ({
  defaultNS: DEFAULT_NAMESPACE,
  ns: Object.keys(locales[DEFAULT_LANGUAGE_KEY]),
  lng: language ?? DEFAULT_LANGUAGE_KEY,
  resources: locales,
  fallbackLng: DEFAULT_LANGUAGE_KEY,
  supportedLngs: Object.keys(locales),
  // Map regional tags (`fr-CA`) onto a bundled language (`fr`) when present.
  nonExplicitSupportedLngs: true,
  load: 'languageOnly',

  interpolation: {
    escapeValue: false, // react already safes from xss
  },
});
