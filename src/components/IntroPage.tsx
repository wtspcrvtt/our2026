interface IntroProps {
  paragraphs: string[];
  onContinue: () => void;
}

export default function IntroPage({ paragraphs, onContinue }: IntroProps) {
  return (
    <div className="intro-card">
      <span className="ornament">✦</span>
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      <button className="intro-button" onClick={onContinue}>
        Приступить в путь
      </button>
    </div>
  );
}