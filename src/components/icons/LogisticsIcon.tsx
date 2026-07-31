export function LogisticsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <rect x="6" y="18" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M28 22h8l6 6v4h-14v-10z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="14" cy="34" r="3" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="36" cy="34" r="3" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}
