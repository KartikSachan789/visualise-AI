// components/input/InputPanel.tsx
// Welcome screen — exact port of the Stitch "InsightFlow - Welcome" design.
// Contains the textarea, Start button, and AI-relevant example chips.

'use client';

import { KeyboardEvent, useRef } from 'react';

interface InputPanelProps {
  value: string;
  onChange: (text: string) => void;
  onSubmit: (text: string) => void;
  error: string | null;
}

// AI-relevant example chips replacing the Stitch travel examples
const EXAMPLE_CHIPS = [
  { label: 'Compiler Design', icon: 'memory', color: 'text-primary/70' },
  { label: 'Deployment Process', icon: 'rocket_launch', color: 'text-secondary/70' },
  { label: 'Web App Architecture', icon: 'hub', color: 'text-tertiary/70' },
  { label: 'Machine Learning', icon: 'school', color: 'text-primary-container/70' },
];

export function InputPanel({ value, onChange, onSubmit, error }: InputPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (value.trim()) onSubmit(value.trim());
  };

  // Submit on Ctrl+Enter / Cmd+Enter
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChipClick = (label: string) => {
    onChange(label);
    textareaRef.current?.focus();
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-on-surface text-[28px] md:text-[32px] font-medium tracking-tight mb-2">
          What are we mapping today?
        </h1>
        <p className="text-on-surface-variant text-[15px]">
          Start typing to weave thoughts into structure.
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="w-full px-4 py-3 rounded-xl bg-error-container/20 border border-error/30 text-error text-[14px] flex items-center gap-2">
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>error</span>
          {error}
        </div>
      )}

      {/* Input area — exact Stitch ghost card */}
      <div className="w-full bg-surface-container-lowest border border-white/10 rounded-2xl p-4 md:p-6 transition-all duration-300 focus-within:border-primary/40 focus-within:bg-surface-container-low shadow-[0_8px_32px_rgba(0,0,0,0.4)] focus-within:shadow-[0_0_60px_rgba(206,189,255,0.05)]">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tell us a story, paste a document, or share an idea..."
          spellCheck={false}
          className="w-full bg-transparent resize-none outline-none text-on-surface text-[17px] placeholder-on-surface-variant h-32 md:h-40 px-2 py-2 leading-relaxed"
        />

        {/* Toolbar */}
        <div className="flex justify-between items-end mt-4 px-2 pb-2 border-t border-white/5 pt-4">
          <div className="flex gap-2">
            {[
              { icon: 'attach_file', title: 'Attach file' },
              { icon: 'mic', title: 'Voice input' },
            ].map(({ icon, title }) => (
              <button
                key={icon}
                title={title}
                className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{icon}</span>
              </button>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!value.trim()}
            className="bg-primary hover:bg-primary-fixed-dim text-on-primary px-6 py-2 md:py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 hover:shadow-[0_0_20px_rgba(206,189,255,0.3)] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
          >
            Start
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Example chips */}
      <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
        {EXAMPLE_CHIPS.map(({ label, icon, color }) => (
          <button
            key={label}
            onClick={() => handleChipClick(label)}
            className="bg-surface-variant/50 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface border border-white/5 transition-all duration-200 px-4 py-2 rounded-xl flex items-center gap-2 text-[14px]"
          >
            <span className={`material-symbols-outlined ${color}`} style={{ fontSize: '16px' }}>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      <p className="text-on-surface-variant text-[12px] font-mono opacity-50">
        Ctrl+Enter to start
      </p>
    </div>
  );
}
