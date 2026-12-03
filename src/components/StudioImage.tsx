import {useState} from 'react';
import {Smartphone} from 'lucide-react';

interface StudioImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export function StudioImage({src, alt, title, className = ''}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 text-slate-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="w-8 h-8 text-[#1E40AF] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-700">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
