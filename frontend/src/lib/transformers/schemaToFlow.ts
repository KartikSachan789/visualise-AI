// lib/transformers/schemaToFlow.ts
// Pure functions that convert Universal Diagram Schema into React Flow nodes and edges.
// No UI logic here — this layer is completely isolated and unit-testable.

import type { DiagramSchema, SchemaEdge, SchemaNode } from '@/types/schema';
import type { FlowEdge, FlowNode, FlowNodeData } from '@/types/flow';

/**
 * Convert a single schema node into a React Flow node.
 * Position is set to (0,0) — the layout engine (dagre) will assign real coordinates.
 */
function schemaNodeToFlowNode(node: SchemaNode): FlowNode {
  const data: FlowNodeData = {
    // Spread the schema data fields
    title: node.data.title,
    description: node.data.description,
    content: node.data.content,
    // Add metadata the node component needs
    nodeType: node.nodeType,
    importance: node.importance,
  };

  return {
    id: node.id,
    type: node.nodeType, // Maps directly to a custom node type registered in DiagramRenderer
    position: { x: 0, y: 0 }, // Dagre will overwrite this
    data,
    // Disable default React Flow selection box — we handle selection ourselves
    selectable: true,
  };
}

/**
 * Convert a single schema edge into a React Flow edge.
 * Preserves label and edge type from the schema.
 */
function schemaEdgeToFlowEdge(edge: SchemaEdge): FlowEdge {
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: edge.label || undefined, // Don't render empty label elements
    type: edge.type, // 'default' | 'smoothstep' | 'step'
    animated: false,
    style: {
      stroke: 'rgba(206, 189, 255, 0.25)', // primary color at low opacity
      strokeWidth: 1.5,
    },
    labelStyle: {
      fill: '#cac4d4', // on-surface-variant
      fontSize: 11,
      fontFamily: 'JetBrains Mono, monospace',
    },
    labelBgStyle: {
      fill: '#1c1b1b', // surface-container-low
      fillOpacity: 0.8,
    },
  };
}

/**
 * Transform an entire DiagramSchema into React Flow nodes and edges.
 * Returns both arrays — pass them to the layout engine before rendering.
 */
export function schemaToFlow(schema: DiagramSchema): {
  nodes: FlowNode[];
  edges: FlowEdge[];
} {
  const nodes = schema.nodes.map(schemaNodeToFlowNode);
  const edges = schema.edges.map(schemaEdgeToFlowEdge);
  return { nodes, edges };
}
