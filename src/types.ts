// Типы данных книги. Визуал и тексты разделены: содержимое глав живёт в data/chapters.ts.

export type PhotoSize = 'hero' | 'mid' | 'small' | 'strip'; // strip — широкие панорамы, полосой на всю ширину

export interface Photo {
  /** Путь от public/, например /images/january/january-1.jpg */
  src: string;
  /** Короткая «рукописная» подпись под полароидом (можно оставить пустой) */
  caption?: string;
  /** Размер в композиции: hero — крупный, mid — средний, small — маленький */
  size: PhotoSize;
}

export type SeasonTheme =
  | 'winter'      // холодная зима (январь–февраль)
  | 'spring'      // мягкая весна (март–май)
  | 'summer'      // лето с зеленью и солнцем (июнь–июль)
  | 'sea'         // август: море, горы, отдых — отдельная тема
  | 'autumn'      // сентябрь–ноябрь: приглушённое золото и листья
  | 'winter-end'; // декабрь: зима как завершённое путешествие

export interface Chapter {
  id: string;            // 'january' … 'december'
  monthName: string;     // «Январь»
  seasonLabel: string;   // «Зима», «Весна», … — показывается в оглавлении
  theme: SeasonTheme;
  /** Абзацы текста главы (текст пользователя, смысл не меняем) */
  paragraphs: string[];
  photos: Photo[];
  /** Тип композиции страницы:
   *  'editorial' — текст и 1–2 фото рядом (разворот);
   *  'album'     — 3–4 фото в асимметричной сетке;
   *  'feature'   — крупная главная фотография + сетка остальных (август). */
  layout?: 'editorial' | 'album' | 'feature';
  /** Особая визуальная обработка (например, морская тема августа) */
  special?: 'sea';
}

export interface BookData {
  coverTitle: string;
  coverSubtitle: string;   // «Один год. Двенадцать глав. Много нашего.»
  coverButton: string;     // «Открыть нашу историю»
  introParagraphs: string[];
  chapters: Chapter[];
  letterParagraphs: string[];
  postscript: string;      // «И я хочу, чтобы впереди у нас было ещё много таких лет. Твой зайка ♡»
  closingLine: string;     // «Конец 2026 года. Но не нашей истории.»
}