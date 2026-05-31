// components/nodes/ActorNode.tsx
// Human/system participant node — avatar circle with label below.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function ActorNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div className="flex flex-col items-center gap-2 w-[110px]">
      {/* Avatar circle */}
      <div
        className={`
          w-14 h-14 rounded-full border-2 flex items-center justify-center
          bg-surface-container-highest transition-all duration-200
          ${selected
            ? 'border-primary/60 shadow-[0_0_20px_rgba(206,189,255,0.2)]'
            : 'border-white/10 hover:border-primary/30'
          }
        `}
      >
        <span
          className="material-symbols-outlined text-on-surface-variant"
          style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}
        >
          person
        </span>
      </div>

      {/* Label */}
      <div
        className={`
          px-3 py-1.5 rounded-xl border text-center transition-all duration-200
          bg-surface-container-low/80 backdrop-blur-md
          ${selected ? 'border-primary/40' : 'border-white/5'}
        `}
      >
        <span className="text-on-surface text-[12px] font-medium leading-tight">
          {data.title}
        </span>
      </div>

      <Handle type="source" position={Position.Right} className="!bg-on-surface-variant/60 !w-2 !h-2 !top-[28px]" />
      <Handle type="target" position={Position.Left} className="!bg-on-surface-variant/60 !w-2 !h-2 !top-[28px]" />
      <Handle type="source" position={Position.Bottom} className="!bg-on-surface-variant/60 !w-2 !h-2" />
    </div>
  );
}
