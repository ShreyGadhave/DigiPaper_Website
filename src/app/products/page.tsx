import { Suspense } from 'react';
import { ProductsCatalogue } from '@/components/ProductsCatalogue';
import { Reveal } from '@/components/Reveal';

export default function ProductsPage() {

  return (
    <main className="relative overflow-hidden paper-overlay">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(30,64,175,0.10),transparent_30%),radial-gradient(circle_at_90%_6%,rgba(212,160,23,0.15),transparent_26%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Products</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">Our Product Catalogue</h1>
          <p className="mt-4 text-base leading-8 text-muted">Get in touch to enquire about pricing and bulk orders.</p>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10">
          <Suspense fallback={<div className="h-40 animate-pulse rounded-3xl border border-border bg-white/70" />}>
            <ProductsCatalogue />
          </Suspense>
        </div>
      </Reveal>
      </div>
    </main>
  );
}