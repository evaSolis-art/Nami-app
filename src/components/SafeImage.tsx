import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'person',
  fallbackText,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-light-primary-container text-light-on-primary-container select-none ${className}`}
      >
        {fallbackText ? (
          <span className="font-title font-bold text-sm">{fallbackText}</span>
        ) : (
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            {fallbackIcon}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
