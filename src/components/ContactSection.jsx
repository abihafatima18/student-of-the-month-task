import { useState } from 'react';

const ADDRESSES = [
  { label: 'General', email: 'hello@norde-acoustics.com' },
  { label: 'Press', email: 'press@norde-acoustics.com' },
  { label: 'Service', email: 'service@norde-acoustics.com' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.text) setStatus({ type: '', text: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please complete name, email, and message.' });
      return;
    }
    setSubmitting(true);
    // Editorial inquiry form: no backend/store flow, mailto handoff
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    const mailto = `mailto:hello@norde-acoustics.com?subject=${encodeURIComponent(
      `[M-01 Inquiry] ${form.subject}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitting(false);
    setStatus({ type: 'success', text: 'Your email client has been opened with your inquiry prepared.' });
  };

  return (
    <section id="contact" className="relative z-10 px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(244,243,239,0.1)]">
      <div className="max-w-[1400px] mx-auto">
        <p className="section-label mb-6 flex items-center gap-4">
          <span className="text-[#B87333]">04</span>
          <span className="inline-block w-6 h-px bg-[rgba(244,243,239,0.25)]"></span>
          <span>Contact</span>
        </p>
        <h2 className="display-title text-[clamp(44px,7vw,108px)] text-[#F4F3EF] mb-16 sm:mb-24">
          Direct <span className="text-[#C5C7C9]">Inquiries.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="max-w-[460px]">
              <p className="body-copy mb-12 text-[#BDBCB8]">
                For technical questions, listening appointments, press requests, or service on an M-01, 
                reach us directly. No automated funnels—just a conversation with the people who build it.
              </p>

              <div className="border-t border-[rgba(244,243,239,0.12)]">
                {ADDRESSES.map(({ label, email }) => (
                  <div key={label} className="spec-row">
                    <span className="spec-key">{label}</span>
                    <a
                      href={`mailto:${email}`}
                      className="spec-val hover:text-[#B87333] transition-colors break-all"
                    >
                      {email}
                    </a>
                  </div>
                ))}
                <div className="spec-row">
                  <span className="spec-key">Studio</span>
                  <span className="spec-val">Hardturmstrasse 161<br />8005 Zürich, Switzerland</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#8A8A87] mb-8">
              Send a Note
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-6">
                <label className="block">
                  <span className="spec-key block mb-1">Name *</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="field-line"
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="spec-key block mb-1">Email *</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                    className="field-line"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="block mb-6">
                <span className="spec-key block mb-1">Topic</span>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="field-line cursor-pointer"
                >
                  <option value="General Inquiry" className="bg-[#121215]">General Inquiry</option>
                  <option value="Technical Question" className="bg-[#121215]">Technical Question</option>
                  <option value="Listening Appointment" className="bg-[#121215]">Listening Appointment</option>
                  <option value="Press" className="bg-[#121215]">Press</option>
                  <option value="Service & Parts" className="bg-[#121215]">Service &amp; Parts</option>
                </select>
              </label>

              <label className="block mb-10">
                <span className="spec-key block mb-1">Message *</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you would like to discuss."
                  className="field-line"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <button type="submit" className="btn-line" disabled={submitting}>
                  <span>{submitting ? 'Preparing…' : 'Prepare Inquiry'}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </button>
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.text}
                </p>
              </div>
            </form>
          </div>
        </div>

        <footer className="mt-24 sm:mt-32 pt-8 border-t border-[rgba(244,243,239,0.1)] flex flex-wrap items-center justify-between gap-6">
          <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7E7E7B] flex items-center gap-4">
            <span className="text-[#F4F3EF] tracking-[0.3em]">NØRDE</span>
            <span className="text-[#3A3A3C]">/</span>
            <span>Monitor 01</span>
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#6F6F6D]">
            Sound, Unfiltered.
          </span>
          <a href="#top" className="btn-line text-[10px]">
            <span>Back to top</span>
            <span className="arrow" aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
