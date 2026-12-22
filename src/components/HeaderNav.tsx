import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CHAPTER_NAV, CLIENT_PROFILE } from '../data/proposalData';
import { downloadProposalPdfSync } from '../utils/pdfGenerator';

interface HeaderNavProps {
  onOpenBookingModal: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ onOpenBookingModal }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (chapterId: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      data-cursor-theme="light"
      className="sticky top-0 z-40 border-b-2 border-[#09090B] bg-white/95 backdrop-blur-sm"
    >
      <div className="hazard-stripe h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-4 py-2.5 md:gap-4 md:px-8">
        {/* Zone 1: Rex Media Dark Logo + Hairline + Client Brand Name */}
        <a
          href="#chapter-01"
          className="flex min-w-0 items-center gap-2 sm:gap-3 focus-visible:outline-2 focus-visible:outline-[#DC2626]"
        >
          <img
            src="./assets/brand/rex-media-logo-dark.png"
            alt="Rex Media"
            className="h-5 w-auto shrink-0 object-contain sm:h-6 md:h-7"
          />
          <span className="h-4 w-px shrink-0 bg-[#09090B]/30 sm:h-5" aria-hidden="true" />
          <span className="truncate font-display text-sm font-bold uppercase tracking-wide text-[#09090B] sm:text-base md:text-lg">
            {CLIENT_PROFILE.brandName}
          </span>
        </a>

        {/* Zone 2: Single-line Chapter Nav Links (desktop) */}
        <nav aria-label="Proposal chapters" className="hidden xl:flex items-center gap-5">
          {CHAPTER_NAV.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="text-xs font-semibold text-[#09090B]/80 transition-colors hover:text-[#DC2626] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span className="font-mono-tabular text-[11px] font-bold text-[#DC2626] mr-1">
                {ch.number}
              </span>
              <span>{ch.shortLabel}</span>
            </a>
          ))}
        </nav>

        {/* Zone 3: PDF Download + Primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={downloadProposalPdfSync}
            aria-label="Download Full Proposal PDF"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border-[1.5px] border-[#09090B] bg-[#F4F4F6] px-2.5 py-1.5 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white whitespace-nowrap shrink-0 sm:px-3"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="inline-flex min-h-[38px] items-center rounded-sm border-[1.5px] border-[#09090B] bg-[#DC2626] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-[2px_2px_0_#09090B] transition-all hover:bg-[#b91c1c] active:translate-x-[1px] active:translate-y-[1px] whitespace-nowrap shrink-0 sm:px-3.5"
          >
            <span className="hidden sm:inline">Order Your Growth</span>
            <span className="sm:hidden">Order</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close chapter navigation' : 'Open chapter navigation'}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-sm border-[1.5px] border-[#09090B] bg-white text-[#09090B] hover:bg-[#F4F4F6] xl:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Chapter Drawer */}
      {drawerOpen && (
        <nav
          data-testid="mobile-chapter-drawer"
          aria-label="Mobile chapter navigation"
          className="grid gap-1.5 border-t border-[#09090B]/20 bg-white px-4 py-3 sm:grid-cols-2 xl:hidden md:px-8"
        >
          {CHAPTER_NAV.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleNavClick(ch.id)}
              className="flex min-h-[44px] items-center justify-between rounded-sm border border-[#09090B]/20 bg-[#F4F4F6] px-3.5 py-2 text-left text-xs font-semibold text-[#09090B] hover:border-[#DC2626] hover:text-[#DC2626]"
            >
              <span>{ch.fullTitle}</span>
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
