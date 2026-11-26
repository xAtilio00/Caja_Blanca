import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SynthesisViewProps {
  onGoToSimulator: () => void;
  largeText?: boolean;
}

export const SynthesisView: React.FC<SynthesisViewProps> = ({
  onGoToSimulator,
  largeText = false,
}) => {
  const points = [
    {
      index: '01',
      title: 'Análisis de la lógica interna',
      body: 'Se examinó la función tipo_triangulo(a, b, c) descomponiendo sus condiciones compuestas (or / and) en 11 decisiones simples y 18 nodos totales.',
    },
    {
      index: '02',
      title: 'Complejidad Ciclomática V(G) = 12',
      body: 'Verificada por tres métodos equivalentes: Aristas menos Nodos + 2 (28 − 18 + 2), Nodos Predicado + 1 (11 + 1) y 12 Regiones del Grafo. Corresponde a complejidad moderada (rango 11–20).',
    },
    {
      index: '03',
      title: 'Cobertura de Caminos Básicos',
      body: 'Se identificaron 12 caminos linealmente independientes, de los cuales 11 son ejecutables (Camino 9 es lógicamente inalcanzable por repetir a == b).',
    },
    {
      index: '04',
      title: 'Validación integral de salidas',
      body: 'Los casos de prueba verificaron lados inválidos (≤ 0), desigualdad triangular ("No es triangulo") y clasificación exacta en Equilátero, Isósceles y Escaleno.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <p className="text-xs font-medium text-sky-700">Conclusión de la prueba de caja blanca</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900 tracking-tight text-balance">
          Resumen directo para la exposición
        </h2>
        <p className={`mt-3 text-slate-600 leading-relaxed ${largeText ? 'text-base' : 'text-sm'}`}>
          Las pruebas de caja blanca permiten validar no solo qué devuelve el algoritmo, sino cada estructura de control y camino interno durante su ejecución.
        </p>

        {/* Key Numeric Trio */}
        <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <div className="text-3xl font-mono font-semibold text-slate-900 tabular-nums">18</div>
            <div className="text-xs text-slate-500 mt-1">Nodos totales (I..F)</div>
          </div>
          <div>
            <div className="text-3xl font-mono font-semibold text-slate-900 tabular-nums">28</div>
            <div className="text-xs text-slate-500 mt-1">Aristas dirigidas</div>
          </div>
          <div>
            <div className="text-3xl font-mono font-semibold text-sky-700 tabular-nums">12</div>
            <div className="text-xs text-slate-500 mt-1">Complejidad V(G)</div>
          </div>
          <div>
            <div className="text-3xl font-mono font-semibold text-emerald-700 tabular-nums">11 / 12</div>
            <div className="text-xs text-slate-500 mt-1">Caminos ejecutables</div>
          </div>
        </div>
      </div>

      {/* 4 Concrete Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {points.map((pt) => (
          <div key={pt.index} className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="text-xs font-mono font-semibold text-sky-700">{pt.index}.</div>
            <h3 className="mt-1.5 text-base font-semibold text-slate-900">{pt.title}</h3>
            <p className={`mt-2 text-slate-600 leading-relaxed ${largeText ? 'text-base' : 'text-sm'}`}>
              {pt.body}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToSimulator}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
        >
          Volver al Simulador GFC
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
