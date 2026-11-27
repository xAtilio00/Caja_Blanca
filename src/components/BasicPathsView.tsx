import React, { useState } from 'react';
import { Play, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BASIC_PATHS, GFC_EDGES, ExecutionStep, BasicPath, TEST_CASES, TestCase } from '../data/whiteBoxModel';
import { ControlFlowGraph } from './ControlFlowGraph';

interface BasicPathsViewProps {
  onSimulatePath: (testCase: TestCase) => void;
  largeText?: boolean;
}

function buildStepsForPath(path: BasicPath): ExecutionStep[] {
  return path.nodes.map((nodeId, idx) => {
    const prevNodeId = idx > 0 ? path.nodes[idx - 1] : null;
    const edge = prevNodeId
      ? GFC_EDGES.find((e) => e.from === prevNodeId && e.to === nodeId)
      : undefined;

    return {
      stepIndex: idx,
      nodeId,
      edgeIdFromPrev: edge ? edge.id : null,
      branchTaken: edge ? edge.branch : null,
      conditionText: path.label,
      evaluatedResult: null,
      explanation: path.summary,
    };
  });
}

export const BasicPathsView: React.FC<BasicPathsViewProps> = ({
  onSimulatePath,
  largeText = false,
}) => {
  const [selectedPathId, setSelectedPathId] = useState<number>(1);
  const selectedPath = BASIC_PATHS.find((p) => p.id === selectedPathId) ?? BASIC_PATHS[0];
  const pathSteps = buildStepsForPath(selectedPath);
  const matchingCase = TEST_CASES.find((tc) => tc.pathId === selectedPath.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive Graph showing the selected Basic Path */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {selectedPath.label} en el GFC
            </h2>
            <p className="text-xs font-mono text-slate-500 mt-0.5">
              {selectedPath.nodes.join(' → ')}
            </p>
          </div>

          {matchingCase && selectedPath.reachable ? (
            <button
              type="button"
              onClick={() => onSimulatePath(matchingCase)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              Simular paso a paso
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              Camino inválido (no factible)
            </span>
          )}
        </div>

        {!selectedPath.reachable && (
          <div className="mb-4 p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
            <strong>Imposible entrar al Nodo 15:</strong> el Nodo 9 y el Nodo 12 comparan lo mismo (<code className="font-mono">a == b</code>). Si el 9 da Falso, el 12 también da Falso.
          </div>
        )}

        <ControlFlowGraph
          steps={pathSteps}
          currentStepIndex={pathSteps.length - 1}
          selectedNodeId={null}
          onSelectNode={() => {}}
          largeText={largeText}
        />
      </div>

      {/* Right List of the 12 Basic Paths */}
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-900">
              Conjunto de 12 Caminos Básicos
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              11 válidos · 1 no factible
            </span>
          </div>
          <p className={`mt-1 text-slate-600 ${largeText ? 'text-base' : 'text-sm'}`}>
            Cada camino corresponde a una ruta linealmente independiente determinada por V(G) = 12. Selecciona cualquiera para visualizar su recorrido exacto.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {BASIC_PATHS.map((path) => {
            const isSelected = path.id === selectedPathId;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => setSelectedPathId(path.id)}
                className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer ${
                  isSelected
                    ? path.reachable
                      ? 'bg-sky-50/70'
                      : 'bg-amber-50/70'
                    : path.reachable
                    ? 'hover:bg-slate-50'
                    : 'bg-amber-50/30 hover:bg-amber-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {path.label}
                    </span>
                    <span className={`font-mono text-xs ${path.reachable ? 'text-slate-600' : 'line-through text-slate-400'}`}>
                      {path.nodes.join(' → ')}
                    </span>
                  </div>

                  {path.reachable ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Ejecutable
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 shrink-0">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      No factible
                    </span>
                  )}
                </div>
                <p className={`mt-1 text-slate-600 ${largeText ? 'text-sm' : 'text-xs'}`}>
                  {path.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
