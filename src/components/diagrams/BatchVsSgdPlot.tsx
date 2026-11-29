import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import { FigureFrame } from './FigureFrame';
import {
  HOUSING_SIMPLE_DATA,
  computeCost1D,
  stepBatchGD1D,
  stepSGD1D,
} from '../../math/mlMath';
import { InlineMath } from '../MathText';

interface PathPoint {
  theta0: number;
  theta1: number;
  cost: number;
}

export const BatchVsSgdPlot: React.FC = () => {
  const [alpha, setAlpha] = useState<number>(0.05);
  const [shuffled, setShuffled] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const initialTheta0 = -0.5;
  const initialTheta1 = 0.2;
  const initCost = computeCost1D(HOUSING_SIMPLE_DATA, initialTheta0, initialTheta1);

  const [batchPath, setBatchPath] = useState<PathPoint[]>([
    { theta0: initialTheta0, theta1: initialTheta1, cost: initCost },
  ]);
  const [sgdPath, setSgdPath] = useState<PathPoint[]>([
    { theta0: initialTheta0, theta1: initialTheta1, cost: initCost },
  ]);
  const [sampleIdx, setSampleIdx] = useState<number>(0);

  // Deterministic shuffled order for reproducible educational comparison
  const sgdDataOrder = useMemo(() => {
    if (!shuffled) return HOUSING_SIMPLE_DATA;
    return [
      HOUSING_SIMPLE_DATA[2],
      HOUSING_SIMPLE_DATA[0],
      HOUSING_SIMPLE_DATA[4],
      HOUSING_SIMPLE_DATA[1],
      HOUSING_SIMPLE_DATA[3],
    ];
  }, [shuffled]);

  const advanceStep = () => {
    setBatchPath((prev) => {
      if (prev.length > 40) {
        setIsPlaying(false);
        return prev;
      }
      const last = prev[prev.length - 1];
      const next = stepBatchGD1D(HOUSING_SIMPLE_DATA, last.theta0, last.theta1, alpha);
      return [...prev, { theta0: next.theta0, theta1: next.theta1, cost: next.cost }];
    });

    setSgdPath((prev) => {
      if (prev.length > 40) return prev;
      const last = prev[prev.length - 1];
      const sample = sgdDataOrder[sampleIdx % sgdDataOrder.length];
      const next = stepSGD1D(sample, HOUSING_SIMPLE_DATA, last.theta0, last.theta1, alpha);
      return [...prev, { theta0: next.theta0, theta1: next.theta1, cost: next.cost }];
    });

    setSampleIdx((i) => i + 1);
  };

  const reset = () => {
    setIsPlaying(false);
    setBatchPath([{ theta0: initialTheta0, theta1: initialTheta1, cost: initCost }]);
    setSgdPath([{ theta0: initialTheta0, theta1: initialTheta1, cost: initCost }]);
    setSampleIdx(0);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => {
      advanceStep();
    }, 320);
    return () => clearInterval(t);
  }, [isPlaying, alpha, sampleIdx, sgdDataOrder]);

  // Contour coordinate system
  const w = 320;
  const h = 240;
  const pL = 38;
  const pR = 16;
  const pT = 16;
  const pB = 34;

  const t0Min = -1.0;
  const t0Max = 2.0;
  const t1Min = 0.0;
  const t1Max = 2.0;

  const toX = (t0: number) => pL + ((t0 - t0Min) / (t0Max - t0Min)) * (w - pL - pR);
  const toY = (t1: number) => h - pB - ((t1 - t1Min) / (t1Max - t1Min)) * (h - pT - pB);

  // Cost curve coordinates
  const cw = 320;
  const ch = 240;
  const maxSteps = 40;
  const maxCost = Math.max(initCost * 1.1, 4.5);
  const cToX = (step: number) => pL + (step / maxSteps) * (cw - pL - pR);
  const cToY = (cost: number) => ch - pB - (Math.min(cost, maxCost) / maxCost) * (ch - pT - pB);

  // Approximate optimal point on HOUSING_SIMPLE_DATA: theta0 ≈ 0.65, theta1 ≈ 1.09
  const opt0 = 0.65;
  const opt1 = 1.09;

  // Contour rings around (opt0, opt1)
  const contourPaths = useMemo(() => {
    const levels = [0.1, 0.35, 0.9, 2.0, 3.8];
    const minCost = computeCost1D(HOUSING_SIMPLE_DATA, opt0, opt1);
    return levels.map((lvl) => {
      const pts: string[] = [];
      for (let k = 0; k <= 50; k++) {
        const ang = (k / 50) * Math.PI * 2;
        const d0 = Math.cos(ang);
        const d1 = Math.sin(ang);
        let denom = 0;
        for (const pt of HOUSING_SIMPLE_DATA) {
          const v = d0 + d1 * pt.x;
          denom += v * v;
        }
        denom /= 2 * HOUSING_SIMPLE_DATA.length;
        const r = Math.sqrt(Math.max(0.01, lvl - minCost) / denom);
        pts.push(
          `${k === 0 ? 'M' : 'L'}${toX(opt0 + r * d0).toFixed(1)},${toY(opt1 + r * d1).toFixed(1)}`
        );
      }
      return pts.join(' ') + ' Z';
    });
  }, []);

  const toPolyline = (pts: PathPoint[], xFn: (n: number) => number, yFn: (n: number) => number) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xFn(p.theta0).toFixed(1)},${yFn(p.theta1).toFixed(1)}`).join(' ');

  const toCostLine = (pts: PathPoint[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${cToX(i).toFixed(1)},${cToY(p.cost).toFixed(1)}`).join(' ');

  const currentBatch = batchPath[batchPath.length - 1];
  const currentSgd = sgdPath[sgdPath.length - 1];

  return (
    <FigureFrame
      title="مقایسه واقعی Batch Gradient Descent و Stochastic Gradient Descent روی دیتاست مشترک"
      caption="مسیر آبی (Batch GD) پس از دیدن کل دیتاست با شیب دقیق و هموار حرکت می‌کند؛ اما مسیر نارنجی (SGD) پس از دیدن هر تک‌نمونه به‌روزرسانی می‌شود و به همین دلیل نوسان دارد."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'توقف' : 'شروع'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              advanceStep();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>گام بعدی</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="t7-alpha" className="text-xs font-medium text-stone-700">
              <InlineMath math="\alpha" />:
            </label>
            <input
              id="t7-alpha"
              type="range"
              min={0.02}
              max={0.12}
              step={0.01}
              value={alpha}
              onChange={(e) => {
                setAlpha(parseFloat(e.target.value));
                reset();
              }}
              className="w-24 accent-blue-600 cursor-pointer"
            />
            <span className="font-mono tabular-nums text-xs font-semibold" dir="ltr">
              {alpha.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setShuffled((s) => !s);
              reset();
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              shuffled
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            ترتیب نمونه‌ها: {shuffled ? 'تصادفی (Shuffled)' : 'مرتب'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="text-xs font-semibold text-stone-600 mb-2">
            ۱. مسیر حرکت روی کانتور تابع هزینه (<InlineMath math="\theta_0, \theta_1" />)
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <defs>
              <clipPath id="clip-t7-c">
                <rect x={pL} y={pT} width={w - pL - pR} height={h - pT - pB} />
              </clipPath>
            </defs>
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="11" fill="#57534E">θ₀</text>
            <text x={14} y={h / 2} textAnchor="middle" fontSize="11" fill="#57534E" transform={`rotate(-90 14 ${h / 2})`}>θ₁</text>

            {contourPaths.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#CBD5E1" strokeWidth="1" clipPath="url(#clip-t7-c)" />
            ))}

            {/* Optimal */}
            <circle cx={toX(opt0)} cy={toY(opt1)} r="4" fill="#059669" />

            {/* Batch GD Path */}
            <path d={toPolyline(batchPath, toX, toY)} fill="none" stroke="#2563EB" strokeWidth="2.2" clipPath="url(#clip-t7-c)" />
            <circle cx={toX(currentBatch.theta0)} cy={toY(currentBatch.theta1)} r="4.5" fill="#2563EB" clipPath="url(#clip-t7-c)" />

            {/* SGD Path */}
            <path d={toPolyline(sgdPath, toX, toY)} fill="none" stroke="#D97706" strokeWidth="1.8" clipPath="url(#clip-t7-c)" />
            <circle cx={toX(currentSgd.theta0)} cy={toY(currentSgd.theta1)} r="4.5" fill="#D97706" clipPath="url(#clip-t7-c)" />
          </svg>
        </div>

        <div>
          <div className="text-xs font-semibold text-stone-600 mb-2">
            ۲. مقدار هزینه <InlineMath math="J(\theta)" /> در طول گام‌های به‌روزرسانی
          </div>
          <svg viewBox={`0 0 ${cw} ${ch}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={ch - pB} x2={cw - pR} y2={ch - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={ch - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <text x={cw / 2} y={ch - 6} textAnchor="middle" fontSize="11" fill="#57534E">شماره به‌روزرسانی (Iteration)</text>
            <text x={14} y={ch / 2} textAnchor="middle" fontSize="11" fill="#57534E" transform={`rotate(-90 14 ${ch / 2})`}>J(θ)</text>

            <path d={toCostLine(batchPath)} fill="none" stroke="#2563EB" strokeWidth="2.2" />
            <path d={toCostLine(sgdPath)} fill="none" stroke="#D97706" strokeWidth="1.8" />
          </svg>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-700 pt-3 border-t border-stone-100">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-blue-600 inline-block" />
            <span>Batch GD · هزینه:</span>
            <span className="font-mono tabular-nums font-semibold" dir="ltr">{currentBatch.cost.toFixed(4)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-amber-600 inline-block" />
            <span>SGD · هزینه:</span>
            <span className="font-mono tabular-nums font-semibold" dir="ltr">{currentSgd.cost.toFixed(4)}</span>
          </span>
        </div>
        <div className="text-stone-500 tabular-nums">
          گام فعلی: {batchPath.length - 1} · نمونه دیده‌شده در SGD: {((sampleIdx - 1 + sgdDataOrder.length) % sgdDataOrder.length) + 1} از {sgdDataOrder.length}
        </div>
      </div>
    </FigureFrame>
  );
};
