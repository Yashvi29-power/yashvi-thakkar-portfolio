'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import NetworkCanvas from './NetworkCanvas';
import CyberGrid from './CyberGrid';
import ScanTerminal from './ScanTerminal';
import { profile } from '@/lib/data';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100vh] flex items-center pt-28 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-void" />
      <CyberGrid />
      <NetworkCanvas />
      <div className="absolute inset-0 bg-radial-fade" />

      {/* Scanline sweep */}
      <div className="absolute inset-x-0 top-0 h-full overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-cyan/[0.06] to-transparent animate-scan-sweep" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan/30 bg-cyan/5 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
              </span>
              <span className="eyebrow">Status: Open to Security Roles</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl text-ink tracking-tight leading-[1.05]"
            >
              {profile.name.split(' ')[0]}
              <br />
              <span className="text-gradient">{profile.name.split(' ')[1]}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 flex flex-wrap gap-x-4 gap-y-2"
            >
              {profile.roles.map((role, i) => (
                <span
                  key={role}
                  className="flex items-center gap-1.5 text-sm sm:text-base text-ink-dim font-mono"
                >
                  {i > 0 && <span className="text-ink-faint mr-2">·</span>}
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 text-ink-dim text-base sm:text-lg max-w-xl leading-relaxed"
            >
              {profile.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                data-cursor-hover
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan text-void font-semibold text-sm hover:bg-cyan-glow transition-colors duration-200 shadow-glow-sm"
              >
                View Projects
              </a>
              <a
                href="/resume/Yashvi_Thakkar_Resume.pdf"
                download
                data-cursor-hover
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-line text-ink font-medium text-sm hover:border-cyan/50 hover:text-cyan transition-colors duration-200"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                data-cursor-hover
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-ink-dim font-medium text-sm hover:text-cyan transition-colors duration-200"
              >
                Contact Me →
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 flex items-center gap-5"
            >
              {[
                { href: profile.links.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: profile.links.github, icon: Github, label: 'GitHub' },
                { href: profile.links.tryhackme, icon: ShieldCheck, label: 'TryHackMe' },
                { href: profile.links.email, icon: Mail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  data-cursor-hover
                  className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-ink-dim hover:text-cyan hover:border-cyan/50 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <ScanTerminal />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-ink-faint hover:text-cyan transition-colors"
        data-cursor-hover
      >
        <ArrowDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
