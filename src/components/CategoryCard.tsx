'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Printer, Sticker, Layers3, type LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  'Copier Paper': Printer,
  'Art Card': Package,
  'Glossy Sticker': Sticker,
  'Matte Sticker': Layers3,
  Other: Package
};

type Props = {
  category: string;
  summary: string;
  count: number;
};

export function CategoryCard({ category, summary, count }: Props) {
  const Icon = icons[category] ?? Package;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/products?category=${encodeURIComponent(category)}`} className="group flex h-full flex-col rounded-[28px] border border-border bg-white p-6 shadow-soft transition-all hover:border-gold hover:shadow-lift">
        <div className="flex items-start justify-between gap-4">
          <motion.div
            whileHover={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-gold/30 bg-paper p-3 text-gold transition group-hover:bg-gold group-hover:text-white"
          >
            <Icon size={20} />
          </motion.div>
          <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold text-blue">{count} items</span>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-navy">{category}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{summary}</p>
      </Link>
    </motion.div>
  );
}