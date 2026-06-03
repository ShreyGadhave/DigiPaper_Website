'use client';

import { MessageCircle } from 'lucide-react';
import { site } from '@/lib/site';

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-soft transition hover:shadow-lift"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
        <span className="absolute inset-0 animate-pulseSoft rounded-full bg-white/20" />
        <MessageCircle size={20} />
      </span>
      <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
      <span className="pointer-events-none absolute right-full mr-3 rounded-full bg-navy px-3 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}