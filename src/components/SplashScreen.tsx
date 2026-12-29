import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onDone?: () => void;
}

export function SplashScreen({ onDone }: SplashScreenProps) {
  const [phase, setPhase] = useState<'show' | 'fade' | 'hidden'>('show');

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase('fade'), 1050);
    const hideTimer = window.setTimeout(() => {
      setPhase('hidden');
      onDone?.();
    }, 1500);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [onDone]);

  if (phase === 'hidden') return null;

  return (
    <div
      role="presentation"
      onClick={() => {
        setPhase('hidden');
        onDone?.();
      }}
      className={`no-print fixed inset-0 z-[100] flex items-center justify-center bg-[#F7F5FA] transition-opacity duration-400 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src="/assets/aistudio/1798513428141_b1426faf.jpg"
        alt="Intipati — Kod & Intipati Diri"
        referrerPolicy="no-referrer"
        className="w-72 h-72 sm:w-88 sm:h-88 object-contain select-none"
      />
    </div>
  );
}
