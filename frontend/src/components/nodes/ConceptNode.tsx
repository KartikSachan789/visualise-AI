// components/nodes/ConceptNode.tsx
// Medium concept card — matches the "Destinations"/"Food to Try" nodes in the Stitch canvas.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function ConceptNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div
      className={`
        bg-surface-container-low/80 backdrop-blur-md border rounded-xl p-3 w-48
        transition-all duration-200
        ${selected
          ? 'border-primary/40 bg-surface-container shadow-[0_0_20px_rgba(206,189,255,0.1)] ring-1 ring-primary/30'
          : 'border-white/5 hover:bg-surface-container hover:border-white/10'
        }
      `}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center flex-shrink-0">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontSize: '16px' }}
          >
            lightbulb
          </span>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-on-surface text-[14px] font-medium truncate">
            {data.title}
          </span>
          {data.description && (
            <span className="text-on-surface-variant text-[11px] leading-tight line-clamp-1">
              {data.description}
            </span>
          )}
        </div>
      </div>

      {/* Importance indicator — subtle dot row */}
      {data.importance >= 4 && (
        <div className="mt-2 flex gap-1">
          {Array.from({ length: data.importance }).map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-primary/40" />
          ))}
        </div>
      )}

      <Handle type="source" position={Position.Right} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
      <Handle type="target" position={Position.Left} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
    </div>
  );
}
