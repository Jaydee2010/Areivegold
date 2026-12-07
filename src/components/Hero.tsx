import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, OVERVIEW_METRICS, StatMetric } from '../data/estates';
import {
  useCountUp,
  useIsTouchDevice,
  usePrefersReducedMotion,
  useReveal,
} from '../hooks/useEditorialMotion';
import { ArchitecturalImage } from './ArchitecturalImage';
import { MagneticButton } from './MagneticButton';

function StatCounterCell({
  metric,
  isVisible,
  delayMs,
}: {
  metric: StatMetric;
  isVisible: boolean;
  delayMs: number;
}) {
  const count = useCountUp(metric.targetValue, isVisible, 850);

  return (
    <div
      className={`reveal-item ${isVisible ? 'is-visible' : ''} py-5 sm:py-6 px-4 sm:px-6`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="font-display text-2xl sm:text-3xl font-medium text-[#1C1917] tabular-nums">
        {String(count).padStart(2, '0')}
        {metric.suffix}
      </div>
      <div className="text-sm font-medium text-[#1C1917] mt-1">{metric.label}</div>
      <div className="text-xs text-[#57534E] mt-1">{metric.placeholderNote}</div>
    </div>
  );
}

export function Hero() {
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const [parallaxY, setParallaxY] = useState(0);
  const { ref: statsRef, isVisible: statsVisible } = useReveal<HTMLDivElement>(0.15);

  useEffect(() => {
    if (prefersReduced || isTouch) {
      setParallaxY(0);
      return;
    }

    let rafId = 0;
    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY || 0, 720);
          setParallaxY(y * 0.08);
          rafId = 0;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, isTouch]);

  return (
    <section
      id="home"
      className="pt-24 sm:pt-28 pb-10 sm:pb-14 border-b border-[#E7E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Left-Aligned Architectural Editorial Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-8 sm:pb-12">
          <div className="lg:col-span-8">
            <p
              className="text-xs sm:text-sm font-medium tracking-wide text-[#365314] mb-4 animate-fade-rise"
              style={{ animationDelay: '60ms' }}
            >
              FCT, Abuja, Nigeria · Residential Estates &amp; Serviced Plots
            </p>

            {/* Single H1 with line-by-line masked reveal */}
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] tracking-[-0.02em] font-medium text-[#1C1917]">
              <span className="block overflow-hidden">
                <span
                  className="block animate-hero-line"
                  style={{ animationDelay: '100ms' }}
                >
                  Thoughtful Residential Estates
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block animate-hero-line"
                  style={{ animationDelay: '210ms' }}
                >
                  Built for FCT, Abuja
                </span>
              </span>
            </h1>
          </div>

          <div
            className="lg:col-span-4 flex flex-col items-start gap-6 animate-fade-rise"
            style={{ animationDelay: '320ms' }}
          >
            <p className="text-base leading-[1.65] text-[#57534E]">
              Arievegold Concept presents active developments, transparent floor
              plans, and direct site inspection scheduling with our team in
              Abuja.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#book-inspection"
                className="px-6 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F5F3EE] text-sm font-semibold rounded-sm"
              >
                <span>Book Site Inspection</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href="#properties"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#365314] text-[#365314] hover:bg-[#365314] hover:text-[#F5F3EE] text-sm font-semibold rounded-sm transition-colors duration-200 ease-editorial whitespace-nowrap shrink-0 active:scale-[0.98]"
              >
                <span>Explore Estates</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Wide 16:9 Architectural Hero Frame */}
        <div className="relative overflow-hidden rounded-sm border border-[#E7E2D8] bg-[#E7E2D8]">
          <div
            style={
              prefersReduced || isTouch
                ? undefined
                : { transform: `translate3d(0, ${parallaxY}px, 0)` }
            }
          >
            <ArchitecturalImage
              src={HERO_MEDIA.src}
              alt={HERO_MEDIA.alt}
              width={HERO_MEDIA.width}
              height={HERO_MEDIA.height}
              priority
              labelFallback="Arievegold Concept — FCT Abuja Estate"
              className="aspect-[16/9] max-h-[620px] w-full"
              imgClassName="animate-hero-image"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Briefing Strip Below Hero (Placeholder Counters) */}
        <div
          ref={statsRef}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E2D8] border border-[#E7E2D8] bg-[#FAF8F4] rounded-sm"
        >
          {OVERVIEW_METRICS.map((metric, idx) => (
            <StatCounterCell
              key={metric.id}
              metric={metric}
              isVisible={statsVisible}
              delayMs={idx * 90}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
