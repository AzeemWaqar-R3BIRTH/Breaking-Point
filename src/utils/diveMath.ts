export const DIVE_DURATION_SEC = 2.65;
export const BASE_DESKTOP_FOV = 42;
export const MAX_FOV_BOOST_DEG = 34;

export interface DivePose {
  /** Normalized progress across the full smash-and-dive timeline [0, 1]. */
  progress: number;
  /** Sledgehammer backswing angle in radians (positive = raised high, ~0 = impact on lid). */
  hammerSwingRad: number;
  /** Sledgehammer clear-away progress [0, 1] after impact so dive path stays unobstructed. */
  hammerExit: number;
  /** Instantaneous strike intensity [0, 1] peaking right as the hammer breaks the box seal. */
  impactFlash: number;
  /** Camera micro-shake offset [x, y] on impact. */
  cameraShake: [number, number];
  /** Box lid fracture / shatter explosion progress [0, 1]. */
  shatterProgress: number;
  /** Flying glass & ceramic shard burst progress [0, 1]. */
  shardBurstProgress: number;
  /** Interior luminous chamber intensity [0, 1]. */
  interiorGlow: number;
  /** Rising ember particle activation [0, 1]. */
  particleRise: number;
  /** Camera position in 3D scene space. */
  cameraPos: [number, number, number];
  /** Camera lookAt target in 3D scene space. */
  cameraTarget: [number, number, number];
  /** Dynamic FOV boost in degrees [0, 34]. */
  fovOffsetDeg: number;
  /** Warm editorial veil opacity [0, 1] for seamless entry into Chapter 01. */
  veilOpacity: number;
  /** True once elapsed time reaches or passes DIVE_DURATION_SEC. */
  completed: boolean;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smoothstep01(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInCubic(t: number): number {
  const c = clamp01(t);
  return c * c * c;
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function quadraticBezier(p0: number, p1: number, p2: number, t: number): number {
  const c = clamp01(t);
  const inv = 1 - c;
  return inv * inv * p0 + 2 * inv * c * p1 + c * c * p2;
}

/**
 * Pure deterministic pose evaluator for the 2.65s Rage Crate Smash & Dive sequence.
 * Phase 1 (0.00s - 0.64s): Sledgehammer winds up overhead and slams into the box top seal.
 * Phase 2 (0.61s - 1.72s): Fractured lid plates & 3D shards burst outward, revealing glowing core.
 * Phase 3 (1.27s - 2.65s): Camera arcs overhead along a quadratic Bezier curve, widens FOV (+34 deg),
 *                          and plunges straight inside the broken box into Chapter 01.
 */
export function evaluateDivePose(elapsedSec: number): DivePose {
  const progress = clamp01(elapsedSec / DIVE_DURATION_SEC);

  // Hammer swing: poised (0.38 rad) -> windup (1.42 rad) -> slam strike (-0.06 rad)
  let hammerSwingRad = 0.38;
  if (progress <= 0.13) {
    const upT = easeOutCubic(smoothstep01(0.0, 0.13, progress));
    hammerSwingRad = 0.38 + upT * 1.04;
  } else if (progress <= 0.24) {
    const slamT = easeInCubic(smoothstep01(0.13, 0.24, progress));
    hammerSwingRad = 1.42 - slamT * 1.48;
  } else {
    const recoilT = easeOutCubic(smoothstep01(0.24, 0.42, progress));
    hammerSwingRad = -0.06 + recoilT * 0.65;
  }

  const hammerExit = easeInOutCubic(smoothstep01(0.27, 0.52, progress));

  // Sharp impact flash centered right around progress = 0.24
  const impactDist = Math.abs(progress - 0.245) / 0.085;
  const impactFlash = progress >= 0.21 && progress <= 0.36 ? clamp01(1 - impactDist) : 0;

  let shakeX = 0;
  let shakeY = 0;
  if (progress >= 0.23 && progress <= 0.46) {
    const dt = progress - 0.23;
    const decay = Math.exp(-dt * 18);
    shakeX = Math.sin(dt * 140) * 0.075 * decay;
    shakeY = Math.cos(dt * 175) * 0.11 * decay;
  }

  // Lid fractures & debris burst outward right upon strike (0.23 -> 0.64)
  const shatterProgress = easeOutCubic(smoothstep01(0.23, 0.64, progress));
  const shardBurstProgress = easeOutCubic(smoothstep01(0.23, 0.72, progress));

  const interiorGlow = easeOutCubic(smoothstep01(0.22, 0.54, progress));
  const particleRise = clamp01(smoothstep01(0.24, 0.94, progress));

  // Camera Bezier plunge from 3/4 view -> overhead arc -> deep vertical dive inside the shattered box
  const camT = easeInOutCubic(smoothstep01(0.48, 1.0, progress));
  const camX = quadraticBezier(0.0, 0.0, 0.0, camT) + shakeX;
  const camY = quadraticBezier(2.25, 4.95, -0.35, camT) + shakeY;
  const camZ = quadraticBezier(5.35, 2.25, 0.02, camT);

  const targetY = quadraticBezier(0.55, 0.22, -1.6, camT);
  const targetZ = quadraticBezier(0.0, -0.04, 0.0, camT);

  const fovT = easeInOutCubic(smoothstep01(0.5, 0.98, progress));
  const fovOffsetDeg = fovT * MAX_FOV_BOOST_DEG;

  const veilOpacity = easeInOutCubic(smoothstep01(0.78, 1.0, progress));

  return {
    progress,
    hammerSwingRad,
    hammerExit,
    impactFlash,
    cameraShake: [shakeX, shakeY],
    shatterProgress,
    shardBurstProgress,
    interiorGlow,
    particleRise,
    cameraPos: [camX, camY, camZ],
    cameraTarget: [0, targetY, targetZ],
    fovOffsetDeg,
    veilOpacity,
    completed: progress >= 1,
  };
}

/**
 * Determines whether to bypass the entrance portal and preloader immediately.
 */
export function shouldBypassIntro(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  if (!search) return false;
  const normalized = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(normalized);
  return params.get('autostart') === '1';
}

/**
 * Computes responsive camera FOV & distance so the breakable crate sits unclipped
 * across portrait mobile, tablet, and desktop aspect ratios.
 */
export function computeResponsiveIntroFraming(width: number, height: number): {
  fov: number;
  distanceScale: number;
} {
  const safeH = Math.max(height, 1);
  const aspect = width / safeH;
  if (aspect < 0.75) {
    return { fov: 56, distanceScale: 1.24 };
  }
  if (aspect < 1.1) {
    return { fov: 48, distanceScale: 1.1 };
  }
  return { fov: BASE_DESKTOP_FOV, distanceScale: 1.0 };
}
