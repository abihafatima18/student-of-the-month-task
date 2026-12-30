import { useState } from 'react';
import { Drawer } from './Drawer';

type Props = { open: boolean; onClose: () => void };
type Form = { name: string; org: string; email: string; interest: string; message: string };

const initial: Form = { name: '', org: '', email: '', interest: 'Research collaboration', message: '' };

export function PartnerDrawer({ open, onClose }: Props) {
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const set = (k: keyof Form, v: string) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.org.trim()) e.org = 'Please enter your organization.';
    if (!form.email.trim()) e.email = 'Please enter a work email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.message.trim()) e.message = 'Please add a short message.';
    else if (form.message.trim().length < 20) e.message = 'Please provide a bit more detail (at least 20 characters).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const subject = `[Helixa Partnership] ${form.interest} — ${form.org}`;
    const body = [
      `Name: ${form.name}`,
      `Organization: ${form.org}`,
      `Email: ${form.email}`,
      `Interest: ${form.interest}`,
      '',
      'Message:',
      form.message,
    ].join('\n');

    window.location.href = `mailto:partnerships@helixa.bio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('success');
  };

  const reset = () => {
    setForm(initial);
    setErrors({});
    setStatus('idle');
  };

  return (
    <Drawer open={open} onClose={() => { onClose(); }} eyebrow="Partnerships" title="Partner with us">
      {status === 'success' ? (
        <div className="py-6">
          <div className="w-12 h-12 rounded-full bg-[#EAF6EE] border border-[#CFE6D8] flex items-center justify-center text-[#1F6F43] mb-6">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="text-[26px] tracking-[-0.02em] font-medium text-[#111315] mb-3">Your inquiry is ready.</h3>
          <p className="text-[16px] leading-[1.8] text-[#4A4F53] max-w-[440px] mb-8">
            We opened your email client with the details pre-filled. If it didn’t open, you can email us directly at{' '}
            <a className="text-[#1F6F43] underline underline-offset-4" href="mailto:partnerships@helixa.bio">partnerships@helixa.bio</a>.
          </p>
          <div className="p-5 bg-[#F6F8F7] border border-[rgba(17,19,21,0.08)] rounded-xl mb-8">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276] mb-3">Inquiry summary</p>
            <dl className="space-y-2 text-[14px]">
              <div className="flex gap-3"><dt className="text-[#6D7276] w-24 shrink-0">Name</dt><dd className="text-[#111315]">{form.name}</dd></div>
              <div className="flex gap-3"><dt className="text-[#6D7276] w-24 shrink-0">Organization</dt><dd className="text-[#111315]">{form.org}</dd></div>
              <div className="flex gap-3"><dt className="text-[#6D7276] w-24 shrink-0">Interest</dt><dd className="text-[#111315]">{form.interest}</dd></div>
            </dl>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="pill-cta !py-3 !px-5 !text-[13px]" onClick={reset}>Send another inquiry</button>
            <button className="ghost-btn !py-3 !px-5 !text-[13px]" onClick={() => { reset(); onClose(); }}>Close</button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-[16px] leading-[1.8] text-[#4A4F53] mb-8 max-w-[480px]">
            We partner with academic labs, biopharma teams, and clinical groups to translate programmable epigenetic
            medicines into durable therapies. Tell us about your program.
          </p>

          <form onSubmit={submit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="p-name" className="field-label">Full name *</label>
                <input id="p-name" className={`field-input ${errors.name ? 'error' : ''}`} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Dr. Jane Smith" autoComplete="name" />
                <p className="field-error" role="status">{errors.name || ''}</p>
              </div>
              <div>
                <label htmlFor="p-org" className="field-label">Organization *</label>
                <input id="p-org" className={`field-input ${errors.org ? 'error' : ''}`} value={form.org} onChange={(e) => set('org', e.target.value)} placeholder="Company or institution" autoComplete="organization" />
                <p className="field-error" role="status">{errors.org || ''}</p>
              </div>
            </div>

            <div>
              <label htmlFor="p-email" className="field-label">Work email *</label>
              <input id="p-email" type="email" className={`field-input ${errors.email ? 'error' : ''}`} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="name@organization.com" autoComplete="email" />
              <p className="field-error" role="status">{errors.email || ''}</p>
            </div>

            <div>
              <label htmlFor="p-interest" className="field-label">Partnership interest</label>
              <div className="relative">
                <select
                  id="p-interest"
                  className="field-input appearance-none pr-10 cursor-pointer"
                  value={form.interest}
                  onChange={(e) => set('interest', e.target.value)}
                >
                  <option>Research collaboration</option>
                  <option>Platform licensing</option>
                  <option>Co-development program</option>
                  <option>Clinical partnership</option>
                  <option>Investment / strategic</option>
                  <option>Other</option>
                </select>
                <svg className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6D7276]" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="field-error" aria-hidden="true"></p>
            </div>

            <div>
              <label htmlFor="p-message" className="field-label">Message *</label>
              <textarea
                id="p-message"
                className={`field-input ${errors.message ? 'error' : ''}`}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder="Tell us about your target, indication, or collaboration idea."
              />
              <p className="field-error" role="status">{errors.message || ''}</p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button type="submit" className="pill-cta">
                <span>Send inquiry</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-7-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <p className="text-[12px] text-[#6D7276]">We typically respond within 3–5 business days.</p>
            </div>
          </form>

          <div className="mt-10 pt-6 border-t border-[rgba(17,19,21,0.08)]">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276] mb-3">Direct contact</p>
            <a href="mailto:partnerships@helixa.bio" className="text-[15px] text-[#1F6F43] underline underline-offset-4">partnerships@helixa.bio</a>
          </div>
        </>
      )}
    </Drawer>
  );
}
