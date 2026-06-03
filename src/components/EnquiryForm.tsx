'use client';

import { useState } from 'react';
import { submitEnquiry } from '@/lib/enquiry';

type Props = {
  title: string;
};

export function EnquiryForm({ title }: Props) {
  const [state, setState] = useState({ name: '', phone: '', message: '' });
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');

  return (
    <form
      className="rounded-[32px] border border-border bg-white p-8 shadow-soft"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitState('sending');
        setMessage('');

        try {
          await submitEnquiry(state);
          setSubmitState('sent');
          setState({ name: '', phone: '', message: '' });
        } catch (submitError) {
          setSubmitState('error');
          setMessage(submitError instanceof Error ? submitError.message : 'Unable to send the enquiry.');
        }
      }}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Get In Touch</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">{title}</h2>

      <div className="mt-6 grid gap-4">
        <label className="space-y-2 text-sm font-medium text-navy">
          <span>Name</span>
          <input required value={state.name} onChange={(event) => setState((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition focus:border-blue" placeholder="Your name" />
        </label>
        <label className="space-y-2 text-sm font-medium text-navy">
          <span>Phone</span>
          <input required value={state.phone} onChange={(event) => setState((current) => ({ ...current, phone: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition focus:border-blue" placeholder="Mobile number" />
        </label>
        <label className="space-y-2 text-sm font-medium text-navy">
          <span>Message</span>
          <textarea required rows={5} value={state.message} onChange={(event) => setState((current) => ({ ...current, message: event.target.value }))} className="w-full rounded-2xl border border-border bg-paper px-4 py-3 outline-none transition focus:border-blue" placeholder="Tell us what paper you need" />
        </label>
      </div>

      {message ? <p className={`mt-4 text-sm ${submitState === 'error' ? 'text-red-600' : 'text-green-700'}`}>{message}</p> : null}

      <button type="submit" disabled={submitState === 'sending'} className="mt-6 rounded-full bg-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
        {submitState === 'sending' ? 'Sending...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}