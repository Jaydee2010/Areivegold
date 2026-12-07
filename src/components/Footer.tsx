import React from 'react';
import {
  CONTACT_INFO,
  SERVICES,
  WHATSAPP_URL,
} from '../data/estates';

export function Footer() {
  return (
    <footer className="bg-[#1C1917] text-[#F5F3EE] pt-16 pb-28 sm:pb-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#57534E]/40">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="font-display text-xl font-medium tracking-tight text-[#F5F3EE] inline-block"
            >
              Arievegold Concept
            </a>
            <p className="text-sm leading-[1.65] text-[#E7E2D8]/80 max-w-sm">
              Develops and delivers residential estates and investment plots for
              families and diaspora buyers across FCT, Abuja, backed by
              transparent documentation and direct inspection access.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-medium text-[#F5F3EE] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E2D8]/80">
              <li>
                <a href="#home" className="editorial-link hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="editorial-link hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#properties" className="editorial-link hover:text-white">
                  Properties
                </a>
              </li>
              <li>
                <a href="#testimonials" className="editorial-link hover:text-white">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#book-inspection" className="editorial-link hover:text-white">
                  Book Inspection
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-medium text-[#F5F3EE] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E2D8]/80">
              {SERVICES.map((service) => (
                <li key={service.index}>
                  <a
                    href="#services"
                    className="editorial-link hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-medium text-[#F5F3EE] mb-4">
              Contact &amp; Channels
            </h3>
            <div className="space-y-2 text-sm text-[#E7E2D8]/80">
              <p>{CONTACT_INFO.address}</p>
              <p>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="editorial-link hover:text-white tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#E7E2D8]/70">
                {CONTACT_INFO.emailPlaceholder}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-[#E7E2D8]">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white"
              >
                WhatsApp Desk
              </a>
              <span aria-hidden="true" className="text-[#57534E]">
                ·
              </span>
              <span className="text-[#E7E2D8]/70">
                [Instagram Link Placeholder]
              </span>
              <span aria-hidden="true" className="text-[#57534E]">
                ·
              </span>
              <span className="text-[#E7E2D8]/70">
                [Facebook Link Placeholder]
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E7E2D8]/75">
          <p>© 2026 Arievegold Concept. All Rights Reserved.</p>
          <p>FCT, Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
