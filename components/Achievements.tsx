'use client';

import {
  Trophy,
  Flame,
  Rocket,
  Award,
  Megaphone,
  ShieldAlert,
  ShieldCheck,
  BadgeCheck,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { achievements } from '@/lib/data';

const icons: Record<string, LucideIcon> = {
  Trophy,
  Flame,
  Rocket,
  Award,
  Megaphone,
  ShieldAlert,
  ShieldCheck,
  BadgeCheck,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 sm:py-36 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="05 · Achievements"
          title="Milestones earned in the field, not just the classroom."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={(i % 4) * 0.08}>
                <div className="glass glass-hover rounded-xl p-6 h-full text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan/15 to-violet/15 border border-cyan/20 flex items-center justify-center mb-4 animate-pulse-node">
                    <Icon className="w-5 h-5 text-cyan" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display font-medium text-ink text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-faint font-mono">{item.org}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
