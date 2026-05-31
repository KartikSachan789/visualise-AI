// components/nodes/TopicNode.tsx
// The root/central node of a mind map — largest, most prominent card.
// Styled to match the "Mediterranean Trip" root node in the Stitch canvas.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function TopicNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div
      className={`
        relative bg-surface/80 backdrop-blur-xl border rounded-2xl p-4 w-56
        shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300
        ${selected
          ? 'border-primary/60 shadow-[0_0_30px_rgba(206,189,255,0.2)]'
          : 'border-primary/20 hover:border-primary/40'
        }
      `}
    >
      {/* Glow effect for high importance */}
      {data.importance >= 4 && (
        <div className="absolute inset-0 rounded-2xl bg-primary/5 blur-sm -z-10" />
      )}

      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <span
            className="material-symbols-outlined text-primary"
            style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}
          >
            hub
          </span>
        </div>
        <span className="font-mono text-[11px] text-primary tracking-widest uppercase">
          Topic
        </span>
      </div>

      <h3 className="text-on-surface font-semibold text-[15px] leading-tight mb-1">
        {data.title}
      </h3>

      {data.description && (
        <p className="text-on-surface-variant text-[12px] leading-relaxed line-clamp-2">
          {data.description}
        </p>
      )}

      <Handle type="source" position={Position.Right} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="target" position={Position.Left} className="!bg-primary/60 !border-primary !w-2 !h-2" />
    </div>
  );
}
