import React from 'react';
import { SERVICES } from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';

export function ServicesSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="services"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8] bg-[#FAF8F4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div
          className={`max-w-2xl mb-12 sm:mb-14 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
            Development Scope &amp; Services
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917]">
            End-to-end residential delivery tailored for Abuja homebuyers and investors.
          </h2>
        </div>

        {/* 2x2 Editorial Numbered Grid (hairline borders, no generic icon-box clichés) */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E7E2D8]">
          {SERVICES.map((service, idx) => (
            <article
              key={service.index}
              className={`reveal-item ${
                isVisible ? 'is-visible' : ''
              } p-6 sm:p-8 lg:p-10 border-r border-b border-[#E7E2D8] bg-[#FAF8F4] hover:bg-[#F5F3EE] transition-colors duration-300 ease-editorial flex flex-col justify-between gap-6`}
              style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-display text-sm font-medium text-[#9A3412] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="text-xs font-medium text-[#57534E]">
                    {service.deliverable}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1C1917] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-[1.65] text-[#57534E]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
