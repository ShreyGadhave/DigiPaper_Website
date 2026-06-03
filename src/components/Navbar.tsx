'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useContactModal } from '@/context/contact-modal-context';
import { site } from '@/lib/site';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About & Contact' }
];

export function Navbar() {
  const { openModal } = useContactModal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? 'border-border bg-white/95 shadow-[0_10px_35px_rgba(10,22,40,0.08)] backdrop-blur' : 'border-transparent bg-white/80 backdrop-blur'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt={`${site.name} logo`} width={152} height={64} className="h-12 w-auto object-contain" priority />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-wide text-navy">{site.name}</p>
            <p className="text-xs text-muted">{site.tagline}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-navy/80 transition hover:text-blue">
              {link.label}
            </Link>
          ))}
          <button type="button" onClick={() => openModal()} className="rounded-full border border-gold px-5 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-white">
            Contact Us
          </button>
        </nav>

        <button type="button" onClick={() => setMenuOpen((current) => !current)} className="inline-flex items-center justify-center rounded-full border border-border p-2 text-navy md:hidden" aria-label="Toggle navigation menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`overflow-hidden border-t border-border bg-white md:hidden ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-navy transition hover:bg-paper">
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openModal();
            }}
            className="rounded-full border border-gold px-5 py-3 text-sm font-semibold text-gold"
          >
            Contact Us
          </button>
        </div>
      </div>
    </header>
  );
}