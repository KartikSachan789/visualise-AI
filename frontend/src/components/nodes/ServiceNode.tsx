// components/nodes/ServiceNode.tsx
// Architecture service card — used for system components, APIs, microservices.

'use client';

import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { FlowNode } from '@/types/flow';

export function ServiceNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div
      className={`
        bg-surface-container-low/80 backdrop-blur-md border rounded-xl p-4 w-52
        transition-all duration-200
        ${selected
          ? 'border-primary/50 shadow-[0_0_25px_rgba(206,189,255,0.15)] bg-primary/5'
          : 'border-primary/20 hover:border-primary/35'
        }
      `}
    >
      {/* Service header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary-container/20 border border-primary/20 flex items-center justify-center flex-shrink-0">
          <span
            className="material-symbols-outlined text-primary"
            style={{ fontSize: '16px' }}
          >
            api
          </span>
        </div>
        <span className="font-mono text-[10px] text-primary tracking-widest uppercase">
          Service
        </span>
      </div>

      <p className="text-on-surface text-[14px] font-semibold leading-tight mb-1">
        {data.title}
      </p>

      {data.description && (
        <p className="text-on-surface-variant text-[12px] leading-relaxed line-clamp-2">
          {data.description}
        </p>
      )}

      {/* Content tags */}
      {data.content.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {data.content.slice(0, 2).map((item, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant text-[10px] border border-white/5"
            >
              {item}
            </span>
          ))}
        </div>
      )}

      <Handle type="source" position={Position.Right} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="target" position={Position.Left} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-primary/60 !border-primary !w-2 !h-2" />
      <Handle type="target" position={Position.Top} className="!bg-primary/60 !border-primary !w-2 !h-2" />
    </div>
  );
}
