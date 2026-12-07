import React, { useRef, useState } from 'react';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/useEditorialMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  strength?: number;
}

/**
 * Magnetic CTA button: subtly tracks pointer on desktop non-touch devices
 * using compositor-only transform transitions, with pressed scale feedback.
 */
export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  ariaLabel,
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  const magneticDisabled = prefersReduced || isTouch;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (magneticDisabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    setOffset({
      x: Math.max(-10, Math.min(10, deltaX)),
      y: Math.max(-7, Math.min(7, deltaY)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const style: React.CSSProperties = magneticDisabled
    ? {}
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
      };

  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 active:scale-[0.98] transition-colors duration-200 ease-editorial cursor-pointer ' +
    className;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
