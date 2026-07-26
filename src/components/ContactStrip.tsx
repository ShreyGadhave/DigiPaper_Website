'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquareMore, PhoneCall } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';
import { site } from '@/lib/site';

export function ContactStrip() {
  const { openModal } = useContactModal();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const leftVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] } }
  };

  return (
    <section className="bg-navy py-14 text-white">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"
      >
        <motion.div variants={leftVariants} className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
            <div className="flex items-center gap-3 text-gold">
              <PhoneCall size={18} />
              <span className="text-sm font-semibold">{site.contact1.name}</span>
            </div>
            <a href={`tel:+91${site.contact1.phone}`} className="mt-3 block text-2xl font-semibold tracking-tight transition hover:text-gold">
              {site.contact1.phone}
            </a>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
            <div className="flex items-center gap-3 text-gold">
              <PhoneCall size={18} />
              <span className="text-sm font-semibold">{site.contact2.name}</span>
            </div>
            <a href={`tel:+91${site.contact2.phone}`} className="mt-3 block text-2xl font-semibold tracking-tight transition hover:text-gold">
              {site.contact2.phone}
            </a>
          </div>
        </motion.div>

        <motion.div variants={rightVariants} className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">Direct Enquiry</p>
          <p className="mt-3 text-lg leading-8 text-white/85">Reach out for stock availability, bulk quantities, and the right paper specification for your business.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => openModal()} className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-gold/90 active:scale-[0.97]">
              Contact Us
            </button>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 active:scale-[0.97]">
              <MessageSquareMore size={18} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}