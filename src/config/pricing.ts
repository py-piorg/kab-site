/**
 * Prices shown on the site. Edit numbers here; every page reads from this file.
 * "from" prices are starting points. Quotes agreed individually take precedence.
 */
export interface Service {
  id: string;
  name: string;
  outcome: string;
  from: number | null; // null = request a quote
  href: string;
  linkLabel: string;
}

export const webServices: Service[] = [
  {
    id: 'edit',
    name: 'Simple edits',
    outcome: 'New hours, a menu update, a fixed link or a photo swap on the site you already have.',
    from: 75,
    href: '/contact?type=business',
    linkLabel: 'Ask about an edit',
  },
  {
    id: 'page',
    name: 'A small page or gallery',
    outcome: 'One focused page for an event, a class schedule, a team or a set of photographs.',
    from: 95,
    href: '/contact?type=business',
    linkLabel: 'Plan a page',
  },
  {
    id: 'form',
    name: 'Inquiry form',
    outcome: 'Catering requests, class sign-ups or quote requests that arrive with the details you need.',
    from: 115,
    href: '/contact?type=business',
    linkLabel: 'Ask about a form',
  },
  {
    id: 'tool',
    name: 'Interactive tool',
    outcome: 'A stop schedule, a simple estimate or a picker that answers a customer question on the page.',
    from: 175,
    href: '/contact?type=business',
    linkLabel: 'Describe the tool',
  },
  {
    id: 'build',
    name: 'Larger builds',
    outcome: 'A new multi-page site, an online store or anything that needs a backend.',
    from: null,
    href: '/contact?type=business',
    linkLabel: 'Request a quote',
  },
];

export const churchServices: Service[] = [
  {
    id: 'christmas',
    name: 'Christmas media package',
    outcome: 'A slideshow for the room, a short invitation to share and photographs of the gathering.',
    from: 150,
    href: '/christmas',
    linkLabel: 'See the package',
  },
];

export const photoServices: Service[] = [
  {
    id: 'photo',
    name: 'Photography',
    outcome: 'Event and portrait photographs, edited and delivered as a private gallery.',
    from: null,
    href: '/photography',
    linkLabel: 'See photography',
  },
];

/** Seasonal extras. Shown only while the Christmas season is active. */
export const seasonalExtras = [
  { id: 'mini', name: 'Christmas mini session', detail: '20 minutes, five edited photos. Subject to scheduling.', price: 60, unit: '' },
  { id: 'family-video', name: 'Family video edit', detail: 'Your clips cut into one short video.', price: 50, unit: '' },
  { id: 'slideshow', name: 'Standalone church slideshow', detail: 'Slides only, without the full package.', price: 75, unit: '' },
  { id: 'ornament', name: 'Personalized 3D-printed ornament', detail: 'A name or short word, printed and finished.', price: 12, unit: 'each' },
] as const;

export const quoteTerms = [
  'Final cost depends on the platform you already use, the content you have ready and the features you need.',
  'Small-project quotes include one round of edits.',
  'Any hosting, domain or third-party costs are confirmed with you before work starts.',
];

export function formatPrice(from: number | null, unit = ''): string {
  if (from === null) return 'Quote';
  return `$${from}${unit ? ` ${unit}` : ''}`;
}
