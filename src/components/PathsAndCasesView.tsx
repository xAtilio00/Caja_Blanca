import React, { useState } from 'react';
import { Play, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BASIC_PATHS, TEST_CASES, TestCase } from '../data/whiteBoxModel';

interface PathsAndCasesViewProps {
  onLoadCaseInSimulator: (testCase: TestCase) => void;
  largeText?: boolean;
}

type OutcomeFilter = 'all' | 'Invalido' | 'No es triangulo' | 'Equilatero' | 'Isosceles' | 'Escaleno' | 'No Pasa';

export const PathsAndCasesView: React.FC<PathsAndCasesViewProps> = ({
  onLoadCaseInSimulator,
  largeText = false,
}) => {
  const [filter, setFilter] = useState<OutcomeFilter>('all');

  const filteredCases = TEST_CASES.filter((tc) => {
    if (filter === 'all') return true;
    if (filter === 'No Pasa') return tc.status === 'No Pasa';
    return tc.expectedOutput.includes(filter);
  });

  const filters: { id: OutcomeFilter; label: string }[] = [
    { id: 'all', label: 'Todos (12)' },
    { id: 'Invalido', label: 'Inválido' },
    { id: 'No es triangulo', label: 'No es triángulo' },
    { id: 'Equilatero', label: 'Equilátero' },
    { id: 'Isosceles', label: 'Isósceles' },
    { id: 'Escaleno', label: 'Escaleno' },
    { id: 'No Pasa', label: 'No Pasa (CP-09)' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Concrete Summary + Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              12 Caminos Básicos y Casos de Prueba (CP-01 a CP-12)
            </h2>
            <p className={`text-slate-600 mt-1 ${largeText ? 'text-base' : 'text-sm'}`}>
              De los 12 caminos linealmente independientes, <strong className="font-semibold text-slate-900">11 son ejecutables</strong> y cubren todas las decisiones. Haz clic en cualquier fila para simularla paso a paso en el grafo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === f.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                <th className="py-3.5 px-4 whitespace-nowrap">Caso</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Camino Básico</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Entrada (a, b, c)</th>
                <th className="py-3.5 px-4">Condición evaluada</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Salida</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Estado</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredCases.map((tc) => {
                const pathObj = BASIC_PATHS.find((p) => p.id === tc.pathId);
                const isPass = tc.status === 'Pasa';
                return (
                  <tr
                    key={tc.id}
                    className={`transition-colors ${
                      isPass ? 'hover:bg-slate-50/80' : 'bg-amber-50/40 hover:bg-amber-50/70'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                      {tc.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-xs text-slate-800 whitespace-nowrap">
                        {pathObj?.nodes.join(' → ')}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {pathObj?.label}: {pathObj?.summary}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-900 whitespace-nowrap tabular-nums">
                      ({tc.a}, {tc.b}, {tc.c})
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                      {tc.conditionsSummary}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-800 whitespace-nowrap">
                      {tc.expectedOutput}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {isPass ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          Pasa
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
                          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          No Pasa
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onLoadCaseInSimulator(tc)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Simular
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Concrete Explanation of CP-09 / Camino 9 */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Nota técnica de exposición: ¿Por qué CP-09 (Camino 9) figura como &quot;No Pasa&quot;?
          </h3>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            El Camino 9 (<span className="font-mono text-slate-800">I → … → 9 → 12 → 15 → F</span>) exige que en el Nodo 9 (<code className="font-mono">a == b</code>) la rama sea <strong>Falsa</strong> y en el Nodo 12 (<code className="font-mono">a == b</code>) sea <strong>Verdadera</strong>. Como es la misma condición, resulta imposible lógicamente: al probar <span className="font-mono">(4, 4, 6)</span>, el programa recorre el <strong>Camino 8</strong> (<span className="font-mono">9(V) → 10(F) → 12(V)</span>). Por ello se identifican 12 caminos independientes teóricos y <strong>11 ejecutables</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};
