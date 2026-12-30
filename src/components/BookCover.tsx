interface CoverProps {
  title: string;
  subtitle: string;
  buttonText: string;
  leaving: boolean;
  onOpen: () => void;
}

// Детерминированные «звёзды» — вычисляются один раз, без случайности в рантайме.
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 9973 + 1) * 10000;
  return x - Math.floor(x);
}

const STARS = Array.from({ length: 42 }, (_, i) => ({
  left: `${(pseudoRandom(i) * 100).toFixed(2)}%`,
  top: `${(pseudoRandom(i + 500) * 100).toFixed(2)}%`,
  size: 1 + Math.round(pseudoRandom(i + 900)),
  twinkle: i % 6 === 0,
}));

export default function BookCover({ title, subtitle, buttonText, leaving, onOpen }: CoverProps) {
  return (
    <div className={`cover${leaving ? ' cover--leaving' : ''}`}>
      <div className="stars" aria-hidden="true">
        {STARS.map((star, i) => (
          <span
            key={i}
            className={`star${star.twinkle ? ' star--twinkle' : ''}`}
            style={{ left: star.left, top: star.top, width: `${star.size}px`, height: `${star.size}px` }}
          />
        ))}
      </div>

      <div className="cover-inner">
        <p className="cover-kicker">2026</p>
        <h1 className="cover-title">{title}</h1>
        <p className="cover-subtitle">{subtitle}</p>
        <button className="cover-button" onClick={onOpen}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}