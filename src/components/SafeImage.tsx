import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEFED] dark:bg-[#16161C] text-[#52525B] dark:text-[#A1A1AA] px-6 py-10 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 mb-3 text-[#71717A]" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle ? (
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">{fallbackSubtitle}</p>
        ) : null}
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
