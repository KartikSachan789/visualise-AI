// components/loading/LoadingScreen.tsx
// Exact port of the Stitch "InsightFlow - Thinking..." screen.
// Animated SVG ring + cycling status messages + background glow.

'use client';

import { useEffect, useRef } from 'react';

const MESSAGES = [
  'Understanding your content...',
  'Mapping out the big ideas...',
  'Drawing your visualization...',
];

export function LoadingScreen() {
  const msgRef = useRef<HTMLHeadingElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const el = msgRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      // Fade out
      el.style.opacity = '0';

      setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % MESSAGES.length;
        el.textContent = MESSAGES[indexRef.current];
        // Fade in
        el.style.opacity = '1';
      }, 800);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Atmospheric background glow */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-primary/5 rounded-full blur-[100px] animate-pulse mix-blend-screen" />
      </div>

      <main className="relative z-10 flex flex-col items-center gap-8 text-center px-8">
        {/* Animated progress visual */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Pulsing glow core */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[30px] animate-pulse" />
          <div className="absolute w-12 h-12 bg-primary/40 rounded-full blur-[15px] animate-pulse" />

          {/* SVG spinner */}
          <svg
            className="absolute inset-0 w-full h-full text-primary animate-spin"
            style={{ animationDuration: '3s' }}
            viewBox="0 0 100 100"
            fill="none"
          >
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.5" />
            <circle
              cx="50" cy="50" r="45"
              stroke="url(#grad)" strokeLinecap="round" strokeWidth="1.5"
              strokeDasharray="283" strokeDashoffset="100"
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Central icon */}
          <span
            className="material-symbols-outlined text-primary opacity-80"
            style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
        </div>

        {/* Cycling message */}
        <h1
          ref={msgRef}
          className="text-on-surface text-[20px] font-medium"
          style={{ transition: 'opacity 0.8s ease-in-out' }}
        >
          {MESSAGES[0]}
        </h1>
      </main>

      {/* Brand footer */}
      <footer className="absolute bottom-8 flex items-center gap-2 opacity-40">
        <span className="text-on-surface text-[14px] font-bold tracking-wide">InsightFlow</span>
      </footer>
    </div>
  );
}
