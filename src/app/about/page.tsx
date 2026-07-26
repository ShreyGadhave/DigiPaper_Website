'use client';

import { MapPin, Phone, Mail } from 'lucide-react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal } from '@/components/Reveal';
import { useContactModal } from '@/context/contact-modal-context';
import { site } from '@/lib/site';

export default function AboutPage() {
  const { openModal } = useContactModal();

  return (
    <main className="relative overflow-hidden paper-overlay">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(30,64,175,0.10),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(56,189,248,0.10),transparent_28%),radial-gradient(circle_at_82%_88%,rgba(212,160,23,0.14),transparent_32%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
      <Reveal>
        <section className="rounded-[32px] border border-border bg-white/95 p-8 shadow-soft backdrop-blur-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">About Digi Paper</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">Built for wholesale buyers who need consistency.</h1>
          <div className="mt-6 space-y-4 text-base leading-8 text-muted">
            <p>Digi Paper is a premium paper wholesale supplier based in Kamothe, Navi Mumbai. We support businesses that need dependable stock, clear communication, and timely bulk enquiries.</p>
            <p>Our core focus is copier paper, art card sheet, glossy sticker paper sheets, and matte sticker paper sheets, supplied with a clean, professional service style.</p>
            <p>The godown setup is designed for recurring orders, reseller enquiries, and business procurement across Mumbai and nearby industrial markets.</p>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
            GSTIN {site.gstin}
          </div>

          <div className="mt-8 flex items-start gap-3 text-navy/80">
            <MapPin className="mt-1 text-gold" size={18} />
            <p>{site.address}</p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[28px] border border-border">
            <iframe
              title="Digi Paper Google Map"
              src="https://www.google.com/maps?q=Shop%20Number%206,%20Greystone%20Heights%20Plot,%2079%20Sector%2012,%20Kamothe,%20Panvel,%20Navi%20Mumbai%20%E2%80%93%20410209&output=embed"
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </Reveal>

      <section className="space-y-6">
        <Reveal delay={0.15}>
          <div className="rounded-[32px] border border-border bg-white/95 p-8 shadow-soft backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Get In Touch</p>
            <div className="mt-6 space-y-5">
              <a href={`tel:+91${site.contact1.phone}`} className="flex items-center gap-4 rounded-2xl border border-border p-4 transition hover:border-gold hover:shadow-sm active:scale-[0.99]">
                <Phone className="text-gold" size={18} />
                <div>
                  <p className="font-semibold text-navy">{site.contact1.name}</p>
                  <p className="text-sm text-muted">{site.contact1.phone}</p>
                </div>
              </a>
              <a href={`tel:+91${site.contact2.phone}`} className="flex items-center gap-4 rounded-2xl border border-border p-4 transition hover:border-gold hover:shadow-sm active:scale-[0.99]">
                <Phone className="text-gold" size={18} />
                <div>
                  <p className="font-semibold text-navy">{site.contact2.name}</p>
                  <p className="text-sm text-muted">{site.contact2.phone}</p>
                </div>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-border p-4 transition hover:border-gold hover:shadow-sm active:scale-[0.99]">
                <Mail className="text-gold" size={18} />
                <div>
                  <p className="font-semibold text-navy">{site.email}</p>
                  <p className="text-sm text-muted">Email us for quotation and stock enquiries.</p>
                </div>
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => openModal()} className="rounded-full bg-blue px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-md active:scale-[0.97]">
                Contact Us
              </button>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="rounded-full border border-gold px-6 py-3 text-center text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-white active:scale-[0.97]">
                WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <EnquiryForm title="Simple enquiry form" />
        </Reveal>
      </section>
      </div>
    </main>
  );
}