import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#4B2410] via-[#6B3A1E] to-[#9E730B] ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FAF7F2]">
          <BrandMark variant="light" className="mb-3 h-12 w-12 opacity-85" />
          {fallbackTitle && (
            <span className="font-serif text-base font-medium tracking-wide text-[#FAF7F2]/90">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
