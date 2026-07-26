'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useContactModal } from '@/context/contact-modal-context';
import { site } from '@/lib/site';

export function HeroSection() {
  const { openModal } = useContactModal();

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-paper paper-overlay">
      <div className="absolute inset-0 bg-[url('/paper-texture.jpg')] bg-cover bg-center opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(30,64,175,0.18),transparent_36%),radial-gradient(circle_at_78%_16%,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_82%_88%,rgba(212,160,23,0.22),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.30),rgba(248,249,250,0.46))]" />

      <motion.div
        aria-hidden
        className="absolute left-[8%] top-24 h-48 w-48 rounded-full bg-blue/25 blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute right-[10%] top-32 h-56 w-56 rounded-full bg-cyan-300/35 blur-3xl"
        animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute -left-24 top-24 hidden h-[520px] w-[520px] rotate-[-12deg] rounded-[40px] border border-white/50 bg-white/55 shadow-[0_40px_120px_rgba(10,22,40,0.10)] backdrop-blur-sm lg:block" />
      <div className="absolute right-[-140px] top-36 hidden h-[560px] w-[420px] rotate-[8deg] rounded-[44px] border border-white/40 bg-white/50 shadow-[0_40px_120px_rgba(10,22,40,0.10)] backdrop-blur-sm lg:block" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-flex items-center rounded-full border border-gold/30 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold shadow-soft backdrop-blur"
          >
            Wholesale Supplier &middot; Navi Mumbai
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6 text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-7xl"
          >
            Premium Papers for Every Business Need
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl"
          >
            {site.businessType}. Built for bulk enquiries, reliable supply, and professional business sourcing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/products" className="inline-flex items-center justify-center rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue/95 hover:shadow-lg active:scale-[0.97]">
              View Catalogue
            </Link>
            <button type="button" onClick={() => openModal()} className="inline-flex items-center justify-center rounded-full border border-gold px-6 py-3.5 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-white active:scale-[0.97]">
              Contact Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}