import React, { useEffect, useRef, useState } from 'react';
import { CursorTheme, resolveCursorThemeFromStack } from '../utils/cursorTheme';

export const AdaptiveCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<CursorTheme>('dark');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setActive(true);
    document.body.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let lastSampleMs = 0;

    const sampleThemeAt = (x: number, y: number) => {
      const elements = document.elementsFromPoint(x, y);
      const stack = elements.map((el) => {
        const htmlEl = el as HTMLElement;
        const explicitTheme = htmlEl.getAttribute?.('data-cursor-theme');
        const bg = window.getComputedStyle(htmlEl).backgroundColor;
        return { explicitTheme, backgroundColor: bg };
      });
      const resolved = resolveCursorThemeFromStack(stack);
      setTheme((prev) => (prev === resolved ? prev : resolved));
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
      }
      const now = performance.now();
      if (now - lastSampleMs > 45) {
        lastSampleMs = now;
        sampleThemeAt(targetX, targetY);
      }
    };

    const onPointerLeave = () => setVisible(false);

    const tick = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 15}px, ${ringY - 15}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!active || !visible) return null;

  const isLightCursor = theme === 'light';
  const ringHex = isLightCursor ? '#EF4444' : '#09090B';
  const dotHex = isLightCursor ? '#FFFFFF' : '#DC2626';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-[30px] w-[30px] rounded-full border-2 transition-colors duration-150"
        style={{
          borderColor: ringHex,
          opacity: 0.85,
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-[6px] w-[6px] rounded-full transition-colors duration-150"
        style={{
          backgroundColor: dotHex,
        }}
      />
    </div>
  );
};
