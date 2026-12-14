/**
 * Inquiry helpers shared by the contact page script and the tests.
 * No DOM access here, so every function is testable in Node.
 */
export const projectTypes = [
  { id: 'business', label: 'Website work for a business' },
  { id: 'christmas', label: 'Christmas media for a church' },
  { id: 'photography', label: 'Photography' },
  { id: 'general', label: 'Something else' },
] as const;

export type ProjectType = (typeof projectTypes)[number]['id'];

const allowed = new Set<string>(projectTypes.map((t) => t.id));

/** Reads ?type= from a query string. Anything not on the allowlist becomes "general". */
export function parseProjectType(search: string | URLSearchParams | null | undefined): ProjectType {
  const params = typeof search === 'string' || !search ? new URLSearchParams(search ?? '') : search;
  const raw = (params.get('type') ?? params.get('service') ?? '').trim().toLowerCase();
  return allowed.has(raw) ? (raw as ProjectType) : 'general';
}

export function labelFor(type: ProjectType): string {
  return projectTypes.find((t) => t.id === type)?.label ?? 'Something else';
}

export interface InquiryFields {
  name: string;
  email: string;
  type: ProjectType;
  message: string;
  organization?: string;
  website?: string;
  eventDate?: string;
  eventTime?: string;
  eventTown?: string;
  dateFlexible?: boolean;
  sessionType?: string;
  preferredDay?: string;
}

export interface FieldError {
  field: keyof InquiryFields;
  message: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(f: InquiryFields): FieldError[] {
  const errors: FieldError[] = [];
  if (!f.name.trim()) errors.push({ field: 'name', message: 'Enter your name.' });
  if (!f.email.trim()) errors.push({ field: 'email', message: 'Enter an email address I can reply to.' });
  else if (!emailPattern.test(f.email.trim()))
    errors.push({ field: 'email', message: 'Enter an email address in the format name@example.com.' });
  if (!allowed.has(f.type)) errors.push({ field: 'type', message: 'Choose a project type.' });
  if (!f.message.trim()) errors.push({ field: 'message', message: 'Tell me a little about the project.' });
  else if (f.message.length > 4000)
    errors.push({ field: 'message', message: 'Keep the message under 4,000 characters.' });
  return errors;
}

/** Plain-text summary used for the mailto body and the copy button. */
export function inquirySummary(f: InquiryFields): string {
  const lines: string[] = [];
  lines.push(`Project type: ${labelFor(f.type)}`);
  lines.push(`Name: ${f.name.trim()}`);
  lines.push(`Reply to: ${f.email.trim()}`);
  if (f.organization?.trim()) lines.push(`Organization: ${f.organization.trim()}`);
  if (f.website?.trim()) lines.push(`Website: ${f.website.trim()}`);
  if (f.type === 'christmas') {
    if (f.dateFlexible || !f.eventDate) lines.push('Event date: not fixed yet');
    else lines.push(`Event date: ${f.eventDate}${f.eventTime ? ` at ${f.eventTime}` : ''}`);
    if (f.eventTown?.trim()) lines.push(`Town: ${f.eventTown.trim()}`);
  }
  if (f.type === 'photography') {
    if (f.sessionType?.trim()) lines.push(`Session: ${f.sessionType.trim()}`);
    if (f.preferredDay?.trim()) lines.push(`Preferred day: ${f.preferredDay.trim()}`);
  }
  lines.push('');
  lines.push(f.message.trim());
  return lines.join('\n');
}

export function inquirySubject(f: Pick<InquiryFields, 'type' | 'name' | 'organization'>): string {
  const who = f.organization?.trim() || f.name.trim();
  const what: Record<ProjectType, string> = {
    business: 'Website inquiry',
    christmas: 'Christmas media inquiry',
    photography: 'Photography inquiry',
    general: 'Project inquiry',
  };
  return who ? `${what[f.type]} from ${who}` : what[f.type];
}

/** A correctly encoded mailto: link. encodeURIComponent keeps line breaks as %0D%0A-compatible %0A. */
export function mailtoHref(to: string, subject: string, body: string): string {
  const crlf = body.replace(/\r?\n/g, '\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlf)}`;
}

/** URL-encodes form fields the way Netlify Forms expects. */
export function encodeForm(data: Record<string, string>): string {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
}

export type SubmitOutcome = 'success' | 'offline' | 'failed';

/** Posts the form. `fetcher` is injectable for tests. Never reports success unless the server accepted it. */
export async function submitInquiry(
  body: string,
  fetcher: typeof fetch = fetch,
  online: boolean = typeof navigator === 'undefined' ? true : navigator.onLine,
): Promise<SubmitOutcome> {
  if (!online) return 'offline';
  try {
    const res = await fetcher('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    return res.ok ? 'success' : 'failed';
  } catch {
    return 'failed';
  }
}
