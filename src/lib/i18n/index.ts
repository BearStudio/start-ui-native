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

const detectLanguage = async (): Promise<LanguageKey> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    const deviceLocale = getLocales()[0];
    return resolveSupportedLanguage(
      storedLanguage ?? deviceLocale?.languageTag ?? deviceLocale?.languageCode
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
