import React from 'react';
import { TESTIMONIALS } from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';

export function TestimonialsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              Client Feedback
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917]">
              Homebuyer &amp; investor perspectives.
            </h2>
          </div>
          <p className="text-xs text-[#57534E] max-w-sm">
            Verified client quotes below are marked as placeholders and should be
            replaced with real buyer feedback prior to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`reveal-item ${
                isVisible ? 'is-visible' : ''
              } p-6 sm:p-8 bg-[#FAF8F4] border border-[#E7E2D8] rounded-sm flex flex-col justify-between gap-6`}
              style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
            >
              <div>
                <p className="text-[11px] font-semibold text-[#9A3412] mb-4">
                  {item.marker}
                </p>
                <blockquote className="font-display text-lg leading-[1.5] text-[#1C1917]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#E7E2D8] text-sm font-medium text-[#57534E]">
                — {item.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
