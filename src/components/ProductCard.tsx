'use client';

import { motion } from 'framer-motion';
import { useContactModal } from '@/context/contact-modal-context';
import type { Product } from '@/types/product';

type Props = {
  product: Product;
};

const badgeClasses: Record<string, string> = {
  'Copier Paper': 'bg-blue/10 text-blue',
  'Art Card': 'bg-gold/10 text-gold',
  'Glossy Sticker': 'bg-sky-100 text-sky-700',
  'Matte Sticker': 'bg-slate-100 text-slate-700',
  Other: 'bg-navy/10 text-navy'
};

export function ProductCard({ product }: Props) {
  const { openModal } = useContactModal();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col rounded-[28px] border border-border bg-white p-6 shadow-soft transition hover:border-gold hover:shadow-lift"
    >
      <div className="mb-5 h-1 w-full rounded-full bg-gold/35 transition group-hover:bg-gold" />
      <div className="flex-1">
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClasses[product.category] ?? badgeClasses.Other}`}>
          {product.category}
        </span>
        <h3 className="mt-4 text-xl font-semibold text-navy">{product.name}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{product.specs}</p>
        {product.description ? <p className="mt-3 text-sm leading-6 text-navy/75">{product.description}</p> : null}
      </div>
      <button type="button" onClick={() => openModal(product.category)} className="mt-6 inline-flex items-center justify-center rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-white">
        Contact Us
      </button>
    </motion.article>
  );
}