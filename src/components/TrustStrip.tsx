import { Package, ShieldCheck, BadgeIndianRupee, Truck } from 'lucide-react';

const pillars = [
  { icon: Package, title: 'Wide Range of Papers', description: 'Bulk-ready stock across essential paper categories.' },
  { icon: ShieldCheck, title: 'Premium Quality', description: 'Clean supply, reliable finish, and consistent sourcing.' },
  { icon: BadgeIndianRupee, title: 'Wholesale Prices', description: 'Best suited for business buyers and repeat orders.' },
  { icon: Truck, title: 'Reliable Supply', description: 'Fast support for recurring procurement needs.' }
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-white/90 py-12">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div key={pillar.title} className="rounded-[28px] border border-border bg-paper px-6 py-6 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-gold/30 bg-white p-3 text-gold">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-navy">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{pillar.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}