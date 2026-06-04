// components/layout/Header.tsx
// Canvas top header — exact port of the Stitch canvas header.
// Shows diagram title as breadcrumb. Share/Download/New actions preserved.

'use client';

import { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  title: string;
  onReset: () => void;
  onDownloadHtml: () => void;
  onDownloadPng: () => void;
  onDownloadJpeg: () => void;
  onDownloadJson: () => void;
}

export function Header({ title, onReset, onDownloadHtml, onDownloadPng, onDownloadJpeg, onDownloadJson }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

          {/* Download Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              title="Download Diagram"
              className={`w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors rounded-lg ${
                isOpen ? 'bg-surface-container-highest text-on-surface' : ''
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>download</span>
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-surface-container-low border border-white/10 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] z-40 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => {
                    onDownloadJson();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-[14px]"
                >
                  <span className="material-symbols-outlined text-primary text-[20px]">data_object</span>
                  <div>
                    <div className="font-medium text-on-surface">Save Project</div>
                    <div className="text-[11px] text-on-surface-variant">Editable .json workspace</div>
                  </div>
                </button>
                <div className="h-[1px] bg-white/10 my-1 mx-2" />
                <button
                  onClick={() => {
                    onDownloadPng();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-[14px]"
                >
                  <span className="material-symbols-outlined text-green-400 text-[20px]">image</span>
                  <div>
                    <div className="font-medium text-on-surface">Download PNG</div>
                    <div className="text-[11px] text-on-surface-variant">Standard view-only image</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    onDownloadJpeg();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-[14px]"
                >
                  <span className="material-symbols-outlined text-blue-400 text-[20px]">photo</span>
                  <div>
                    <div className="font-medium text-on-surface">Download JPEG</div>
                    <div className="text-[11px] text-on-surface-variant">Compressed view-only image</div>
                  </div>
                </button>
                <div className="h-[1px] bg-white/10 my-1 mx-2" />
                <button
                  onClick={() => {
                    onDownloadHtml();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-[14px]"
                >
                  <span className="material-symbols-outlined text-secondary text-[20px]">html</span>
                  <div>
                    <div className="font-medium text-on-surface">Download HTML</div>
                    <div className="text-[11px] text-on-surface-variant">Interactive offline diagram</div>
                  </div>
                </button>
              </div>
            )}
          </div>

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
