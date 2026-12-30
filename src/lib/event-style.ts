import { VIVID_CLASS } from './brand-class.ts';
import { EVENT_COLORS, type EventType } from './catalog.ts';

export const vividClass = (type: EventType) => VIVID_CLASS[EVENT_COLORS[type]];
