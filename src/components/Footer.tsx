import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.svg" alt={`${site.name} logo`} width={152} height={64} className="h-12 w-auto object-contain" />
            <div>
              <p className="text-sm font-semibold text-navy">{site.name}</p>
              <p className="text-xs text-muted">{site.tagline}</p>
            </div>
          </Link>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">About & Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>{site.address}</p>
            <p>
              <a href={`mailto:${site.email}`} className="text-blue">
                {site.email}
              </a>
            </p>
            <p>GSTIN: {site.gstin}</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Enquiries</h3>
          <p className="mt-4 text-sm leading-6 text-muted">
            {site.contact1.name} · {site.contact1.phone}
          </p>
          <p className="text-sm leading-6 text-muted">
            {site.contact2.name} · {site.contact2.phone}
          </p>
          <p className="mt-4 text-sm text-muted">© 2025 Digi Paper. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}