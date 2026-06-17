'use client';

import { ChefHat, Dumbbell, Music, type LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { aboutStats, hobbies } from '@/lib/data';

const hobbyIcons: Record<string, LucideIcon> = {
  ChefHat,
  Dumbbell,
  Music,
};

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
          <div>
            <SectionHeading
              eyebrow="01 · About"
              title="Securing systems starts with understanding them."
            />
            <Reveal delay={0.2}>
              <div className="mt-8 space-y-5 text-ink-dim leading-relaxed text-base">
                <p>
                  I&apos;m a Computer Science Engineering student with a sharp focus on
                  cybersecurity — currently exploring Threat Intelligence, Security
                  Operations, and Digital Forensics through hands-on labs and a live
                  industry internship.
                </p>
                <p>
                  My path runs through SOC and Incident Response fundamentals, open-source
                  contributions, and a steady hackathon habit that keeps me building under
                  pressure. I learn by doing — breaking things in a lab so I understand how
                  to defend them in production.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 grid grid-cols-2 gap-5">
                {aboutStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass glass-hover rounded-xl p-5"
                  >
                    <div className="font-display text-3xl font-semibold text-gradient">
                      {stat.value}
                      <span className="text-xl">{stat.suffix}</span>
                    </div>
                    <div className="mt-1 text-xs text-ink-faint font-mono uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <h3 className="eyebrow mb-2">Beyond Technology</h3>
              <p className="text-ink-dim mb-8 max-w-md">
                Cybersecurity is the discipline; these are how I stay sharp for it.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-3 gap-5">
              {hobbies.map((hobby, i) => {
                const Icon = hobbyIcons[hobby.icon];
                return (
                  <Reveal key={hobby.title} delay={0.1 * i}>
                    <div className="glass glass-hover rounded-xl p-6 h-full flex flex-col group">
                      <div className="w-11 h-11 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center mb-4 group-hover:bg-cyan/15 transition-colors">
                        <Icon className="w-5 h-5 text-cyan" strokeWidth={1.8} />
                      </div>
                      <h4 className="font-display font-medium text-ink mb-2">
                        {hobby.title}
                      </h4>
                      <p className="text-sm text-ink-dim leading-relaxed">
                        {hobby.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-8 glass rounded-xl p-6 border-l-2 border-l-violet">
                <p className="text-sm text-ink-dim leading-relaxed font-mono">
                  <span className="text-violet">{'// continuous_learner.log'}</span>
                  <br />
                  Open-source contributor · Hackathon regular · Always one lab away from
                  the next certification.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
