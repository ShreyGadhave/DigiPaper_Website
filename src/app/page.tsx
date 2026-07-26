import { HeroSection } from '@/components/HeroSection';
import { TrustStrip } from '@/components/TrustStrip';
import { CategoryCard } from '@/components/CategoryCard';
import { ContactStrip } from '@/components/ContactStrip';
import { Reveal } from '@/components/Reveal';
import { StaggerReveal } from '@/components/StaggerReveal';
import { getCategoryCounts, getCategoryCopy, getCatalogueCategories } from '@/lib/catalog';
import { BadgeCheck, MapPin } from 'lucide-react';

export default function HomePage() {
  const categories = getCatalogueCategories().filter((category) => category !== 'All');
  const counts = getCategoryCounts();

  return (
    <main>
      <HeroSection />

      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">What We Supply</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">A clean, curated catalogue for recurring business orders.</h2>
          </div>
          <StaggerReveal className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => {
              const details = getCategoryCopy(category);
              return <CategoryCard key={category} category={category} summary={details.summary} count={counts[category] ?? 0} />;
            })}
          </StaggerReveal>
        </section>
      </Reveal>

      <TrustStrip />

      <Reveal>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <Reveal delay={0.1} className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">About</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy">Trusted wholesale paper godown in Navi Mumbai.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Digi Paper serves businesses that need consistent paper supply, dependable bulk fulfillment, and premium stationery-grade stock. Our Kamothe, Navi Mumbai location helps us respond quickly to recurring procurement needs.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              We focus on copier paper, art card sheet, glossy sticker paper sheets, and matte sticker paper sheets, with a supply style built for wholesalers, printers, and office buyers.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
              <BadgeCheck size={16} /> GSTIN 27HVYPD0213E1ZN
            </div>
          </Reveal>

          <Reveal delay={0.2} className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 text-gold" size={18} />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Godown Location</p>
                <p className="mt-3 text-base leading-8 text-navy/80">Shop Number 6, Greystone Heights Plot, 79 Sector 12, Kamothe, Panvel, Navi Mumbai – 410209</p>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-[28px] border border-border">
              <iframe
                title="Digi Paper location map"
                src="https://www.google.com/maps?q=Shop%20Number%206,%20Greystone%20Heights%20Plot,%2079%20Sector%2012,%20Kamothe,%20Panvel,%20Navi%20Mumbai%20%E2%80%93%20410209&output=embed"
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </section>
      </Reveal>

      <ContactStrip />
    </main>
  );
}