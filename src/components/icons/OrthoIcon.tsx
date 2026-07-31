export function OrthoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M14 34c4-10 8-18 10-22 2 4 6 12 10 22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="12" r="3" fill="currentColor" />
      <path d="M18 28h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
