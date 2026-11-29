export interface Point2D {
  x: number;
  y: number;
}

export interface PointMulti {
  x: number[]; // includes x0 = 1 at index 0
  y: number;
}

// Topic 5 standard dataset: (1,1), (2,2), (3,3)
export const PERFECT_LINE_DATA: Point2D[] = [
  { x: 1, y: 1 },
  { x: 2, y: 2 },
  { x: 3, y: 3 },
];

// Topic 11 standard dataset: (1,2), (2,3), (3,4)
export const NORMAL_EQ_DATA: Point2D[] = [
  { x: 1, y: 2 },
  { x: 2, y: 3 },
  { x: 3, y: 4 },
];

// Shared dataset for Topic 4, 6, 7, 14
export const HOUSING_SIMPLE_DATA: Point2D[] = [
  { x: 1, y: 1.8 },
  { x: 2, y: 2.7 },
  { x: 3, y: 4.1 },
  { x: 4, y: 4.8 },
  { x: 5, y: 6.2 },
];

// Topic 10 curved dataset for Polynomial Regression
export const CURVED_DATA: Point2D[] = [
  { x: 0.5, y: 1.3 },
  { x: 1.2, y: 2.1 },
  { x: 2.0, y: 2.4 },
  { x: 2.8, y: 2.5 },
  { x: 3.6, y: 3.1 },
  { x: 4.4, y: 4.5 },
  { x: 5.0, y: 6.1 },
];

export function predictLinear(x: number, theta0: number, theta1: number): number {
  return theta0 + theta1 * x;
}

export function computeCost1D(
  data: Point2D[],
  theta0: number,
  theta1: number
): number {
  const m = data.length;
  if (m === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < m; i++) {
    const err = predictLinear(data[i].x, theta0, theta1) - data[i].y;
    sumSq += err * err;
  }
  return sumSq / (2 * m);
}

export function computeGradients1D(
  data: Point2D[],
  theta0: number,
  theta1: number
): { dTheta0: number; dTheta1: number } {
  const m = data.length;
  if (m === 0) return { dTheta0: 0, dTheta1: 0 };
  let sum0 = 0;
  let sum1 = 0;
  for (let i = 0; i < m; i++) {
    const err = predictLinear(data[i].x, theta0, theta1) - data[i].y;
    sum0 += err;
    sum1 += err * data[i].x;
  }
  return {
    dTheta0: sum0 / m,
    dTheta1: sum1 / m,
  };
}

export function stepBatchGD1D(
  data: Point2D[],
  theta0: number,
  theta1: number,
  alpha: number
): { theta0: number; theta1: number; dTheta0: number; dTheta1: number; cost: number } {
  const { dTheta0, dTheta1 } = computeGradients1D(data, theta0, theta1);
  // Simultaneous update
  const nextTheta0 = theta0 - alpha * dTheta0;
  const nextTheta1 = theta1 - alpha * dTheta1;
  return {
    theta0: nextTheta0,
    theta1: nextTheta1,
    dTheta0,
    dTheta1,
    cost: computeCost1D(data, nextTheta0, nextTheta1),
  };
}

export function stepSGD1D(
  sample: Point2D,
  allData: Point2D[],
  theta0: number,
  theta1: number,
  alpha: number
): { theta0: number; theta1: number; dTheta0: number; dTheta1: number; cost: number } {
  const err = predictLinear(sample.x, theta0, theta1) - sample.y;
  const dTheta0 = err;
  const dTheta1 = err * sample.x;
  const nextTheta0 = theta0 - alpha * dTheta0;
  const nextTheta1 = theta1 - alpha * dTheta1;
  return {
    theta0: nextTheta0,
    theta1: nextTheta1,
    dTheta0,
    dTheta1,
    cost: computeCost1D(allData, nextTheta0, nextTheta1),
  };
}

export function dotProduct(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i++) {
    sum += a[i] * b[i];
  }
  return sum;
}

export function evaluatePolynomial(x: number, coeffs: number[]): number {
  let y = 0;
  let xp = 1;
  for (let j = 0; j < coeffs.length; j++) {
    y += coeffs[j] * xp;
    xp *= x;
  }
  return y;
}

// Matrix utilities for Normal Equation
export function transposeMatrix(A: number[][]): number[][] {
  const rows = A.length;
  const cols = A[0]?.length ?? 0;
  const T: number[][] = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      T[j][i] = A[i][j];
    }
  }
  return T;
}

export function multiplyMatrices(A: number[][], B: number[][]): number[][] {
  const rowsA = A.length;
  const colsA = A[0]?.length ?? 0;
  const colsB = B[0]?.length ?? 0;
  const C: number[][] = Array.from({ length: rowsA }, () => Array(colsB).fill(0));
  for (let i = 0; i < rowsA; i++) {
    for (let j = 0; j < colsB; j++) {
      let s = 0;
      for (let k = 0; k < colsA; k++) {
        s += A[i][k] * B[k][j];
      }
      C[i][j] = s;
    }
  }
  return C;
}

export function inverse2x2(M: number[][]): {
  det: number;
  inverse: number[][] | null;
} {
  const a = M[0][0];
  const b = M[0][1];
  const c = M[1][0];
  const d = M[1][1];
  const det = a * d - b * c;
  if (Math.abs(det) < 1e-10) {
    return { det: 0, inverse: null };
  }
  return {
    det,
    inverse: [
      [d / det, -b / det],
      [-c / det, a / det],
    ],
  };
}

// Coin flip MLE: 3 heads, 1 tail in 4 tosses
export function coinLikelihood(theta: number): number {
  const t = Math.max(0, Math.min(1, theta));
  return Math.pow(t, 3) * (1 - t);
}

export function coinLogLikelihood(theta: number): number {
  const t = Math.max(1e-4, Math.min(1 - 1e-4, theta));
  return 3 * Math.log(t) + Math.log(1 - t);
}

// Gaussian PDF
export function gaussianPdf(z: number, mu: number, sigma: number): number {
  const s = Math.max(0.05, sigma);
  const coeff = 1 / (s * Math.sqrt(2 * Math.PI));
  const exponent = -Math.pow(z - mu, 2) / (2 * s * s);
  return coeff * Math.exp(exponent);
}

// Joint Gaussian Log-Likelihood for linear regression y = theta0 + theta1 * x
export function regressionGaussianLogLikelihood(
  data: Point2D[],
  theta0: number,
  theta1: number,
  sigma: number
): number {
  const m = data.length;
  const s = Math.max(0.1, sigma);
  const constTerm = m * Math.log(1 / (s * Math.sqrt(2 * Math.PI)));
  let sumSq = 0;
  for (let i = 0; i < m; i++) {
    const err = data[i].y - (theta0 + theta1 * data[i].x);
    sumSq += err * err;
  }
  return constTerm - sumSq / (2 * s * s);
}

// Unscaled vs Scaled 2-feature dataset for Topic 9
export interface TwoFeaturePoint {
  x1: number; // e.g., house area in m^2 (50..200)
  x2: number; // e.g., rooms (1..5)
  y: number;
}

export const SCALING_RAW_DATA: TwoFeaturePoint[] = [
  { x1: 60, x2: 1, y: 1.6 },
  { x1: 90, x2: 2, y: 2.4 },
  { x1: 120, x2: 3, y: 3.1 },
  { x1: 150, x2: 3, y: 3.8 },
  { x1: 180, x2: 4, y: 4.6 },
  { x1: 210, x2: 5, y: 5.3 },
];

export function normalizeFeatures(data: TwoFeaturePoint[]) {
  const x1Vals = data.map((d) => d.x1);
  const x2Vals = data.map((d) => d.x2);
  const mean1 = x1Vals.reduce((a, b) => a + b, 0) / data.length;
  const mean2 = x2Vals.reduce((a, b) => a + b, 0) / data.length;
  const range1 = Math.max(...x1Vals) - Math.min(...x1Vals);
  const range2 = Math.max(...x2Vals) - Math.min(...x2Vals);

  return {
    mean1,
    mean2,
    range1,
    range2,
    scaled: data.map((d) => ({
      x1: (d.x1 - mean1) / range1,
      x2: (d.x2 - mean2) / range2,
      y: d.y,
    })),
  };
}
