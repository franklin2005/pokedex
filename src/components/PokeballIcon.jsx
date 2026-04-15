export default function PokeballIcon({ size = 24, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="7" />
      <rect x="0" y="46.5" width="100" height="7" fill="currentColor" />
      <path d="M4,50 A46,46 0 0,1 96,50" fill="currentColor" opacity="0.25" />
      <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" strokeWidth="7" />
      <circle cx="50" cy="50" r="7" fill="currentColor" />
    </svg>
  );
}
