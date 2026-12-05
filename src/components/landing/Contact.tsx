'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CircleCheck,
  Clock,
  LoaderCircle,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Field } from '@/components/auth/fields';
import Reveal from '@/components/ui/Reveal';
import { btnPrimary, container } from '@/components/ui/styles';

/* Contact form rules (the API route re-checks them on the server) */
type ContactInput = { name: string; email: string; phone: string; message: string };
type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const MESSAGE_MAX = 500;

function validateContact({ name, email, phone, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const digits = phone.replace(/[\s\-()+]/g, '');

  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  else if (name.trim().length > 80) errors.name = 'Name is too long.';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
    errors.email = 'Please enter a valid email address.';

  // Optional, but must look like a phone number when given (10–13 digits)
  if (phone.trim() && !/^\d{10,13}$/.test(digits)) errors.phone = 'Please enter a valid phone number.';

  if (message.trim().length < 10) errors.message = 'Tell us a little more (at least 10 characters).';
  else if (message.length > MESSAGE_MAX)
    errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}

const EMPTY: ContactInput = { name: '', email: '', phone: '', message: '' };

const PROMISES = [
  { icon: Clock, text: 'We reply within 24 hours' },
  { icon: ShieldCheck, text: 'Your details stay private' },
];

/* ==========================================================================
   Contact — compact card above the footer: short pitch on the left,
   a 4-field form on the right. Validates as you go, shows a sending state,
   then a thank-you message.
   ========================================================================== */
export default function Contact() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  // Update a field; re-check it live once the user has already left it
  const update = (key: keyof ContactInput, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateContact(next)[key] }));
  };

  const blur = (key: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateContact(values)[key] }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('sent');
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus(data.errors ? 'idle' : 'failed');
      }
    } catch {
      setStatus('failed');
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="scroll-mt-16 py-16 sm:py-20">
      <div className={container}>
        <Reveal from="scale">
          <div className="glass relative isolate mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] lg:grid-cols-5">
            <div className="absolute -top-32 -left-32 -z-10 size-80 bg-[radial-gradient(closest-side,rgb(79_70_229/0.25),transparent)]" />

            {/* ---------- Left: short pitch ---------- */}
            <div className="border-b border-white/10 p-6 sm:p-8 lg:col-span-2 lg:border-r lg:border-b-0 lg:p-10">
              <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase">
                Contact us
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Have a question? <span className="text-gradient">Let&apos;s talk.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Questions about JobPilot, plans or your account? Send us a message and we&apos;ll
                get back to you.
              </p>

              <ul className="mt-6 space-y-3">
                {PROMISES.map(({ icon: Icon, text }, i) => (
                  <li
                    key={text}
                    style={{ transitionDelay: `${300 + i * 120}ms` }}
                    className="flex translate-y-2 items-center gap-3 text-sm text-slate-300 opacity-0 transition duration-500 group-data-visible:translate-y-0 group-data-visible:opacity-100"
                  >
                    <span className="grid size-8 place-items-center rounded-lg bg-indigo-500/15 text-indigo-300">
                      <Icon size={16} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* ---------- Right: form / thank-you ---------- */}
            <div className="p-6 sm:p-8 lg:col-span-3 lg:p-10">
              {status === 'sent' ? (
                <div
                  className="animate-fade-up flex h-full min-h-72 flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="mb-4 grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CircleCheck size={32} />
                  </span>
                  <p className="text-xl font-bold text-white">
                    Thanks, {values.name.split(' ')[0]}!
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-slate-400">
                    Your message is on its way. We&apos;ll reply to{' '}
                    <span className="text-slate-200">{values.email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 text-sm font-semibold text-indigo-300 hover:text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="contact-name"
                      label="Name"
                      icon={User}
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      onBlur={() => blur('name')}
                      error={errors.name}
                    />
                    <Field
                      id="contact-email"
                      label="Email"
                      icon={Mail}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      onBlur={() => blur('email')}
                      error={errors.email}
                    />
                  </div>

                  <Field
                    id="contact-phone"
                    label="Phone (optional)"
                    icon={Phone}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    onBlur={() => blur('phone')}
                    error={errors.phone}
                  />

                  {/* Message with live character count */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 flex items-center justify-between text-sm font-medium text-slate-300"
                    >
                      Message
                      <span
                        className={`text-xs ${values.message.length > MESSAGE_MAX ? 'text-rose-400' : 'text-slate-500'}`}
                      >
                        {values.message.length}/{MESSAGE_MAX}
                      </span>
                    </label>
                    <div className="relative">
                      <MessageSquare
                        size={18}
                        className="pointer-events-none absolute top-3.5 left-4 text-slate-500"
                      />
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="How can we help?"
                        value={values.message}
                        onChange={(e) => update('message', e.target.value)}
                        onBlur={() => blur('message')}
                        aria-invalid={!!errors.message}
                        className="w-full resize-none rounded-xl border border-white/10 bg-ink-800 py-3 pr-4 pl-11 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20"
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-2 text-sm text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  {status === 'failed' && (
                    <p
                      role="alert"
                      className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                    >
                      Something went wrong. Please try again in a moment.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className={`${btnPrimary} group/send w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto`}
                  >
                    {status === 'sending' ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message{' '}
                        <ArrowRight
                          size={18}
                          className="transition group-hover/send:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
