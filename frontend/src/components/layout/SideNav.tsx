// components/layout/SideNav.tsx
// Collapsible left navigation — exact port of the Stitch sidenav (w-20 → w-64 on hover).
// Shared across both Welcome and Canvas screens.

'use client';

import type { AppState } from '@/hooks/useDiagram';

interface SideNavProps {
  appState: AppState;
  onReset: () => void;
}

const NAV_ITEMS = [
  { icon: 'space_dashboard', label: 'Canvas', active: true },
  { icon: 'auto_stories', label: 'Library', active: false },
  { icon: 'history', label: 'History', active: false },
];

export function SideNav({ onReset }: SideNavProps) {
  return (
    <aside className="hidden md:flex bg-surface-container-lowest fixed left-0 top-0 h-full w-20 hover:w-64 transition-all duration-300 z-40 flex-col p-2 border-r border-white/[0.04] group overflow-hidden">
      {/* Logo */}
      <div className="flex items-center gap-4 px-3 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-inverse-primary flex-shrink-0 flex items-center justify-center shadow-lg shadow-primary/20">
          <span
            className="material-symbols-outlined text-white"
            style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
          >
            bubble_chart
          </span>
        </div>
        <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          <span className="text-on-surface font-bold text-[17px] tracking-tight">InsightFlow</span>
          <span className="text-on-surface-variant font-mono text-[11px] uppercase tracking-wider">Minimal Workspace</span>
        </div>
      </div>

      {/* Navigation items */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map(({ icon, label, active }) => (
          <button
            key={label}
            onClick={active ? onReset : undefined}
            className={`
              flex items-center gap-4 px-3 py-3 w-full rounded-xl transition-all duration-200 text-left overflow-hidden whitespace-nowrap
              ${active
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest hover:translate-x-1'
              }
            `}
          >
            <span
              className="material-symbols-outlined flex-shrink-0"
              style={{ fontSize: '24px', fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
            >
              {icon}
            </span>
            <span className="font-medium text-[15px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {label}
            </span>
          </button>
        ))}
      </nav>

      {/* Settings at bottom */}
      <button className="flex items-center gap-4 px-3 py-3 w-full rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all duration-200 overflow-hidden whitespace-nowrap mt-auto hover:translate-x-1">
        <span className="material-symbols-outlined flex-shrink-0" style={{ fontSize: '24px' }}>settings</span>
        <span className="font-medium text-[15px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">Settings</span>
      </button>
    </aside>
  );
}
