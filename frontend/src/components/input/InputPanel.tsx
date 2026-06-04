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
  diagramType: string;
  onDiagramTypeChange: (type: string) => void;
  onOpenProject: (state: any) => void;
}

// AI-relevant example chips replacing the Stitch travel examples
const EXAMPLE_CHIPS = [
  { label: 'Compiler Design', icon: 'memory', color: 'text-primary/70' },
  { label: 'Deployment Process', icon: 'rocket_launch', color: 'text-secondary/70' },
  { label: 'Web App Architecture', icon: 'hub', color: 'text-tertiary/70' },
  { label: 'Machine Learning', icon: 'school', color: 'text-primary-container/70' },
];

export function InputPanel({
  value,
  onChange,
  onSubmit,
  error,
  diagramType,
  onDiagramTypeChange,
  onOpenProject,
}: InputPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (value.trim()) onSubmit(value.trim());
  };

  const handleFileOpen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        onOpenProject(json);
      } catch (err) {
        console.error('Invalid project file:', err);
        alert('Invalid or corrupted project file.');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset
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

        {/* Diagram Type Selector */}
        <div className="flex flex-col gap-2 mt-4 px-2 pb-4 border-t border-white/5 pt-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-primary/80 text-[16px]">auto_awesome_motion</span>
            <span className="text-[12px] font-semibold text-on-surface-variant/80 uppercase tracking-wider">Diagram Style</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'auto', label: 'Auto-detect', icon: 'auto_awesome', desc: 'Let AI choose the layout' },
              { id: 'mind_map', label: 'Mind Map', icon: 'schema', desc: 'Hierarchical concept breakdown' },
              { id: 'flowchart', label: 'Flowchart', icon: 'route', desc: 'Process workflows or steps' },
              { id: 'architecture', label: 'Architecture', icon: 'hub', desc: 'System nodes and database links' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onDiagramTypeChange(option.id)}
                title={option.desc}
                className={`px-4 py-2 rounded-xl text-[13px] flex items-center gap-2 transition-all duration-200 border ${
                  diagramType === option.id
                    ? 'bg-primary/10 border-primary/50 text-primary shadow-[0_0_15px_rgba(206,189,255,0.08)] font-medium'
                    : 'bg-surface-variant/10 border-white/5 text-on-surface-variant hover:text-on-surface hover:border-white/10 hover:bg-surface-variant/20'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex justify-between items-end px-2 pb-2 border-t border-white/5 pt-4">
          <div className="flex gap-2">
            {[
              { icon: 'attach_file', title: 'Attach file' },
              { icon: 'mic', title: 'Voice input' },
            ].map(({ icon, title }) => (
              <button
                key={icon}
                type="button"
                title={title}
                className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{icon}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileOpen}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-primary hover:bg-primary/10 px-4 py-2 md:py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 text-[14px]"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>folder_open</span>
              <span className="hidden sm:inline">Open Project</span>
            </button>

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
