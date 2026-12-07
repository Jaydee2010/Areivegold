import React from 'react';
import { MapPin, Phone, Clock, Mail, ArrowUpRight } from 'lucide-react';
import {
  CONTACT_INFO,
  GOOGLE_MAPS_EMBED_URL,
  WHATSAPP_URL,
} from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';

export function ContactSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);
  const hasRealMapEmbed = GOOGLE_MAPS_EMBED_URL.startsWith('https://');

  return (
    <section
      id="contact"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div
          className={`max-w-2xl mb-12 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
            Abuja Desk &amp; Office Details
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917]">
            Connect with Arievegold Concept in FCT, Abuja.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Structured Contact Details */}
          <div
            className={`lg:col-span-5 bg-[#FAF8F4] border border-[#E7E2D8] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8 reveal-item ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#365314] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#57534E] mb-1">
                    Office &amp; Estate Location
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#1C1917]">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#365314] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#57534E] mb-1">
                    Phone &amp; WhatsApp Desk
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="editorial-link inline-block text-sm sm:text-base font-semibold text-[#1C1917] tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#365314] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#57534E] mb-1">
                    Email
                  </p>
                  <p className="text-sm text-[#1C1917]">
                    {CONTACT_INFO.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#365314] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#57534E] mb-1">
                    Inspection &amp; Office Hours
                  </p>
                  <p className="text-sm text-[#1C1917] tabular-nums">
                    {CONTACT_INFO.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E7E2D8]">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A3412]"
              >
                <span>Request exact site pin via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Container / Clean Placeholder */}
          <div
            className={`lg:col-span-7 border border-[#E7E2D8] rounded-sm overflow-hidden bg-[#FAF8F4] min-h-[320px] flex flex-col reveal-item ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            {hasRealMapEmbed ? (
              <iframe
                title="Arievegold Concept Location Map in FCT, Abuja"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0"
                allowFullScreen
              />
            ) : (
              <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 bg-gradient-to-br from-[#F5F3EE] via-[#FAF8F4] to-[#E7E2D8]/70">
                <div>
                  <p className="text-xs font-semibold text-[#365314] mb-2">
                    Location Map Placeholder
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1C1917] mb-3">
                    FCT, Abuja, Nigeria
                  </h3>
                  <p className="text-sm text-[#57534E] max-w-lg leading-[1.6]">
                    Replace{' '}
                    <code className="text-xs px-1.5 py-0.5 bg-[#E7E2D8] text-[#1C1917] rounded-xs">
                      GOOGLE_MAPS_EMBED_URL
                    </code>{' '}
                    with your verified embed URL:{' '}
                    <span className="font-medium text-[#1C1917]">
                      {GOOGLE_MAPS_EMBED_URL}
                    </span>
                    .
                  </p>
                </div>

                {/* Architectural grid motif */}
                <div className="mt-8 pt-6 border-t border-[#E7E2D8] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#57534E]">
                    Guided directions provided upon inspection booking
                  </span>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#365314] hover:bg-[#2C4410] text-[#F5F3EE] text-xs font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    <span>Message for Estate Pin</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
