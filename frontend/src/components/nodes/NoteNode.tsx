// components/nodes/NoteNode.tsx
// Sticky note style — tertiary (yellow) accent, used for supplementary info.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function NoteNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div
      className={`
        bg-surface-container/80 backdrop-blur-md border-l-2 rounded-lg p-3 w-44
        transition-all duration-200
        ${selected
          ? 'border-l-tertiary border border-tertiary/30 shadow-[0_0_15px_rgba(219,200,57,0.1)]'
          : 'border-l-tertiary/60 border border-white/5 hover:border-tertiary/20'
        }
      `}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="material-symbols-outlined text-tertiary"
          style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}
        >
          sticky_note_2
        </span>
        <span className="font-mono text-[10px] text-tertiary tracking-widest uppercase">
          Note
        </span>
      </div>

      <p className="text-on-surface text-[13px] font-medium leading-tight mb-1">
        {data.title}
      </p>

      {data.description && (
        <p className="text-on-surface-variant text-[11px] leading-relaxed line-clamp-3">
          {data.description}
        </p>
      )}

      <Handle type="source" position={Position.Right} className="!bg-tertiary/60 !border-tertiary !w-2 !h-2" />
      <Handle type="target" position={Position.Left} className="!bg-tertiary/60 !border-tertiary !w-2 !h-2" />
    </div>
  );
}
