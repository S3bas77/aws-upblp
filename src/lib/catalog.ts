import type { Shape } from './shapes.ts';

/** Los formatos de las plantillas del grupo, en el orden en que se muestran. */
export const EVENT_TYPES = [
  'charla',
  'workshop',
  'hackathon',
  'ia',
  'certification',
  'reinvent',
  'news',
  'comunidad',
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const CERTIFICATIONS = ['CLF', 'AIF', 'SAA'] as const;
export type Certification = (typeof CERTIFICATIONS)[number];

export const CERTIFICATION_NAMES: Record<Certification, string> = {
  CLF: 'AWS Certified Cloud Practitioner',
  AIF: 'AWS Certified AI Practitioner',
  SAA: 'AWS Certified Solutions Architect - Associate',
};

export const NIGHT = '#160E30';
export const CREAM = '#FFF1F1';

/** Paleta del SBG UPB. Sobre cualquiera de estos colores el texto va en noche. */
export const BRAND = {
  purple: '#C785FF',
  lilac: '#E9B3FB',
  green: '#A0FF52',
  cream: CREAM,
} as const;
export type BrandColor = keyof typeof BRAND;

export const EVENT_COLORS: Record<EventType, BrandColor> = {
  charla: 'purple',
  workshop: 'lilac',
  hackathon: 'green',
  ia: 'purple',
  certification: 'lilac',
  reinvent: 'green',
  news: 'cream',
  comunidad: 'purple',
};

export const EVENT_SHAPES: Record<EventType, Shape> = {
  charla: 'tres',
  workshop: 'estrella',
  hackathon: 'cinco',
  ia: 'nodo',
  certification: 'arco',
  reinvent: 'anillo',
  news: 'mitades',
  comunidad: 'hueso',
};
