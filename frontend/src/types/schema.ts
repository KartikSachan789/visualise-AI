// types/schema.ts
// TypeScript types that strictly mirror Universal Diagram Schema v1.0.
// These are the single source of truth for all schema-related types in the frontend.

export type DiagramType = 'mind_map' | 'flowchart' | 'architecture';

export type NodeType =
  | 'topic'
  | 'concept'
  | 'note'
  | 'process'
  | 'decision'
  | 'actor'
  | 'service'
  | 'database';

export type EdgeType = 'default' | 'smoothstep' | 'step';

export interface NodeData {
  title: string;
  description: string;
  content: string[];
}

export interface SchemaNode {
  id: string;
  nodeType: NodeType;
  parentId: string | null;
  importance: number; // 1–5
  data: NodeData;
}

export interface SchemaEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: EdgeType;
}

export interface DiagramSchema {
  id: string;
  diagramType: DiagramType;
  title: string;
  nodes: SchemaNode[];
  edges: SchemaEdge[];
}
