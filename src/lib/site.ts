import { z } from 'astro/zod';
import { parse } from 'yaml';
import raw from '../data/site.yaml?raw';

const siteSchema = z.strictObject({
  url: z.url(),
  name: z.string(),
  shortName: z.string(),
  officialName: z.string(),
  foundedIn: z.string().optional(),
  timeZone: z.string(),
  email: z.email().optional(),
  university: z.strictObject({
    name: z.string(),
    shortName: z.string(),
    campus: z.string(),
    url: z.url(),
  }),
  address: z.strictObject({
    street: z.string().optional(),
    city: z.string(),
    region: z.string(),
    countryCode: z.string().length(2),
  }),
  googleSiteVerification: z.string(),
  indexNowKey: z.string().regex(/^[\da-f]{32}$/),
  links: z.strictObject({
    builderCenter: z.url(),
    meetup: z.url().optional(),
    whatsapp: z.url().optional(),
    instagram: z.url().optional(),
    linkedin: z.url().optional(),
    youtube: z.url().optional(),
    github: z.url().optional(),
    drive: z.url().optional(),
    eventSurvey: z.url().optional(),
    satisfactionSurvey: z.url().optional(),
  }),
  hiddenMeetupIds: z.array(z.string()),
  popup: z
    .strictObject({
      id: z.string(),
      until: z.coerce.date(),
      url: z.url(),
      infoUrl: z.url(),
    })
    .optional(),
  certification: z.strictObject({
    examUrl: z.url(),
    skillBuilderUrl: z.url(),
    formEndpoint: z
      .url()
      .regex(
        /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/,
        'formEndpoint: usa la dirección de la aplicación web de Apps Script, que termina en /exec',
      )
      .optional(),
    formUrl: z
      .url()
      .regex(
        /^https:\/\/(docs\.google\.com\/forms\/d\/e\/|forms\.(office|cloud\.microsoft)\b)/,
        'formUrl: usa el enlace largo del formulario (docs.google.com/forms/d/e/...), no el corto forms.gle',
      )
      .optional(),
  }),
  startGroup: z.strictObject({
    deadline: z.coerce.date(),
    applicationUrl: z.url(),
    officialUrl: z.url(),
    checkedOn: z.coerce.date(),
  }),
  studentRewards: z.strictObject({
    officialUrl: z.url(),
    verifyUrl: z.url(),
    guide: z.strictObject({
      dashboardUrl: z.url(),
      faqUrl: z.url(),
      supportUrl: z.url(),
      sheerIdUrl: z.url(),
      checkedOn: z.coerce.date(),
    }),
    checkedOn: z.coerce.date(),
  }),
});

export const site = siteSchema.parse(parse(raw));

/** Dirección del formulario preparada para mostrarse dentro de la página. */
export const certificationForm = () => {
  if (!site.certification.formUrl) return;
  const url = new URL(site.certification.formUrl);
  url.searchParams.set(url.hostname === 'docs.google.com' ? 'embedded' : 'embed', 'true');
  return url.href;
};

/** Redes del grupo que ya tienen dirección en site.yaml. */
export const COMMUNITY_LINKS = (
  [
    ['Meetup', site.links.meetup],
    ['WhatsApp', site.links.whatsapp],
    ['Instagram', site.links.instagram],
    ['LinkedIn', site.links.linkedin],
    ['YouTube', site.links.youtube],
    ['GitHub', site.links.github],
  ] as const
).flatMap(([name, url]) => (url ? [{ name, url }] : []));

/** Adónde lleva "Únete": el primer canal disponible o, si aún no hay, el final de la portada. */
export const joinUrl = (home: string): string =>
  site.links.meetup ?? site.links.whatsapp ?? site.links.instagram ?? `${home}#unete`;
