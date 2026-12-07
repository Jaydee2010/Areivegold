import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useScrollMetrics } from '../hooks/useEditorialMotion';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { progress, isScrolled } = useScrollMetrics();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 animate-nav-down transition-colors duration-300 ease-editorial ${
        isScrolled
          ? 'bg-[#F5F3EE]/92 backdrop-blur-md border-b border-[#E7E2D8] shadow-[0_8px_24px_-12px_rgba(28,25,23,0.12)]'
          : 'bg-[#F5F3EE]/80 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar (compositor scaleX only) */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#E7E2D8]/60 pointer-events-none"
      >
        <div
          className="h-full bg-[#9A3412] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <div
        className={`max-w-[1280px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-8 transition-transform duration-300 ease-editorial ${
          isScrolled ? 'h-16' : 'h-[72px]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
        >
          Arievegold Concept
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link hover:text-[#1C1917] transition-colors duration-200 ease-editorial whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            href="#book-inspection"
            className="hidden sm:inline-flex px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F3EE] bg-[#9A3412] hover:bg-[#7C2D12] rounded-sm"
          >
            <span>Book Site Inspection</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E7E2D8] bg-[#F5F3EE] text-[#1C1917] hover:border-[#365314] transition-colors duration-200"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#F5F3EE] border-t border-[#E7E2D8] px-5 py-5 shadow-lg"
        >
          <ul className="flex flex-col divide-y divide-[#E7E2D8]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between min-h-[44px] py-2.5 text-base font-medium text-[#1C1917] hover:text-[#365314] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-2 border-t border-[#E7E2D8]">
            <a
              href="#book-inspection"
              onClick={handleLinkClick}
              className="flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-3 bg-[#9A3412] text-[#F5F3EE] text-sm font-semibold rounded-sm hover:bg-[#7C2D12] transition-colors"
            >
              <span>Book Site Inspection</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
