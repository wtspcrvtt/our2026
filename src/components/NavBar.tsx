interface NavBarProps {
  progress: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToc: () => void;
}

export default function NavBar({ progress, canPrev, canNext, onPrev, onNext, onToc }: NavBarProps) {
  return (
    <nav className="navbar" aria-label="Навигация по книге">
      <button onClick={onPrev} disabled={!canPrev} aria-label="Предыдущая страница">‹</button>
      <span className="nav-progress">{progress}</span>
      <button onClick={onToc}>Содержание</button>
      <button onClick={onNext} disabled={!canNext} aria-label="Следующая страница">›</button>
    </nav>
  );
}