import en from './en.json';
import es from './es.json';
import type { Locale } from './locales.ts';

export type Dictionary = typeof es;

// The annotation makes the type check fail when a key exists in only one language.
const dictionaries: Record<Locale, Dictionary> = { es, en };

export const useTexts = (locale: Locale): Dictionary => dictionaries[locale];

/** Fills `{name}` placeholders in a single pass. */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(values[key] ?? placeholder));
