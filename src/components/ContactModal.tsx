'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useContactModal } from '@/context/contact-modal-context';
import { categoryOrder } from '@/lib/catalog';
import { submitEnquiry } from '@/lib/enquiry';
import { site } from '@/lib/site';

type FormState = {
  name: string;
  phone: string;
  category: string;
  message: string;
};

export function ContactModal() {
  const { isOpen, closeModal, presetCategory } = useContactModal();
  const [state, setState] = useState<FormState>({ name: '', phone: '', category: '', message: '' });
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setState((current) => ({ ...current, category: presetCategory ?? '' }));
  }, [presetCategory]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitState('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    }

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeModal, isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 px-4 py-6 backdrop-blur-sm"
        onClick={closeModal}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg rounded-[28px] border border-border bg-white p-6 shadow-lift"
          onClick={(event) => event.stopPropagation()}
        >
          <button type="button" onClick={closeModal} className="absolute right-4 top-4 rounded-full p-2 text-muted transition hover:bg-paper hover:text-navy" aria-label="Close contact modal">
            <X size={18} />
          </button>

          <div className="mb-6 flex flex-col items-center text-center">
            <Image src="/logo.svg" alt={`${site.name} logo`} width={220} height={92} className="h-16 w-auto object-contain" />
            <h2 className="mt-4 text-2xl font-semibold text-navy">Request a Quote</h2>
            <p className="mt-1 text-sm text-muted">Tell us what you need and we’ll get back with bulk order details.</p>
          </div>

          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setSubmitState('sending');
              setErrorMessage('');

              try {
                await submitEnquiry(state);
                setSubmitState('sent');
                setState({ name: '', phone: '', category: '', message: '' });
                setTimeout(() => {
                  closeModal();
                }, 700);
              } catch (submitError) {
                setSubmitState('error');
                setErrorMessage(submitError instanceof Error ? submitError.message : 'Unable to submit enquiry.');
              }
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-navy">
                <span>Name</span>
                <input required value={state.name} onChange={(event) => setState((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition placeholder:text-muted focus:border-blue" placeholder="Your name" />
              </label>
              <label className="space-y-2 text-sm font-medium text-navy">
                <span>Phone Number</span>
                <input required value={state.phone} onChange={(event) => setState((current) => ({ ...current, phone: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition placeholder:text-muted focus:border-blue" placeholder="Mobile number" />
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium text-navy">
              <span>Item of Interest</span>
              <select value={state.category} onChange={(event) => setState((current) => ({ ...current, category: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition focus:border-blue">
                <option value="">Select a category</option>
                {categoryOrder.filter((category) => category !== 'All').map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2 text-sm font-medium text-navy">
              <span>Message</span>
              <textarea required rows={4} value={state.message} onChange={(event) => setState((current) => ({ ...current, message: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition placeholder:text-muted focus:border-blue" placeholder="Tell us the quantity, size, or paper type you need" />
            </label>

            {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}
            {submitState === 'sent' ? <p className="text-sm text-green-700">Thanks. Your enquiry has been sent.</p> : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={submitState === 'sending'} className="inline-flex flex-1 items-center justify-center rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
                {submitState === 'sending' ? 'Sending...' : 'Send Enquiry'}
              </button>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center rounded-full border border-gold px-5 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-white">
                WhatsApp Us
              </a>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}