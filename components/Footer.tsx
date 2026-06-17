import { ShieldHalf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-void border-t border-line py-8">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-ink-dim text-sm">
          <ShieldHalf className="w-4 h-4 text-cyan" strokeWidth={1.8} />
          <span>© {new Date().getFullYear()} Yashvi Thakkar</span>
        </div>
        <p className="text-ink-faint text-xs font-mono">
          Designed &amp; built with Next.js · Secured by intent
        </p>
      </div>
    </footer>
  );
}
