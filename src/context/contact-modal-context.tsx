'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type ContactModalContextValue = {
  isOpen: boolean;
  openModal: (category?: string) => void;
  closeModal: () => void;
  presetCategory: string | null;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetCategory, setPresetCategory] = useState<string | null>(null);

  const value = useMemo<ContactModalContextValue>(
    () => ({
      isOpen,
      presetCategory,
      openModal: (category) => {
        setPresetCategory(category ?? null);
        setIsOpen(true);
      },
      closeModal: () => {
        setIsOpen(false);
      }
    }),
    [isOpen, presetCategory]
  );

  return <ContactModalContext.Provider value={value}>{children}</ContactModalContext.Provider>;
}

export function useContactModal() {
  const context = useContext(ContactModalContext);
  if (!context) {
    throw new Error('useContactModal must be used within ContactModalProvider');
  }
  return context;
}