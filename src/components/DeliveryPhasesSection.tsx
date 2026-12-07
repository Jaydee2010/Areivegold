import React, { useEffect, useRef, useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { DELIVERY_PHASES, WHY_CHOOSE_US } from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';

export function DeliveryPhasesSection() {
  const [activePhase, setActivePhase] = useState(0);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { ref: whyRef, isVisible: whyVisible } = useReveal<HTMLDivElement>(0.1);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-phase-index'));
            if (!Number.isNaN(idx)) {
              setActivePhase(idx);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    phaseRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentPhase = DELIVERY_PHASES[activePhase] || DELIVERY_PHASES[0];

  return (
    <section className="py-16 sm:py-24 border-b border-[#E7E2D8] bg-[#FAF8F4]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Sticky Project Phase & Floorplan Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-16 sm:pb-24 border-b border-[#E7E2D8]">
          {/* Left Column: Sticky Phase Brief */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              Buyer Journey &amp; Documentation Clarity
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917] mb-6">
              Clear inspection milestones from inquiry to handover.
            </h2>

            {/* Active Phase Highlight Card */}
            <div className="p-6 sm:p-7 bg-[#F5F3EE] border border-[#E7E2D8] rounded-sm transition-opacity duration-300 ease-editorial">
              <div className="flex items-center justify-between gap-4 text-xs font-semibold text-[#9A3412] mb-2 tabular-nums">
                <span>{currentPhase.step}</span>
                <span className="text-[#57534E]">
                  {activePhase + 1} / {DELIVERY_PHASES.length}
                </span>
              </div>
              <h3 className="font-display text-xl font-medium text-[#1C1917] mb-2">
                {currentPhase.phaseTitle}
              </h3>
              <p className="text-sm text-[#57534E] leading-[1.6] mb-5">
                {currentPhase.specHighlight}
              </p>

              {/* Progress step indicator bar */}
              <div
                aria-hidden="true"
                className="grid grid-cols-4 gap-1.5 pt-4 border-t border-[#E7E2D8]"
              >
                {DELIVERY_PHASES.map((phase, idx) => (
                  <div
                    key={phase.step}
                    className={`h-1 rounded-xs transition-colors duration-300 ${
                      idx <= activePhase ? 'bg-[#365314]' : 'bg-[#E7E2D8]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href="#book-inspection"
                className="editorial-link inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A3412]"
              >
                <span>Schedule your inspection step</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Scrollable Phase Stages */}
          <div className="lg:col-span-7 space-y-6">
            {DELIVERY_PHASES.map((phase, idx) => {
              const isCurrent = idx === activePhase;
              return (
                <div
                  key={phase.step}
                  ref={(el) => {
                    phaseRefs.current[idx] = el;
                  }}
                  data-phase-index={idx}
                  className={`p-6 sm:p-8 rounded-sm border transition-colors duration-300 ease-editorial ${
                    isCurrent
                      ? 'bg-[#F5F3EE] border-[#365314]'
                      : 'bg-[#FAF8F4] border-[#E7E2D8]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#9A3412] tabular-nums">
                      {phase.step}
                    </span>
                    <span className="text-xs text-[#57534E]">
                      {phase.checkpoint}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1C1917] mb-3">
                    {phase.headline}
                  </h3>
                  <p className="text-sm sm:text-base leading-[1.65] text-[#57534E]">
                    {phase.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose Us — 4 Grounded Commitments */}
        <div ref={whyRef} className="pt-16 sm:pt-20">
          <div
            className={`max-w-2xl mb-10 reveal-item ${
              whyVisible ? 'is-visible' : ''
            }`}
          >
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              Why Buyers Work With Us
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium leading-[1.2] text-[#1C1917]">
              Built around clarity, physical access, and direct communication.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.index}
                className={`reveal-item ${
                  whyVisible ? 'is-visible' : ''
                } p-6 bg-[#F5F3EE] border border-[#E7E2D8] rounded-sm flex flex-col justify-between gap-4`}
                style={{ transitionDelay: `${(idx + 1) * 85}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-sm font-medium text-[#9A3412] tabular-nums">
                      {item.index}
                    </span>
                    <Check
                      className="w-4 h-4 text-[#365314]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#1C1917] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
