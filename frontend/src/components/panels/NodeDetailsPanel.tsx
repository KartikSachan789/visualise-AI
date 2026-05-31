// components/panels/NodeDetailsPanel.tsx
// Right side panel — exact port of the Stitch "Knowledge Panel" aside.
// Displays selected node's title, description, and content list.

'use client';

import type { FlowNode } from '@/types/flow';

interface NodeDetailsPanelProps {
  node: FlowNode | null;
  onClose: () => void;
}

// Maps nodeType to a Material Symbol icon
const NODE_ICONS: Record<string, string> = {
  topic: 'hub',
  concept: 'lightbulb',
  note: 'sticky_note_2',
  process: 'play_arrow',
  decision: 'fork_right',
  actor: 'person',
  service: 'api',
  database: 'database',
};

// Maps nodeType to an accent color class
const NODE_COLORS: Record<string, string> = {
  topic: 'text-primary',
  concept: 'text-secondary',
  note: 'text-tertiary',
  process: 'text-secondary',
  decision: 'text-primary',
  actor: 'text-on-surface-variant',
  service: 'text-primary',
  database: 'text-secondary',
};

export function NodeDetailsPanel({ node, onClose }: NodeDetailsPanelProps) {
  if (!node) return null;

  const { title, description, content, nodeType, importance } = node.data;
  const icon = NODE_ICONS[nodeType] ?? 'circle';
  const color = NODE_COLORS[nodeType] ?? 'text-primary';

  return (
    <aside className="w-[360px] h-full bg-surface-container-low/50 backdrop-blur-2xl border-l border-white/[0.04] flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.2)] z-20 flex-shrink-0 transition-all duration-300">
      {/* Panel Header */}
      <div className="p-6 pb-4 border-b border-white/[0.04] flex justify-between items-start">
        <div className="flex flex-col gap-1">
          {/* Node type chip — replaces "Node Details" label */}
          <span className="font-mono text-[11px] text-primary tracking-wider uppercase">
            {nodeType}
          </span>
          <h2 className="text-on-surface text-[24px] font-medium leading-tight">
            {title}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-on-surface-variant hover:text-on-surface transition-colors mt-1"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
        </button>
      </div>

      {/* Scrollable panel body */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">

        {/* Node type + importance */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center border border-white/[0.06]">
            <span
              className={`material-symbols-outlined ${color}`}
              style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
            >
              {icon}
            </span>
          </div>
          <div>
            <p className="text-on-surface text-[14px] font-medium capitalize">{nodeType} Node</p>
            <div className="flex gap-1 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i < importance ? 'bg-primary/70' : 'bg-surface-container-highest'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        {description && (
          <section className="flex flex-col gap-3">
            <h3 className="text-on-surface text-[17px] font-medium">Description</h3>
            <p className="text-on-surface-variant text-[15px] leading-relaxed">
              {description}
            </p>
          </section>
        )}

        {/* Content list */}
        {content.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-on-surface text-[17px] font-medium">Key Points</h3>
              <span className="font-mono text-[11px] text-on-surface-variant">{content.length} items</span>
            </div>
            <ul className="flex flex-col gap-3">
              {content.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-surface-container/50 border border-white/[0.03] hover:bg-surface-container transition-colors"
                >
                  <span
                    className={`material-symbols-outlined ${color} mt-0.5 flex-shrink-0`}
                    style={{ fontSize: '18px' }}
                  >
                    chevron_right
                  </span>
                  <span className="text-on-surface text-[15px] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Empty state */}
        {!description && content.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="material-symbols-outlined text-on-surface-variant opacity-40" style={{ fontSize: '40px' }}>
              info
            </span>
            <p className="text-on-surface-variant text-[14px]">No additional details for this node.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
