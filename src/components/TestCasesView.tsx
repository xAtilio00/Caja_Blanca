import React, { useState } from 'react';
import { Play, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { TEST_CASES, TestCase } from '../data/whiteBoxModel';

interface TestCasesViewProps {
  onLoadCaseInSimulator: (testCase: TestCase) => void;
  largeText?: boolean;
}

type OutcomeFilter = 'all' | 'Invalido' | 'No es triangulo' | 'Equilatero' | 'Isosceles' | 'Escaleno' | 'No Pasa';

export const TestCasesView: React.FC<TestCasesViewProps> = ({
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
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Casos de Prueba para Verificar el Módulo (CP-01 a CP-12)
            </h2>
            <p className={`text-slate-600 mt-1 ${largeText ? 'text-base' : 'text-sm'}`}>
              Entradas diseñadas sobre los caminos básicos para validar cada decisión. Haz clic en <strong>Simular</strong> para ejecutar cualquier caso en el grafo.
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

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                <th className="py-3.5 px-4 whitespace-nowrap">ID Caso</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Camino</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Entrada (a, b, c)</th>
                <th className="py-3.5 px-4">Condición evaluada</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Salida Esperada</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Salida Obtenida</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Estado</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredCases.map((tc) => {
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
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      Camino {tc.pathId}
                    </td>
                    <td className="py-3.5 px-4 font-mono whitespace-nowrap tabular-nums">
                      {isPass ? (
                        <span className="text-slate-900">({tc.a}, {tc.b}, {tc.c})</span>
                      ) : (
                        <div>
                          <span className="line-through text-slate-400">({tc.a}, {tc.b}, {tc.c})</span>
                          <span className="block font-sans text-[11px] font-medium text-amber-700">
                            No factible (inválido)
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                      {tc.conditionsSummary}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-800 whitespace-nowrap">
                      {tc.expectedOutput}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-800 whitespace-nowrap">
                      {tc.obtainedOutput}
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
                      {isPass ? (
                        <button
                          type="button"
                          onClick={() => onLoadCaseInSimulator(tc)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Simular
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">
                          No ejecutable
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Nota técnica sobre CP-09 (No factible)
          </h3>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            Este camino no es factible porque el <strong>Nodo 9</strong> y el <strong>Nodo 12</strong> evalúan exactamente la misma comparación (<code className="font-mono">a == b</code>). Resulta imposible obtener Falso en el Nodo 9 y Verdadero en el Nodo 12, por lo que ingresar <span className="font-mono text-slate-800">(4, 4, 6)</span> es inválido para recorrer el Camino 9.
          </p>
        </div>
      </div>
    </div>
  );
};
