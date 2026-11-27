export type NodeKind = 'start' | 'decision' | 'process' | 'end';

export interface GfcNode {
  id: string;
  codeLabel: string;
  shortLabel: string;
  roleTitle: string;
  description: string;
  kind: NodeKind;
  x: number;
  y: number;
  sideLabelPos: 'left' | 'right' | 'top' | 'bottom';
  codeLineIndex: number;
  highlightToken?: string;
}

export interface GfcEdge {
  id: string;
  num: number;
  from: string;
  to: string;
  branch: 'V' | 'F' | null;
  description: string;
  pathD: string;
  labelX?: number;
  labelY?: number;
}

export interface GraphRegion {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
}

export interface BasicPath {
  id: number;
  nodes: string[];
  label: string;
  summary: string;
  reachable: boolean;
}

export interface TestCase {
  id: string;
  pathId: number;
  a: number;
  b: number;
  c: number;
  conditionsSummary: string;
  expectedOutput: string;
  obtainedOutput: string;
  status: 'Pasa' | 'No Pasa';
  note?: string;
}

export interface ExecutionStep {
  stepIndex: number;
  nodeId: string;
  edgeIdFromPrev: string | null;
  branchTaken: 'V' | 'F' | null;
  conditionText: string;
  evaluatedResult: boolean | null;
  explanation: string;
}

export interface SimulationRun {
  a: number;
  b: number;
  c: number;
  steps: ExecutionStep[];
  finalOutput: 'Invalido' | 'No es triangulo' | 'Equilatero' | 'Isosceles' | 'Escaleno';
  matchedPathId: number;
  triangleValid: boolean;
}

export const PYTHON_LINES: { lineNumber: number; text: string; indent: number }[] = [
  { lineNumber: 1, text: 'def tipo_triangulo(a, b, c):', indent: 0 },
  { lineNumber: 2, text: 'if a <= 0 or b <= 0 or c <= 0:', indent: 1 },
  { lineNumber: 3, text: 'return "Invalido"', indent: 2 },
  { lineNumber: 4, text: 'if a + b <= c or a + c <= b or b + c <= a:', indent: 1 },
  { lineNumber: 5, text: 'return "No es triangulo"', indent: 2 },
  { lineNumber: 6, text: 'if a == b and b == c:', indent: 1 },
  { lineNumber: 7, text: 'return "Equilatero"', indent: 2 },
  { lineNumber: 8, text: 'elif a == b or b == c or a == c:', indent: 1 },
  { lineNumber: 9, text: 'return "Isosceles"', indent: 2 },
  { lineNumber: 10, text: 'else:', indent: 1 },
  { lineNumber: 11, text: 'return "Escaleno"', indent: 2 },
];

export const GFC_NODES: GfcNode[] = [
  {
    id: 'I',
    codeLabel: 'I',
    shortLabel: 'Inicio: def tipo_triangulo(a, b, c)',
    roleTitle: 'Nodo Inicio (NI)',
    description: 'Punto de entrada de la función con los tres lados (a, b, c).',
    kind: 'start',
    x: 220,
    y: 38,
    sideLabelPos: 'right',
    codeLineIndex: 1,
    highlightToken: 'def tipo_triangulo(a, b, c):',
  },
  {
    id: '1',
    codeLabel: '1',
    shortLabel: 'Decisión 1: a <= 0',
    roleTitle: 'Nodo 1 (Predicado)',
    description: 'Evalúa la primera condición simple del primer if: si el lado a es menor o igual a 0.',
    kind: 'decision',
    x: 220,
    y: 92,
    sideLabelPos: 'left',
    codeLineIndex: 2,
    highlightToken: 'a <= 0',
  },
  {
    id: '2',
    codeLabel: '2',
    shortLabel: 'Decisión 2: b <= 0',
    roleTitle: 'Nodo 2 (Predicado)',
    description: 'Si a > 0, evalúa la segunda condición simple (or b <= 0).',
    kind: 'decision',
    x: 220,
    y: 146,
    sideLabelPos: 'left',
    codeLineIndex: 2,
    highlightToken: 'b <= 0',
  },
  {
    id: '3',
    codeLabel: '3',
    shortLabel: 'Decisión 3: c <= 0',
    roleTitle: 'Nodo 3 (Predicado)',
    description: 'Si b > 0, evalúa la tercera condición simple (or c <= 0).',
    kind: 'decision',
    x: 220,
    y: 200,
    sideLabelPos: 'left',
    codeLineIndex: 2,
    highlightToken: 'c <= 0',
  },
  {
    id: '4',
    codeLabel: '4',
    shortLabel: 'return "Invalido"',
    roleTitle: 'Nodo 4 (Proceso / Retorno)',
    description: 'Retorna "Invalido" porque al menos un lado es menor o igual a cero.',
    kind: 'process',
    x: 455,
    y: 200,
    sideLabelPos: 'right',
    codeLineIndex: 3,
    highlightToken: 'return "Invalido"',
  },
  {
    id: '5',
    codeLabel: '5',
    shortLabel: 'Decisión 4: a + b <= c',
    roleTitle: 'Nodo 5 (Predicado)',
    description: 'Primera comprobación de desigualdad triangular: si a + b <= c.',
    kind: 'decision',
    x: 220,
    y: 262,
    sideLabelPos: 'left',
    codeLineIndex: 4,
    highlightToken: 'a + b <= c',
  },
  {
    id: '6',
    codeLabel: '6',
    shortLabel: 'Decisión 5: a + c <= b',
    roleTitle: 'Nodo 6 (Predicado)',
    description: 'Segunda comprobación de desigualdad triangular (or a + c <= b).',
    kind: 'decision',
    x: 220,
    y: 316,
    sideLabelPos: 'left',
    codeLineIndex: 4,
    highlightToken: 'a + c <= b',
  },
  {
    id: '7',
    codeLabel: '7',
    shortLabel: 'Decisión 6: b + c <= a',
    roleTitle: 'Nodo 7 (Predicado)',
    description: 'Tercera comprobación de desigualdad triangular (or b + c <= a).',
    kind: 'decision',
    x: 220,
    y: 370,
    sideLabelPos: 'left',
    codeLineIndex: 4,
    highlightToken: 'b + c <= a',
  },
  {
    id: '8',
    codeLabel: '8',
    shortLabel: 'return "No es triangulo"',
    roleTitle: 'Nodo 8 (Proceso / Retorno)',
    description: 'Retorna "No es triangulo" al incumplirse la regla matemática de los lados.',
    kind: 'process',
    x: 455,
    y: 370,
    sideLabelPos: 'right',
    codeLineIndex: 5,
    highlightToken: 'return "No es triangulo"',
  },
  {
    id: '9',
    codeLabel: '9',
    shortLabel: 'Decisión 7: a == b',
    roleTitle: 'Nodo 9 (Predicado)',
    description: 'Primera condición del if de equilátero: evalúa si a == b.',
    kind: 'decision',
    x: 220,
    y: 432,
    sideLabelPos: 'left',
    codeLineIndex: 6,
    highlightToken: 'a == b',
  },
  {
    id: '10',
    codeLabel: '10',
    shortLabel: 'Decisión 8: b == c',
    roleTitle: 'Nodo 10 (Predicado)',
    description: 'Segunda condición del and: si a == b fue verdadero, evalúa b == c.',
    kind: 'decision',
    x: 295,
    y: 488,
    sideLabelPos: 'top',
    codeLineIndex: 6,
    highlightToken: 'b == c',
  },
  {
    id: '11',
    codeLabel: '11',
    shortLabel: 'return "Equilatero"',
    roleTitle: 'Nodo 11 (Proceso / Retorno)',
    description: 'Retorna "Equilatero" porque los tres lados son iguales (a == b y b == c).',
    kind: 'process',
    x: 430,
    y: 488,
    sideLabelPos: 'right',
    codeLineIndex: 7,
    highlightToken: 'return "Equilatero"',
  },
  {
    id: '12',
    codeLabel: '12',
    shortLabel: 'Decisión 9: a == b',
    roleTitle: 'Nodo 12 (Predicado)',
    description: 'Primera condición del elif para isósceles: evalúa a == b.',
    kind: 'decision',
    x: 220,
    y: 544,
    sideLabelPos: 'left',
    codeLineIndex: 8,
    highlightToken: 'a == b',
  },
  {
    id: '13',
    codeLabel: '13',
    shortLabel: 'Decisión 10: b == c',
    roleTitle: 'Nodo 13 (Predicado)',
    description: 'Segunda condición simple del elif (or b == c).',
    kind: 'decision',
    x: 220,
    y: 598,
    sideLabelPos: 'left',
    codeLineIndex: 8,
    highlightToken: 'b == c',
  },
  {
    id: '14',
    codeLabel: '14',
    shortLabel: 'Decisión 11: a == c',
    roleTitle: 'Nodo 14 (Predicado)',
    description: 'Tercera condición simple del elif (or a == c).',
    kind: 'decision',
    x: 220,
    y: 652,
    sideLabelPos: 'left',
    codeLineIndex: 8,
    highlightToken: 'a == c',
  },
  {
    id: '15',
    codeLabel: '15',
    shortLabel: 'return "Isosceles"',
    roleTitle: 'Nodo 15 (Proceso / Retorno)',
    description: 'Retorna "Isosceles" cuando al menos dos lados son iguales.',
    kind: 'process',
    x: 445,
    y: 652,
    sideLabelPos: 'right',
    codeLineIndex: 9,
    highlightToken: 'return "Isosceles"',
  },
  {
    id: '16',
    codeLabel: '16',
    shortLabel: 'return "Escaleno"',
    roleTitle: 'Nodo 16 (Proceso / Retorno)',
    description: 'Rama else: los tres lados son distintos, retorna "Escaleno".',
    kind: 'process',
    x: 220,
    y: 716,
    sideLabelPos: 'left',
    codeLineIndex: 11,
    highlightToken: 'return "Escaleno"',
  },
  {
    id: 'F',
    codeLabel: 'F',
    shortLabel: 'Fin de la función',
    roleTitle: 'Nodo Fin (NF)',
    description: 'Salida única de la función donde convergen todos los retornos.',
    kind: 'end',
    x: 295,
    y: 792,
    sideLabelPos: 'right',
    codeLineIndex: 1,
  },
];

// Clean planar routing matching Page 18 & Page 21 (28 edges, 18 nodes -> 12 regions)
export const GFC_EDGES: GfcEdge[] = [
  { id: 'E1', num: 1, from: 'I', to: '1', branch: null, description: 'Inicio hacia Decisión 1', pathD: 'M 220 54 L 220 76' },
  { id: 'E2', num: 2, from: '1', to: '4', branch: 'V', description: 'a <= 0 Verdadero → Invalido', pathD: 'M 235 97 L 440 193', labelX: 332, labelY: 134 },
  { id: 'E3', num: 3, from: '1', to: '2', branch: 'F', description: 'a <= 0 Falso → evalúa b <= 0', pathD: 'M 220 108 L 220 130', labelX: 207, labelY: 120 },
  { id: 'E4', num: 4, from: '2', to: '4', branch: 'V', description: 'b <= 0 Verdadero → Invalido', pathD: 'M 236 150 L 439 197', labelX: 332, labelY: 165 },
  { id: 'E5', num: 5, from: '2', to: '3', branch: 'F', description: 'b <= 0 Falso → evalúa c <= 0', pathD: 'M 220 162 L 220 184', labelX: 207, labelY: 174 },
  { id: 'E6', num: 6, from: '3', to: '4', branch: 'V', description: 'c <= 0 Verdadero → Invalido', pathD: 'M 236 200 L 439 200', labelX: 332, labelY: 193 },
  { id: 'E7', num: 7, from: '3', to: '5', branch: 'F', description: 'c <= 0 Falso → evalúa a + b <= c', pathD: 'M 220 216 L 220 246', labelX: 207, labelY: 232 },
  { id: 'E8', num: 8, from: '4', to: 'F', branch: null, description: 'Retorno Invalido → Fin', pathD: 'M 471 203 C 625 245, 625 715, 311 789' },

  { id: 'E9', num: 9, from: '5', to: '8', branch: 'V', description: 'a + b <= c Verdadero → No es triangulo', pathD: 'M 235 267 L 440 363', labelX: 332, labelY: 304 },
  { id: 'E10', num: 10, from: '5', to: '6', branch: 'F', description: 'a + b <= c Falso → evalúa a + c <= b', pathD: 'M 220 278 L 220 300', labelX: 207, labelY: 290 },
  { id: 'E11', num: 11, from: '6', to: '8', branch: 'V', description: 'a + c <= b Verdadero → No es triangulo', pathD: 'M 236 320 L 439 367', labelX: 332, labelY: 335 },
  { id: 'E12', num: 12, from: '6', to: '7', branch: 'F', description: 'a + c <= b Falso → evalúa b + c <= a', pathD: 'M 220 332 L 220 354', labelX: 207, labelY: 344 },
  { id: 'E13', num: 13, from: '7', to: '8', branch: 'V', description: 'b + c <= a Verdadero → No es triangulo', pathD: 'M 236 370 L 439 370', labelX: 332, labelY: 363 },
  { id: 'E14', num: 14, from: '7', to: '9', branch: 'F', description: 'b + c <= a Falso → evalúa a == b', pathD: 'M 220 386 L 220 416', labelX: 207, labelY: 402 },
  { id: 'E15', num: 15, from: '8', to: 'F', branch: null, description: 'Retorno No es triangulo → Fin', pathD: 'M 469 377 C 565 445, 555 710, 310 785' },

  { id: 'E16', num: 16, from: '9', to: '10', branch: 'V', description: 'a == b Verdadero → evalúa b == c', pathD: 'M 233 442 L 282 478', labelX: 264, labelY: 452 },
  { id: 'E17', num: 17, from: '9', to: '12', branch: 'F', description: 'a == b Falso → salta a elif', pathD: 'M 220 448 L 220 528', labelX: 207, labelY: 488 },
  { id: 'E18', num: 18, from: '10', to: '11', branch: 'V', description: 'b == c Verdadero → Equilatero', pathD: 'M 311 488 L 414 488', labelX: 362, labelY: 478 },
  { id: 'E19', num: 19, from: '10', to: '12', branch: 'F', description: 'b == c Falso → evalúa elif', pathD: 'M 282 498 L 233 534', labelX: 264, labelY: 525 },
  { id: 'E20', num: 20, from: '11', to: 'F', branch: null, description: 'Retorno Equilatero → Fin', pathD: 'M 442 499 C 508 560, 495 720, 309 782' },

  { id: 'E21', num: 21, from: '12', to: '15', branch: 'V', description: 'elif a == b Verdadero → Isosceles', pathD: 'M 235 549 L 430 645', labelX: 335, labelY: 588 },
  { id: 'E22', num: 22, from: '12', to: '13', branch: 'F', description: 'elif a == b Falso → evalúa b == c', pathD: 'M 220 560 L 220 582', labelX: 207, labelY: 572 },
  { id: 'E23', num: 23, from: '13', to: '15', branch: 'V', description: 'b == c Verdadero → Isosceles', pathD: 'M 236 602 L 429 649', labelX: 335, labelY: 616 },
  { id: 'E24', num: 24, from: '13', to: '14', branch: 'F', description: 'b == c Falso → evalúa a == c', pathD: 'M 220 614 L 220 636', labelX: 207, labelY: 626 },
  { id: 'E25', num: 25, from: '14', to: '15', branch: 'V', description: 'a == c Verdadero → Isosceles', pathD: 'M 236 652 L 429 652', labelX: 335, labelY: 644 },
  { id: 'E26', num: 26, from: '14', to: '16', branch: 'F', description: 'a == c Falso → Escaleno (else)', pathD: 'M 220 668 L 220 700', labelX: 207, labelY: 685 },
  { id: 'E27', num: 27, from: '15', to: 'F', branch: null, description: 'Retorno Isosceles → Fin', pathD: 'M 435 664 C 395 720, 355 755, 307 780' },
  { id: 'E28', num: 28, from: '16', to: 'F', branch: null, description: 'Retorno Escaleno → Fin', pathD: 'M 231 728 L 284 780' },
];

export const GRAPH_REGIONS: GraphRegion[] = [
  { id: 'R1', x: 605, y: 120, title: 'Región R1 (Exterior)', description: 'Región infinita exterior que rodea todo el grafo.' },
  { id: 'R2', x: 300, y: 145, title: 'Región R2', description: 'Delimitada por las aristas (1,4), (1,2) y (2,4).' },
  { id: 'R3', x: 300, y: 185, title: 'Región R3', description: 'Delimitada por las aristas (2,4), (2,3) y (3,4).' },
  { id: 'R4', x: 375, y: 262, title: 'Región R4', description: 'Entre el bloque Inválido (3→4→F) y No es triángulo (5→8→F).' },
  { id: 'R5', x: 300, y: 315, title: 'Región R5', description: 'Delimitada por las aristas (5,8), (5,6) y (6,8).' },
  { id: 'R6', x: 300, y: 355, title: 'Región R6', description: 'Delimitada por las aristas (6,8), (6,7) y (7,8).' },
  { id: 'R7', x: 390, y: 428, title: 'Región R7', description: 'Entre (7,8), (8,F), (7,9), (9,10), (10,11) y (11,F).' },
  { id: 'R8', x: 245, y: 488, title: 'Región R8', description: 'Triángulo interno formado por los nodos 9, 10 y 12.' },
  { id: 'R9', x: 375, y: 558, title: 'Región R9', description: 'Entre (10,11), (11,F), (10,12), (12,15) y (15,F).' },
  { id: 'R10', x: 300, y: 598, title: 'Región R10', description: 'Delimitada por las aristas (12,15), (12,13) y (13,15).' },
  { id: 'R11', x: 300, y: 638, title: 'Región R11', description: 'Delimitada por las aristas (13,15), (13,14) y (14,15).' },
  { id: 'R12', x: 300, y: 718, title: 'Región R12', description: 'Delimitada por (14,15), (15,F), (14,16) y (16,F).' },
];

export const BASIC_PATHS: BasicPath[] = [
  { id: 1, nodes: ['I', '1', '4', 'F'], label: 'Camino 1', summary: 'Inválido porque lado a ≤ 0', reachable: true },
  { id: 2, nodes: ['I', '1', '2', '4', 'F'], label: 'Camino 2', summary: 'Inválido porque lado b ≤ 0', reachable: true },
  { id: 3, nodes: ['I', '1', '2', '3', '4', 'F'], label: 'Camino 3', summary: 'Inválido porque lado c ≤ 0', reachable: true },
  { id: 4, nodes: ['I', '1', '2', '3', '5', '8', 'F'], label: 'Camino 4', summary: 'No cumple desigualdad triangular (a + b ≤ c)', reachable: true },
  { id: 5, nodes: ['I', '1', '2', '3', '5', '6', '8', 'F'], label: 'Camino 5', summary: 'No cumple desigualdad triangular (a + c ≤ b)', reachable: true },
  { id: 6, nodes: ['I', '1', '2', '3', '5', '6', '7', '8', 'F'], label: 'Camino 6', summary: 'No cumple desigualdad triangular (b + c ≤ a)', reachable: true },
  { id: 7, nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '10', '11', 'F'], label: 'Camino 7', summary: 'Equilátero (a == b y b == c)', reachable: true },
  { id: 8, nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '10', '12', '15', 'F'], label: 'Camino 8', summary: 'Isósceles (a == b y b != c)', reachable: true },
  {
    id: 9,
    nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '12', '15', 'F'],
    label: 'Camino 9',
    summary: 'Camino inválido (no factible): si el Nodo 9 (a == b) es Falso, el Nodo 12 (a == b) también lo es; resulta imposible entrar al Nodo 15.',
    reachable: false,
  },
  { id: 10, nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '12', '13', '15', 'F'], label: 'Camino 10', summary: 'Isósceles (b == c)', reachable: true },
  { id: 11, nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '12', '13', '14', '15', 'F'], label: 'Camino 11', summary: 'Isósceles (a == c)', reachable: true },
  { id: 12, nodes: ['I', '1', '2', '3', '5', '6', '7', '9', '12', '13', '14', '16', 'F'], label: 'Camino 12', summary: 'Escaleno (todos los predicados falsos)', reachable: true },
];

export const TEST_CASES: TestCase[] = [
  { id: 'CP-01', pathId: 1, a: 0, b: 4, c: 5, conditionsSummary: 'Nodo 1 V (a <= 0)', expectedOutput: '"Invalido"', obtainedOutput: '"Invalido"', status: 'Pasa' },
  { id: 'CP-02', pathId: 2, a: 1, b: 0, c: 5, conditionsSummary: 'N1 F; N2 V (b <= 0)', expectedOutput: '"Invalido"', obtainedOutput: '"Invalido"', status: 'Pasa' },
  { id: 'CP-03', pathId: 3, a: 1, b: 3, c: 0, conditionsSummary: 'N1 F; N2 F; N3 V (c <= 0)', expectedOutput: '"Invalido"', obtainedOutput: '"Invalido"', status: 'Pasa' },
  { id: 'CP-04', pathId: 4, a: 1, b: 2, c: 5, conditionsSummary: 'N1..N3 F; N5 V (1 + 2 <= 5)', expectedOutput: '"No es triangulo"', obtainedOutput: '"No es triangulo"', status: 'Pasa' },
  { id: 'CP-05', pathId: 5, a: 2, b: 7, c: 3, conditionsSummary: 'N1..N5 F; N6 V (2 + 3 <= 7)', expectedOutput: '"No es triangulo"', obtainedOutput: '"No es triangulo"', status: 'Pasa' },
  { id: 'CP-06', pathId: 6, a: 7, b: 2, c: 3, conditionsSummary: 'N1..N6 F; N7 V (2 + 3 <= 7)', expectedOutput: '"No es triangulo"', obtainedOutput: '"No es triangulo"', status: 'Pasa' },
  { id: 'CP-07', pathId: 7, a: 2, b: 2, c: 2, conditionsSummary: 'N1..N7 F; N9 V; N10 V (a=b=c=2)', expectedOutput: '"Equilatero"', obtainedOutput: '"Equilatero"', status: 'Pasa' },
  { id: 'CP-08', pathId: 8, a: 5, b: 5, c: 7, conditionsSummary: 'N1..N7 F; N9 V; N10 F; N12 V (a=b=5)', expectedOutput: '"Isosceles"', obtainedOutput: '"Isosceles"', status: 'Pasa' },
  {
    id: 'CP-09',
    pathId: 9,
    a: 4,
    b: 4,
    c: 6,
    conditionsSummary: 'No factible: Nodo 9 (a == b) F y Nodo 12 (a == b) V es contradictorio',
    expectedOutput: '—',
    obtainedOutput: '—',
    status: 'No Pasa',
    note: 'Camino no factible: el Nodo 9 y el Nodo 12 comparan lo mismo (a == b), por lo que (4, 4, 6) no puede recorrer este camino.',
  },
  { id: 'CP-10', pathId: 10, a: 6, b: 8, c: 8, conditionsSummary: 'N1..N9 F; N12 F; N13 V (b=c=8)', expectedOutput: '"Isosceles"', obtainedOutput: '"Isosceles"', status: 'Pasa' },
  { id: 'CP-11', pathId: 11, a: 2, b: 3, c: 2, conditionsSummary: 'N1..N13 F; N14 V (a=c=2)', expectedOutput: '"Isosceles"', obtainedOutput: '"Isosceles"', status: 'Pasa' },
  { id: 'CP-12', pathId: 12, a: 3, b: 4, c: 5, conditionsSummary: 'Todos los predicados Falsos (rama else)', expectedOutput: '"Escaleno"', obtainedOutput: '"Escaleno"', status: 'Pasa' },
];

function findEdgeId(from: string, to: string): string | null {
  const found = GFC_EDGES.find((e) => e.from === from && e.to === to);
  return found ? found.id : null;
}

export function simulateExecution(a: number, b: number, c: number): SimulationRun {
  const steps: ExecutionStep[] = [];
  let stepIdx = 0;

  const pushStep = (
    nodeId: string,
    prevNodeId: string | null,
    branchTaken: 'V' | 'F' | null,
    conditionText: string,
    evaluatedResult: boolean | null,
    explanation: string
  ) => {
    steps.push({
      stepIndex: stepIdx++,
      nodeId,
      edgeIdFromPrev: prevNodeId ? findEdgeId(prevNodeId, nodeId) : null,
      branchTaken,
      conditionText,
      evaluatedResult,
      explanation,
    });
  };

  pushStep('I', null, null, `tipo_triangulo(${a}, ${b}, ${c})`, null, `Ingresa a la función con a = ${a}, b = ${b}, c = ${c}.`);

  let prev = 'I';

  const c1 = a <= 0;
  pushStep(
    '1',
    prev,
    null,
    `a <= 0  (${a} <= 0)`,
    c1,
    c1
      ? `Verdadero: ${a} <= 0. Salta directamente al retorno "Invalido" (Nodo 4).`
      : `Falso: ${a} > 0. Continúa evaluando el siguiente lado (Nodo 2).`
  );
  if (c1) {
    pushStep('4', '1', 'V', 'return "Invalido"', null, 'Devuelve "Invalido" porque el lado a no es positivo.');
    pushStep('F', '4', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 1).');
    return { a, b, c, steps, finalOutput: 'Invalido', matchedPathId: 1, triangleValid: false };
  }

  const c2 = b <= 0;
  pushStep(
    '2',
    '1',
    'F',
    `b <= 0  (${b} <= 0)`,
    c2,
    c2
      ? `Verdadero: ${b} <= 0. Salta al retorno "Invalido" (Nodo 4).`
      : `Falso: ${b} > 0. Continúa evaluando el lado c (Nodo 3).`
  );
  if (c2) {
    pushStep('4', '2', 'V', 'return "Invalido"', null, 'Devuelve "Invalido" porque el lado b no es positivo.');
    pushStep('F', '4', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 2).');
    return { a, b, c, steps, finalOutput: 'Invalido', matchedPathId: 2, triangleValid: false };
  }

  const c3 = c <= 0;
  pushStep(
    '3',
    '2',
    'F',
    `c <= 0  (${c} <= 0)`,
    c3,
    c3
      ? `Verdadero: ${c} <= 0. Salta al retorno "Invalido" (Nodo 4).`
      : `Falso: ${c} > 0. Todos los lados son positivos; avanza a la desigualdad triangular (Nodo 5).`
  );
  if (c3) {
    pushStep('4', '3', 'V', 'return "Invalido"', null, 'Devuelve "Invalido" porque el lado c no es positivo.');
    pushStep('F', '4', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 3).');
    return { a, b, c, steps, finalOutput: 'Invalido', matchedPathId: 3, triangleValid: false };
  }

  const c5 = a + b <= c;
  pushStep(
    '5',
    '3',
    'F',
    `a + b <= c  (${a} + ${b} <= ${c})`,
    c5,
    c5
      ? `Verdadero: ${a + b} <= ${c}. No cumple la regla matemática; salta al Nodo 8.`
      : `Falso: ${a + b} > ${c}. Continúa verificando la segunda suma (Nodo 6).`
  );
  if (c5) {
    pushStep('8', '5', 'V', 'return "No es triangulo"', null, 'Devuelve "No es triangulo" por desigualdad triangular.');
    pushStep('F', '8', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 4).');
    return { a, b, c, steps, finalOutput: 'No es triangulo', matchedPathId: 4, triangleValid: false };
  }

  const c6 = a + c <= b;
  pushStep(
    '6',
    '5',
    'F',
    `a + c <= b  (${a} + ${c} <= ${b})`,
    c6,
    c6
      ? `Verdadero: ${a + c} <= ${b}. No cumple la regla matemática; salta al Nodo 8.`
      : `Falso: ${a + c} > ${b}. Continúa verificando la tercera suma (Nodo 7).`
  );
  if (c6) {
    pushStep('8', '6', 'V', 'return "No es triangulo"', null, 'Devuelve "No es triangulo" por desigualdad triangular.');
    pushStep('F', '8', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 5).');
    return { a, b, c, steps, finalOutput: 'No es triangulo', matchedPathId: 5, triangleValid: false };
  }

  const c7 = b + c <= a;
  pushStep(
    '7',
    '6',
    'F',
    `b + c <= a  (${b} + ${c} <= ${a})`,
    c7,
    c7
      ? `Verdadero: ${b + c} <= ${a}. No cumple la regla matemática; salta al Nodo 8.`
      : `Falso: ${b + c} > ${a}. Es un triángulo válido; pasa a clasificarlo (Nodo 9).`
  );
  if (c7) {
    pushStep('8', '7', 'V', 'return "No es triangulo"', null, 'Devuelve "No es triangulo" por desigualdad triangular.');
    pushStep('F', '8', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 6).');
    return { a, b, c, steps, finalOutput: 'No es triangulo', matchedPathId: 6, triangleValid: false };
  }

  const c9 = a === b;
  pushStep(
    '9',
    '7',
    'F',
    `a == b  (${a} == ${b})`,
    c9,
    c9
      ? `Verdadero: ${a} == ${b}. Evalúa la segunda parte del and (b == c) en el Nodo 10.`
      : `Falso: ${a} != ${b}. Cortocircuito del and; pasa directo al elif (Nodo 12).`
  );

  if (c9) {
    const c10 = b === c;
    pushStep(
      '10',
      '9',
      'V',
      `b == c  (${b} == ${c})`,
      c10,
      c10
        ? `Verdadero: ${b} == ${c}. Los tres lados son iguales; avanza al Nodo 11.`
        : `Falso: ${b} != ${c}. No es equilátero; continúa hacia el elif en el Nodo 12.`
    );
    if (c10) {
      pushStep('11', '10', 'V', 'return "Equilatero"', null, 'Devuelve "Equilatero" porque a == b y b == c.');
      pushStep('F', '11', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 7).');
      return { a, b, c, steps, finalOutput: 'Equilatero', matchedPathId: 7, triangleValid: true };
    }

    // Entered 12 from 10(F) -> a == b is True in elif!
    pushStep(
      '12',
      '10',
      'F',
      `a == b  (${a} == ${b})`,
      true,
      `Verdadero: ${a} == ${b}. Al cumplirse la primera condición del elif, salta a Isósceles (Nodo 15).`
    );
    pushStep('15', '12', 'V', 'return "Isosceles"', null, 'Devuelve "Isosceles" (dos lados iguales: a y b).');
    pushStep('F', '15', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 8).');
    return { a, b, c, steps, finalOutput: 'Isosceles', matchedPathId: 8, triangleValid: true };
  }

  // Entered 12 from 9(F) -> a != b, so 12 is always F
  pushStep(
    '12',
    '9',
    'F',
    `a == b  (${a} == ${b})`,
    false,
    `Falso: ${a} != ${b}. Pasa a evaluar la segunda condición del elif (b == c) en el Nodo 13.`
  );

  const c13 = b === c;
  pushStep(
    '13',
    '12',
    'F',
    `b == c  (${b} == ${c})`,
    c13,
    c13
      ? `Verdadero: ${b} == ${c}. Cumple el elif; salta al retorno "Isosceles" (Nodo 15).`
      : `Falso: ${b} != ${c}. Evalúa la última condición del elif (a == c) en el Nodo 14.`
  );
  if (c13) {
    pushStep('15', '13', 'V', 'return "Isosceles"', null, 'Devuelve "Isosceles" (dos lados iguales: b y c).');
    pushStep('F', '15', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 10).');
    return { a, b, c, steps, finalOutput: 'Isosceles', matchedPathId: 10, triangleValid: true };
  }

  const c14 = a === c;
  pushStep(
    '14',
    '13',
    'F',
    `a == c  (${a} == ${c})`,
    c14,
    c14
      ? `Verdadero: ${a} == ${c}. Cumple el elif; salta al retorno "Isosceles" (Nodo 15).`
      : `Falso: ${a} != ${c}. Ningún par de lados coincide; toma la rama else (Nodo 16).`
  );
  if (c14) {
    pushStep('15', '14', 'V', 'return "Isosceles"', null, 'Devuelve "Isosceles" (dos lados iguales: a y c).');
    pushStep('F', '15', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 11).');
    return { a, b, c, steps, finalOutput: 'Isosceles', matchedPathId: 11, triangleValid: true };
  }

  pushStep('16', '14', 'F', 'return "Escaleno"', null, 'Devuelve "Escaleno" porque todos los predicados fueron falsos.');
  pushStep('F', '16', null, 'Fin', null, 'Finaliza la ejecución en el Nodo F (Camino 12).');
  return { a, b, c, steps, finalOutput: 'Escaleno', matchedPathId: 12, triangleValid: true };
}
