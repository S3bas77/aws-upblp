import { describe, expect, it } from 'vitest';
import { isRoad, parseRoad, road, toWeeks } from '../../src/lib/road.ts';

const data = {
  horario: '18:00-20:00',
  sesiones: ['2027-02-06', '2027-02-10 10:00-12:00'],
  diaFinal: '2027-02-13',
  carnaval: ['2027-02-08', '2027-02-09'],
};

describe('Road to Certification calendar', () => {
  it('uses the general time unless a session has its own', () => {
    const [first, second] = parseRoad(data).sessions;
    expect(first?.start.toISOString()).toBe('2027-02-06T22:00:00.000Z');
    expect(second?.end.toISOString()).toBe('2027-02-10T16:00:00.000Z');
  });

  it('puts the days off in the week they belong to', () => {
    const { sessions, breaks } = parseRoad(data);
    const weeks = toWeeks(sessions, breaks);
    expect(weeks.map((week) => [week.sessions.length, week.breaks.length])).toEqual([
      [1, 0],
      [2, 2],
    ]);
  });

  it('rejects a time that ends before it starts', () => {
    expect(() => parseRoad({ ...data, horario: '20:00-18:00' })).toThrow('Revisa la fecha');
  });

  it('has no session on a day off and ends on the final day', () => {
    const free = road.breaks.map((date) => date.toISOString().slice(0, 10));
    expect(road.sessions.filter(({ day }) => free.includes(day))).toEqual([]);
    expect(road.sessions.at(-1)?.isFinal).toBe(true);
  });

  it('recognizes the Meetup events even if their title changes a little', () => {
    expect(isRoad({ title: 'Road To Certification: sesión 3' })).toBe(true);
    expect(isRoad({ title: 'CERTIFÍCATE EN AWS: Aprende cómo empezar' })).toBe(false);
  });
});
