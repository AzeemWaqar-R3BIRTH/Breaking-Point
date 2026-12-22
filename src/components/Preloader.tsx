import React, { useEffect, useState } from 'react';
import { CLIENT_PROFILE } from '../data/proposalData';

interface PreloaderProps {
  onDone: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  const [progress, setProgress] = useState(14);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(62), 140);
    const t2 = window.setTimeout(() => setProgress(100), 380);
    const t3 = window.setTimeout(() => setFading(true), 580);
    const t4 = window.setTimeout(() => onDone(), 980);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onDone]);

  return (
    <div
      data-testid="rex-preloader"
      data-cursor-theme="dark"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#09090B] px-6 text-center transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="hazard-stripe absolute top-0 inset-x-0 h-2" aria-hidden="true" />
      <img
        src="./assets/brand/rex-media-logo-light.png"
        alt="Rex Media"
        className="h-12 w-auto object-contain md:h-14"
      />

      <p className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
        {CLIENT_PROFILE.brandName} · Commercial Growth Proposal
      </p>

      <div className="mt-6 h-1.5 w-56 overflow-hidden border border-white/20 bg-white/10">
        <div
          className="h-full bg-[#EF4444] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
