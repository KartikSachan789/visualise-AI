// components/nodes/DecisionNode.tsx
// Diamond-shaped decision node — achieved with CSS rotate(45deg) on a square container.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function DecisionNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    // Outer container holds the handles — NOT rotated, so handles stay axis-aligned
    <div className="relative flex items-center justify-center w-[140px] h-[140px]">
      {/* Diamond — rotated inner square */}
      <div
        className={`
          absolute w-[100px] h-[100px] rotate-45 border rounded-xl
          flex items-center justify-center transition-all duration-200
          ${selected
            ? 'bg-primary/20 border-primary/60 shadow-[0_0_25px_rgba(206,189,255,0.2)]'
            : 'bg-surface-container/80 border-primary/30 hover:border-primary/50'
          }
        `}
      />

      {/* Text content — NOT rotated (counter-rotation trick) */}
      <div className="relative z-10 text-center px-2">
        <p className="text-on-surface text-[12px] font-semibold leading-tight line-clamp-3">
          {data.title}
        </p>
      </div>

      {/* Handles on all four sides at diamond tips */}
      <Handle type="target" position={Position.Top} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="source" position={Position.Right} className="!bg-primary/60 !border-primary !w-2 !h-2" id="yes" />
      <Handle type="source" position={Position.Left} className="!bg-primary/60 !border-primary !w-2 !h-2" id="no" />
    </div>
  );
}
