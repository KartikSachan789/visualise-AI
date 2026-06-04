// app/page.tsx
// Root page — state machine that renders the correct screen.
// welcome → loading → canvas
// All state lives in useDiagram. This file just wires screens together.

'use client';

import { ReactFlowProvider } from '@xyflow/react';

import { DiagramRenderer } from '@/components/diagram/DiagramRenderer';
import { InputPanel } from '@/components/input/InputPanel';
import { Header } from '@/components/layout/Header';
import { SideNav } from '@/components/layout/SideNav';
import { LoadingScreen } from '@/components/loading/LoadingScreen';
import { NodeDetailsPanel } from '@/components/panels/NodeDetailsPanel';
import { useDiagram } from '@/hooks/useDiagram';
import type { FlowNode } from '@/types/flow';
import { downloadHtml, downloadPng, downloadJpeg, downloadProjectJson } from '@/lib/utils/export';

export default function Page() {
  const {
    appState,
    inputText,
    diagramType,
    schema,
    flowNodes,
    flowEdges,
    selectedNode,
    error,
    setInputText,
    setDiagramType,
    selectNode,
    analyze,
    reset,
    onNodesChange,
    onEdgesChange,
    loadProject,
    rawState,
  } = useDiagram();

  const handleDownloadHtml = () => {
    if (schema?.title) {
      downloadHtml(schema.title);
    }
  };

  const handleDownloadPng = () => {
    if (schema?.title) {
      downloadPng(schema.title);
    }
  };

  const handleDownloadJpeg = () => {
    if (schema?.title) {
      downloadJpeg(schema.title);
    }
  };

  const handleDownloadJson = () => {
    if (schema?.title) {
      downloadProjectJson(schema.title, rawState);
    }
  };

  // ── LOADING SCREEN ──────────────────────────────────────────────────────────
  if (appState === 'loading') {
    return <LoadingScreen />;
  }

  // ── WELCOME SCREEN ──────────────────────────────────────────────────────────
  if (appState === 'welcome') {
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SideNav appState={appState} onReset={reset} />

        <main className="md:pl-20 flex-1 flex flex-col items-center justify-center relative min-h-screen px-8">
          {/* Atmospheric background glow — from Stitch welcome screen */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[820px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

          <InputPanel
            value={inputText}
            onChange={setInputText}
            onSubmit={analyze}
            error={error}
            diagramType={diagramType}
            onDiagramTypeChange={setDiagramType}
            onOpenProject={loadProject}
          />
        </main>
      </div>
    );
  }

  // ── CANVAS SCREEN ───────────────────────────────────────────────────────────
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <SideNav appState={appState} onReset={reset} />

      <main
        className="md:ml-20 flex-1 flex flex-col h-full relative"
        style={{
          background: 'radial-gradient(ellipse at top, #1c1b1b 0%, #131313 60%)',
        }}
      >
        <Header
          title={schema?.title ?? 'Diagram'}
          onReset={reset}
          onDownloadHtml={handleDownloadHtml}
          onDownloadPng={handleDownloadPng}
          onDownloadJpeg={handleDownloadJpeg}
          onDownloadJson={handleDownloadJson}
        />

        <div className="flex-1 flex overflow-hidden">
          {/* React Flow canvas — must be wrapped in ReactFlowProvider */}
          <ReactFlowProvider>
            <div className="flex-1 relative">
              <DiagramRenderer
                nodes={flowNodes}
                edges={flowEdges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={(node: FlowNode) => selectNode(node)}
                onPaneClick={() => selectNode(null)}
              />

              {/* Stitch zoom controls overlay — preserved exactly */}
              <div className="absolute bottom-8 right-8 flex items-center bg-surface-container-low/60 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-lg z-20">
                <button
                  aria-label="Zoom out"
                  className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded-full transition-colors"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>remove</span>
                </button>
                <span className="font-mono text-[12px] text-on-surface-variant px-2">100%</span>
                <button
                  aria-label="Zoom in"
                  className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded-full transition-colors"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
                </button>
                <div className="w-[1px] h-4 bg-white/10 mx-1" />
                <button
                  aria-label="Fit to screen"
                  className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded-full transition-colors"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>fit_screen</span>
                </button>
              </div>
            </div>
          </ReactFlowProvider>

          {/* Node details panel — slides in when a node is selected */}
          <NodeDetailsPanel node={selectedNode} onClose={() => selectNode(null)} />
        </div>
      </main>
    </div>
  );
}
