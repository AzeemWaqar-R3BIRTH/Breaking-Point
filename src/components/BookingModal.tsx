import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { AGENCY_INFO, COMMERCIAL_INVESTMENT } from '../data/proposalData';
import {
  BOOKING_SCOPE_OPTIONS,
  buildBookingMessage,
  buildBookingSubject,
  buildEmailProviderLinks,
} from '../utils/bookingLinks';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [engagementScope, setEngagementScope] = useState<string>(BOOKING_SCOPE_OPTIONS[0]);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedState, setCopiedState] = useState<'none' | 'email' | 'message'>('none');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const briefParams = useMemo(
    () => ({ engagementScope, contactName, contactPhone, notes }),
    [engagementScope, contactName, contactPhone, notes]
  );

  const previewSubject = useMemo(() => buildBookingSubject(engagementScope), [engagementScope]);
  const previewBody = useMemo(() => buildBookingMessage(briefParams), [briefParams]);
  const links = useMemo(() => buildEmailProviderLinks(briefParams), [briefParams]);

  if (!open) return null;

  const copyWithFallback = (text: string, type: 'email' | 'message') => {
    const done = () => {
      setCopiedState(type);
      window.setTimeout(() => setCopiedState('none'), 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(done)
        .catch(() => {
          fallbackCopy(text);
          done();
        });
    } else {
      fallbackCopy(text);
      done();
    }
  };

  const fallbackCopy = (text: string) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy failure
    }
    document.body.removeChild(ta);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-testid="booking-modal"
      data-cursor-theme="light"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sm border-2 border-[#09090B] bg-white text-[#09090B] shadow-[8px_8px_0_#DC2626]">
        <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 border-b-2 border-[#09090B]/15 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                Direct Kickoff & Booking Brief
              </p>
              <h2 id="booking-modal-title" className="mt-1 font-display text-3xl font-extrabold uppercase text-[#09090B]">
                Order Your Growth
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border-[1.5px] border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Summary Strip */}
          <div className="mt-4 rounded-sm bg-[#09090B] p-4 text-white" data-cursor-theme="dark">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#EF4444]">
                {COMMERCIAL_INVESTMENT.monthlyFeeFormatted} Monthly · {COMMERCIAL_INVESTMENT.contractDuration}
              </span>
              <span className="font-medium text-white/80">
                Total Annual Fee: {COMMERCIAL_INVESTMENT.annualFeeFormatted}
              </span>
            </div>
          </div>

          {/* Scope & Optional Contact Fields */}
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="booking-scope" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                Select Engagement Focus
              </label>
              <select
                id="booking-scope"
                value={engagementScope}
                onChange={(e) => setEngagementScope(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border-[1.5px] border-[#09090B]/35 bg-[#F4F4F6] px-3.5 py-2.5 text-base font-medium text-[#09090B] focus:border-[#DC2626] focus:outline-none sm:text-sm"
              >
                {BOOKING_SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                  Representative Name (Optional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Founder or Manager Name"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border-[1.5px] border-[#09090B]/35 bg-white px-3.5 py-2 text-base text-[#09090B] focus:border-[#DC2626] focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                  Callback Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="03XX XXXXXXX"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border-[1.5px] border-[#09090B]/35 bg-white px-3.5 py-2 text-base text-[#09090B] focus:border-[#DC2626] focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-notes" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                Preferred Kickoff Date or Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share target launch week or corporate package priorities"
                className="mt-1.5 w-full rounded-sm border-[1.5px] border-[#09090B]/35 bg-white px-3.5 py-2 text-base text-[#09090B] focus:border-[#DC2626] focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {/* Live Brief Preview */}
          <div className="mt-5 rounded-sm border-[1.5px] border-[#09090B]/25 bg-[#F4F4F6] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#DC2626]">
                Live Brief Preview
              </p>
              <span className="text-[11px] font-mono-tabular font-bold text-[#09090B]">{AGENCY_INFO.email}</span>
            </div>
            <p className="mt-2 text-xs font-bold text-[#09090B]">{previewSubject}</p>
            <pre
              data-testid="booking-brief-preview"
              className="mt-2 max-h-36 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#09090B]/85"
            >
              {previewBody}
            </pre>
          </div>

          {/* 1-Click Actions */}
          <div className="mt-5 space-y-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a
                href={links.gmail}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm bg-[#09090B] px-3 py-2 text-xs font-bold text-white hover:bg-[#1f1f24] touch-manipulation"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Gmail Web</span>
              </a>

              <a
                href={links.zoho}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-white px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6] touch-manipulation"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Zoho Mail</span>
              </a>

              <a
                href={links.outlook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-white px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6] touch-manipulation"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Outlook Web</span>
              </a>

              <a
                href={links.mailto}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-white px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6] touch-manipulation"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Mail App</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-[#DC2626] px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#09090B] hover:bg-[#b91c1c] touch-manipulation"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>

              <a
                href={AGENCY_INFO.telHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-white px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6] touch-manipulation"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Rex Media</span>
              </a>

              <button
                type="button"
                onClick={() => copyWithFallback(AGENCY_INFO.email, 'email')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-[#F4F4F6] px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#e5e5ea] touch-manipulation"
              >
                {copiedState === 'email' ? <Check className="h-3.5 w-3.5 text-[#DC2626]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedState === 'email' ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={() => copyWithFallback(`${previewSubject}\n\n${previewBody}`, 'message')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-[#F4F4F6] px-3 py-2 text-xs font-bold text-[#09090B] hover:bg-[#e5e5ea] touch-manipulation"
              >
                {copiedState === 'message' ? <Check className="h-3.5 w-3.5 text-[#DC2626]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedState === 'message' ? 'Brief Copied' : 'Copy Message'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
