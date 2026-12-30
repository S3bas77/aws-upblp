import { describe, expect, it } from 'vitest';
import saved from '../../src/data/eventos-pasados.json';
import {
  mergeHistory,
  parseHistory,
  parsePastPage,
  toHistoryEntry,
} from '../../src/lib/history.ts';

const entry = {
  titulo: 'Taller',
  fecha: '2026-11-19',
  inicio: '21:00',
  fin: '23:30',
  lugar: 'UPB, La Paz',
  inscritos: 37,
  enlace: 'https://www.meetup.com/grupo/events/123/',
};

describe('eventos-pasados.json', () => {
  it('given the file of the site, when read, then every event is valid', () => {
    expect(() => parseHistory(saved)).not.toThrow();
  });

  it('given a late event, when read and written back, then keeps the local date', () => {
    const [event] = parseHistory([entry]);
    expect(event).toMatchObject({ id: '123', start: '2026-11-20T01:00:00.000Z' });
    expect(event && toHistoryEntry(event)).toEqual(entry);
  });

  it('given a wrong date, when read, then explains the format', () => {
    expect(() => parseHistory([{ ...entry, fecha: '19/11/2026' }])).toThrow('Escribe la fecha así');
  });
});

describe('mergeHistory', () => {
  it('given the same event twice, when merged, then the first list wins and the newest goes first', () => {
    const mine = parseHistory([{ ...entry, titulo: 'Corregido' }]);
    const theirs = parseHistory([
      entry,
      { ...entry, fecha: '2026-12-01', enlace: entry.enlace.replace('123', '456') },
    ]);
    expect(mergeHistory(mine, theirs).map(({ id, title }) => `${id} ${title}`)).toEqual([
      '456 Taller',
      '123 Corregido',
    ]);
  });
});

describe('parsePastPage', () => {
  const page = (events: object) =>
    `<script id="__NEXT_DATA__" type="application/json">${JSON.stringify({ props: { pageProps: { __APOLLO_STATE__: events } } })}</script>`;
  const event = {
    __typename: 'Event',
    id: '9',
    title: 'Charla',
    dateTime: '2026-12-11T19:00:00-04:00',
    endTime: '2026-12-11T21:00:00-04:00',
    status: 'PAST',
    eventType: 'PHYSICAL',
    eventUrl: 'https://www.meetup.com/grupo/events/9/',
    going: { totalCount: 22 },
    venue: { __ref: 'Venue:1' },
  };

  it('given the page, when parsed, then lists held events and skips cancelled ones', () => {
    const html = page({
      a: event,
      b: { ...event, id: '10', status: 'CANCELLED' },
      'Venue:1': { __typename: 'Venue', name: 'UPB', city: 'La Paz' },
    });
    expect(parsePastPage(html)).toEqual([
      {
        id: '9',
        title: 'Charla',
        start: '2026-12-11T23:00:00.000Z',
        end: '2026-12-12T01:00:00.000Z',
        url: event.eventUrl,
        place: 'UPB, La Paz',
        registrations: 22,
      },
    ]);
  });

  it('given a page without data, when parsed, then fails so the saved copy is used', () => {
    expect(() => parsePastPage('<html></html>')).toThrow('Meetup');
  });
});
