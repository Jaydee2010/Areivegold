import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/estates';

/**
 * Persistent WhatsApp Floating Action Button with official WhatsApp green (#25D366),
 * gentle float animation, periodic soft pulse ring, and mobile safe-area clearance.
 */
export function WhatsAppFloatingButton() {
  return (
    <div className="fixed z-40 bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))]">
      <div className="relative flex items-center justify-center">
        {/* Soft expanding pulse ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ring pointer-events-none"
        />

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Arievegold Concept on WhatsApp"
          className="relative animate-whatsapp-float inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 ease-editorial hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-7 h-7 fill-current" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
