import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from 'dayjs';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { i18nConfig } from '@/lib/i18n/config';
import {
  AVAILABLE_LANGUAGES,
  DEFAULT_LANGUAGE_KEY,
  LANGUAGE_STORAGE_KEY,
  type LanguageKey,
} from '@/lib/i18n/constants';
import { reportError } from '@/lib/report-error';

const isAvailableLanguage = (
  code: string | null | undefined
): code is LanguageKey =>
  AVAILABLE_LANGUAGES.some((language) => language.key === code);

/**
 * First bundled language among the stored one and the device ones, in order.
 * Regional tags match their language: `fr-CA` → `fr`.
 */
const detectLanguage = async (): Promise<LanguageKey> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    const deviceLanguages = getLocales().flatMap((locale) => [
      locale.languageTag,
      locale.languageCode,
    ]);
    return (
      [storedLanguage, ...deviceLanguages].find(isAvailableLanguage) ??
      DEFAULT_LANGUAGE_KEY
    );
  } catch (error) {
    reportError(error);
    return DEFAULT_LANGUAGE_KEY;
  }
};

const syncLanguage = (langKey: string) => {
  dayjs.locale(langKey);
  void AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, langKey);
};

const initI18n = async () => {
  const language = await detectLanguage();
  await i18n.use(initReactI18next).init(i18nConfig(language));
  dayjs.locale(language);

  // `init` also emits `languageChanged`. Listen only afterwards so that just
  // the language picked by the user is stored, not the detected one.
  i18n.on('languageChanged', syncLanguage);
};

initI18n().catch(reportError);

export default i18n;
