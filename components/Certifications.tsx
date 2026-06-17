'use client';

import { BadgeCheck } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { certifications } from '@/lib/data';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 sm:py-36 bg-void">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="06 · Certifications"
          title="Formal credentials backing the hands-on practice."
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 2) * 0.1}>
              <div className="glass glass-hover rounded-xl p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-5 h-5 text-cyan" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display font-medium text-ink text-base leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-ink-faint font-mono mt-1.5 uppercase tracking-wide">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
