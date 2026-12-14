/**
 * Public identity and contact configuration.
 * Everything here is published. Do not add a street address, phone number or private email.
 */
export const site = {
  name: 'Kwabena Addai-Boateng',
  shortName: 'K. Addai-Boateng',
  firstName: 'Kwabena',
  email: 'amabio124@gmail.com',
  location: 'East Hartford, Connecticut',
  locationShort: 'East Hartford, CT',
  description:
    'Kwabena Addai-Boateng builds websites for small businesses and churches, leads programming and electrical work on an FRC robotics team, and studies how computers read images of the eye.',
  // Only add profiles once their URLs are verified. Empty means hidden.
  profiles: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/research', label: 'Research' },
  { href: '/about', label: 'About' },
] as const;

export const footerNav = [
  ...nav,
  { href: '/photography', label: 'Photography' },
  { href: '/business', label: 'For businesses' },
  { href: '/christmas', label: 'Christmas media' },
  { href: '/contact', label: 'Contact' },
] as const;
