'use client';

import { motion } from 'framer-motion';

type Props = {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
};

export function CategoryFilter({ categories, activeCategory, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const active = category === activeCategory;
        return (
          <button key={category} type="button" onClick={() => onChange(category)} className={`relative overflow-hidden rounded-full border px-4 py-2 text-sm font-medium transition ${active ? 'border-gold bg-gold text-white' : 'border-border bg-white text-navy hover:border-gold hover:text-gold'}`}>
            {active ? <motion.span layoutId="active-filter" className="absolute inset-0 bg-gold" /> : null}
            <span className="relative">{category}</span>
          </button>
        );
      })}
    </div>
  );
}