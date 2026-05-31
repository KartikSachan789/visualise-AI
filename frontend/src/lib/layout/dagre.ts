// lib/layout/dagre.ts
// Applies Dagre automatic graph layout to React Flow nodes and edges.
// Called after schema transformation, before rendering.
// Dagre assigns x/y coordinates — the frontend never receives them from the backend.

import dagre from 'dagre';
import type { DiagramType } from '@/types/schema';
import type { FlowEdge, FlowNode } from '@/types/flow';

// Node dimensions per type — dagre needs these to calculate spacing
// These match the actual rendered sizes of each custom node component
const NODE_WIDTH = 220;
const NODE_HEIGHT = 100;

// Layout config differs by diagram type
const LAYOUT_CONFIG: Record<
  DiagramType,
  { rankdir: 'TB' | 'LR'; ranksep: number; nodesep: number }
> = {
  // Mind map: left-to-right hierarchy, generous spacing for readability
  mind_map: { rankdir: 'LR', ranksep: 80, nodesep: 40 },
  // Flowchart: top-to-bottom, tighter vertical flow
  flowchart: { rankdir: 'TB', ranksep: 100, nodesep: 60 },
  // Architecture: left-to-right, wide horizontal spread
  architecture: { rankdir: 'LR', ranksep: 130, nodesep: 60 },
};

/**
 * Apply Dagre layout to a set of React Flow nodes and edges.
 * Returns new node array with updated `position` values.
 * Edges are returned unchanged — dagre only affects node positions.
 *
 * @param nodes   React Flow nodes (positions will be overwritten)
 * @param edges   React Flow edges (passed through unchanged)
 * @param diagramType  Controls the layout direction and spacing
 */
export function applyDagreLayout(
  nodes: FlowNode[],
  edges: FlowEdge[],
  diagramType: DiagramType
): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const config = LAYOUT_CONFIG[diagramType];

  // Create a new directed graph
  const graph = new dagre.graphlib.Graph();
  graph.setDefaultEdgeLabel(() => ({}));
  graph.setGraph({
    rankdir: config.rankdir,
    ranksep: config.ranksep,
    nodesep: config.nodesep,
    marginx: 40,
    marginy: 40,
  });

  // Register every node with its dimensions
  nodes.forEach((node) => {
    graph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  // Register every edge
  edges.forEach((edge) => {
    graph.setEdge(edge.source, edge.target);
  });

  // Run the layout algorithm
  dagre.layout(graph);

  // Read back the computed positions and apply them to nodes
  const layoutedNodes = nodes.map((node) => {
    const { x, y } = graph.node(node.id);
    return {
      ...node,
      position: {
        // Dagre centres nodes on (x, y) — shift to top-left corner
        x: x - NODE_WIDTH / 2,
        y: y - NODE_HEIGHT / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}
