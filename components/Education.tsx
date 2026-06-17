'use client';

import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { education } from '@/lib/data';

export default function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36 bg-charcoal">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <SectionHeading eyebrow="07 · Education" title="Academic foundation." />

        <Reveal delay={0.15}>
          <div className="mt-12 glass glass-hover rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan/15 to-violet/15 border border-cyan/20 flex items-center justify-center shrink-0">
              <GraduationCap className="w-7 h-7 text-cyan" strokeWidth={1.6} />
            </div>

            <div className="flex-grow">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {education.institution}
              </h3>
              <p className="text-ink-dim mt-1">
                {education.degree} — {education.field}
              </p>
            </div>

            <div className="flex gap-8 sm:border-l sm:border-line sm:pl-8">
              <div>
                <div className="font-display text-2xl font-semibold text-gradient">
                  {education.cgpa}
                </div>
                <div className="text-xs text-ink-faint font-mono uppercase tracking-wide mt-1">
                  CGPA
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-ink">
                  {education.graduation}
                </div>
                <div className="text-xs text-ink-faint font-mono uppercase tracking-wide mt-1">
                  Expected Grad.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
