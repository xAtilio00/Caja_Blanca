import React from 'react';
import { GFC_EDGES, GFC_NODES, GRAPH_REGIONS, GfcNode, ExecutionStep } from '../data/whiteBoxModel';

interface ControlFlowGraphProps {
  steps: ExecutionStep[];
  currentStepIndex: number;
  selectedNodeId: string | null;
  onSelectNode: (node: GfcNode) => void;
  showRegions?: boolean;
  selectedRegionId?: string | null;
  onSelectRegion?: (regionId: string) => void;
  highlightPredicates?: boolean;
  largeText?: boolean;
}

export const ControlFlowGraph: React.FC<ControlFlowGraphProps> = ({
  steps,
  currentStepIndex,
  selectedNodeId,
  onSelectNode,
  showRegions = false,
  selectedRegionId = null,
  onSelectRegion,
  highlightPredicates = false,
  largeText = false,
}) => {
  const activeStep = steps[currentStepIndex] ?? steps[0];
  const traversedSteps = steps.slice(0, currentStepIndex + 1);
  const traversedNodeIds = new Set(traversedSteps.map((s) => s.nodeId));
  const traversedEdgeIds = new Set(
    traversedSteps.map((s) => s.edgeIdFromPrev).filter((id): id is string => Boolean(id))
  );
  const activeEdgeId = activeStep?.edgeIdFromPrev ?? null;

  const stepOrderByNode = new Map<string, number>();
  traversedSteps.forEach((s, idx) => {
    stepOrderByNode.set(s.nodeId, idx + 1);
  });

  const getLabelCoords = (node: GfcNode): { x: number; y: number; anchor: 'start' | 'end' | 'middle' } => {
    switch (node.id) {
      case 'I':
        return { x: node.x + 24, y: node.y + 4, anchor: 'start' };
      case '4':
        return { x: node.x + 24, y: node.y - 12, anchor: 'start' };
      case '8':
        return { x: node.x + 24, y: node.y - 10, anchor: 'start' };
      case '10':
        return { x: node.x + 14, y: node.y - 22, anchor: 'start' };
      case '11':
        return { x: node.x + 24, y: node.y - 10, anchor: 'start' };
      case '15':
        return { x: node.x + 24, y: node.y + 4, anchor: 'start' };
      case 'F':
        return { x: node.x + 24, y: node.y + 10, anchor: 'start' };
      default:
        return { x: node.x - 24, y: node.y + 4, anchor: 'end' };
    }
  };

  const getShortCodeText = (node: GfcNode): string => {
    switch (node.id) {
      case 'I':
        return 'Inicio (I)';
      case '1':
        return '1: a <= 0';
      case '2':
        return '2: b <= 0';
      case '3':
        return '3: c <= 0';
      case '4':
        return 'return "Invalido"';
      case '5':
        return '5: a + b <= c';
      case '6':
        return '6: a + c <= b';
      case '7':
        return '7: b + c <= a';
      case '8':
        return 'return "No es triangulo"';
      case '9':
        return '9: a == b';
      case '10':
        return '10: b == c';
      case '11':
        return 'return "Equilatero"';
      case '12':
        return '12: a == b';
      case '13':
        return '13: b == c';
      case '14':
        return '14: a == c';
      case '15':
        return 'return "Isosceles"';
      case '16':
        return '16: return "Escaleno"';
      case 'F':
        return 'Fin (F)';
      default:
        return node.shortLabel;
    }
  };

  return (
    <div className="relative w-full flex items-center justify-center">
      <svg
        viewBox="0 0 650 830"
        className="w-full max-w-[650px] h-auto select-none"
        role="img"
        aria-label="Grafo de Flujo de Control de la función tipo_triangulo"
      >
        <defs>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#94A3B8" />
          </marker>
          <marker id="arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#059669" />
          </marker>
          <marker id="arrow-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0284C7" />
          </marker>
          <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0F172A" />
          </marker>
        </defs>

        {/* Subtle outer boundary frame when regions mode is shown */}
        {showRegions && (
          <rect
            x="16"
            y="10"
            width="622"
            height="810"
            rx="14"
            fill="none"
            stroke="#CBD5E1"
            strokeDasharray="5 5"
            strokeWidth="1.25"
          />
        )}

        {/* Edges */}
        <g>
          {GFC_EDGES.map((edge) => {
            const isTraversed = traversedEdgeIds.has(edge.id);
            const isCurrentEdge = activeEdgeId === edge.id;

            let strokeColor = '#CBD5E1';
            let strokeWidth = 1.5;
            let marker = 'url(#arrow-muted)';

            if (isTraversed) {
              if (edge.branch === 'V') {
                strokeColor = '#059669';
                marker = 'url(#arrow-v)';
              } else if (edge.branch === 'F') {
                strokeColor = '#0284C7';
                marker = 'url(#arrow-f)';
              } else {
                strokeColor = '#0F172A';
                marker = 'url(#arrow-active)';
              }
              strokeWidth = isCurrentEdge ? 3 : 2.25;
            }

            return (
              <g key={edge.id}>
                {isCurrentEdge && (
                  <path
                    d={edge.pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeOpacity={0.22}
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={edge.pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  markerEnd={marker}
                  className="transition-colors duration-200"
                />
                {edge.branch && edge.labelX !== undefined && edge.labelY !== undefined && (
                  <g>
                    <circle
                      cx={edge.labelX}
                      cy={edge.labelY - 3}
                      r="8"
                      fill="#F8FAFC"
                    />
                    <text
                      x={edge.labelX}
                      y={edge.labelY + 1}
                      textAnchor="middle"
                      className="font-mono font-semibold"
                      fontSize={largeText ? '11.5' : '10.5'}
                      fill={
                        isTraversed
                          ? edge.branch === 'V'
                            ? '#059669'
                            : '#0284C7'
                          : '#64748B'
                      }
                    >
                      {edge.branch}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Region overlays (Method 3: V(G) = 12 Regiones) */}
        {showRegions && (
          <g>
            {GRAPH_REGIONS.map((region) => {
              const isSelected = selectedRegionId === region.id;
              return (
                <g
                  key={region.id}
                  className="cursor-pointer"
                  onClick={() => onSelectRegion?.(region.id)}
                >
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r="14"
                    fill={isSelected ? '#0284C7' : '#FFFFFF'}
                    stroke={isSelected ? '#0284C7' : '#94A3B8'}
                    strokeWidth={isSelected ? 2 : 1.25}
                  />
                  <text
                    x={region.x}
                    y={region.y + 4}
                    textAnchor="middle"
                    className="font-mono font-semibold"
                    fontSize="11"
                    fill={isSelected ? '#FFFFFF' : '#334155'}
                  >
                    {region.id}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* Nodes */}
        <g>
          {GFC_NODES.map((node) => {
            const isCurrent = activeStep?.nodeId === node.id;
            const isTraversed = traversedNodeIds.has(node.id);
            const isSelected = selectedNodeId === node.id;
            const isPredicate = node.kind === 'decision';

            let fill = '#FFFFFF';
            let stroke = '#94A3B8';
            let textColor = '#334155';

            if (node.kind === 'start' || node.kind === 'end') {
              fill = isTraversed ? '#0F172A' : '#334155';
              stroke = '#0F172A';
              textColor = '#FFFFFF';
            } else if (node.kind === 'decision') {
              if (isTraversed) {
                fill = '#0284C7';
                stroke = '#0369A1';
                textColor = '#FFFFFF';
              } else {
                fill = '#F0F9FF';
                stroke = highlightPredicates ? '#0284C7' : '#7DD3FC';
                textColor = '#0369A1';
              }
            } else if (node.kind === 'process') {
              if (isTraversed) {
                const isErrorReturn = node.id === '4' || node.id === '8';
                fill = isErrorReturn ? '#D97706' : '#059669';
                stroke = isErrorReturn ? '#B45309' : '#047857';
                textColor = '#FFFFFF';
              } else {
                fill = '#ECFDF5';
                stroke = '#6EE7B7';
                textColor = '#047857';
              }
            }

            const labelPos = getLabelCoords(node);

            return (
              <g
                key={node.id}
                className="cursor-pointer group"
                onClick={() => onSelectNode(node)}
                role="button"
                tabIndex={0}
                aria-label={`${node.roleTitle}: ${node.shortLabel}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNode(node);
                  }
                }}
              >
                {/* Current step focal ring */}
                {isCurrent && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="23"
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Predicate highlight mode ring */}
                {highlightPredicates && isPredicate && !isCurrent && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="21"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="1.5"
                    strokeOpacity={0.55}
                  />
                )}

                {/* Selected node ring */}
                {isSelected && !isCurrent && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="21"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2"
                  />
                )}

                {/* Main node circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="16"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isCurrent || isTraversed ? 2.25 : 1.5}
                  className="transition-colors duration-200"
                />

                {/* Node ID */}
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  className="font-mono font-semibold pointer-events-none"
                  fontSize="12"
                  fill={textColor}
                >
                  {node.codeLabel}
                </text>

                {/* Node label */}
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor={labelPos.anchor}
                  className={`font-mono pointer-events-none transition-colors duration-200 ${
                    isCurrent || isTraversed ? 'font-semibold' : 'font-normal'
                  }`}
                  fontSize={largeText ? '12.5' : '11.5'}
                  fill={isCurrent ? '#0F172A' : isTraversed ? '#1E293B' : '#64748B'}
                  style={{ paintOrder: 'stroke', stroke: '#F8FAFC', strokeWidth: 4, strokeLinejoin: 'round' }}
                >
                  {getShortCodeText(node)}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
