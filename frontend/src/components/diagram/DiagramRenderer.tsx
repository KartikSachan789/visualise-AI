// components/diagram/DiagramRenderer.tsx
// React Flow canvas — registers all 8 custom node types.

'use client';

import {
  Background,
  BackgroundVariant,
  MiniMap,
  ReactFlow,
  useReactFlow,
  type NodeTypes,
  type OnNodesChange,
  type OnEdgesChange,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useCallback, useEffect } from 'react';

import { ActorNode } from '@/components/nodes/ActorNode';
import { ConceptNode } from '@/components/nodes/ConceptNode';
import { DatabaseNode } from '@/components/nodes/DatabaseNode';
import { DecisionNode } from '@/components/nodes/DecisionNode';
import { NoteNode } from '@/components/nodes/NoteNode';
import { ProcessNode } from '@/components/nodes/ProcessNode';
import { ServiceNode } from '@/components/nodes/ServiceNode';
import { TopicNode } from '@/components/nodes/TopicNode';
import type { FlowEdge, FlowNode } from '@/types/flow';

// NodeTypes expects components that accept the base React Flow NodeProps.
// Cast is necessary because our generic-typed components are compatible at runtime
// but TypeScript's strict variance checking rejects the narrower type.
const NODE_TYPES: NodeTypes = {
  topic: TopicNode as NodeTypes[string],
  concept: ConceptNode as NodeTypes[string],
  note: NoteNode as NodeTypes[string],
  process: ProcessNode as NodeTypes[string],
  decision: DecisionNode as NodeTypes[string],
  actor: ActorNode as NodeTypes[string],
  service: ServiceNode as NodeTypes[string],
  database: DatabaseNode as NodeTypes[string],
};

interface DiagramRendererProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  onNodesChange: OnNodesChange<FlowNode>;
  onEdgesChange: OnEdgesChange<FlowEdge>;
  onNodeClick: (node: FlowNode) => void;
  onPaneClick: () => void;
}

function FlowCanvas({ nodes, edges, onNodesChange, onEdgesChange, onNodeClick, onPaneClick }: DiagramRendererProps) {
  const { fitView } = useReactFlow();

  // Auto-fit the view whenever the diagram nodes change
  useEffect(() => {
    const timer = setTimeout(() => fitView({ padding: 0.15, duration: 600 }), 150);
    return () => clearTimeout(timer);
  }, [nodes.length, fitView]);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: FlowNode) => {
      onNodeClick(node);
    },
    [onNodeClick]
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={NODE_TYPES}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={handleNodeClick}
      onPaneClick={onPaneClick}
      fitView
      fitViewOptions={{ padding: 0.15 }}
      minZoom={0.2}
      maxZoom={2}
      proOptions={{ hideAttribution: true }}
      className="bg-transparent"
    >
      {/* Dot grid matching Stitch background pattern */}
      <Background
        variant={BackgroundVariant.Dots}
        gap={32}
        size={1}
        color="rgba(255,255,255,0.06)"
      />

      {/* Minimap styled for dark theme */}
      <MiniMap
        nodeColor={() => 'rgba(206, 189, 255, 0.3)'}
        maskColor="rgba(19,19,19,0.7)"
        style={{
          background: 'rgba(28,27,27,0.8)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '12px',
        }}
      />
    </ReactFlow>
  );
}

export function DiagramRenderer(props: DiagramRendererProps) {
  return <FlowCanvas {...props} />;
}
