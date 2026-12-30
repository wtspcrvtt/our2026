import { useCallback, useEffect, useRef, useState } from 'react';
import { bookData } from './data/chapters';
import BookCover from './components/BookCover';
import IntroPage from './components/IntroPage';
import ChapterPage from './components/ChapterPage';
import FinalLetter from './components/FinalLetter';
import NavBar from './components/NavBar';
import TableOfContents, { type TocEntry } from './components/TableOfContents';

// Шаги: 0 — обложка, 1 — вступление, 2..13 — главы, 14 — письмо.
const LETTER_STEP = bookData.chapters.length + 2;

export default function App() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');
  const [coverLeaving, setCoverLeaving] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(next, LETTER_STEP));
      if (clamped === step) return;
      setDir(clamped > step ? 'fwd' : 'back');
      setStep(clamped);
      setTocOpen(false);
    },
    [step],
  );

  const openBook = useCallback(() => {
    setCoverLeaving(true);
    window.setTimeout(() => setStep(1), 700);
  }, []);

  // Клавиатура: стрелки листают книгу, Esc закрывает оглавление.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (tocOpen && e.key === 'Escape') {
        setTocOpen(false);
        return;
      }
      if (step === 0) return;
      if (e.key === 'ArrowRight') goTo(step + 1);
      if (e.key === 'ArrowLeft') goTo(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, tocOpen, goTo]);

  // Свайпы на тач-экранах: горизонтальное движение больше 48px листает страницу.
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || step === 0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      goTo(step + (dx < 0 ? 1 : -1));
    }
    touchStart.current = null;
  };

  const progressLabel =
    step === 1
      ? 'Вступление'
      : step >= 2 && step <= LETTER_STEP - 1
        ? `${bookData.chapters[step - 2].monthName} · ${step - 1} из 12`
        : 'Письмо';

  const tocEntries: TocEntry[] = [
    { label: 'Вступление', step: 1 },
    ...bookData.chapters.map((chapter, i) => ({
      label: chapter.monthName,
      sub: chapter.seasonLabel,
      step: i + 2,
    })),
    { label: 'Письмо', step: LETTER_STEP },
  ];

  const renderPage = () => {
    if (step === 0) return null;
    if (step === 1) return <IntroPage paragraphs={bookData.introParagraphs} onContinue={() => goTo(2)} />;
    if (step <= LETTER_STEP - 1) return <ChapterPage chapter={bookData.chapters[step - 2]} />;
    return (
      <FinalLetter
        paragraphs={bookData.letterParagraphs}
        postscript={bookData.postscript}
        closingLine={bookData.closingLine}
      />
    );
  };

  return (
    <div className="book-app">
      {step === 0 && (
        <BookCover
          title={bookData.coverTitle}
          subtitle={bookData.coverSubtitle}
          buttonText={bookData.coverButton}
          leaving={coverLeaving}
          onOpen={openBook}
        />
      )}

      <div className="shell" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <main key={step} className={`page-slot page-slot--${dir}`}>
          {renderPage()}
        </main>
      </div>

      {step > 0 && (
        <NavBar
          progress={progressLabel}
          canPrev={step > 1}
          canNext={step < LETTER_STEP}
          onPrev={() => goTo(step - 1)}
          onNext={() => goTo(step + 1)}
          onToc={() => setTocOpen(true)}
        />
      )}

      {tocOpen && (
        <TableOfContents
          entries={tocEntries}
          currentStep={step}
          onSelect={goTo}
          onClose={() => setTocOpen(false)}
        />
      )}
    </div>
  );
}