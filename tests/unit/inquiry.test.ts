import { describe, expect, it, vi } from 'vitest';
import {
  parseProjectType,
  validateInquiry,
  inquirySummary,
  inquirySubject,
  mailtoHref,
  encodeForm,
  submitInquiry,
  type InquiryFields,
} from '../../src/lib/inquiry';

const base: InquiryFields = { name: 'Ama', email: 'ama@church.org', type: 'christmas', message: 'Candlelight service on the 24th.' };

describe('service preselection', () => {
  it('accepts allowlisted types', () => {
    for (const t of ['business', 'christmas', 'photography', 'general']) expect(parseProjectType(`?type=${t}`)).toBe(t);
  });
  it('is case-insensitive and accepts ?service=', () => {
    expect(parseProjectType('?type=Christmas')).toBe('christmas');
    expect(parseProjectType('?service=photography')).toBe('photography');
  });
  it('falls back to general for anything else, including markup', () => {
    expect(parseProjectType('?type=<script>alert(1)</script>')).toBe('general');
    expect(parseProjectType('?type=admin')).toBe('general');
    expect(parseProjectType('')).toBe('general');
    expect(parseProjectType(null)).toBe('general');
  });
});

describe('validation', () => {
  it('passes a complete inquiry', () => expect(validateInquiry(base)).toEqual([]));
  it('flags each missing core field', () => {
    const errs = validateInquiry({ ...base, name: ' ', email: '', message: '' });
    expect(errs.map((e) => e.field)).toEqual(['name', 'email', 'message']);
  });
  it('flags a malformed email', () => {
    expect(validateInquiry({ ...base, email: 'ama@' })[0]?.field).toBe('email');
  });
});

describe('fallback email', () => {
  it('builds a structured summary without a firm date', () => {
    const s = inquirySummary({ ...base, dateFlexible: true, eventTown: 'Manchester' });
    expect(s).toContain('Event date: not fixed yet');
    expect(s).toContain('Town: Manchester');
    expect(s.endsWith('Candlelight service on the 24th.')).toBe(true);
  });
  it('uses the organization in the subject', () => {
    expect(inquirySubject({ ...base, organization: 'Grace Chapel' })).toBe('Christmas media inquiry from Grace Chapel');
  });
  it('encodes mailto subject and body, with CRLF line breaks', () => {
    const href = mailtoHref('amabio124@gmail.com', 'Hi & hello', 'a\nb?c=d');
    expect(href).toBe('mailto:amabio124@gmail.com?subject=Hi%20%26%20hello&body=a%0D%0Ab%3Fc%3Dd');
  });
  it('url-encodes form data for Netlify', () => {
    expect(encodeForm({ 'form-name': 'inquiry', message: 'a b&c' })).toBe('form-name=inquiry&message=a%20b%26c');
  });
});

describe('submission outcome (mocked delivery)', () => {
  it('reports success only on an OK response', async () => {
    const ok = vi.fn().mockResolvedValue({ ok: true });
    expect(await submitInquiry('x', ok as unknown as typeof fetch, true)).toBe('success');
    expect(ok).toHaveBeenCalledWith('/', expect.objectContaining({ method: 'POST' }));
  });
  it('reports failure on a server error or network error', async () => {
    const bad = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    expect(await submitInquiry('x', bad as unknown as typeof fetch, true)).toBe('failed');
    const boom = vi.fn().mockRejectedValue(new TypeError('network'));
    expect(await submitInquiry('x', boom as unknown as typeof fetch, true)).toBe('failed');
  });
  it('does not try to send while offline', async () => {
    const f = vi.fn();
    expect(await submitInquiry('x', f as unknown as typeof fetch, false)).toBe('offline');
    expect(f).not.toHaveBeenCalled();
  });
});
