'use client';

import { useState } from 'react';
import {
  Code2,
  ShieldCheck,
  Terminal,
  Globe,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { skillCategories } from '@/lib/data';

const icons: Record<string, LucideIcon> = {
  Code2,
  ShieldCheck,
  Terminal,
  Globe,
  Users,
};

export default function Skills() {
  const [active, setActive] = useState(skillCategories[1].title);

  return (
    <section id="skills" className="relative py-28 sm:py-36 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="03 · Skills"
          title="A toolkit built for defense and analysis."
          description="From core programming fundamentals to the security tooling used in real SOC workflows."
        />

        <div className="mt-14 flex flex-wrap gap-3">
          {skillCategories.map((cat) => {
            const Icon = icons[cat.icon];
            const isActive = active === cat.title;
            return (
              <button
                key={cat.title}
                onClick={() => setActive(cat.title)}
                data-cursor-hover
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan/10 border-cyan/50 text-cyan shadow-glow-sm'
                    : 'border-line text-ink-dim hover:border-cyan/30 hover:text-ink'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories
            .find((c) => c.title === active)
            ?.skills.map((skill, i) => (
              <Reveal key={skill} delay={i * 0.04}>
                <div className="glass glass-hover rounded-xl px-5 py-4 flex items-center justify-between group">
                  <span className="text-ink font-medium text-sm">{skill}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-violet group-hover:bg-cyan transition-colors" />
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
