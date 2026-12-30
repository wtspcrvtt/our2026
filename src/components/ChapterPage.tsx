import type { Chapter } from '../types';
import PhotoCollage from './PhotoCollage';

export default function ChapterPage({ chapter }: { chapter: Chapter }) {
  const layout = chapter.layout ?? (chapter.photos.length >= 3 ? 'album' : 'editorial');
  return (
    <article className={`chapter${chapter.special === 'sea' ? ' chapter--sea' : ''}${layout === 'feature' ? ' chapter--feature' : ''}`} data-theme={chapter.theme}>
      <header className="chapter-head">
        <h2 className="chapter-month">{chapter.monthName}</h2>
        <p className="chapter-season">{chapter.seasonLabel}</p>
        <span className="ornament">✦</span>
      </header>

      <div className="chapter-body">
        <div className="chapter-text">
          {chapter.paragraphs.map((text, i) => (
            // Фразы пользователя в кавычках показываем «рукописным» шрифтом
            <p key={i} className={text.startsWith('«') ? 'quote-line' : undefined}>
              {text}
            </p>
          ))}
        </div>

        {chapter.photos.length > 0 ? (
          <PhotoCollage photos={chapter.photos} layout={layout} />
        ) : (
          <div className="chapter-empty">Здесь нечего показать — только слова.</div>
        )}
      </div>
    </article>
  );
}