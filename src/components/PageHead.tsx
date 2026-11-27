import Lines from "./Lines";

/** En-tête des pages intérieures : grand titre révélé ligne par ligne + image optionnelle */
export default function PageHead({
  kicker,
  lines,
  lede,
  image,
  imageAlt = "",
}: {
  kicker: string;
  lines: React.ReactNode[];
  lede?: React.ReactNode;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <header className={`ph ${image ? "with-img" : ""}`}>
      <div className="ph-text">
        <p className="kicker label">{kicker}</p>
        <h1 className="ph-title serif" data-reveal>
          <Lines lines={lines} />
        </h1>
        {lede && <p className="ph-lede" data-up>{lede}</p>}
      </div>
      {image && (
        <figure className="ph-img" data-parallax>
          <img src={image} alt={imageAlt} />
        </figure>
      )}
    </header>
  );
}
