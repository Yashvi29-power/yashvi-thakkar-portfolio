'use client';

import { useState } from 'react';
import { Github, Linkedin, Mail, Phone, ShieldCheck, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { profile } from '@/lib/data';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        if (payload?.error === 'Email service not configured') {
          const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
          const body = encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
          );
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`,
            '_blank',
            'noopener,noreferrer'
          );
          setStatus('success');
          setForm({ name: '', email: '', message: '' });
          return;
        }
        throw new Error('Failed');
      }
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-void overflow-hidden">
      <div className="absolute inset-0 bg-radial-fade opacity-60" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="08 · Contact"
          title="Let's Secure the Future Together"
          align="center"
          description="Open to internships, SOC analyst roles, and collaboration on security-focused projects."
        />

        <div className="mt-16 grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <Reveal>
            <div className="glass rounded-2xl p-8 h-full flex flex-col">
              <h3 className="font-display text-lg font-semibold text-ink mb-6">
                Direct Channels
              </h3>

              <div className="space-y-4 flex-grow">
                <a
                  href={profile.links.email}
                  data-cursor-hover
                  className="flex items-center gap-3.5 text-ink-dim hover:text-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-navy/60 border border-line flex items-center justify-center group-hover:border-cyan/40 transition-colors shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm break-all">{profile.email}</span>
                </a>

                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  data-cursor-hover
                  className="flex items-center gap-3.5 text-ink-dim hover:text-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-navy/60 border border-line flex items-center justify-center group-hover:border-cyan/40 transition-colors shrink-0">
                    <Phone className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm">{profile.phone}</span>
                </a>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="flex items-center gap-3.5 text-ink-dim hover:text-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-navy/60 border border-line flex items-center justify-center group-hover:border-cyan/40 transition-colors shrink-0">
                    <Linkedin className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm">LinkedIn Profile</span>
                </a>

                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="flex items-center gap-3.5 text-ink-dim hover:text-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-navy/60 border border-line flex items-center justify-center group-hover:border-cyan/40 transition-colors shrink-0">
                    <Github className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm">GitHub Profile</span>
                </a>

                <a
                  href={profile.links.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="flex items-center gap-3.5 text-ink-dim hover:text-cyan transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-navy/60 border border-line flex items-center justify-center group-hover:border-cyan/40 transition-colors shrink-0">
                    <ShieldCheck className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm">TryHackMe Profile</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-ink-faint uppercase tracking-wide mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-navy/40 border border-line rounded-lg px-4 py-3 text-ink text-sm placeholder:text-ink-faint focus:border-cyan/50 transition-colors outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-ink-faint uppercase tracking-wide mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-navy/40 border border-line rounded-lg px-4 py-3 text-ink text-sm placeholder:text-ink-faint focus:border-cyan/50 transition-colors outline-none"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-ink-faint uppercase tracking-wide mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-navy/40 border border-line rounded-lg px-4 py-3 text-ink text-sm placeholder:text-ink-faint focus:border-cyan/50 transition-colors outline-none resize-none"
                  placeholder="What would you like to discuss?"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                data-cursor-hover
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-cyan text-void font-semibold text-sm hover:bg-cyan-glow transition-colors duration-200 disabled:opacity-60 shadow-glow-sm"
              >
                {status === 'success' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Message sent
                  </>
                ) : status === 'submitting' ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please email directly at {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
