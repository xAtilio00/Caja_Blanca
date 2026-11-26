import React from 'react';
import { PYTHON_LINES, GfcNode } from '../data/whiteBoxModel';

interface PythonCodePanelProps {
  activeNode: GfcNode | undefined;
  largeText?: boolean;
}

export const PythonCodePanel: React.FC<PythonCodePanelProps> = ({ activeNode, largeText = false }) => {
  const renderLineWithHighlight = (lineNumber: number, text: string) => {
    if (!activeNode || activeNode.codeLineIndex !== lineNumber || !activeNode.highlightToken) {
      return <span>{text}</span>;
    }

    const token = activeNode.highlightToken;
    // Special handling when node 9 vs node 12 share 'a == b' on different lines (line 6 vs line 8), already disambiguated by lineNumber!
    const idx = text.indexOf(token);
    if (idx === -1) {
      return <span>{text}</span>;
    }

    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + token.length);
    const after = text.slice(idx + token.length);

    return (
      <>
        <span>{before}</span>
        <mark className="bg-sky-100 text-sky-900 font-semibold px-1 py-0.5 rounded border border-sky-300">
          {match}
        </mark>
        <span>{after}</span>
      </>
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">Módulo Python asignado</span>
        <span className="text-xs font-mono text-slate-500">
          {activeNode ? `Nodo ${activeNode.codeLabel} · Línea ${activeNode.codeLineIndex}` : 'tipo_triangulo(a, b, c)'}
        </span>
      </div>
      <div className={`p-4 font-mono overflow-x-auto ${largeText ? 'text-sm leading-7' : 'text-[13px] leading-6'}`}>
        {PYTHON_LINES.map((line) => {
          const isActiveLine = activeNode?.codeLineIndex === line.lineNumber;
          return (
            <div
              key={line.lineNumber}
              className={`flex items-baseline gap-3 px-2 rounded transition-colors duration-150 ${
                isActiveLine ? 'bg-slate-50 text-slate-900' : 'text-slate-600'
              }`}
            >
              <span className="w-5 shrink-0 text-right text-xs text-slate-400 select-none tabular-nums">
                {line.lineNumber}
              </span>
              <span
                className="whitespace-pre"
                style={{ paddingLeft: `${line.indent * 1.25}rem` }}
              >
                {renderLineWithHighlight(line.lineNumber, line.text)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
