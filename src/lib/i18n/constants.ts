import locales from '@/locales';

export type Language = {
  key: keyof typeof locales;
  dir?: 'ltr' | 'rtl';
  fontScale?: number;
};

export const DEFAULT_NAMESPACE = 'common';

export const DEFAULT_LANGUAGE_KEY: Language['key'] = 'en';

export type LanguageKey = (typeof AVAILABLE_LANGUAGES)[number]['key'];
export const AVAILABLE_LANGUAGES = [
  {
    key: 'en',
  } as const,
  {
    key: 'fr',
  } as const,
] satisfies Language[];

export const LANGUAGE_STORAGE_KEY = 'language';

const SUPPORTED_LANGUAGE_KEYS = new Set<string>(
  AVAILABLE_LANGUAGES.map((language) => language.key)
);

/**
 * Map a device or stored locale onto a bundled language.
 * `fr-CA` → `fr` when French is supported; `de-DE` → `en` (fallback).
 */
export function resolveSupportedLanguage(
  value: string | null | undefined
): LanguageKey {
  if (!value) {
    return DEFAULT_LANGUAGE_KEY;
  }

  const normalized = value.trim().replaceAll('_', '-').toLowerCase();

  if (SUPPORTED_LANGUAGE_KEYS.has(normalized)) {
    return normalized as LanguageKey;
  }

  const base = normalized.split('-')[0];
  if (base && SUPPORTED_LANGUAGE_KEYS.has(base)) {
    return base as LanguageKey;
  }

  return DEFAULT_LANGUAGE_KEY;
}
