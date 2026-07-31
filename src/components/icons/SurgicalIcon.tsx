export function SurgicalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M12 36l18-18 4 4-18 18-5 1 1-5z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M28 16l4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 12l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
