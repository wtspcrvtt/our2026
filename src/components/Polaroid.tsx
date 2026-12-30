import type { Photo } from '../types';

export default function Polaroid({ photo }: { photo: Photo }) {
  return (
    <figure className={`polaroid polaroid--${photo.size}`}>
      <img src={photo.src} alt="" loading="lazy" decoding="async" />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}