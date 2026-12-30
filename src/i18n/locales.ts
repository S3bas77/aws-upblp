export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const HTML_LANG: Record<Locale, string> = { es: 'es-BO', en: 'en' };
