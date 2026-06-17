'use client';

import { ArrowUpRight, Folder } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { projects } from '@/lib/data';

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36 bg-void">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="04 · Featured Projects"
          title="Built to solve real problems, not just pass a demo."
          description="A mix of security tooling and AI-driven platforms, each built around a concrete user need."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 3) * 0.1}>
              <div className="glass glass-hover rounded-2xl p-7 h-full flex flex-col group relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan/5 rounded-full blur-2xl group-hover:bg-cyan/10 transition-colors duration-500" />

                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-navy/60 border border-line flex items-center justify-center">
                    <Folder className="w-5 h-5 text-violet" strokeWidth={1.8} />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ink-faint group-hover:text-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>

                <h3 className="font-display text-xl font-semibold text-ink mb-1">
                  {project.name}
                </h3>
                <p className="text-cyan text-xs font-mono mb-4 uppercase tracking-wide">
                  {project.tagline}
                </p>
                <p className="text-ink-dim text-sm leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                <ul className="space-y-1.5 mb-5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="text-xs text-ink-dim flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-cyan/70 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-line/60">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono text-ink-dim bg-navy/40 border border-line"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
