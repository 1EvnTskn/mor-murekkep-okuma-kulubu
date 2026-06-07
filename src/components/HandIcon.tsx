export function HandIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 14C6 15 4 19 5 23C6 26 9 28 12 27L14 24C11 25 8 23 7 20C6 17 8 14 11 13Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M12 27L15 21L18 23L16 29Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M15 21C17 18 20 17 22 19"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <rect
        x="13"
        y="10"
        width="10"
        height="13"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <line x1="18" y1="10" x2="18" y2="23" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
