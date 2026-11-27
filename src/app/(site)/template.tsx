/** Rideau de nuit qui s'ouvre à chaque changement de page (rejoué car template remonte à chaque navigation). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden>
        <span className="curtain-line" />
      </div>
      {children}
    </>
  );
}
