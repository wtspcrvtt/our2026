import type { Photo } from '../types';
import Polaroid from './Polaroid';

/**
 * Галерея глав. Расположение фото задаётся данными (layout главы + size каждого
 * фото), а не логикой компонента: здесь только классы-модификаторы для CSS Grid.
 */
export default function PhotoCollage({ photos, layout }: { photos: Photo[]; layout?: string }) {
  if (photos.length === 0) return null;

  const variant = layout === 'feature' ? 'gallery--feature' : layout === 'album' ? 'gallery--album' : 'gallery--editorial';

  return (
    <div className={`collage ${variant}`}>
      {photos.map((photo) => (
        <Polaroid key={photo.src} photo={photo} />
      ))}
    </div>
  );
}