import { useCallback, useEffect, useState } from 'react';
import { AdaptiveCursor } from './components/AdaptiveCursor';
import { BookingModal } from './components/BookingModal';
import { Chapter08Investment } from './components/Chapter08Investment';
import { Footer } from './components/Footer';
import { HeaderNav } from './components/HeaderNav';
import { IntroPortal3D } from './components/IntroPortal3D';
import { Preloader } from './components/Preloader';
import { ProposalChapters } from './components/ProposalChapters';
import { audioEngine } from './utils/audioEngine';
import { shouldBypassIntro } from './utils/diveMath';

export default function App() {
  const [bypassInitial] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return shouldBypassIntro(window.location.search, reduced);
  });

  const [preloaderDone, setPreloaderDone] = useState<boolean>(bypassInitial);
  const [showIntroPortal, setShowIntroPortal] = useState<boolean>(!bypassInitial);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      audioEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleEnterProposal = useCallback(() => {
    setShowIntroPortal(false);
    window.scrollTo(0, 0);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo(0, 0);
    setShowIntroPortal(true);
  }, []);

  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#09090B]">
      <AdaptiveCursor />

      {!preloaderDone && <Preloader onDone={() => setPreloaderDone(true)} />}

      {showIntroPortal && (
        <IntroPortal3D
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onEnterProposal={handleEnterProposal}
        />
      )}

      <div aria-hidden={showIntroPortal ? 'true' : undefined}>
        <HeaderNav onOpenBookingModal={() => setBookingModalOpen(true)} />
        <ProposalChapters
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
        <Chapter08Investment onOpenBookingModal={() => setBookingModalOpen(true)} />
        <Footer onReplayIntro={handleReplayIntro} />
      </div>

      <BookingModal open={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
}
