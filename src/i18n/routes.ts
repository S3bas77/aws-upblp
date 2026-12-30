import type { Locale } from './locales.ts';

export const ROUTES = {
  home: { es: '/', en: '/en' },
  about: { es: '/nosotros', en: '/en/about' },
  events: { es: '/eventos', en: '/en/events' },
  certification: { es: '/road-to-certification', en: '/en/road-to-certification' },
  team: { es: '/equipo', en: '/en/team' },
  faq: { es: '/preguntas', en: '/en/faq' },
  startGroup: { es: '/crear-un-sbg', en: '/en/start-a-group' },
  builderCenter: { es: '/builder-center', en: '/en/builder-center' },
  guide: { es: '/guia-builder-center', en: '/en/builder-center-guide' },
  links: { es: '/enlaces', en: '/en/links' },
  conduct: { es: '/codigo-de-conducta', en: '/en/code-of-conduct' },
  privacy: { es: '/privacidad', en: '/en/privacy' },
  terms: { es: '/terminos', en: '/en/terms' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;
export type LocalizedPath = Record<Locale, string>;

export const eventPath = (slug: string): LocalizedPath => ({
  es: `${ROUTES.events.es}/${slug}`,
  en: `${ROUTES.events.en}/${slug}`,
});
