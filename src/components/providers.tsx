'use client';

import { ContactModalProvider } from '@/context/contact-modal-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return <ContactModalProvider>{children}</ContactModalProvider>;
}