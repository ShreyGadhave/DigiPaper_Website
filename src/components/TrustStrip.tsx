'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Package, ShieldCheck, BadgeIndianRupee, Truck } from 'lucide-react';

const pillars = [
  { icon: Package, title: 'Wide Range of Papers', description: 'Bulk-ready stock across essential paper categories.' },
  { icon: ShieldCheck, title: 'Premium Quality', description: 'Clean supply, reliable finish, and consistent sourcing.' },
  { icon: BadgeIndianRupee, title: 'Wholesale Prices', description: 'Best suited for business buyers and repeat orders.' },
  { icon: Truck, title: 'Reliable Supply', description: 'Fast support for recurring procurement needs.' }
];

export function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <section className="border-y border-border bg-white/90 py-12">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8"
      >
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              variants={childVariants}
              className="rounded-[28px] border border-border bg-paper px-6 py-6 shadow-soft transition-shadow hover:shadow-lift"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-gold/30 bg-white p-3 text-gold transition-colors ">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-navy">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{pillar.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}