/** Motif géométrique inspiré des pagnes wax : losange + éclats. */
export default function WaxMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden>
      <path d="M20 2 38 20 20 38 2 20Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M20 11 29 20 20 29 11 20Z" fill="currentColor" />
      <circle cx="20" cy="2" r="2" fill="currentColor" />
      <circle cx="20" cy="38" r="2" fill="currentColor" />
    </svg>
  );
}
