// hooks/useDiagram.ts
// Central state hook for the entire application.
// Manages the state machine: welcome → loading → canvas
// Keeps all async logic out of components.

'use client';

import { useCallback, useState } from 'react';
import { analyzeText } from '@/lib/api/analyze';
import { applyDagreLayout } from '@/lib/layout/dagre';
import { schemaToFlow } from '@/lib/transformers/schemaToFlow';
import type { DiagramSchema } from '@/types/schema';
import type { FlowEdge, FlowNode } from '@/types/flow';
import { applyNodeChanges, applyEdgeChanges, type NodeChange, type EdgeChange } from '@xyflow/react';

// The three states of the app
export type AppState = 'welcome' | 'loading' | 'canvas';

interface DiagramHookState {
  appState: AppState;
  inputText: string;
  diagramType: string;
  schema: DiagramSchema | null;
  flowNodes: FlowNode[];
  flowEdges: FlowEdge[];
  selectedNode: FlowNode | null;
  error: string | null;
}

export function useDiagram() {
  const [state, setState] = useState<DiagramHookState>({
    appState: 'welcome',
    inputText: '',
    diagramType: 'auto',
    schema: null,
    flowNodes: [],
    flowEdges: [],
    selectedNode: null,
    error: null,
  });

  // Update just the input text as the user types
  const setInputText = useCallback((text: string) => {
    setState((prev) => ({ ...prev, inputText: text }));
  }, []);

  // Update selected diagram type
  const setDiagramType = useCallback((type: string) => {
    setState((prev) => ({ ...prev, diagramType: type }));
  }, []);

  // Select a node when clicked on the canvas
  const selectNode = useCallback((node: FlowNode | null) => {
    setState((prev) => ({ ...prev, selectedNode: node }));
  }, []);

  // Go back to the welcome screen from the canvas
  const reset = useCallback(() => {
    setState({
      appState: 'welcome',
      inputText: '',
      diagramType: 'auto',
      schema: null,
      flowNodes: [],
      flowEdges: [],
      selectedNode: null,
      error: null,
    });
  }, []);

  // Handle node dragging/selection natively
  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setState((prev) => ({
      ...prev,
      flowNodes: applyNodeChanges(changes, prev.flowNodes) as FlowNode[],
    }));
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setState((prev) => ({
      ...prev,
      flowEdges: applyEdgeChanges(changes, prev.flowEdges) as FlowEdge[],
    }));
  }, []);

  // Load an entire project from JSON
  const loadProject = useCallback((projectState: any) => {
    setState({
      ...projectState,
      appState: 'canvas', // Jump straight to canvas
    });
  }, []);

  // Main action: submit text → call API → transform → layout → show canvas
  const analyze = useCallback(async (text: string, type?: string) => {
    if (!text.trim()) return;

    const finalType = type ?? state.diagramType;

    // Transition to loading state
    setState((prev) => ({
      ...prev,
      appState: 'loading',
      error: null,
      inputText: text,
      diagramType: finalType,
    }));

    try {
      // Stage 1: Call the backend AI pipeline
      const schema = await analyzeText(text, finalType);

      // Stage 2: Transform schema → React Flow nodes & edges
      const { nodes, edges } = schemaToFlow(schema);

      // Stage 3: Apply Dagre layout — assigns real x/y positions
      const { nodes: layoutedNodes, edges: layoutedEdges } = applyDagreLayout(
        nodes,
        edges,
        schema.diagramType
      );

      // Transition to canvas state with everything ready
      setState((prev) => ({
        ...prev,
        appState: 'canvas',
        schema,
        flowNodes: layoutedNodes,
        flowEdges: layoutedEdges,
        selectedNode: null,
      }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong.';
      setState((prev) => ({
        ...prev,
        appState: 'welcome', // Go back to input so user can retry
        error: message,
      }));
    }
  }, [state.diagramType]);

  return {
    ...state,
    rawState: state,
    setInputText,
    setDiagramType,
    selectNode,
    analyze,
    reset,
    onNodesChange,
    onEdgesChange,
    loadProject,
  };
}
