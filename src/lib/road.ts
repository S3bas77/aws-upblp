import { z } from 'astro/zod';
import { parse } from 'yaml';
import raw from '../data/road-to-certification.yaml?raw';

/** Bolivia no cambia la hora en el año. */
const OFFSET = '-04:00';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const HOURS = String.raw`\d{2}:\d{2}-\d{2}:\d{2}`;

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Escribe la fecha así: 2027-01-11');
const session = z
  .string()
  .regex(
    new RegExp(`^\\d{4}-\\d{2}-\\d{2}( ${HOURS})?$`),
    'Escribe la sesión así: 2027-01-11, o 2027-01-11 10:00-12:00 si tiene otra hora',
  );

const roadSchema = z.strictObject({
  horario: z.string().regex(new RegExp(`^${HOURS}$`), 'Escribe el horario así: 18:00-20:00'),
  sesiones: z.array(session).min(1),
  diaFinal: session,
  carnaval: z.array(day),
});

export interface RoadSession {
  /** Fecha en Bolivia, por ejemplo 2027-01-11. */
  day: string;
  start: Date;
  end: Date;
  isFinal: boolean;
}

export interface RoadWeek<T extends RoadSession = RoadSession> {
  sessions: T[];
  /** Días sin sesión de esa semana. */
  breaks: Date[];
}

export function parseRoad(data: unknown) {
  const { horario, sesiones, diaFinal, carnaval } = roadSchema.parse(data);
  const toSession = (text: string, isFinal: boolean): RoadSession => {
    const [date = '', hours = horario] = text.split(' ');
    const [start, end] = hours.split('-').map((hour) => new Date(`${date}T${hour}:00${OFFSET}`));
    if (!start || !end || !(end > start)) throw new Error(`Revisa la fecha y la hora de "${text}"`);
    return { day: date, start, end, isFinal };
  };
  return {
    hours: horario.split('-') as [string, string],
    sessions: [...sesiones.map((text) => toSession(text, false)), toSession(diaFinal, true)].sort(
      (a, b) => a.start.getTime() - b.start.getTime(),
    ),
    breaks: carnaval.map((date) => new Date(`${date}T12:00:00${OFFSET}`)),
  };
}

/** Reparte las sesiones y los días libres en semanas de lunes a domingo. */
export function toWeeks<T extends RoadSession>(sessions: T[], breaks: Date[]): RoadWeek<T>[] {
  // El 5 de enero de 1970 fue lunes.
  const weekOf = (date: Date) =>
    Math.floor((date.getTime() - Date.parse(`1970-01-05T00:00:00${OFFSET}`)) / WEEK_MS);
  return [...Map.groupBy(sessions, ({ start }) => weekOf(start))].map(([week, items]) => ({
    sessions: items,
    breaks: breaks.filter((date) => weekOf(date) === week),
  }));
}

export const isRoad = ({ title }: { title: string }) => /road\s+to\s+certification/i.test(title);

export const road = parseRoad(parse(raw));
