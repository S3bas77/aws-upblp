import { z } from 'astro/zod';
import { type MeetupEvent, meetupId } from './meetup.ts';

/** Bolivia no cambia la hora en el año, así que el historial se escribe en hora local. */
const OFFSET = '-04:00';
const OFFSET_MS = 4 * 60 * 60 * 1000;

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Escribe la fecha así: 2026-12-31');
const hour = z.string().regex(/^\d{2}:\d{2}$/, 'Escribe la hora así: 19:00');

const historySchema = z.array(
  z.strictObject({
    titulo: z.string().min(1),
    fecha: day,
    /** Solo cuando el evento dura varios días. */
    fechaFin: day.optional(),
    inicio: hour,
    fin: hour,
    lugar: z.string().min(1),
    inscritos: z.int().nonnegative().optional(),
    enlace: z.url(),
  }),
);
export type HistoryEntry = z.infer<typeof historySchema>[number];

export interface PastMeetupEvent extends MeetupEvent {
  /** Vacío cuando fue en línea. */
  place?: string | undefined;
  registrations?: number | undefined;
}

const ONLINE = 'En línea';

/** Lee src/data/eventos-pasados.json. */
export function parseHistory(json: unknown): PastMeetupEvent[] {
  return historySchema.parse(json).map((entry) => ({
    id: meetupId(entry.enlace) ?? entry.enlace,
    title: entry.titulo,
    start: new Date(`${entry.fecha}T${entry.inicio}:00${OFFSET}`).toISOString(),
    end: new Date(`${entry.fechaFin ?? entry.fecha}T${entry.fin}:00${OFFSET}`).toISOString(),
    url: entry.enlace,
    place: entry.lugar === ONLINE ? undefined : entry.lugar,
    registrations: entry.inscritos,
  }));
}

export function toHistoryEntry(event: PastMeetupEvent): HistoryEntry {
  const local = (iso: string) => new Date(new Date(iso).getTime() - OFFSET_MS).toISOString();
  const [start, end] = [local(event.start), local(event.end)];
  return {
    titulo: event.title,
    fecha: start.slice(0, 10),
    ...(end.slice(0, 10) !== start.slice(0, 10) && { fechaFin: end.slice(0, 10) }),
    inicio: start.slice(11, 16),
    fin: end.slice(11, 16),
    lugar: event.place ?? ONLINE,
    ...(event.registrations !== undefined && { inscritos: event.registrations }),
    enlace: event.url,
  };
}

/** Une varias listas sin repetir eventos. Gana la primera lista que lo tenga. */
export function mergeHistory(...lists: PastMeetupEvent[][]): PastMeetupEvent[] {
  const byId = new Map<string, PastMeetupEvent>();
  for (const event of lists.flat()) if (!byId.has(event.id)) byId.set(event.id, event);
  return [...byId.values()].sort((a, b) => b.start.localeCompare(a.start));
}

interface PageEvent {
  __typename?: string;
  id: string;
  title: string;
  dateTime: string;
  endTime: string;
  status: string;
  eventType: string;
  eventUrl: string;
  going?: { totalCount: number };
  venue?: { __ref: string };
}

/**
 * El calendario iCal solo trae eventos futuros. La página pública de eventos pasados trae los
 * diez últimos con sus datos; los anteriores viven en eventos-pasados.json.
 */
export const parsePastPage = (html: string) => parseEventsPage(html, 'PAST');

/** La página de próximos eventos trae hasta treinta; el calendario iCal, solo diez. */
export const parseUpcomingPage = (html: string) => parseEventsPage(html, 'ACTIVE');

function parseEventsPage(html: string, status: 'PAST' | 'ACTIVE'): PastMeetupEvent[] {
  const json = /<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s.exec(html)?.[1];
  const state = json && JSON.parse(json).props?.pageProps?.__APOLLO_STATE__;
  if (!state) throw new Error('Meetup cambió su página de eventos');
  return (Object.values(state) as PageEvent[])
    .filter((item) => item.__typename === 'Event' && item.status === status)
    .map((event) => {
      const venue = event.venue && state[event.venue.__ref];
      return {
        id: meetupId(event.eventUrl) ?? event.id,
        title: event.title,
        start: new Date(event.dateTime).toISOString(),
        end: new Date(event.endTime).toISOString(),
        url: event.eventUrl,
        place:
          event.eventType === 'ONLINE' || !venue
            ? undefined
            : [venue.name, venue.city].filter(Boolean).join(', '),
        registrations: event.going?.totalCount,
      };
    });
}
