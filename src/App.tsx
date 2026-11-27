import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Maximize2,
  Minimize2,
  Check,
  X,
  Layers,
} from 'lucide-react';
import {
  GFC_NODES,
  GfcNode,
  TEST_CASES,
  TestCase,
  simulateExecution,
} from './data/whiteBoxModel';
import { ControlFlowGraph } from './components/ControlFlowGraph';
import { PythonCodePanel } from './components/PythonCodePanel';
import { TrianglePreview } from './components/TrianglePreview';
import { ComplexityView } from './components/ComplexityView';
import { BasicPathsView } from './components/BasicPathsView';
import { TestCasesView } from './components/TestCasesView';
import { SynthesisView } from './components/SynthesisView';

type TabId = 'simulator' | 'complexity' | 'paths' | 'cases' | 'synthesis';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('simulator');
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  // Inputs (a, b, c) — start with Escaleno (3, 4, 5) or CP-04 (1, 2, 5)
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(4);
  const [c, setC] = useState<number>(5);
  const [activePresetId, setActivePresetId] = useState<string>('CP-12');

  // Step-by-step simulation state
  const simulation = useMemo(() => simulateExecution(a, b, c), [a, b, c]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(simulation.steps.length - 1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Graph inspection overlays
  const [selectedNode, setSelectedNode] = useState<GfcNode | null>(null);
  const [showRegionsInSim, setShowRegionsInSim] = useState<boolean>(false);
  const [selectedRegionId, setSelectedRegionId] = useState<string>('R1');

  // Keep step index valid when inputs change
  const applyInputs = (nextA: number, nextB: number, nextC: number, presetId = '') => {
    setIsPlaying(false);
    setSelectedNode(null);
    setA(nextA);
    setB(nextB);
    setC(nextC);
    setActivePresetId(presetId);
    const nextSim = simulateExecution(nextA, nextB, nextC);
    setCurrentStepIndex(0);
    // Automatically start stepping if triggered by preset/play, or keep at step 0 for clear walk-through
    return nextSim;
  };

  const handleLoadTestCase = (tc: TestCase) => {
    setActiveTab('simulator');
    applyInputs(tc.a, tc.b, tc.c, tc.id);
    setIsPlaying(true);
  };

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStepIndex >= simulation.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCurrentStepIndex((prev) => Math.min(prev + 1, simulation.steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIndex, simulation.steps.length]);

  // Keyboard navigation for oral presentation (Left / Right arrows)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'simulator') return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setCurrentStepIndex((prev) => Math.min(prev + 1, simulation.steps.length - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, simulation.steps.length]);

  const currentStep = simulation.steps[currentStepIndex] ?? simulation.steps[0];
  const activeNode = GFC_NODES.find((n) => n.id === currentStep?.nodeId);
  const isAtEnd = currentStepIndex >= simulation.steps.length - 1;

  const quickExamples = [
    { label: 'Inválido', a: 0, b: 4, c: 5, presetId: 'CP-01' },
    { label: 'No triángulo', a: 1, b: 2, c: 5, presetId: 'CP-04' },
    { label: 'Equilátero', a: 2, b: 2, c: 2, presetId: 'CP-07' },
    { label: 'Isósceles', a: 5, b: 5, c: 7, presetId: 'CP-08' },
    { label: 'Escaleno', a: 3, b: 4, c: 5, presetId: 'CP-12' },
  ];

  const navItems: { id: TabId; label: string }[] = [
    { id: 'simulator', label: 'Simulador GFC' },
    { id: 'complexity', label: 'Complejidad V(G)' },
    { id: 'paths', label: 'Caminos Básicos' },
    { id: 'cases', label: 'Casos de Prueba' },
    { id: 'synthesis', label: 'Síntesis' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('simulator')}
            className="text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Pruebas de Caja Blanca
          </button>

          {/* Zone 2: 4 single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 h-full" aria-label="Secciones de Caja Blanca">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`h-full inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setPresentationMode((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                presentationMode
                  ? 'bg-sky-700 text-white hover:bg-sky-800'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {presentationMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Vista Estándar
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Modo Exposición
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
                activeTab === item.id ? 'text-slate-900 underline underline-offset-4' : 'text-slate-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1320px] w-full mx-auto px-6 py-8">
        {/* Focused Module Context Header (concise, zero clutter) */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div>
            <h1 className={`font-semibold tracking-tight text-slate-900 text-balance ${presentationMode ? 'text-2xl' : 'text-xl'}`}>
              Función <span className="font-mono">tipo_triangulo(a, b, c)</span>
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Simulación de flujo interno con condiciones simples · 18 nodos · 28 aristas · Complejidad V(G) = 12
            </p>
          </div>
          {activeTab === 'simulator' && (
            <span className="text-xs text-slate-500 font-mono">
              Atajo de exposición: teclas ← y → para avanzar pasos
            </span>
          )}
        </div>

        {activeTab === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Stage: Interactive GFC (~60%) */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="font-medium text-slate-900">Grafo de Flujo de Control</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-emerald-700 font-medium">V = Verdadero</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-sky-700 font-medium">F = Falso</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRegionsInSim((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    showRegionsInSim
                      ? 'bg-sky-50 border-sky-200 text-sky-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  {showRegionsInSim ? 'Ocultar 12 Regiones' : 'Ver 12 Regiones'}
                </button>
              </div>

              <ControlFlowGraph
                steps={simulation.steps}
                currentStepIndex={currentStepIndex}
                selectedNodeId={selectedNode?.id ?? null}
                onSelectNode={(node) => setSelectedNode(node)}
                showRegions={showRegionsInSim}
                selectedRegionId={selectedRegionId}
                onSelectRegion={(id) => setSelectedRegionId(id)}
                largeText={presentationMode}
              />

              {/* Interactive Path Breadcrumb */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-600">
                    Camino básico ejecutado (Camino {simulation.matchedPathId})
                  </span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    Paso {currentStepIndex + 1} de {simulation.steps.length}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {simulation.steps.map((step, idx) => {
                    const isVisited = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    return (
                      <React.Fragment key={`${step.nodeId}-${idx}`}>
                        {idx > 0 && <span className="text-slate-300 text-xs">→</span>}
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setCurrentStepIndex(idx);
                          }}
                          className={`px-2 py-0.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-slate-900 text-white font-semibold'
                              : isVisited
                              ? 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {step.nodeId}
                        </button>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right Control & Explanation Deck (~40%) */}
            <aside className="lg:col-span-5 space-y-5">
              {/* 1. Inputs & Presets */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-900">1. Datos de entrada (a, b, c)</span>
                  <select
                    aria-label="Cargar caso de prueba del trabajo"
                    value={activePresetId}
                    onChange={(e) => {
                      const chosen = TEST_CASES.find((t) => t.id === e.target.value);
                      if (chosen) {
                        applyInputs(chosen.a, chosen.b, chosen.c, chosen.id);
                        setCurrentStepIndex(0);
                      }
                    }}
                    className="text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-600"
                  >
                    <option value="">Entrada libre</option>
                    {TEST_CASES.map((tc) => (
                      <option key={tc.id} value={tc.id} disabled={tc.status === 'No Pasa'}>
                        {tc.status === 'No Pasa'
                          ? `${tc.id}: No factible (Nodo 9 = Nodo 12)`
                          : `${tc.id}: (${tc.a}, ${tc.b}, ${tc.c}) — ${tc.expectedOutput.replace(/"/g, '')}`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Numeric Inputs */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Lado a', value: a, setter: (v: number) => applyInputs(v, b, c) },
                    { label: 'Lado b', value: b, setter: (v: number) => applyInputs(a, v, c) },
                    { label: 'Lado c', value: c, setter: (v: number) => applyInputs(a, b, v) },
                  ].map((field) => (
                    <div key={field.label} className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                      <label className="block text-xs text-slate-500 mb-1">{field.label}</label>
                      <input
                        type="number"
                        value={field.value}
                        onChange={(e) => {
                          const parsed = Number(e.target.value);
                          if (!Number.isNaN(parsed)) field.setter(parsed);
                        }}
                        className="w-full font-mono text-base font-semibold text-slate-900 bg-transparent focus:outline-none tabular-nums"
                      />
                    </div>
                  ))}
                </div>

                {/* 1-click Outcome Presets */}
                <div className="flex flex-wrap gap-1.5">
                  {quickExamples.map((ex) => {
                    const isSelected = a === ex.a && b === ex.b && c === ex.c;
                    return (
                      <button
                        key={ex.label}
                        type="button"
                        onClick={() => {
                          applyInputs(ex.a, ex.b, ex.c, ex.presetId);
                          setIsPlaying(true);
                        }}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {ex.label}
                      </button>
                    );
                  })}
                </div>

                {/* Playback Controls */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
                      }}
                      disabled={currentStepIndex === 0}
                      aria-label="Paso anterior"
                      className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isAtEnd) {
                          setCurrentStepIndex(0);
                          setIsPlaying(true);
                        } else {
                          setIsPlaying((p) => !p);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          Pausar
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          {isAtEnd ? 'Repetir' : 'Simular'}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStepIndex((prev) => Math.min(prev + 1, simulation.steps.length - 1));
                      }}
                      disabled={isAtEnd}
                      aria-label="Paso siguiente"
                      className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStepIndex(simulation.steps.length - 1);
                      }}
                      title="Ir al final del recorrido"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                      Final
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStepIndex(0);
                      }}
                      title="Reiniciar al nodo Inicio"
                      className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      aria-label="Reiniciar simulación"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. Concrete Step Explanation */}
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-500">
                    {activeNode ? activeNode.roleTitle : 'Ejecución actual'}
                  </span>
                  {currentStep?.evaluatedResult !== null && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono font-semibold ${
                        currentStep.evaluatedResult ? 'text-emerald-700' : 'text-sky-700'
                      }`}
                    >
                      {currentStep.evaluatedResult ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Verdadero (V)
                        </>
                      ) : (
                        <>
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          Falso (F)
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="font-mono text-sm font-semibold text-slate-900 mb-1.5">
                  {currentStep?.conditionText}
                </div>
                <p className={`text-slate-600 leading-relaxed ${presentationMode ? 'text-base' : 'text-sm'}`}>
                  {currentStep?.explanation}
                </p>

                {selectedNode && selectedNode.id !== activeNode?.id && (
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">Nodo inspeccionado ({selectedNode.codeLabel}): </span>
                    {selectedNode.description}
                  </div>
                )}
              </div>

              {/* 3. Synchronized Python Code */}
              <PythonCodePanel activeNode={activeNode} largeText={presentationMode} />

              {/* 4. Geometric Output Preview */}
              <TrianglePreview
                a={a}
                b={b}
                c={c}
                finalOutput={simulation.finalOutput}
                triangleValid={simulation.triangleValid}
              />
            </aside>
          </div>
        )}

        {activeTab === 'complexity' && <ComplexityView largeText={presentationMode} />}

        {activeTab === 'paths' && (
          <BasicPathsView
            onSimulatePath={handleLoadTestCase}
            largeText={presentationMode}
          />
        )}

        {activeTab === 'cases' && (
          <TestCasesView
            onLoadCaseInSimulator={handleLoadTestCase}
            largeText={presentationMode}
          />
        )}

        {activeTab === 'synthesis' && (
          <SynthesisView
            onGoToSimulator={() => setActiveTab('simulator')}
            largeText={presentationMode}
          />
        )}
      </main>
    </div>
  );
}
