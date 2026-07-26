'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { catalogue, getCatalogueCategories, getProductsByCategory } from '@/lib/catalog';

export function ProductsCatalogue() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get('category') ?? 'All';
  const [activeCategory, setActiveCategory] = useState(queryCategory);

  const categories = useMemo(() => getCatalogueCategories(), []);
  const products = useMemo(() => getProductsByCategory(activeCategory), [activeCategory]);

  useEffect(() => {
    setActiveCategory(queryCategory);
  }, [queryCategory]);

  return (
    <>
      <CategoryFilter categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />

      <AnimatePresence mode="wait">
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </AnimatePresence>

      {!products.length ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-sm text-muted"
        >
          No products found in this category.
        </motion.p>
      ) : null}
      <p className="mt-10 text-sm text-muted">
        Showing {products.length} of {catalogue.length} products.
      </p>
    </>
  );
}