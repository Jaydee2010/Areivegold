import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROPERTIES, PropertyListing } from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';
import { ArchitecturalImage } from './ArchitecturalImage';

interface PropertiesSectionProps {
  onSelectProperty: (unitTypeValue: string) => void;
}

export function PropertiesSection({ onSelectProperty }: PropertiesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollTrackBy = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = Math.min(440, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === 'next' ? cardWidth : -cardWidth,
      behavior: 'smooth',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.pointerType === 'touch') return;
    // Do not hijack clicks on interactive buttons inside cards
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleCardAction = (property: PropertyListing) => {
    onSelectProperty(property.unitTypeValue);
    const formEl = document.getElementById('book-inspection');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="properties"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Carousel Controls */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              Estates &amp; Available Units
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917]">
              Current residential offerings across FCT, Abuja.
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-3 leading-[1.6]">
              Drag horizontally or use the navigation arrows to inspect unit
              specifications, title placeholders, and schedule a guided site visit.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrackBy('prev')}
              aria-label="Scroll to previous estate"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E7E2D8] bg-[#FAF8F4] text-[#1C1917] hover:border-[#365314] hover:text-[#365314] active:scale-95 transition-all duration-200 ease-editorial cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy('next')}
              aria-label="Scroll to next estate"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E7E2D8] bg-[#FAF8F4] text-[#1C1917] hover:border-[#365314] hover:text-[#365314] active:scale-95 transition-all duration-200 ease-editorial cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal-Scroll & Draggable Catalogue Rail */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          role="region"
          aria-label="Estate developments catalogue"
          className={`no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {PROPERTIES.map((property, idx) => (
            <article
              key={property.id}
              className={`reveal-item ${
                isVisible ? 'is-visible' : ''
              } group snap-start shrink-0 w-[86vw] sm:w-[390px] lg:w-[410px] flex flex-col justify-between bg-[#FAF8F4] border border-[#E7E2D8] rounded-sm overflow-hidden transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-18px_rgba(28,25,23,0.18)]`}
              style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
            >
              <div>
                {/* Overflow-hidden frame with smooth image zoom on hover */}
                <ArchitecturalImage
                  src={property.imageSrc}
                  alt={property.imageAlt}
                  width={property.width}
                  height={property.height}
                  labelFallback={property.title}
                  className="aspect-[4/3] w-full border-b border-[#E7E2D8]"
                  imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />

                <div className="p-6">
                  {/* Unboxed Typographic Metadata (Zero Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#365314] mb-2">
                    <span>{property.tag}</span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      ·
                    </span>
                    <span className="text-[#57534E]">
                      {property.neighborhoodTag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1C1917] leading-snug">
                    {property.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534E] mt-2 tabular-nums">
                    {property.specsLine}
                  </p>

                  <p className="text-sm leading-[1.6] text-[#57534E] mt-4">
                    {property.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E7E2D8] flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] font-medium text-[#57534E]">
                    Guide Price
                  </span>
                  <span className="font-display text-base sm:text-lg font-medium text-[#1C1917] tabular-nums">
                    {property.pricePlaceholder}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCardAction(property)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#365314] hover:bg-[#2C4410] text-[#F5F3EE] text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-200 ease-editorial whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer"
                >
                  <span>{property.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
