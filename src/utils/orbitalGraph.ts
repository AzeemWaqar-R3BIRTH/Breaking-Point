export type OrbitalFilterPreset = 'all' | 'demand' | 'trust' | 'conversion';

export interface OrbitalStationLayout {
  serviceId: string;
  index: number;
  presetGroup: Exclude<OrbitalFilterPreset, 'all'>;
  angleRad: number;
  x: number;
  y: number;
  leftPct: number;
  topPct: number;
}

export interface OrbitalConduitLink {
  fromId: string;
  toId: string;
}

export const STAGE_2D_WIDTH = 900;
export const STAGE_2D_HEIGHT = 520;

export const ORBITAL_FILTER_PRESETS: Array<{ id: OrbitalFilterPreset; label: string }> = [
  { id: 'all', label: 'All 8 Services' },
  { id: 'demand', label: 'Demand & Content' },
  { id: 'trust', label: 'Trust & Search' },
  { id: 'conversion', label: 'Conversion & Tracking' },
];

const SERVICE_GROUP_MAP: Record<string, Exclude<OrbitalFilterPreset, 'all'>> = {
  'content-production': 'demand',
  'cross-platform': 'demand',
  'social-management': 'demand',
  'influencer-collabs': 'demand',
  'ugc-reputation': 'trust',
  'local-seo-aio-geo': 'trust',
  'performance-ads': 'conversion',
  'website-consultancy': 'conversion',
};

export const ORBITAL_SERVICE_IDS = [
  'content-production',
  'cross-platform',
  'social-management',
  'influencer-collabs',
  'ugc-reputation',
  'performance-ads',
  'local-seo-aio-geo',
  'website-consultancy',
] as const;

export const ORBITAL_CONDUIT_LINKS: OrbitalConduitLink[] = [
  { fromId: 'content-production', toId: 'cross-platform' },
  { fromId: 'cross-platform', toId: 'social-management' },
  { fromId: 'social-management', toId: 'influencer-collabs' },
  { fromId: 'influencer-collabs', toId: 'ugc-reputation' },
  { fromId: 'ugc-reputation', toId: 'performance-ads' },
  { fromId: 'performance-ads', toId: 'local-seo-aio-geo' },
  { fromId: 'local-seo-aio-geo', toId: 'website-consultancy' },
  { fromId: 'website-consultancy', toId: 'content-production' },
  { fromId: 'content-production', toId: 'performance-ads' },
  { fromId: 'local-seo-aio-geo', toId: 'ugc-reputation' },
];

export function buildOrbitalStations2DLayout(spreadFactor = 0.22): OrbitalStationLayout[] {
  const clamped = Math.max(0, Math.min(1, spreadFactor));
  const cx = STAGE_2D_WIDTH / 2;
  const cy = STAGE_2D_HEIGHT / 2;
  const rx = 258 + clamped * 68;
  const ry = 152 + clamped * 34;

  return ORBITAL_SERVICE_IDS.map((serviceId, idx) => {
    const angleRad = (idx / ORBITAL_SERVICE_IDS.length) * Math.PI * 2 - Math.PI / 2;
    const x = Math.round((cx + Math.cos(angleRad) * rx) * 10) / 10;
    const y = Math.round((cy + Math.sin(angleRad) * ry) * 10) / 10;

    return {
      serviceId,
      index: idx,
      presetGroup: SERVICE_GROUP_MAP[serviceId],
      angleRad,
      x,
      y,
      leftPct: Math.round((x / STAGE_2D_WIDTH) * 1000) / 10,
      topPct: Math.round((y / STAGE_2D_HEIGHT) * 1000) / 10,
    };
  });
}

export function filterStationIdsByPreset(preset: OrbitalFilterPreset): string[] {
  if (preset === 'all') {
    return [...ORBITAL_SERVICE_IDS];
  }
  return ORBITAL_SERVICE_IDS.filter((id) => SERVICE_GROUP_MAP[id] === preset);
}
