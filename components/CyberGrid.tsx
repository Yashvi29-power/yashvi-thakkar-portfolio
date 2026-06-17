export default function CyberGrid({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_40%,transparent_100%)] ${className}`}
      aria-hidden="true"
    />
  );
}
