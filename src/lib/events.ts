import { type CollectionEntry, getCollection } from 'astro:content';
import savedHistory from '../data/eventos-pasados.json';
import snapshot from '../data/meetup-snapshot.json';
import { LOCALES, type Locale } from '../i18n/locales.ts';
import {
  mergeHistory,
  type PastMeetupEvent,
  parseHistory,
  parsePastPage,
  parseUpcomingPage,
} from './history.ts';
import {
  fetchCalendar,
  fetchPastPage,
  fetchUpcomingPage,
  loadMeetupEvents,
  type MeetupEvent,
} from './meetup.ts';
import { isRoad, type RoadSession, road } from './road.ts';
import { splitByDate } from './schedule.ts';
import { site } from './site.ts';

export interface SiteEvent {
  slug: string;
  data: CollectionEntry<'events'>['data'];
  start: Date;
  end: Date;
  texts: Record<Locale, CollectionEntry<'eventTexts'>>;
}

let calendar: Promise<MeetupEvent[]> | undefined;

const meetupEvents = () => {
  const group = site.links.meetup;
  calendar ??= group
    ? loadMeetupEvents({ fetchCalendar: () => fetchCalendar(group), snapshot, warn: console.warn })
    : Promise.resolve([]);
  return calendar;
};

/** Un evento de Meetup que no tiene página propia en el sitio. */
export interface MeetupItem {
  id: string;
  title: string;
  start: Date;
  end: Date;
  url: string;
  place?: string | undefined;
  registrations?: number | undefined;
}

const toItem = (event: PastMeetupEvent): MeetupItem => ({
  ...event,
  start: new Date(event.start),
  end: new Date(event.end),
});

/** Junta en un grupo las fechas de un evento que se repite. */
export const groupSeries = (items: MeetupItem[]): MeetupItem[][] => [
  ...Map.groupBy(items, ({ title }) => title).values(),
];

let history: Promise<PastMeetupEvent[]> | undefined;

/** Lo escrito a mano gana; Meetup agrega lo que terminó desde la última vez. */
const meetupHistory = () => {
  history ??= (async () => {
    const saved = parseHistory(savedHistory);
    const isShown = ({ id }: PastMeetupEvent) => !site.hiddenMeetupIds.includes(id);
    const group = site.links.meetup;
    if (!group) return saved;
    try {
      return mergeHistory(saved, parsePastPage(await fetchPastPage(group)).filter(isShown));
    } catch (error) {
      console.warn(`Meetup history unavailable, using eventos-pasados.json. ${error}`);
      return saved;
    }
  })();
  return history;
};

let roadLinks: Promise<Map<string, string>> | undefined;

/** El enlace de Meetup de cada fecha del Road to Certification. */
const findRoadLinks = () => {
  roadLinks ??= (async () => {
    const group = site.links.meetup;
    const upcoming = group
      ? await fetchUpcomingPage(group)
          .then(parseUpcomingPage)
          .catch((error) => {
            console.warn(`Meetup page unavailable, some sessions link to the group. ${error}`);
            return [];
          })
      : [];
    const soon = await meetupEvents();
    // La página tarda en actualizarse: si le falta algo del calendario iCal, sus enlaces son viejos.
    const isFresh = soon.every(({ id }) => upcoming.some((event) => event.id === id));
    const all = [...(await meetupHistory()), ...(isFresh ? upcoming : []), ...soon];
    return new Map(all.filter(isRoad).map(({ start, url }) => [localDay(new Date(start)), url]));
  })();
  return roadLinks;
};

const localDay = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: site.timeZone }).format(date);

/** Las sesiones del calendario propio: su fecha y hora mandan sobre las de Meetup. */
export async function getRoad(): Promise<(MeetupItem & RoadSession)[]> {
  const links = await findRoadLinks();
  return road.sessions.map((session) => ({
    ...session,
    id: `road-${session.day}`,
    title: 'Road to Certification',
    url: links.get(session.day) ?? site.links.meetup ?? site.certification.examUrl,
  }));
}

export async function getSiteEvents(): Promise<SiteEvent[]> {
  const [entries, texts, scheduled] = await Promise.all([
    getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft),
    getCollection('eventTexts'),
    meetupEvents(),
  ]);

  const findText = (slug: string, locale: Locale) => {
    const text = texts.find(({ id }) => id === `${slug}/${locale}`);
    if (!text) throw new Error(`Missing src/content/events/${slug}/${locale}.md`);
    return text;
  };

  return entries.map(({ id, data }) => {
    const live = scheduled.find((event) => event.id === data.meetupId);
    return {
      slug: id,
      data,
      // Meetup wins because a date changed there reaches attendees first.
      start: live ? new Date(live.start) : data.start,
      end: live ? new Date(live.end) : (data.end ?? data.start),
      texts: Object.fromEntries(
        LOCALES.map((locale) => [locale, findText(id, locale)]),
      ) as SiteEvent['texts'],
    };
  });
}

export async function getAgenda(now = new Date()) {
  const events = await getSiteEvents();
  const known = new Set(events.map(({ data }) => data.meetupId));
  const own = splitByDate(events, now);
  const all = mergeHistory(await meetupHistory(), await meetupEvents());
  // Las sesiones del Road to Certification salen de su propio calendario, con todas las fechas.
  const others = splitByDate(
    all.filter((event) => !known.has(event.id) && !isRoad(event)).map(toItem),
    now,
  );
  const sessions = splitByDate(await getRoad(), now).upcoming;
  return {
    upcoming: own.upcoming,
    /** Publicados en Meetup, todavía sin página en este sitio. */
    onlyOnMeetup: others.upcoming,
    /** Sesiones del Road to Certification que faltan. */
    sessions,
    /** Lo más próximo que se puede reservar en Meetup. */
    nextOnMeetup: splitByDate([...others.upcoming, ...sessions], now).upcoming[0],
    /** Todo lo que ya pasó, con o sin página, del más reciente al más antiguo. */
    past: [...own.past, ...others.past].sort((a, b) => b.start.getTime() - a.start.getTime()),
  };
}

export const meetupUrl = (event: SiteEvent) =>
  site.links.meetup && event.data.meetupId && `${site.links.meetup}events/${event.data.meetupId}/`;
