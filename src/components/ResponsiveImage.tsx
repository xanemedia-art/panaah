import type { CSSProperties, ImgHTMLAttributes } from 'react';
import { IMAGE_MANIFEST } from '../data/imageManifest';

export interface ResponsiveImageProps
  extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    'src' | 'srcSet' | 'alt' | 'sizes' | 'loading' | 'decoding' | 'fetchPriority' | 'className' | 'style'
  > {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  className,
  style,
  sizes = '100vw',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  priority = false,
  ...rest
}: ResponsiveImageProps) {
  const entry = Object.hasOwn(IMAGE_MANIFEST, src) ? IMAGE_MANIFEST[src] : undefined;
  const resolvedLoading = priority ? 'eager' : loading;
  const resolvedDecoding = priority ? 'sync' : decoding;
  const resolvedFetchPriority = priority ? 'high' : fetchPriority;

  if (!entry) {
    return (
      <img
        {...rest}
        src={src}
        alt={alt}
        className={className}
        style={style}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedFetchPriority}
      />
    );
  }

  return (
    <picture>
      <source type="image/webp" srcSet={entry.webpSrcSet} sizes={sizes} />
      <img
        {...rest}
        src={entry.fallback}
        srcSet={entry.jpgSrcSet}
        sizes={sizes}
        alt={alt}
        width={entry.width}
        height={entry.height}
        className={className}
        style={style}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedFetchPriority}
      />
    </picture>
  );
}

export default ResponsiveImage;
