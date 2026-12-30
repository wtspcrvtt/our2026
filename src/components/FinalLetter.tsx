interface LetterProps {
  paragraphs: string[];
  postscript: string;
  closingLine: string;
}

export default function FinalLetter({ paragraphs, postscript, closingLine }: LetterProps) {
  return (
    <div className="letter-card">
      <span className="ornament">✦</span>
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      <p className="letter-postscript">{postscript}</p>
      <div className="letter-closing">
        <span className="ornament">✦</span>
        <span>{closingLine}</span>
        <span className="ornament">✦</span>
      </div>
    </div>
  );
}