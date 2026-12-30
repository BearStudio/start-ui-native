import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from 'dayjs';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { i18nConfig } from '@/lib/i18n/config';
import {
  DEFAULT_LANGUAGE_KEY,
  LANGUAGE_STORAGE_KEY,
  resolveSupportedLanguage,
  type LanguageKey,
} from '@/lib/i18n/constants';
import { reportError } from '@/lib/report-error';

const initI18n = async () => {
  let language: LanguageKey = DEFAULT_LANGUAGE_KEY;

  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    const deviceLocale = getLocales()[0];
    language = resolveSupportedLanguage(
      storedLanguage ?? deviceLocale?.languageTag ?? deviceLocale?.languageCode
    );
  } catch (error) {
    reportError(error);
    language = DEFAULT_LANGUAGE_KEY;
  }

  try {
    await i18n.use(initReactI18next).init(i18nConfig(language));
    dayjs.locale(language);
  } catch (error) {
    reportError(error);
    await i18n.use(initReactI18next).init(i18nConfig(DEFAULT_LANGUAGE_KEY));
    dayjs.locale(DEFAULT_LANGUAGE_KEY);
  }
};

void initI18n().catch((error: unknown) => {
  reportError(error);
  void i18n.use(initReactI18next).init(i18nConfig(DEFAULT_LANGUAGE_KEY));
});

export const syncLanguage = (langKey: string) => {
  dayjs.locale(langKey);
  AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, langKey);
};

i18n.on('languageChanged', (langKey) => syncLanguage(langKey));

export default i18n;
