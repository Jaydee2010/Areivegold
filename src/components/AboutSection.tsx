import React from 'react';
import { useReveal } from '../hooks/useEditorialMotion';

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div
            className={`lg:col-span-4 reveal-item ${isVisible ? 'is-visible' : ''}`}
          >
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              About Arievegold Concept
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium leading-[1.2] text-[#1C1917]">
              Structured estate planning across FCT, Abuja.
            </h2>
          </div>

          <div
            className={`lg:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#57534E] reveal-item ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <p className="text-[#1C1917]">
              Arievegold Concept is a residential real estate development firm
              serving families, corporate buyers, and diaspora investors across
              the Federal Capital Territory, Abuja. Our work centres on
              thoughtful site planning, practical architectural proportions, and
              living environments designed for everyday calm and durability.
            </p>
            <p>
              From initial inquiry through physical or live-video inspection,
              every prospective buyer receives clear estate briefs, verifiable
              documentation checkpoints, and direct communication with our
              Abuja project desk—without layers of middlemen or ambiguous terms.
            </p>

            {/* Unboxed Metadata Highlights */}
            <div className="pt-4 border-t border-[#E7E2D8] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1C1917] font-medium">
              <span>Residential Estates</span>
              <span aria-hidden="true" className="text-[#9A3412]">
                ·
              </span>
              <span>Serviced Land Parcels</span>
              <span aria-hidden="true" className="text-[#9A3412]">
                ·
              </span>
              <span>Guided Site Inspections</span>
              <span aria-hidden="true" className="text-[#9A3412]">
                ·
              </span>
              <span>Diaspora Walkthrough Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
