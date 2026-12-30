import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { eventPath } from '../i18n/routes.ts';
import { meetupUrl, type SiteEvent } from './events.ts';
import { COMMUNITY_LINKS, site } from './site.ts';

type JsonLd = Record<string, unknown>;

const organizationId = (origin: URL) => new URL('/#organization', origin).href;

export function organization(origin: URL, description: string): JsonLd {
  return {
    '@type': 'Organization',
    '@id': organizationId(origin),
    name: site.name,
    alternateName: [site.shortName, 'AWS SBG UPB La Paz'],
    url: origin.href,
    logo: new URL('/logo.png', origin).href,
    description,
    ...(site.email && { email: site.email }),
    ...(site.foundedIn && { foundingDate: site.foundedIn }),
    areaServed: site.address.region,
    address: {
      '@type': 'PostalAddress',
      ...(site.address.street && { streetAddress: site.address.street }),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: site.university.name,
      alternateName: site.university.shortName,
      url: site.university.url,
    },
    sameAs: COMMUNITY_LINKS.map(({ url }) => url),
  };
}

export const website = (origin: URL, locale: Locale): JsonLd => ({
  '@type': 'WebSite',
  '@id': new URL('/#website', origin).href,
  name: site.name,
  url: origin.href,
  inLanguage: HTML_LANG[locale],
  publisher: { '@id': organizationId(origin) },
});

export const breadcrumbs = (origin: URL, trail: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: new URL(path, origin).href,
  })),
});

export function eventSchema(
  origin: URL,
  event: SiteEvent,
  locale: Locale,
  imageUrl: string,
): JsonLd {
  const { data, texts } = event;
  const text = texts[locale].data;
  const url = new URL(eventPath(event.slug)[locale], origin).href;
  const registration = data.officialUrl ?? meetupUrl(event);
  return {
    '@type': 'Event',
    name: text.title,
    description: text.summary,
    startDate: event.start.toISOString(),
    ...(data.end && { endDate: event.end.toISOString() }),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: `https://schema.org/${data.online ? 'Online' : 'Offline'}EventAttendanceMode`,
    location: data.venue
      ? {
          '@type': 'Place',
          name: data.venue.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: data.venue.address,
            addressLocality: data.venue.city,
            addressRegion: site.address.region,
            addressCountry: site.address.countryCode,
          },
        }
      : { '@type': 'VirtualLocation', url: registration ?? url },
    image: [imageUrl],
    url,
    ...(data.role !== 'supporter' && { organizer: { '@id': organizationId(origin) } }),
  };
}
