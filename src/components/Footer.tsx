import React from 'react';
import { RotateCcw } from 'lucide-react';
import { AGENCY_INFO, CLIENT_PROFILE } from '../data/proposalData';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer
      data-cursor-theme="dark"
      className="bg-[#09090B] text-white"
    >
      <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <img
            src="./assets/brand/rex-media-logo-light.png"
            alt="Rex Media"
            className="h-8 w-auto object-contain"
          />
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#EF4444] uppercase">
              {AGENCY_INFO.name} · {AGENCY_INFO.tagline}
            </p>
            <p className="mt-1 text-xs text-white/75">
              Prepared exclusively for {CLIENT_PROFILE.brandName} ({CLIENT_PROFILE.instagramHandle}) · DHA Phase 8, Karachi
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-white/90 sm:gap-4">
          <a href={`mailto:${AGENCY_INFO.email}`} className="hover:text-[#EF4444] hover:underline">
            {AGENCY_INFO.email}
          </a>
          <span aria-hidden="true">·</span>
          <a href={AGENCY_INFO.telHref} className="font-mono-tabular hover:text-[#EF4444] hover:underline">
            {AGENCY_INFO.phone}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={AGENCY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#EF4444] hover:underline"
          >
            {AGENCY_INFO.websiteLabel}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={AGENCY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#EF4444] hover:underline"
          >
            {AGENCY_INFO.instagramHandle}
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border-[1.5px] border-[#EF4444] bg-[#141418] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#DC2626] touch-manipulation"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Intro Smash</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
