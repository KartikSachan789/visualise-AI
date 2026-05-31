// components/nodes/DatabaseNode.tsx
// Database cylinder — SVG top/bottom ellipses simulate a cylinder shape.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function DatabaseNode({ data, selected }: NodeProps<FlowNode>) {
  const borderColor = selected ? 'rgba(164,201,255,0.6)' : 'rgba(164,201,255,0.2)';
  const bgColor = selected ? 'rgba(164,201,255,0.08)' : 'rgba(28,27,27,0.8)';

  return (
    <div className="flex flex-col items-center w-[160px]" style={{ filter: selected ? 'drop-shadow(0 0 12px rgba(164,201,255,0.2))' : 'none' }}>
      {/* Cylinder SVG — top cap */}
      <svg width="160" height="24" viewBox="0 0 160 24">
        <ellipse
          cx="80" cy="12" rx="78" ry="11"
          fill={bgColor}
          stroke={borderColor}
          strokeWidth="1.5"
        />
      </svg>

      {/* Cylinder body */}
      <div
        className="w-full px-4 py-3 flex flex-col gap-1 transition-all duration-200"
        style={{ background: bgColor, borderLeft: `1.5px solid ${borderColor}`, borderRight: `1.5px solid ${borderColor}` }}
      >
        <div className="flex items-center gap-2 mb-1">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontSize: '14px' }}
          >
            database
          </span>
          <span className="font-mono text-[10px] text-secondary tracking-widest uppercase">
            Database
          </span>
        </div>
        <p className="text-on-surface text-[13px] font-semibold leading-tight">
          {data.title}
        </p>
        {data.description && (
          <p className="text-on-surface-variant text-[11px] line-clamp-2 leading-relaxed">
            {data.description}
          </p>
        )}
      </div>

      {/* Cylinder SVG — bottom cap */}
      <svg width="160" height="24" viewBox="0 0 160 24">
        <ellipse
          cx="80" cy="12" rx="78" ry="11"
          fill={bgColor}
          stroke={borderColor}
          strokeWidth="1.5"
        />
      </svg>

      <Handle type="source" position={Position.Right} className="!bg-secondary/60 !border-secondary !w-2 !h-2 !top-1/2" />
      <Handle type="target" position={Position.Left} className="!bg-secondary/60 !border-secondary !w-2 !h-2 !top-1/2" />
      <Handle type="target" position={Position.Top} className="!bg-secondary/60 !border-secondary !w-2 !h-2" />
    </div>
  );
}
