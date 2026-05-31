// components/nodes/ProcessNode.tsx
// Flowchart process box — rectangular, secondary color, used for workflow steps.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function ProcessNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div
      className={`
        bg-surface-container-low/80 backdrop-blur-md border rounded-xl px-4 py-3 w-48
        transition-all duration-200
        ${selected
          ? 'border-secondary/50 shadow-[0_0_20px_rgba(164,201,255,0.12)] bg-secondary-container/10'
          : 'border-secondary/20 hover:border-secondary/40'
        }
      `}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5 rounded bg-secondary/20 flex items-center justify-center flex-shrink-0">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontSize: '12px' }}
          >
            play_arrow
          </span>
        </div>
        <span className="font-mono text-[10px] text-secondary tracking-widest uppercase">
          Process
        </span>
      </div>

      <p className="text-on-surface text-[14px] font-medium leading-tight">
        {data.title}
      </p>

      {data.description && (
        <p className="text-on-surface-variant text-[11px] mt-1 line-clamp-2">
          {data.description}
        </p>
      )}

      {/* Top and bottom handles for TB flowchart layout */}
      <Handle type="target" position={Position.Top} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
      {/* Also allow LR connections */}
      <Handle type="source" position={Position.Right} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
      <Handle type="target" position={Position.Left} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
    </div>
  );
}
