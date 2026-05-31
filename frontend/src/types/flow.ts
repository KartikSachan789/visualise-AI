// types/flow.ts
// Extended React Flow types that carry schema data through the diagram.

import type { Node, Edge } from '@xyflow/react';
import type { NodeType } from './schema';

// The data payload each custom node component receives via props.data
export interface FlowNodeData {
  title: string;
  description: string;
  content: string[];
  nodeType: NodeType;
  importance: number;
  [key: string]: unknown; // Required by @xyflow/react's NodeProps constraint
}

// React Flow node typed with our data shape
export type FlowNode = Node<FlowNodeData>;

// React Flow edge (no extension needed)
export type FlowEdge = Edge;
