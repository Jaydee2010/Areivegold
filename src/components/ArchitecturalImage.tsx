import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  labelFallback?: string;
}

/**
 * Resilient architectural photo container with explicit dimensions to prevent CLS
 * and a styled Savannah Olive / Travertine architectural fallback if an asset fails.
 */
export function ArchitecturalImage({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  priority = false,
  labelFallback,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E7E2D8] via-[#F5F3EE] to-[#DED8CC] text-[#365314] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display text-base font-medium text-[#1C1917]">
          {labelFallback || 'Arievegold Concept Residence'}
        </p>
        <p className="text-xs text-[#57534E] mt-1">[ARCHITECTURAL PHOTO PLACEHOLDER]</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E7E2D8] ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
