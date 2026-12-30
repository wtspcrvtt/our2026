export interface TocEntry {
  label: string;
  sub?: string;
  step: number;
}

interface TocProps {
  entries: TocEntry[];
  currentStep: number;
  onSelect: (step: number) => void;
  onClose: () => void;
}

export default function TableOfContents({ entries, currentStep, onSelect, onClose }: TocProps) {
  return (
    <div className="toc-backdrop" onClick={onClose}>
      <div className="toc-panel" role="dialog" aria-label="Содержание книги" onClick={(e) => e.stopPropagation()}>
        <h2 className="toc-title">Содержание</h2>
        <p className="toc-sub">Один год. Двенадцать глав. Много нашего.</p>
        <div className="toc-list">
          {entries.map((entry) => (
            <button
              key={entry.step}
              className={`toc-item${entry.step === currentStep ? ' toc-item--current' : ''}`}
              onClick={() => onSelect(entry.step)}
            >
              <span className="toc-month">{entry.label}</span>
              {entry.sub && <span className="toc-season">{entry.sub}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}