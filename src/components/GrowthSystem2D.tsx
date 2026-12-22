import React, { useMemo, useState } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ORBITAL_SERVICES, OrbitalServiceItem } from '../data/proposalData';
import {
  buildOrbitalStations2DLayout,
  filterStationIdsByPreset,
  ORBITAL_CONDUIT_LINKS,
  ORBITAL_FILTER_PRESETS,
  OrbitalFilterPreset,
  STAGE_2D_HEIGHT,
  STAGE_2D_WIDTH,
} from '../utils/orbitalGraph';
import { audioEngine } from '../utils/audioEngine';

interface GrowthSystem2DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const COMPACT_TITLES: Record<string, string> = {
  'content-production': 'Content Production',
  'cross-platform': '6 Platform Reach',
  'social-management': 'Social Management',
  'influencer-collabs': 'Karachi Creators',
  'ugc-reputation': 'UGC & Reviews',
  'performance-ads': 'Paid Performance',
  'local-seo-aio-geo': 'Maps, SEO & AIO',
  'website-consultancy': 'Web & Consultancy',
};

export const GrowthSystem2D: React.FC<GrowthSystem2DProps> = ({
  soundEnabled,
  onToggleSound,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(ORBITAL_SERVICES[0].id);
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);
  const [preset, setPreset] = useState<OrbitalFilterPreset>('all');
  const [spreadPct, setSpreadPct] = useState<number>(28);

  const visibleIds = useMemo(() => new Set(filterStationIdsByPreset(preset)), [preset]);

  const activeService: OrbitalServiceItem = useMemo(
    () => ORBITAL_SERVICES.find((s) => s.id === selectedServiceId) || ORBITAL_SERVICES[0],
    [selectedServiceId]
  );

  const activeHighlightId = hoveredServiceId || selectedServiceId;

  const layout = useMemo(
    () => buildOrbitalStations2DLayout(spreadPct / 100),
    [spreadPct]
  );

  const posMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    layout.forEach((item) => map.set(item.serviceId, { x: item.x, y: item.y }));
    return map;
  }, [layout]);

  const connectedTitles = useMemo(() => {
    const linkedIds = new Set<string>();
    ORBITAL_CONDUIT_LINKS.forEach((link) => {
      if (link.fromId === activeHighlightId) linkedIds.add(link.toId);
      if (link.toId === activeHighlightId) linkedIds.add(link.fromId);
    });
    return ORBITAL_SERVICES.filter((s) => linkedIds.has(s.id)).map((s) => s.number);
  }, [activeHighlightId]);

  const selectStation = (serviceId: string, playSound = true) => {
    setSelectedServiceId(serviceId);
    const idx = ORBITAL_SERVICES.findIndex((s) => s.id === serviceId);
    if (playSound && soundEnabled && idx >= 0) {
      audioEngine.unlockFromGesture();
      audioEngine.playStationChime(idx);
    }
  };

  const resetDiagramView = () => {
    setPreset('all');
    setSpreadPct(28);
    setSelectedServiceId(ORBITAL_SERVICES[0].id);
  };

  const centerX = STAGE_2D_WIDTH / 2;
  const centerY = STAGE_2D_HEIGHT / 2;
  const spreadFactor = spreadPct / 100;
  const orbitRx = 258 + spreadFactor * 68;
  const orbitRy = 152 + spreadFactor * 34;

  const activePresetMeta =
    ORBITAL_FILTER_PRESETS.find((item) => item.id === preset) || ORBITAL_FILTER_PRESETS[0];

  return (
    <div className="space-y-6">
      {/* Interactive 2D Architecture Stage Container */}
      <div
        data-cursor-theme="dark"
        data-testid="growth-stage-2d"
        className="overflow-hidden rounded-sm border-2 border-[#EF4444]/60 bg-[#09090B] shadow-[6px_6px_0_#DC2626]"
      >
        <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
        {/* Dedicated Top Control Bar (Zero Canvas Occlusion) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#141418] px-4 py-3 text-xs text-white md:px-6">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Service category presets"
          >
            {ORBITAL_FILTER_PRESETS.map((item) => {
              const active = preset === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPreset(item.id);
                    const matching = filterStationIdsByPreset(item.id);
                    if (matching.length > 0 && !matching.includes(selectedServiceId)) {
                      selectStation(matching[0], false);
                    }
                  }}
                  className={`min-h-[36px] rounded-sm border px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-white bg-[#DC2626] text-white'
                      : 'border-white/20 bg-[#09090B] text-white/85 hover:border-[#EF4444] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-white/80 whitespace-nowrap">
              <span>Layer Spread</span>
              <input
                type="range"
                min={0}
                max={100}
                value={spreadPct}
                onChange={(e) => setSpreadPct(Number(e.target.value))}
                aria-label="Layer spread distance"
                className="h-1.5 w-24 accent-[#EF4444]"
              />
            </label>

            <button
              type="button"
              onClick={resetDiagramView}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-white/20 bg-[#09090B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#EF4444] hover:text-[#EF4444] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset View</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-white/20 bg-[#09090B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#EF4444] hover:text-[#EF4444] whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#EF4444]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </div>
        </div>

        {/* Interactive 2D Blueprint Canvas */}
        <div className="relative aspect-square w-full bg-[#09090B] sm:aspect-[16/10] lg:aspect-[900/520]">
          {/* Vector Grid, Orbit Rings & Conduit Connections */}
          <svg
            viewBox={`0 0 ${STAGE_2D_WIDTH} ${STAGE_2D_HEIGHT}`}
            className="h-full w-full select-none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="growth-blueprint-grid"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.06)"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="hub-radial-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(239, 68, 68, 0.30)" />
                <stop offset="55%" stopColor="rgba(153, 27, 27, 0.14)" />
                <stop offset="100%" stopColor="rgba(9, 9, 11, 0)" />
              </radialGradient>
            </defs>

            <rect width={STAGE_2D_WIDTH} height={STAGE_2D_HEIGHT} fill="url(#growth-blueprint-grid)" />
            <circle cx={centerX} cy={centerY} r={280} fill="url(#hub-radial-glow)" />

            {/* Crosshair axes */}
            <line
              x1={centerX}
              y1={24}
              x2={centerX}
              y2={STAGE_2D_HEIGHT - 24}
              stroke="rgba(255, 255, 255, 0.14)"
              strokeDasharray="4 6"
            />
            <line
              x1={40}
              y1={centerY}
              x2={STAGE_2D_WIDTH - 40}
              y2={centerY}
              stroke="rgba(255, 255, 255, 0.14)"
              strokeDasharray="4 6"
            />

            {/* Primary & Inner Orbital Guide Rings */}
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={orbitRx}
              ry={orbitRy}
              fill="none"
              stroke="rgba(239, 68, 68, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={orbitRx * 0.56}
              ry={orbitRy * 0.56}
              fill="none"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="1"
            />

            {/* Hub Radial Spokes to Visible Stations */}
            {layout.map((node) => {
              const isNodeActive = node.serviceId === activeHighlightId;
              const isVisible = visibleIds.has(node.serviceId);
              return (
                <line
                  key={`spoke-${node.serviceId}`}
                  x1={centerX}
                  y1={centerY}
                  x2={node.x}
                  y2={node.y}
                  stroke={isNodeActive ? '#EF4444' : '#ffffff'}
                  strokeWidth={isNodeActive ? 2 : 1}
                  strokeOpacity={isNodeActive ? 0.85 : isVisible ? 0.24 : 0.08}
                  strokeDasharray={isNodeActive ? undefined : '3 5'}
                />
              );
            })}

            {/* Inter-Station Bezier Conduit Links */}
            {ORBITAL_CONDUIT_LINKS.map((link) => {
              const pA = posMap.get(link.fromId);
              const pB = posMap.get(link.toId);
              if (!pA || !pB) return null;

              const midX = (pA.x + pB.x) / 2;
              const midY = (pA.y + pB.y) / 2;
              const ctrlX = midX * 0.84 + centerX * 0.16;
              const ctrlY = midY * 0.84 + centerY * 0.16;

              const touchesHighlight =
                link.fromId === activeHighlightId || link.toId === activeHighlightId;
              const bothInPreset = visibleIds.has(link.fromId) && visibleIds.has(link.toId);

              return (
                <path
                  key={`conduit-${link.fromId}-${link.toId}`}
                  d={`M ${pA.x} ${pA.y} Q ${ctrlX} ${ctrlY} ${pB.x} ${pB.y}`}
                  fill="none"
                  stroke={touchesHighlight ? '#EF4444' : '#ffffff'}
                  strokeWidth={touchesHighlight ? 2.5 : 1.25}
                  strokeOpacity={touchesHighlight ? 0.95 : bothInPreset ? 0.26 : 0.08}
                />
              );
            })}
          </svg>

          {/* Center Core Hub Button */}
          <button
            type="button"
            onClick={resetDiagramView}
            style={{ left: '50%', top: '50%' }}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-[#EF4444] bg-[#141418] px-3.5 py-2.5 text-center shadow-[4px_4px_0_#DC2626] transition-transform duration-150 hover:scale-[1.03] hover:border-white focus-visible:outline-2 focus-visible:outline-[#EF4444] touch-manipulation sm:px-5 sm:py-3.5 md:px-6 md:py-4"
          >
            <span className="block font-mono-tabular text-[9px] font-bold uppercase tracking-[0.14em] text-[#EF4444] sm:text-[10px]">
              4 Pillar Core
            </span>
            <span className="mt-0.5 block font-display text-sm font-bold uppercase tracking-wide text-white md:text-base">
              Breaking Point
            </span>
            <span className="mt-0.5 block font-mono-tabular text-[10px] text-white/75">
              {visibleIds.size} of 8 Active
            </span>
          </button>

          {/* 8 Interactive 2D Station Nodes (Compact touch nodes on mobile/tablet, full cards on desktop) */}
          {layout.map((node) => {
            const svc = ORBITAL_SERVICES[node.index];
            const isSelected = svc.id === selectedServiceId;
            const isVisible = visibleIds.has(svc.id);

            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => selectStation(svc.id, true)}
                onMouseEnter={() => setHoveredServiceId(svc.id)}
                onMouseLeave={() => setHoveredServiceId(null)}
                aria-pressed={isSelected}
                aria-label={`${svc.number} ${svc.title}`}
                style={{
                  left: `${node.leftPct}%`,
                  top: `${node.topPct}%`,
                }}
                className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border-[1.5px] text-center lg:text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#EF4444] touch-manipulation ${
                  isSelected
                    ? 'border-white bg-[#DC2626] text-white scale-[1.06] z-20 shadow-[3px_3px_0_#ffffff]'
                    : isVisible
                      ? 'border-white/30 bg-[#141418]/95 text-white hover:border-[#EF4444]'
                      : 'border-white/12 bg-[#09090B]/75 text-white/40 hover:text-white/85'
                } flex min-h-[44px] min-w-[44px] flex-col items-center justify-center px-2 py-1 lg:block lg:w-[154px] lg:px-3 lg:py-2`}
              >
                <span
                  className={`block font-mono-tabular text-xs font-bold lg:text-[11px] ${
                    isSelected ? 'text-white' : 'text-[#EF4444]'
                  }`}
                >
                  {svc.number}
                </span>
                <span className="hidden lg:block truncate text-xs font-semibold leading-snug">
                  {COMPACT_TITLES[svc.id] || svc.title}
                </span>
              </button>
            );
          })}

          {/* Bottom-Left Quiet Legend Strip inside 2D Blueprint */}
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/80">
            <span className="truncate">
              <span className="lg:hidden font-semibold text-white">
                {activeService.number} · {COMPACT_TITLES[activeService.id] || activeService.title}
              </span>
              <span className="hidden lg:inline">
                Viewing: <strong className="text-white">{activePresetMeta.label}</strong>
              </span>
            </span>
            <span className="font-mono-tabular text-[#EF4444]">
              Links: {connectedTitles.join(', ')}
            </span>
          </div>
        </div>
      </div>

      {/* Node Selector Strip + Structured Service Inspector Panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF4444]">
            Select Growth Station
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {ORBITAL_SERVICES.map((svc) => {
              const isHighlighted = visibleIds.has(svc.id);
              const isSelected = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => selectStation(svc.id, true)}
                  className={`flex w-full items-center justify-between rounded-sm border-[1.5px] px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-white bg-[#DC2626] text-white shadow-[3px_3px_0_#ffffff]'
                      : isHighlighted
                        ? 'border-white/20 bg-[#141418] text-white/90 hover:border-[#EF4444]'
                        : 'border-white/10 bg-[#09090B] text-white/45 hover:text-white/80'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <span className={`font-mono-tabular text-xs font-bold ${isSelected ? 'text-white' : 'text-[#EF4444]'}`}>
                      {svc.number}
                    </span>
                    <span>{svc.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inspector Panel */}
        <div
          data-testid="service-inspector-panel"
          className="lg:col-span-7 flex flex-col justify-between rounded-sm border-2 border-white/25 bg-[#141418] p-6 shadow-[5px_5px_0_#DC2626] md:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/75">
              <span className="font-mono-tabular font-bold text-[#EF4444]">
                Station {activeService.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeService.classification}</span>
              <span aria-hidden="true">·</span>
              <span>{activeService.cadenceLabel}</span>
            </div>

            <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              {activeService.title}
            </h3>

            <dl className="mt-6 space-y-5 border-t border-white/15 pt-5">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF4444]">
                  Problem Solved
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/90">
                  {activeService.problemSolved}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF4444]">
                  Monthly Execution
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/90">
                  {activeService.execution}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF4444]">
                  Commercial Outcome
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/90">
                  {activeService.commercialOutcome}
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 border-t border-white/15 pt-4 text-xs font-medium text-white/70">
            All 8 stations operate cohesively within the single 12 Month Breaking Point Karachi partnership.
          </p>
        </div>
      </div>
    </div>
  );
};
