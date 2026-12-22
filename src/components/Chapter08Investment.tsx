import React from 'react';
import { Download, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  AGENCY_INFO,
  CHAPTER_08_DELIVERABLES,
  CLIENT_PROFILE,
  CLIENT_RESPONSIBILITIES,
  CLOSING_STATEMENT,
  COMMERCIAL_INVESTMENT,
  ENGAGEMENT_TERMS,
  EXCLUSIONS_LIST,
  FOUR_PILLAR_PHILOSOPHY,
  OPTIONAL_ADDONS,
} from '../data/proposalData';
import { downloadProposalPdfSync } from '../utils/pdfGenerator';

interface Chapter08InvestmentProps {
  onOpenBookingModal: () => void;
}

export const Chapter08Investment: React.FC<Chapter08InvestmentProps> = ({
  onOpenBookingModal,
}) => {
  return (
    <section
      id="chapter-08"
      data-cursor-theme="light"
      className="editorial-border-b bg-[#F4F4F6] px-4 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3">
          <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
            Chapter 08 · Investment, Monthly Deliverables & Order Your Growth
          </p>
        </div>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
          Transparent 12 Month Commercial Retainer for {CLIENT_PROFILE.brandName}.
        </h2>

        {/* Void Black #09090B Confirmed Retainer Banner */}
        <div
          data-testid="chapter-08-retainer-banner"
          data-cursor-theme="dark"
          className="mt-8 overflow-hidden rounded-sm border-2 border-[#09090B] bg-[#09090B] text-white shadow-[6px_6px_0_#DC2626]"
        >
          <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
          <div className="p-6 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF4444]">
              Confirmed Commercial Retainer
            </p>

            <div className="mt-5 grid gap-6 border-b border-white/20 pb-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-white/75">Monthly Professional Service Fee</p>
                <p className="mt-1 font-mono-tabular text-3xl font-bold text-[#EF4444]">
                  {COMMERCIAL_INVESTMENT.monthlyFeeFormatted}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/75">Contract Duration</p>
                <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                  {COMMERCIAL_INVESTMENT.contractDuration}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/75">Total Annual Professional Service Fee</p>
                <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                  {COMMERCIAL_INVESTMENT.annualFeeFormatted}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/75">Payment Terms</p>
                <p className="mt-1 text-base font-bold text-white">
                  {COMMERCIAL_INVESTMENT.paymentTerms}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/85">
              The monthly agency fee covers full content production (10 to 12 original reels plus supporting carousels and statics), cross platform distribution, social management, influencer coordination, performance marketing management, SEO, AIO, GEO, Google Business Profile management, website maintenance, business consultancy, founder personal branding consultancy, and monthly reporting. Paid ad spend is separate.
            </p>
          </div>
        </div>

        {/* Mandatory Single-Column Deliverables List (Items 01..08 stacked vertically) */}
        <div className="mt-10 rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[5px_5px_0_#09090B] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#09090B]/20 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                Included Monthly Deliverables
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#09090B] md:text-3xl">
                Core 12 Month Scope (Items 01 to 08)
              </h3>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-[#09090B]">
              Bundled in {COMMERCIAL_INVESTMENT.monthlyFeeFormatted} Monthly Fee
            </span>
          </div>

          <div data-testid="single-column-deliverables" className="mt-4 divide-y divide-[#09090B]/15">
            {CHAPTER_08_DELIVERABLES.map((item) => (
              <div key={item.number} className="py-5 first:pt-2 last:pb-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-xl font-bold uppercase text-[#09090B]">
                    <span className="font-mono-tabular mr-2.5 text-sm font-bold text-[#DC2626]">
                      {item.number}
                    </span>
                    {item.title}
                  </h4>
                  <span className="text-xs font-bold text-[#991B1B]">
                    {item.scopeSummary}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#09090B]/80">
                  {item.deliverableDetail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Separate Advertising Budget + Exclusions */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <article className="leak-surface rounded-sm p-6 md:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
              Separate Platform Media Spend
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#09090B]">
              Recommended Advertising Budget: {COMMERCIAL_INVESTMENT.adBudgetRangeFormatted}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#09090B]/80">
              {COMMERCIAL_INVESTMENT.adBudgetNote}. Funded directly by Breaking Point Karachi on ad platforms only when campaigns are active and approved.
            </p>

            <div className="mt-5 rounded-sm border-[1.5px] border-[#DC2626]/40 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#991B1B]">
                Illustrative {COMMERCIAL_INVESTMENT.adBudgetExampleTotal} Starter Month Allocation
              </p>
              <div className="mt-3 space-y-2">
                {COMMERCIAL_INVESTMENT.adBudgetSplit.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-[#09090B]/10 pb-1.5 text-xs last:border-b-0 last:pb-0"
                  >
                    <span className="text-[#09090B]/85">{row.label}</span>
                    <span className="font-mono-tabular font-bold text-[#09090B]">
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[5px_5px_0_#09090B] md:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
              Exclusions & Optional Custom Add Ons
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#09090B]">
              Excluded Third Party Expenses
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#09090B]/85">
              {EXCLUSIONS_LIST.map((ex) => (
                <li key={ex} className="flex items-start gap-2">
                  <span className="font-bold text-[#DC2626]" aria-hidden="true">·</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-5 border-t border-[#09090B]/15 pt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#991B1B]">
              Optional Custom Add Ons (Custom Quotation Required)
            </h4>
            <div className="mt-2.5 space-y-2.5">
              {OPTIONAL_ADDONS.map((addon) => (
                <div key={addon.number} className="text-xs">
                  <p className="font-bold text-[#09090B]">
                    {addon.number}. {addon.title} ·{' '}
                    <span className="text-[#DC2626]">{addon.pricingNote}</span>
                  </p>
                  <p className="text-[#09090B]/75">{addon.summary}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Client Responsibilities & Terms of Engagement */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <article className="lg:col-span-5 rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[4px_4px_0_#09090B]">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
              Client Responsibilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#09090B]/85">
              {CLIENT_RESPONSIBILITIES.map((resp, idx) => (
                <li key={resp} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626] pt-1">
                    0{idx + 1}
                  </span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="lg:col-span-7 rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[4px_4px_0_#09090B]">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
              Terms of Engagement
            </p>
            <ol className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-xs leading-relaxed text-[#09090B]/85">
              {ENGAGEMENT_TERMS.map((term, idx) => (
                <li key={term} className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-[#09090B]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>

        {/* Closing Statement + Order Your Growth Booking Summary */}
        <div
          data-cursor-theme="dark"
          className="mt-10 overflow-hidden rounded-sm border-2 border-[#09090B] bg-[#09090B] text-white shadow-[6px_6px_0_#DC2626]"
        >
          <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
          <div className="grid gap-8 p-7 md:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF4444]">
                Order Your Growth · Closing Partnership Brief
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-white md:text-4xl">
                {CLOSING_STATEMENT.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {CLOSING_STATEMENT.body}
              </p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2 text-xs text-white/90">
                {FOUR_PILLAR_PHILOSOPHY.map((p) => (
                  <p key={p.number} className="flex items-center gap-2">
                    <span className="font-bold text-[#EF4444]" aria-hidden="true">·</span>
                    <span>{p.statement}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-sm border-2 border-white/25 bg-[#141418] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF4444]">
                Order Your Growth Booking Summary
              </p>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Client</dt>
                  <dd className="text-right font-bold text-white">
                    {CLIENT_PROFILE.brandName} ({CLIENT_PROFILE.instagramHandle})
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Agency Instagram</dt>
                  <dd className="text-right font-mono-tabular text-white">
                    {AGENCY_INFO.instagramHandle}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Monthly Service Fee</dt>
                  <dd className="text-right font-mono-tabular font-bold text-[#EF4444]">
                    {COMMERCIAL_INVESTMENT.monthlyFeeFormatted}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Annual Commitment</dt>
                  <dd className="text-right font-mono-tabular font-bold text-white">
                    {COMMERCIAL_INVESTMENT.annualFeeFormatted}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Agency Contact</dt>
                  <dd className="text-right font-mono-tabular text-white">{AGENCY_INFO.phone}</dd>
                </div>
              </dl>

              <div className="mt-5 grid gap-2.5">
                <button
                  type="button"
                  onClick={onOpenBookingModal}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border-2 border-white bg-[#DC2626] px-4 py-2.5 font-display text-base font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_#ffffff] transition-colors hover:bg-[#ef4444]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Open Email & Kickoff Brief</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`${AGENCY_INFO.whatsappHref}?text=${encodeURIComponent(
                      `Hello Rex Media, we would like to proceed with the Breaking Point Karachi 12 Month Growth Proposal (${COMMERCIAL_INVESTMENT.monthlyFeeFormatted} monthly).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-white/25 bg-[#09090B] px-3 py-2 text-xs font-bold text-white hover:border-[#EF4444] hover:text-[#EF4444]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={AGENCY_INFO.telHref}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-white/25 bg-[#09090B] px-3 py-2 text-xs font-bold text-white hover:border-[#EF4444] hover:text-[#EF4444]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Direct</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={downloadProposalPdfSync}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border border-white/25 bg-transparent px-4 py-2 text-xs font-semibold text-white/85 hover:border-white hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Full Proposal PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
