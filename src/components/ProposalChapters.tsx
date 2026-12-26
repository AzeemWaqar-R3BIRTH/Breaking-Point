import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  ACCOUNTABILITY_PILLARS,
  AGENCY_INFO,
  ASPIRATIONAL_MILESTONES,
  CHAPTER_01_COPY,
  CHAPTER_02_AUDIT,
  CHAPTER_03_COMPETITORS,
  CHAPTER_05_PILLARS,
  CHAPTER_06_PILLARS,
  CLIENT_PROFILE,
  EDITORIAL_IMAGES,
  FOUR_PILLAR_PHILOSOPHY,
  KPI_LIST,
  PERFORMANCE_DISCLAIMER,
  ROADMAP_PHASES,
  STRATEGY_PILLARS,
} from '../data/proposalData';
import { GrowthSystem2D } from './GrowthSystem2D';

interface ProposalChaptersProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const EditorialPhotoFrame: React.FC<{
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}> = ({ src, alt, caption, aspectClass = 'aspect-[16/10]' }) => {
  const [errored, setErrored] = useState(false);

  return (
    <figure className="overflow-hidden rounded-sm border-2 border-[#09090B] bg-[#09090B] shadow-[5px_5px_0_#DC2626]">
      {!errored ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className={`w-full ${aspectClass} object-cover`}
        />
      ) : (
        <div
          className={`flex w-full ${aspectClass} items-center justify-center bg-gradient-to-br from-[#09090B] via-[#1c080a] to-[#DC2626]/40 p-6 text-center text-sm font-medium text-white`}
        >
          {alt}
        </div>
      )}
      <figcaption className="border-t-2 border-[#DC2626] bg-[#09090B] px-4 py-2.5 text-xs font-medium text-white/90">
        {caption}
      </figcaption>
    </figure>
  );
};

export const ProposalChapters: React.FC<ProposalChaptersProps> = ({
  soundEnabled,
  onToggleSound,
}) => {
  const maxMidpoint = ASPIRATIONAL_MILESTONES[ASPIRATIONAL_MILESTONES.length - 1].midpoint;

  return (
    <main>
      {/* ==================== CHAPTER 01 · STARK WHITE #FFFFFF ==================== */}
      <section
        id="chapter-01"
        data-cursor-theme="light"
        className="editorial-border-b bg-white px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              {CHAPTER_01_COPY.eyebrow}
            </p>
          </div>

          <div className="mt-4 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h1 className="font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-[#09090B] sm:text-5xl lg:text-[54px]">
                  {CHAPTER_01_COPY.headline}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#09090B]/80 sm:mt-5 sm:text-base">
                  {CHAPTER_01_COPY.subheadline}
                </p>
              </div>

              {/* Verified Client Card with energetic micro-tilt */}
              <div className="mt-8 rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-5 shadow-[5px_5px_0_#09090B] transition-transform duration-200 md:-rotate-[0.45deg] md:hover:rotate-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                    Verified Client Brief · Karachi Exclusively
                  </p>
                  <span className="font-mono-tabular text-xs font-bold text-[#09090B]">
                    {CLIENT_PROFILE.auditFollowers} Followers · {CLIENT_PROFILE.auditPosts} Posts
                  </span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#09090B]">
                  {CLIENT_PROFILE.brandName} · {CLIENT_PROFILE.tagline}
                </h2>
                <p className="mt-1 text-sm text-[#09090B]/80">{CLIENT_PROFILE.branchAddress}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-bold text-[#09090B]">
                  <a
                    href={CLIENT_PROFILE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-[#DC2626] hover:underline underline-offset-4"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
                    <span>DHA Phase 8 Map Location</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={CLIENT_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-[#DC2626] hover:underline underline-offset-4"
                  >
                    <span>Client {CLIENT_PROFILE.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={AGENCY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-[#DC2626] hover:text-[#09090B] hover:underline underline-offset-4"
                  >
                    <span>Agency {AGENCY_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <span className="inline-flex min-h-[32px] items-center gap-1.5 font-mono-tabular text-[#991B1B]">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Reservation: {CLIENT_PROFILE.reservationPhone}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <EditorialPhotoFrame
                src={EDITORIAL_IMAGES.rageRoomStage}
                alt="Breaking Point Karachi industrial rage room bay with protective visor and sledgehammer"
                caption="Industrial experience stage · Controlled destruction built for social sharing"
                aspectClass="aspect-[16/10] lg:h-[340px]"
              />
              <div className="rounded-sm border-2 border-[#09090B] bg-[#09090B] p-4 text-xs text-white shadow-[4px_4px_0_#DC2626] transition-transform duration-200 md:rotate-[0.45deg] md:hover:rotate-0" data-cursor-theme="dark">
                <p className="font-bold uppercase tracking-[0.14em] text-[#EF4444]">
                  Karachi Growth Partnership Mandate
                </p>
                <p className="mt-1.5 leading-relaxed text-white/90">
                  10 to 12 studio reels monthly across 6 platforms · Maps, Guest Proof & Personal Branding · Selective Karachi paid funnel activation.
                </p>
              </div>
            </div>
          </div>

          {/* Central Four-Pillar Philosophy Strip */}
          <div
            data-cursor-theme="dark"
            className="mt-10 overflow-hidden rounded-sm border-2 border-[#09090B] bg-[#09090B] text-white shadow-[6px_6px_0_#DC2626]"
          >
            <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
            <div className="p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF4444]">
                Rex Media Central Organising Philosophy
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {FOUR_PILLAR_PHILOSOPHY.map((p) => (
                  <div key={p.number} className="border-t border-white/20 pt-4">
                    <span className="font-mono-tabular text-xs font-bold text-[#EF4444]">
                      Pillar {p.number}
                    </span>
                    <p className="mt-1.5 font-display text-xl font-bold uppercase leading-snug text-white">
                      {p.statement}
                    </p>
                    <p className="mt-1.5 text-xs text-white/75">{p.pillar}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Waiting Costs vs 4 Immediate Gains */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                What Waiting Costs You Every Day
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {CHAPTER_01_COPY.waitingCosts.map((card) => (
                  <article key={card.number} className="leak-surface rounded-sm p-5">
                    <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                      {card.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold uppercase leading-tight text-[#09090B]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#09090B]/85">{card.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#09090B]">
                Immediate Business Gains
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {CHAPTER_01_COPY.immediateGains.map((card) => (
                  <article
                    key={card.number}
                    className="rounded-sm border-[1.5px] border-[#09090B] bg-[#F4F4F6] p-5 shadow-[4px_4px_0_#09090B]"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                      {card.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold uppercase leading-tight text-[#09090B]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#09090B]/85">{card.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 02 · ASH CONCRETE #F4F4F6 ==================== */}
      <section
        id="chapter-02"
        data-cursor-theme="light"
        className="editorial-border-b bg-[#F4F4F6] px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              {CHAPTER_02_AUDIT.eyebrow}
            </p>
          </div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
            {CHAPTER_02_AUDIT.headline}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#09090B]/80">
            {CHAPTER_02_AUDIT.intro}
          </p>

          {/* 2-Column Comparison */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[5px_5px_0_#09090B] md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#09090B]">
                Assets Already Paid For · Strengths to Protect
              </p>
              <div className="mt-5 divide-y divide-[#09090B]/15">
                {CHAPTER_02_AUDIT.strengths.map((item, i) => (
                  <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-xl font-bold uppercase text-[#09090B]">
                      0{i + 1}. {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#09090B]/80">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="leak-surface rounded-sm p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                Specific Strategic Leaks Fixed
              </p>
              <div className="mt-5 divide-y divide-[#DC2626]/20">
                {CHAPTER_02_AUDIT.leaks.map((item, i) => (
                  <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-xl font-bold uppercase text-[#991B1B]">
                      0{i + 1}. {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#09090B]/85">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 14 Marketing Objectives */}
          <div className="mt-10 rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[5px_5px_0_#DC2626] md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
              14 Core Partnership Objectives · Karachi Focus Only
            </p>
            <div className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {CHAPTER_02_AUDIT.marketingObjectives.map((obj, idx) => (
                <div
                  key={obj}
                  className="flex items-start gap-3 border-b border-[#09090B]/15 pb-2.5 text-sm font-medium text-[#09090B]/90"
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626] pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 03 · STARK WHITE #FFFFFF ==================== */}
      <section
        id="chapter-03"
        data-cursor-theme="light"
        className="editorial-border-b bg-white px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Chapter 03 · The Competitive Landscape
            </p>
          </div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
            Five Karachi leisure categories competing for the same weekend and corporate budgets.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#09090B]/80">
            Every strategy in this proposal is calibrated exclusively for Karachi, Pakistan, positioning Breaking Point DHA Phase 8 against local adventure, quest, combat, karting, and VR venues.
          </p>

          <div className="mt-8 space-y-5">
            {CHAPTER_03_COMPETITORS.map((comp) => (
              <article
                key={comp.number}
                className="grid gap-5 rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-5 shadow-[4px_4px_0_#09090B] md:grid-cols-12 md:p-6"
              >
                <div className="md:col-span-4">
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                    Karachi Rival {comp.number}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#09090B]">
                    {comp.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#09090B]/75">
                    {comp.positioning}
                  </p>
                </div>

                <div className="md:col-span-4 border-t border-[#09090B]/15 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#991B1B]">
                    Why They Steal Clients
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#09090B]/85">
                    {comp.whyTheyStealClients}
                  </p>
                </div>

                <div className="md:col-span-4 border-t border-[#09090B]/15 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                    Breaking Point Karachi Counter Strategy
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#09090B]/95">
                    {comp.counterStrategy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 04 · VOID OBSIDIAN #09090B ==================== */}
      <section
        id="chapter-04"
        data-cursor-theme="dark"
        className="bg-[#09090B] px-4 py-14 text-white md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-12 bg-[#EF4444]" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF4444]">
              Chapter 04 · Core Growth Architecture
            </p>
          </div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-white md:text-5xl">
            Eight connected growth stations powered by the Four Pillar Strategy.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
            Explore the interactive Breaking Point Karachi 2D growth architecture below. Filter by objective cluster, adjust node spread, or click any station to inspect its monthly execution.
          </p>

          <div className="mt-8">
            <GrowthSystem2D soundEnabled={soundEnabled} onToggleSound={onToggleSound} />
          </div>

          {/* Four-Pillar Marketing Strategy Prominent Showcase */}
          <div className="mt-14 border-t border-white/20 pt-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF4444]">
              The Organising Principle · Four Pillar Marketing Strategy
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white md:text-4xl">
              Content, cultural relevance, differentiation, and conversion working as one system.
            </h3>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {STRATEGY_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="rounded-sm border-2 border-white/25 bg-[#141418] p-6 shadow-[5px_5px_0_#DC2626]"
                >
                  <div className="flex items-baseline justify-between gap-3 text-xs text-white/75">
                    <span className="shrink-0 whitespace-nowrap font-mono-tabular font-bold text-[#EF4444]">
                      Pillar {pillar.number}
                    </span>
                    <span className="text-right font-semibold uppercase tracking-wide">{pillar.purpose}</span>
                  </div>
                  <h4 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                    {pillar.summary}
                  </p>

                  <ul className="mt-4 grid gap-x-4 gap-y-1.5 sm:grid-cols-2 text-xs text-white/85">
                    {pillar.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#EF4444] font-bold" aria-hidden="true">·</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {pillar.disclaimer && (
                    <p className="mt-4 rounded-sm border border-[#EF4444]/60 bg-[#26090b] p-3 text-xs leading-relaxed text-[#FECACA]">
                      {pillar.disclaimer}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 05 · STARK WHITE #FFFFFF ==================== */}
      <section
        id="chapter-05"
        data-cursor-theme="light"
        className="editorial-border-b bg-white px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                  Chapter 05 · Local Maps, Reviews & Strategy
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
                Turn local venue discovery and founder credibility into booked Karachi sessions.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#09090B]/80">
                Short form reels spark demand, while a sharp Google Business Profile, guest reviews, structured WhatsApp booking flows, and executive positioning convert interest into paid group reservations.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialPhotoFrame
                src={EDITORIAL_IMAGES.kineticShatter}
                alt="Frozen ceramic and dark glass shatter fragments under stark directional light"
                caption="High contrast brand discipline applied across Maps, Community Proof, and Executive Strategy"
                aspectClass="aspect-[4/3] max-h-[240px]"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CHAPTER_05_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col justify-between rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-6 shadow-[4px_4px_0_#09090B]"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                    Conversion Pillar {pillar.number}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#09090B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#09090B]/80">
                    {pillar.summary}
                  </p>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#991B1B]">
                    Karachi Priorities & Focus Areas
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-[#09090B]/85">
                    {pillar.searchIntents.map((intent) => (
                      <li key={intent} className="flex items-start gap-2">
                        <span className="font-bold text-[#DC2626]" aria-hidden="true">·</span>
                        <span>{intent}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#09090B]">
                    Included Execution
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#09090B]/85">
                    {pillar.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="font-bold text-[#09090B]" aria-hidden="true">·</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 border-t border-[#09090B]/15 pt-3 text-[11px] font-semibold leading-relaxed text-[#991B1B]">
                  {pillar.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 06 · ASH CONCRETE #F4F4F6 ==================== */}
      <section
        id="chapter-06"
        data-cursor-theme="light"
        className="editorial-border-b bg-[#F4F4F6] px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Chapter 06 · Local Buzz, Campaigns & Repeat Loyalty
            </p>
          </div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
            Replace margin eroding discounting with studio production, Karachi creators, and consent led UGC.
          </h2>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditorialPhotoFrame
                src={EDITORIAL_IMAGES.cinemaProduction}
                alt="Commercial video production crew filming slow motion action sequence"
                caption="Monthly production crew delivering 10 to 12 original reels across 6 platforms"
                aspectClass="aspect-[4/3] lg:h-full"
              />
            </div>

            <div className="lg:col-span-7 grid gap-6">
              {/* Production Commitment */}
              <article className="rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[4px_4px_0_#09090B]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                  Pillar 01 · Contractual Studio Output & Distribution
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#09090B]">
                  {CHAPTER_06_PILLARS.productionCommitment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#09090B]/80">
                  {CHAPTER_06_PILLARS.productionCommitment.description}
                </p>
                <p className="mt-3 text-xs font-bold text-[#09090B]">
                  Channels: {CHAPTER_06_PILLARS.productionCommitment.platforms.join(' · ')}
                </p>
              </article>

              <div className="grid gap-6 sm:grid-cols-2">
                <article className="rounded-sm border-2 border-[#09090B] bg-white p-5 shadow-[4px_4px_0_#09090B]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                    Pillar 02 · Karachi Creators
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold uppercase text-[#09090B]">
                    {CHAPTER_06_PILLARS.influencerEcosystem.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#09090B]/80">
                    {CHAPTER_06_PILLARS.influencerEcosystem.description}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs font-medium text-[#09090B]">
                    {CHAPTER_06_PILLARS.influencerEcosystem.campaigns.map((c) => (
                      <li key={c}>· {c}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[11px] font-semibold text-[#991B1B]">
                    {CHAPTER_06_PILLARS.influencerEcosystem.note}
                  </p>
                </article>

                <article className="rounded-sm border-2 border-[#09090B] bg-white p-5 shadow-[4px_4px_0_#09090B]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                    Pillar 03 · Customer Proof
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold uppercase text-[#09090B]">
                    {CHAPTER_06_PILLARS.ugcCampaign.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#09090B]/80">
                    {CHAPTER_06_PILLARS.ugcCampaign.description}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs font-medium text-[#09090B]">
                    {CHAPTER_06_PILLARS.ugcCampaign.activities.map((a) => (
                      <li key={a}>· {a}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>

          {/* 4-Stage Performance Funnel */}
          <div className="mt-10 rounded-sm border-2 border-[#09090B] bg-white p-6 shadow-[5px_5px_0_#DC2626] md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Four Stage Karachi Performance Funnel
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CHAPTER_06_PILLARS.performanceFunnel.map((st) => (
                <div key={st.stage} className="rounded-sm border-[1.5px] border-[#09090B] bg-[#F4F4F6] p-4">
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                    Stage {st.stage}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#09090B]">
                    {st.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#991B1B]">{st.metricFocus}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#09090B]/80">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 07 · STARK WHITE #FFFFFF ==================== */}
      <section
        id="chapter-07"
        data-cursor-theme="light"
        className="editorial-border-b bg-white px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <span className="hazard-stripe h-2 w-12 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Chapter 07 · Growth Roadmap & Commercial Accountability
            </p>
          </div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.06] text-[#09090B] md:text-5xl">
            Four disciplined growth phases, grounded in realistic performance benchmarks.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#09090B]/80">
            Organic content production, social media management, Maps reputation care, and consultancy run continuously each active month. Paid advertising activates selectively upon client approval once organic creative winners are validated.
          </p>

          {/* Visual 4-Phase Roadmap Timeline */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_PHASES.map((ph) => (
              <article
                key={ph.phase}
                className="flex flex-col justify-between rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-5 shadow-[4px_4px_0_#09090B]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tabular font-bold text-[#DC2626]">{ph.phase}</span>
                    <span className="font-mono-tabular font-bold text-[#09090B]">{ph.months}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#09090B]">
                    {ph.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#09090B]/80">{ph.objective}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#09090B]/15 pt-3 text-xs text-[#09090B]/85">
                    {ph.focusItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-bold text-[#DC2626]" aria-hidden="true">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Aspirational 6-Month Growth Trajectory + KPIs */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-6 shadow-[4px_4px_0_#09090B]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                  Aspirational 6 Month Instagram Benchmark Trajectory
                </p>
                <span className="text-[11px] font-bold text-[#991B1B]">
                  Illustrative Planning Targets Only
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#09090B]/80">
                Starting from {CLIENT_PROFILE.auditFollowers} followers at audit ({CLIENT_PROFILE.baselineFollowersRef} reference baseline) toward an aspirational 10,000 to 15,000 six month planning band.
              </p>

              {/* Clean Tabular Bar Trajectory */}
              <div className="mt-5 space-y-2.5">
                {ASPIRATIONAL_MILESTONES.map((m) => {
                  const pct = Math.max(4, Math.round((m.midpoint / maxMidpoint) * 100));
                  return (
                    <div key={m.month} className="grid grid-cols-12 items-center gap-3 text-xs">
                      <span className="col-span-3 font-mono-tabular font-bold text-[#09090B]">
                        {m.month}
                      </span>
                      <div className="col-span-5 h-3 overflow-hidden border border-[#09090B]/30 bg-white">
                        <div
                          className="h-full bg-[#DC2626]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="col-span-4 text-right font-mono-tabular font-semibold text-[#991B1B]">
                        {m.targetRange}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-6 shadow-[4px_4px_0_#09090B]">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                Broader Commercial KPI Measurement
              </p>
              <ul className="mt-4 grid gap-x-4 gap-y-2 sm:grid-cols-2 text-xs font-medium text-[#09090B]/90">
                {KPI_LIST.map((kpi) => (
                  <li key={kpi} className="flex items-start gap-2">
                    <span className="font-bold text-[#DC2626]" aria-hidden="true">·</span>
                    <span>{kpi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3 Accountability Pillars */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ACCOUNTABILITY_PILLARS.map((acc) => (
              <article
                key={acc.number}
                className="rounded-sm border-2 border-[#09090B] bg-[#F4F4F6] p-5 shadow-[4px_4px_0_#09090B]"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                  Accountability Pillar {acc.number}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#09090B]">
                  {acc.title}
                </h3>
                <p className="mt-1 text-xs font-bold text-[#991B1B]">{acc.metrics}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#09090B]/80">{acc.detail}</p>
              </article>
            ))}
          </div>

          {/* Prominent Performance & Expectation Disclaimer */}
          <div className="leak-surface mt-8 rounded-sm p-6 md:p-7 transition-transform duration-200 md:-rotate-[0.35deg] md:hover:rotate-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Performance & Expectation Disclaimer
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#09090B]">
              {PERFORMANCE_DISCLAIMER.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#09090B]/85">
              {PERFORMANCE_DISCLAIMER.body}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
