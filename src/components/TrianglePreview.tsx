import React from 'react';

interface TrianglePreviewProps {
  a: number;
  b: number;
  c: number;
  finalOutput: string;
  triangleValid: boolean;
}

export const TrianglePreview: React.FC<TrianglePreviewProps> = ({
  a,
  b,
  c,
  finalOutput,
  triangleValid,
}) => {
  // Compute triangle vertices cleanly when valid
  const renderGeometry = () => {
    if (a <= 0 || b <= 0 || c <= 0) {
      return (
        <svg viewBox="0 0 220 110" className="w-full h-28">
          <line x1="30" y1="68" x2="190" y2="68" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="110" cy="68" r="5" fill="#D97706" />
          <text x="110" y="45" textAnchor="middle" className="font-mono text-[11px]" fill="#B45309">
            Lado ≤ 0 detectado ({a <= 0 ? `a=${a}` : b <= 0 ? `b=${b}` : `c=${c}`})
          </text>
          <text x="110" y="92" textAnchor="middle" className="text-[11px]" fill="#64748B">
            Longitud física imposible
          </text>
        </svg>
      );
    }

    if (!triangleValid) {
      // Show broken inequality visually
      const maxSide = Math.max(a, b, c);
      const scale = 150 / maxSide;
      const totalBar = maxSide * scale;
      const sumOthers = a + b + c - maxSide;
      const othersBar = sumOthers * scale;

      return (
        <svg viewBox="0 0 220 110" className="w-full h-28">
          <line x1="35" y1="44" x2={35 + totalBar} y2="44" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <text x={35 + totalBar / 2} y="34" textAnchor="middle" className="font-mono text-[10px]" fill="#475569">
            lado mayor = {maxSide}
          </text>
          <line x1="35" y1="68" x2={35 + othersBar} y2="68" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <text x={35 + Math.max(othersBar / 2, 45)} y="86" textAnchor="middle" className="font-mono text-[10px]" fill="#B45309">
            suma otros dos = {sumOthers} (no cierra)
          </text>
        </svg>
      );
    }

    // Valid triangle using Law of Cosines with base = c
    const base = c;
    const cosA = (b * b + c * c - a * a) / (2 * b * c);
    const clampedCosA = Math.max(-1, Math.min(1, cosA));
    const sinA = Math.sqrt(1 - clampedCosA * clampedCosA);

    const p1 = { x: 0, y: 0 };
    const p2 = { x: base, y: 0 };
    const p3 = { x: b * clampedCosA, y: -b * sinA };

    const minX = Math.min(p1.x, p2.x, p3.x);
    const maxX = Math.max(p1.x, p2.x, p3.x);
    const minY = Math.min(p1.y, p2.y, p3.y);
    const maxY = Math.max(p1.y, p2.y, p3.y);

    const width = maxX - minX || 1;
    const height = maxY - minY || 1;
    const scale = Math.min(130 / width, 72 / height);

    const offsetX = 110 - ((minX + maxX) / 2) * scale;
    const offsetY = 58 - ((minY + maxY) / 2) * scale;

    const sx = (x: number) => offsetX + x * scale;
    const sy = (y: number) => offsetY + y * scale;

    const A = { x: sx(p1.x), y: sy(p1.y) };
    const B = { x: sx(p2.x), y: sy(p2.y) };
    const C = { x: sx(p3.x), y: sy(p3.y) };

    return (
      <svg viewBox="0 0 220 110" className="w-full h-28">
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="#ECFDF5"
          stroke="#059669"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Side c (bottom A-B) */}
        <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 + 13} textAnchor="middle" className="font-mono text-[10px] font-medium" fill="#047857">
          c={c}
        </text>
        {/* Side b (left A-C) */}
        <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2} textAnchor="end" className="font-mono text-[10px] font-medium" fill="#047857">
          b={b}
        </text>
        {/* Side a (right B-C) */}
        <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2} textAnchor="start" className="font-mono text-[10px] font-medium" fill="#047857">
          a={a}
        </text>
      </svg>
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-600">Resultado de salida</span>
        <span
          className={`text-xs font-mono font-semibold ${
            triangleValid ? 'text-emerald-700' : 'text-amber-700'
          }`}
        >
          return &quot;{finalOutput}&quot;
        </span>
      </div>
      {renderGeometry()}
    </div>
  );
};
