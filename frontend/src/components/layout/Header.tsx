// components/layout/Header.tsx
// Canvas top header — exact port of the Stitch canvas header.
// Shows diagram title as breadcrumb. Share/Download/New actions preserved.

'use client';

interface HeaderProps {
  title: string;
  onReset: () => void;
}

export function Header({ title, onReset }: HeaderProps) {
  return (
    <header className="bg-surface/60 backdrop-blur-xl border-b border-white/[0.06] sticky top-0 z-30 w-full">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        {/* Breadcrumb — Projects / Diagram Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="text-on-surface-variant text-[12px] font-mono tracking-wider uppercase hover:text-on-surface transition-colors"
          >
            Projects
          </button>
          <span
            className="material-symbols-outlined text-on-surface-variant"
            style={{ fontSize: '16px' }}
          >
            chevron_right
          </span>
          <h1 className="text-on-surface text-[20px] font-medium truncate max-w-[400px]">
            {title}
          </h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors px-3 py-2 rounded-lg text-[15px]">
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>share</span>
            <span className="hidden sm:inline">Share</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors rounded-lg">
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>download</span>
          </button>
          <button
            onClick={onReset}
            className="bg-primary text-on-primary px-4 py-2 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(206,189,255,0.15)] text-[15px] font-medium"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
            <span>New</span>
          </button>
          {/* User avatar */}
          <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center ml-2">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>person</span>
          </div>
        </div>
      </div>
    </header>
  );
}
