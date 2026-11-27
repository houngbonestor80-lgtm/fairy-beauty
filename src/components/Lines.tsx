/** Découpe un titre en lignes masquées pour la révélation ligne par ligne. */
export default function Lines({ lines }: { lines: React.ReactNode[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}
