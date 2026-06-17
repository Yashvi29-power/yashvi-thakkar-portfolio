'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

const scanLines = [
  { label: 'Identity verification', detail: 'Yashvi Thakkar — CSE Student' },
  { label: 'Role scan', detail: 'Security Admin Associate L1 · Infotact Solutions' },
  { label: 'Lab integrity check', detail: '70+ TryHackMe rooms cleared' },
  { label: 'Streak validation', detail: '180-day learning streak — active' },
  { label: 'CGPA checksum', detail: '8.58 / 10 — verified' },
  { label: 'Threat readiness', detail: 'SOC · SIEM · EDR · Forensics — ready' },
];

export default function ScanTerminal() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    if (visibleCount >= scanLines.length) {
      setScanning(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 480);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  return (
    <div className="glass rounded-2xl p-6 shadow-glow font-mono text-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]/70" />
        </div>
        <span className="text-ink-faint text-xs">profile_scan.sh</span>
      </div>

      <div className="space-y-3 min-h-[220px]">
        {scanLines.slice(0, visibleCount).map((line, i) => (
          <div key={line.label} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-cyan mt-0.5 shrink-0" strokeWidth={1.8} />
            <div>
              <span className="text-ink-dim">{line.label}: </span>
              <span className="text-ink">{line.detail}</span>
            </div>
          </div>
        ))}

        {scanning && (
          <div className="flex items-center gap-2.5 text-ink-faint">
            <Loader2 className="w-4 h-4 text-violet animate-spin" strokeWidth={1.8} />
            <span>scanning...</span>
          </div>
        )}

        {!scanning && (
          <div className="pt-3 mt-3 border-t border-line/60 flex items-center justify-between">
            <span className="text-cyan">scan complete — 0 vulnerabilities</span>
            <span className="text-ink-faint animate-blink">_</span>
          </div>
        )}
      </div>
    </div>
  );
}
