'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { site } from '@/lib/site';

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <footer ref={ref} className="border-t border-border bg-white">
      <motion.div
        variants={variants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8"
      >
        <motion.div variants={childVariants}>
          <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <Image src="/logo.svg" alt={`${site.name} logo`} width={152} height={64} className="h-12 w-auto object-contain" />
            <div>
              <p className="text-sm font-semibold text-navy">{site.name}</p>
              <p className="text-xs text-muted">{site.tagline}</p>
            </div>
          </Link>
        </motion.div>

        <motion.div variants={childVariants}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
            <Link href="/" className="transition hover:text-blue hover:translate-x-1 inline-block">Home</Link>
            <Link href="/products" className="transition hover:text-blue hover:translate-x-1 inline-block">Products</Link>
            <Link href="/about" className="transition hover:text-blue hover:translate-x-1 inline-block">About & Contact</Link>
          </div>
        </motion.div>

        <motion.div variants={childVariants}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>{site.address}</p>
            <p>
              <a href={`mailto:${site.email}`} className="text-blue transition hover:text-blue/70">
                {site.email}
              </a>
            </p>
            <p>GSTIN: {site.gstin}</p>
          </div>
        </motion.div>

        <motion.div variants={childVariants}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Enquiries</h3>
          <p className="mt-4 text-sm leading-6 text-muted">
            {site.contact1.name} &middot; {site.contact1.phone}
          </p>
          <p className="text-sm leading-6 text-muted">
            {site.contact2.name} &middot; {site.contact2.phone}
          </p>
          <p className="mt-4 text-sm text-muted">&copy; 2025 Digi Paper. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}