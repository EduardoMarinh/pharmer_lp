export function SupportIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="24" cy="16" r="6" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M12 38c2-8 8-12 12-12s10 4 12 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M34 14h4M10 14h4M24 6v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
