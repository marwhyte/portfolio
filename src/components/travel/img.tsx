import { Photo, photoSrc, photoSrcSet } from '@/lib/photos';

interface Props {
  photo: Photo;
  sizes: string;
  eager?: boolean;
  className?: string;
}

export function Img({ photo, sizes, eager, className }: Props) {
  return (
    <img
      className={className}
      src={photoSrc(photo)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={photo.alt}
      width={Math.round(photo.ratio * 1000)}
      height={1000}
      loading={eager ? 'eager' : 'lazy'}
      decoding='async'
      style={{ backgroundColor: photo.color }}
    />
  );
}
