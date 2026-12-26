import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ImageFrame({
  src,
  alt,
  className = '',
  fallbackTitle = 'BuyFend Studio',
  priority = false,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 mb-3 text-slate-400" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-700">{fallbackTitle}</p>
        <p className="text-xs text-slate-500 mt-1">BuyFend · Model Town, Multan</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
