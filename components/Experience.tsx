'use client';

import { Briefcase, Terminal as TerminalIcon } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36 bg-void">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="02 · Experience"
          title="Field time, not just classroom theory."
          description="Practical exposure across an industry internship and a continuous lab-based learning track."
        />

        <div className="mt-16 relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan/50 via-line to-transparent hidden sm:block" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <Reveal key={item.role} delay={i * 0.1}>
                <div className="relative sm:pl-14">
                  <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-charcoal border border-cyan/40 hidden sm:flex items-center justify-center">
                    {item.type === 'work' ? (
                      <Briefcase className="w-4 h-4 text-cyan" strokeWidth={1.8} />
                    ) : (
                      <TerminalIcon className="w-4 h-4 text-cyan" strokeWidth={1.8} />
                    )}
                  </div>

                  <div className="glass glass-hover rounded-xl p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {item.role}
                      </h3>
                      <span className="eyebrow">{item.period}</span>
                    </div>
                    <p className="text-cyan text-sm font-medium mb-5">{item.org}</p>

                    {item.type === 'work' ? (
                      <ul className="space-y-2.5">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="text-ink-dim text-sm leading-relaxed flex gap-2.5"
                          >
                            <span className="text-cyan mt-1.5 w-1 h-1 rounded-full bg-cyan shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {item.points.map((point) => (
                          <span
                            key={point}
                            className="px-3 py-1.5 rounded-full text-xs font-mono text-ink-dim border border-line bg-navy/40"
                          >
                            {point}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
