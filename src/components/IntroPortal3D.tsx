import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { AGENCY_INFO, CLIENT_PROFILE } from '../data/proposalData';
import {
  computeResponsiveIntroFraming,
  DIVE_DURATION_SEC,
  evaluateDivePose,
} from '../utils/diveMath';
import { audioEngine } from '../utils/audioEngine';
import { buildBreakableRageCrate } from '../three/rageVaultBuilder';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeThreeScene,
} from '../three/webglHelpers';

interface IntroPortal3DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnterProposal: () => void;
}

export const IntroPortal3D: React.FC<IntroPortal3DProps> = ({
  soundEnabled,
  onToggleSound,
  onEnterProposal,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const divingRef = useRef(false);
  const diveStartMsRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const veilRef = useRef<HTMLDivElement | null>(null);
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const [isDiving, setIsDiving] = useState(false);

  const startDive = () => {
    if (divingRef.current || finishedRef.current) return;
    audioEngine.unlockFromGesture();
    if (soundEnabled) {
      audioEngine.playDiveCue();
    }
    divingRef.current = true;
    diveStartMsRef.current = performance.now();
    setIsDiving(true);
  };

  const skipIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    audioEngine.unlockFromGesture();
    window.scrollTo(0, 0);
    onEnterRef.current();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        skipIntro();
      } else if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON' && tag !== 'A') {
          e.preventDefault();
          startDive();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [soundEnabled]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = createStudioRenderer(container, isSoftwareGl);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070709);
    scene.fog = new THREE.FogExp2(0x070709, 0.055);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const framing = computeResponsiveIntroFraming(width, height);
    const camera = new THREE.PerspectiveCamera(framing.fov, width / Math.max(height, 1), 0.1, 60);
    camera.position.set(0, 2.25 * framing.distanceScale, 5.35 * framing.distanceScale);
    camera.lookAt(0, 0.55, 0);

    // 3-Point Studio Lighting with stark white key & electric crimson rim
    const hemi = new THREE.HemisphereLight(0xf4f4f6, 0x220709, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(4.2, 6.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xef4444, 2.1);
    rimLight.position.set(-4.5, 3.8, -4.2);
    scene.add(rimLight);

    const crateRig = buildBreakableRageCrate(renderer);
    scene.add(crateRig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const _targetLook = new THREE.Vector3();
    const startMs = performance.now();

    let rafId = 0;
    let timerId = 0;
    let disposed = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      if (!divingRef.current) {
        pointerNdc.set(nx, ny);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(crateRig.colliderMesh, false);
        renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
      }
    };

    const onCanvasClick = (e: MouseEvent) => {
      if (divingRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(crateRig.colliderMesh, false);
      if (hits.length > 0) {
        startDive();
      }
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const nextFraming = computeResponsiveIntroFraming(w, h);
      camera.aspect = w / Math.max(h, 1);
      if (!divingRef.current) {
        camera.fov = nextFraming.fov;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onCanvasClick);
    window.addEventListener('resize', onResize);

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const totalSec = (now - startMs) / 1000;
      const currentFraming = computeResponsiveIntroFraming(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
      );

      if (divingRef.current && diveStartMsRef.current !== null) {
        const diveElapsed = (now - diveStartMsRef.current) / 1000;
        const pose = evaluateDivePose(diveElapsed);

        crateRig.setSmashState(
          pose.shatterProgress,
          pose.shardBurstProgress,
          pose.hammerSwingRad,
          pose.hammerExit,
          pose.impactFlash
        );
        crateRig.vortexDisc.rotation.y = totalSec * 2.1;
        crateRig.rings.forEach((ring, idx) => {
          ring.rotation.z = totalSec * (0.7 + idx * 0.35) * (idx % 2 === 0 ? 1 : -1);
          ring.scale.setScalar(1 + pose.interiorGlow * 0.09 * Math.sin(totalSec * 3.5 + idx));
        });
        crateRig.updateParticles(pose.particleRise, totalSec);

        // Stabilize crate rotation smoothly before diving inside
        crateRig.crateGroup.rotation.y = THREE.MathUtils.lerp(
          crateRig.crateGroup.rotation.y,
          0,
          0.18
        );
        crateRig.crateGroup.rotation.x = THREE.MathUtils.lerp(
          crateRig.crateGroup.rotation.x,
          0,
          0.18
        );

        const distScale = pose.progress < 0.45 ? currentFraming.distanceScale : 1;
        camera.position.set(
          pose.cameraPos[0],
          pose.cameraPos[1] * distScale,
          pose.cameraPos[2] * distScale
        );
        _targetLook.set(pose.cameraTarget[0], pose.cameraTarget[1], pose.cameraTarget[2]);
        camera.lookAt(_targetLook);

        const nextFov = currentFraming.fov + pose.fovOffsetDeg;
        if (Math.abs(camera.fov - nextFov) > 0.05) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }

        if (veilRef.current) {
          veilRef.current.style.opacity = String(pose.veilOpacity);
        }

        renderer.render(scene, camera);

        if (pose.completed || diveElapsed >= DIVE_DURATION_SEC) {
          if (!finishedRef.current) {
            finishedRef.current = true;
            window.scrollTo(0, 0);
            onEnterRef.current();
          }
          return;
        }
      } else {
        // Idle float + poised hammer breathing + subtle pointer parallax tilt
        crateRig.setSmashState(0, 0, 0.38 + Math.sin(totalSec * 2.2) * 0.06, 0, 0);
        crateRig.crateGroup.position.y = -0.04 + Math.sin(totalSec * 1.4) * 0.045;
        crateRig.crateGroup.rotation.y = THREE.MathUtils.lerp(
          crateRig.crateGroup.rotation.y,
          pointerRef.current.x * 0.24,
          0.08
        );
        crateRig.crateGroup.rotation.x = THREE.MathUtils.lerp(
          crateRig.crateGroup.rotation.x,
          -pointerRef.current.y * 0.1,
          0.08
        );
        crateRig.vortexDisc.rotation.y = totalSec * 0.55;
        crateRig.updateParticles(0.16, totalSec);

        camera.position.set(
          0,
          2.25 * currentFraming.distanceScale,
          5.35 * currentFraming.distanceScale
        );
        camera.lookAt(0, 0.55, 0);
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      window.removeEventListener('resize', onResize);
      disposeThreeScene(scene, renderer, envTex);
    };
  }, []);

  return (
    <div
      data-testid="intro-portal-3d"
      data-cursor-theme="dark"
      data-dive-state={isDiving ? 'diving' : 'idle'}
      className="fixed inset-0 z-50 overflow-hidden bg-[#070709] text-white"
    >
      {/* Top Breaking Point Hazard Bar */}
      <div className="hazard-stripe relative z-20 h-1.5 w-full" aria-hidden="true" />

      {/* Dedicated Three.js Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Top Editorial Header Overlay */}
      <header className="pointer-events-none relative z-10 flex items-center justify-between gap-2 px-4 py-4 sm:px-6 md:px-10 md:py-5">
        <div className="pointer-events-auto flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img
            src="./assets/brand/rex-media-logo-light.png"
            alt="Rex Media"
            className="h-6 w-auto shrink-0 object-contain sm:h-7"
          />
          <span className="h-4 w-px shrink-0 bg-white/30 sm:h-5" aria-hidden="true" />
          <div className="min-w-0 text-left">
            <p className="truncate font-display text-sm font-bold tracking-[0.12em] text-[#EF4444] uppercase sm:text-base sm:tracking-[0.14em]">
              {CLIENT_PROFILE.brandName}
            </p>
            <p className="hidden truncate text-[11px] font-medium text-white/80 sm:block">
              12 Month Commercial Growth Proposal
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute proposal sound' : 'Enable proposal sound'}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-white/25 bg-[#141418]/90 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#EF4444] hover:text-[#EF4444] whitespace-nowrap shrink-0 touch-manipulation sm:px-3.5"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" /> : <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={skipIntro}
            className="inline-flex min-h-[44px] items-center rounded-sm border border-white/25 bg-[#141418]/90 px-3 py-2 text-xs font-semibold text-white/85 transition-colors hover:border-white hover:text-white whitespace-nowrap shrink-0 touch-manipulation sm:px-3.5"
          >
            Skip Intro
          </button>
        </div>
      </header>

      {/* Non-blocking Bottom CTA Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex flex-col items-center px-4 text-center sm:bottom-7">
        <p className="mb-3 max-w-2xl rounded-sm border border-white/15 bg-[#09090B]/90 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-white/95 uppercase sm:whitespace-nowrap sm:text-xs sm:tracking-[0.14em]">
          DHA Phase 8, Karachi · {AGENCY_INFO.name} ({AGENCY_INFO.instagramHandle}) · {CLIENT_PROFILE.instagramHandle}
        </p>
        <button
          type="button"
          onClick={startDive}
          disabled={isDiving}
          className="pointer-events-auto inline-flex min-h-[48px] items-center gap-3 rounded-sm border-2 border-white bg-[#DC2626] px-6 py-3 font-display text-base font-bold tracking-wider uppercase text-white shadow-[4px_4px_0_#ffffff] transition-all duration-150 hover:bg-[#ef4444] active:translate-x-[2px] active:translate-y-[2px] disabled:opacity-70 whitespace-nowrap touch-manipulation sm:px-8"
        >
          <span>{isDiving ? 'Smashing Box & Entering Proposal...' : 'Smash Box & Enter Proposal'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="mt-3 text-[11px] font-medium text-white/75">
          Tap or click the crate to break in · Esc to skip
        </p>
      </div>

      {/* Crisp White Entry Transition Veil */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
      />
    </div>
  );
};
