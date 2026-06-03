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
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
      <Link href={`/products?category=${encodeURIComponent(category)}`} className="group flex h-full flex-col rounded-[28px] border border-border bg-white p-6 shadow-soft transition hover:border-gold hover:shadow-lift">
        <div className="flex items-start justify-between gap-4">
          <div className="rounded-2xl border border-gold/30 bg-paper p-3 text-gold transition group-hover:bg-gold group-hover:text-white">
            <Icon size={20} />
          </div>
          <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold text-blue">{count} items</span>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-navy">{category}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{summary}</p>
      </Link>
    </motion.div>
  );
}