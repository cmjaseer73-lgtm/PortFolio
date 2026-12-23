import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const nextErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (!name) nextErrors.name = 'This field is required.';
    if (!email) {
      nextErrors.email = 'This field is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email.';
    }
    if (!subject) nextErrors.subject = 'This field is required.';
    if (!message) {
      nextErrors.message = 'This field is required.';
    } else if (message.length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    setErrors(nextErrors);
    setSubmitted(false);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitError(
        'EmailJS is not configured. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file.'
      );
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
          to_email: PORTFOLIO_DATA.email,
        },
        { publicKey }
      );
      setSubmitted(true);
      setValues(INITIAL_VALUES);
    } catch (err) {
      setSubmitError(err?.text || 'Failed to send message. Please try again later.');
    } finally {
      setSending(false);
    }
  };

  const phoneHref = `tel:${PORTFOLIO_DATA.phone.replace(/\s+/g, '')}`;

  return (
    <section id="contact">
      <div className="wrap">
        <div className="eyebrow rv">Contact</div>
        <h2 className="sh rv">
          Let’s <span className="grad">work together</span>
        </h2>

        <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-3.5">
            <a className="glass rv flex items-center gap-4 p-4" href={`mailto:${PORTFOLIO_DATA.email}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <small className="block text-xs text-[var(--mut)]">Email</small>
                <span className="break-all text-sm font-medium">{PORTFOLIO_DATA.email}</span>
              </div>
            </a>

            <a className="glass rv flex items-center gap-4 p-4" href={phoneHref}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <small className="block text-xs text-[var(--mut)]">Phone</small>
                <span className="text-sm font-medium">{PORTFOLIO_DATA.phone}</span>
              </div>
            </a>

            <div className="glass rv flex items-center gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <small className="block text-xs text-[var(--mut)]">Location</small>
                <span className="text-sm font-medium">{PORTFOLIO_DATA.location}</span>
              </div>
            </div>

            <a
              className="glass rv flex items-center gap-4 p-4"
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <small className="block text-xs text-[var(--mut)]">LinkedIn</small>
                <span className="break-all text-sm font-medium">
                  {PORTFOLIO_DATA.linkedin.replace(/^https?:\/\//, '')}
                </span>
              </div>
            </a>

            <a
              className="glass rv flex items-center gap-4 p-4"
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--g)] text-white">
                <GithubIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <small className="block text-xs text-[var(--mut)]">GitHub</small>
                <span className="break-all text-sm font-medium">
                  {PORTFOLIO_DATA.github.replace(/^https?:\/\//, '')}
                </span>
              </div>
            </a>
          </div>

          <form className="glass rv grid gap-4 p-6 sm:p-7" onSubmit={handleSubmit} noValidate>
            <label className="grid gap-1.5 text-xs font-medium text-[var(--mut)]">
              Name
              <input
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                required
                className="w-full rounded-xl border border-[var(--bd)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--tx)]"
              />
              {errors.name && <span className="text-xs text-rose-400">{errors.name}</span>}
            </label>

            <label className="grid gap-1.5 text-xs font-medium text-[var(--mut)]">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                required
                className="w-full rounded-xl border border-[var(--bd)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--tx)]"
              />
              {errors.email && <span className="text-xs text-rose-400">{errors.email}</span>}
            </label>

            <label className="grid gap-1.5 text-xs font-medium text-[var(--mut)]">
              Subject
              <input
                name="subject"
                value={values.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                required
                className="w-full rounded-xl border border-[var(--bd)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--tx)]"
              />
              {errors.subject && <span className="text-xs text-rose-400">{errors.subject}</span>}
            </label>

            <label className="grid gap-1.5 text-xs font-medium text-[var(--mut)]">
              Message
              <textarea
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                required
                className="w-full resize-y rounded-xl border border-[var(--bd)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--tx)]"
              />
              {errors.message && <span className="text-xs text-rose-400">{errors.message}</span>}
            </label>

            <button
              className="btn p mt-1 w-full"
              type="submit"
              disabled={sending}
            >
              <Send className="h-4 w-4" />
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            {submitError && (
              <div
                className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-400"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {submitted && (
              <div
                className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-400"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Thanks! Your message has been sent successfully.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
