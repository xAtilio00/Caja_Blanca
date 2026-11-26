import React, { useState } from 'react';
import { ControlFlowGraph } from './ControlFlowGraph';
import { GFC_EDGES, GFC_NODES, GRAPH_REGIONS, GfcNode, simulateExecution } from '../data/whiteBoxModel';

interface ComplexityViewProps {
  largeText?: boolean;
}

type MethodMode = 'formula' | 'predicates' | 'regions';

export const ComplexityView: React.FC<ComplexityViewProps> = ({ largeText = false }) => {
  const [activeMethod, setActiveMethod] = useState<MethodMode>('regions');
  const [selectedRegionId, setSelectedRegionId] = useState<string>('R1');
  const [selectedNode, setSelectedNode] = useState<GfcNode | null>(null);
  const [showInventory, setShowInventory] = useState<'none' | 'nodes' | 'edges'>('none');

  // Neutral baseline run so the graph structure stays clean
  const baseRun = simulateExecution(3, 4, 5);
  const selectedRegion = GRAPH_REGIONS.find((r) => r.id === selectedRegionId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive GFC Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {activeMethod === 'regions'
                ? 'Visualización de las 12 Regiones (R1–R12)'
                : activeMethod === 'predicates'
                ? '11 Nodos Predicado (Decisiones Simples)'
                : 'Estructura del Grafo: 18 Nodos y 28 Aristas'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeMethod === 'regions'
                ? 'Haz clic en cualquier etiqueta R1–R12 para ubicar la región topológica.'
                : activeMethod === 'predicates'
                ? 'Nodos resaltados con anillo azul corresponden a las 11 decisiones simples.'
                : 'Haz clic en cualquier nodo del grafo para inspeccionar su rol.'}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-600 tabular-nums">
            N = 18 · E = 28 · P = 11
          </span>
        </div>

        <ControlFlowGraph
          steps={activeMethod === 'formula' ? baseRun.steps : []}
          currentStepIndex={activeMethod === 'formula' ? baseRun.steps.length - 1 : -1}
          selectedNodeId={selectedNode?.id ?? null}
          onSelectNode={(node) => setSelectedNode(node)}
          showRegions={activeMethod === 'regions'}
          selectedRegionId={selectedRegionId}
          onSelectRegion={(id) => setSelectedRegionId(id)}
          highlightPredicates={activeMethod === 'predicates'}
          largeText={largeText}
        />
      </div>

      {/* Right Concrete Explanation & 3 Methods */}
      <div className="lg:col-span-5 space-y-6">
        {/* Big Metric Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Complejidad Ciclomática</p>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="text-4xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
                  V(G) = 12
                </span>
                <span className="text-sm font-medium text-amber-700">
                  Moderada (11–20)
                </span>
              </div>
            </div>
          </div>

          {/* Minimalist Scale Bar */}
          <div className="mt-5">
            <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono text-slate-500 mb-1.5">
              <span>1–10 Simple</span>
              <span className="text-center font-semibold text-amber-700">11–20 Moderada</span>
              <span className="text-right">&gt; 20 Compleja</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 h-2">
              <div className="bg-slate-200 rounded-l-full" />
              <div className="bg-amber-500 relative">
                <span
                  className="absolute -top-1 left-[20%] w-4 h-4 rounded-full bg-slate-900 border-2 border-white"
                  title="V(G) = 12"
                />
              </div>
              <div className="bg-slate-200 rounded-r-full" />
            </div>
          </div>

          <p className={`mt-4 text-slate-600 leading-relaxed ${largeText ? 'text-base' : 'text-sm'}`}>
            El valor 12 se debe a que las condiciones compuestas con <code className="font-mono text-slate-900">or</code> y{' '}
            <code className="font-mono text-slate-900">and</code> se dividen en <strong className="font-semibold text-slate-900">11 decisiones simples</strong>.
          </p>
        </div>

        {/* 3 Methods Selector */}
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          <button
            type="button"
            onClick={() => setActiveMethod('formula')}
            className={`w-full text-left p-5 transition-colors cursor-pointer ${
              activeMethod === 'formula' ? 'bg-sky-50/60' : 'hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Método 1 · Fórmula de Euler</span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                28 − 18 + 2 = 12
              </span>
            </div>
            <p className="mt-1.5 font-mono text-sm text-slate-800">
              V(G) = E − N + 2
            </p>
            <p className="mt-1 text-xs text-slate-600">
              28 aristas menos 18 nodos (16 de flujo + I + F) más 2.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveMethod('predicates')}
            className={`w-full text-left p-5 transition-colors cursor-pointer ${
              activeMethod === 'predicates' ? 'bg-sky-50/60' : 'hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Método 2 · Nodos Predicado</span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                11 + 1 = 12
              </span>
            </div>
            <p className="mt-1.5 font-mono text-sm text-slate-800">
              V(G) = P + 1
            </p>
            <p className="mt-1 text-xs text-slate-600">
              11 nodos que toman decisión (1, 2, 3, 5, 6, 7, 9, 10, 12, 13, 14) más 1.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveMethod('regions')}
            className={`w-full text-left p-5 transition-colors cursor-pointer ${
              activeMethod === 'regions' ? 'bg-sky-50/60' : 'hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Método 3 · Regiones del Grafo</span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                12 regiones
              </span>
            </div>
            <p className="mt-1.5 font-mono text-sm text-slate-800">
              V(G) = Regiones (R1 a R12)
            </p>
            <p className="mt-1 text-xs text-slate-600">
              11 áreas cerradas internas (R2–R12) más 1 región exterior (R1).
            </p>
          </button>
        </div>

        {/* Region or Node Inspector */}
        {activeMethod === 'regions' && selectedRegion && (
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-900">{selectedRegion.title}</span>
              <span className="text-xs font-mono text-sky-700">{selectedRegion.id} de 12</span>
            </div>
            <p className="text-sm text-slate-600">{selectedRegion.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {GRAPH_REGIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRegionId(r.id)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                    selectedRegionId === r.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedNode && activeMethod !== 'regions' && (
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">{selectedNode.roleTitle}</span>
              <span className="text-xs font-mono text-slate-500">Línea {selectedNode.codeLineIndex}</span>
            </div>
            <p className="mt-1 font-mono text-xs text-sky-700">{selectedNode.shortLabel}</p>
            <p className="mt-2 text-sm text-slate-600">{selectedNode.description}</p>
          </div>
        )}

        {/* Collapsible Reference List of N=18 and E=28 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">Detalle exacto del documento</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setShowInventory(showInventory === 'nodes' ? 'none' : 'nodes')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  showInventory === 'nodes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                18 Nodos
              </button>
              <button
                type="button"
                onClick={() => setShowInventory(showInventory === 'edges' ? 'none' : 'edges')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  showInventory === 'edges' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                28 Aristas
              </button>
            </div>
          </div>

          {showInventory === 'nodes' && (
            <div className="mt-3 max-h-56 overflow-y-auto divide-y divide-slate-100 border-t border-slate-100 pt-2">
              {GFC_NODES.map((n) => (
                <div key={n.id} className="py-1.5 flex items-baseline justify-between gap-3 text-xs">
                  <span className="font-mono font-semibold text-slate-900 shrink-0">Nodo {n.codeLabel}</span>
                  <span className="font-mono text-slate-600 truncate">{n.shortLabel}</span>
                </div>
              ))}
            </div>
          )}

          {showInventory === 'edges' && (
            <div className="mt-3 max-h-56 overflow-y-auto divide-y divide-slate-100 border-t border-slate-100 pt-2">
              {GFC_EDGES.map((e) => (
                <div key={e.id} className="py-1.5 flex items-baseline justify-between gap-3 text-xs">
                  <span className="font-mono font-semibold text-slate-900 shrink-0">
                    {e.id} ({e.from}→{e.to})
                  </span>
                  <span className="text-slate-600 truncate">{e.description}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
