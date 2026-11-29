import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import { FigureFrame } from './FigureFrame';
import { PERFECT_LINE_DATA, computeCost1D } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const DerivativeTangentPlot: React.FC = () => {
  const [theta1, setTheta1] = useState<number>(2.0);

  // J(theta1) with theta0 = 0 on (1,1),(2,2),(3,3):
  // J(theta1) = (1/6) * (1 + 4 + 9) * (theta1 - 1)^2 = (14/6) * (theta1 - 1)^2 = (7/3)*(theta1 - 1)^2
  const jVal = (7 / 3) * Math.pow(theta1 - 1, 2);
  const slope = (14 / 3) * (theta1 - 1);

  const w = 440;
  const h = 230;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const tMin = -0.5;
  const tMax = 2.5;
  const jMax = 6.0;

  const toX = (t: number) => pL + ((t - tMin) / (tMax - tMin)) * (w - pL - pR);
  const toY = (j: number) => h - pB - (j / jMax) * (h - pT - pB);

  const curvePath = Array.from({ length: 61 }, (_, i) => {
    const t = tMin + (i / 60) * (tMax - tMin);
    const y = (7 / 3) * Math.pow(t - 1, 2);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  // Tangent segment of half-width 0.55 around theta1
  const dt = 0.55;
  const tx1 = theta1 - dt;
  const ty1 = jVal + slope * (tx1 - theta1);
  const tx2 = theta1 + dt;
  const ty2 = jVal + slope * (tx2 - theta1);

  const slopeStatus =
    Math.abs(slope) < 0.15
      ? 'مشتق نزدیک به صفر (نقطه کمینه)'
      : slope > 0
      ? 'مشتق مثبت است ← باید θ₁ را کم کنیم (حرکت به چپ)'
      : 'مشتق منفی است ← باید θ₁ را زیاد کنیم (حرکت به راست)';

  return (
    <FigureFrame
      title="مفهوم مشتق و شیب خط مماس روی تابع هزینه"
      caption="خط مماس جهت شیب تابع را نشان می‌دهد. الگوریتم Gradient Descent دقیقاً خلاف علامت مشتق حرکت می‌کند تا به کف دره برسد."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            <defs>
              <clipPath id="clip-deriv">
                <rect x={pL} y={pT} width={w - pL - pR} height={h - pT - pB} />
              </clipPath>
            </defs>
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.3" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.3" />

            {[0, 0.5, 1, 1.5, 2].map((tick) => (
              <text key={tick} x={toX(tick)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">
                {tick}
              </text>
            ))}
            <text x={w / 2} y={h - 5} textAnchor="middle" fontSize="11" fill="#57534E">θ₁</text>
            <text x={14} y={h / 2} textAnchor="middle" fontSize="11" fill="#57534E" transform={`rotate(-90 14 ${h / 2})`}>J(θ₁)</text>

            <path d={curvePath} fill="none" stroke="#2563EB" strokeWidth="2.5" clipPath="url(#clip-deriv)" />
            <line
              x1={toX(tx1)}
              y1={toY(ty1)}
              x2={toX(tx2)}
              y2={toY(ty2)}
              stroke={Math.abs(slope) < 0.15 ? '#059669' : '#D97706'}
              strokeWidth="2.5"
              clipPath="url(#clip-deriv)"
            />
            <circle cx={toX(theta1)} cy={toY(jVal)} r="5.5" fill="#1C1917" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="t6-deriv" className="font-medium text-stone-700">
                موقعیت فعلی (<InlineMath math="\theta_1" />)
              </label>
              <span className="font-mono tabular-nums font-semibold text-stone-900" dir="ltr">
                {theta1.toFixed(2)}
              </span>
            </div>
            <input
              id="t6-deriv"
              type="range"
              min={-0.3}
              max={2.3}
              step={0.05}
              value={theta1}
              onChange={(e) => setTheta1(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-600">مقدار تابع هزینه:</span>
              <span className="font-mono tabular-nums font-semibold" dir="ltr">J = {jVal.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">مشتق (شیب خط مماس):</span>
              <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr">
                dJ/dθ₁ = {slope.toFixed(2)}
              </span>
            </div>
            <div className="pt-1.5 border-t border-stone-200 text-stone-800 font-medium">
              {slopeStatus}
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

interface GdHistoryPoint {
  step: number;
  theta1: number;
  cost: number;
  grad: number;
}

export const GradientDescentSim: React.FC = () => {
  const [alpha, setAlpha] = useState<number>(0.15);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [history, setHistory] = useState<GdHistoryPoint[]>([
    { step: 0, theta1: -0.2, cost: computeCost1D(PERFECT_LINE_DATA, 0, -0.2), grad: (14 / 3) * (-0.2 - 1) },
  ]);

  const current = history[history.length - 1];
  const isDiverging = Math.abs(current.theta1 - 1) > 2.2 || current.cost > 20;
  const isConverged = Math.abs(current.grad) < 0.015;

  const advanceStep = () => {
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      if (prev.length > 40 || Math.abs(last.theta1 - 1) > 2.8) {
        setIsPlaying(false);
        return prev;
      }
      // Exact derivative of J(0, theta1) on (1,1),(2,2),(3,3): (14/3)*(theta1 - 1)
      const grad = (14 / 3) * (last.theta1 - 1);
      const nextTheta1 = last.theta1 - alpha * grad;
      const nextCost = computeCost1D(PERFECT_LINE_DATA, 0, nextTheta1);
      return [
        ...prev,
        {
          step: last.step + 1,
          theta1: nextTheta1,
          cost: nextCost,
          grad: (14 / 3) * (nextTheta1 - 1),
        },
      ];
    });
  };

  const reset = () => {
    setIsPlaying(false);
    setHistory([
      { step: 0, theta1: -0.2, cost: computeCost1D(PERFECT_LINE_DATA, 0, -0.2), grad: (14 / 3) * (-0.2 - 1) },
    ]);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      advanceStep();
    }, 450);
    return () => clearInterval(timer);
  }, [isPlaying, alpha]);

  const w = 460;
  const h = 250;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const tMin = -1.2;
  const tMax = 3.2;
  const jMax = 11;

  const toX = (t: number) => pL + ((t - tMin) / (tMax - tMin)) * (w - pL - pR);
  const toY = (j: number) => h - pB - (Math.min(j, jMax) / jMax) * (h - pT - pB);

  const curvePath = Array.from({ length: 80 }, (_, i) => {
    const t = tMin + (i / 79) * (tMax - tMin);
    const j = (7 / 3) * Math.pow(t - 1, 2);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(j).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز متحرک Gradient Descent و تأثیر نرخ یادگیری (α)"
      caption="نرخ یادگیری کوچک باعث حرکت کند می‌شود، نرخ یادگیری مناسب به سرعت همگرا می‌شود، و نرخ یادگیری خیلی بزرگ (مثلاً α > 0.43 برای این تابع) باعث پرش از روی کمینه (Overshooting) و واگرایی می‌شود."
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

        <div className="flex items-center gap-3 min-w-[220px]">
          <label htmlFor="t6-alpha" className="text-xs font-medium text-stone-700 whitespace-nowrap">
            نرخ یادگیری (<InlineMath math="\alpha" />):
          </label>
          <input
            id="t6-alpha"
            type="range"
            min={0.03}
            max={0.48}
            step={0.01}
            value={alpha}
            onChange={(e) => {
              setAlpha(parseFloat(e.target.value));
              reset();
            }}
            className="w-32 accent-blue-600 cursor-pointer"
          />
          <span className="font-mono tabular-nums text-xs font-semibold text-blue-700 w-10 text-left" dir="ltr">
            {alpha.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            <defs>
              <clipPath id="clip-gd">
                <rect x={pL} y={pT} width={w - pL - pR} height={h - pT - pB} />
              </clipPath>
            </defs>
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.3" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.3" />

            {[-1, 0, 1, 2, 3].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{t}</text>
            ))}

            <path d={curvePath} fill="none" stroke="#2563EB" strokeWidth="2.5" clipPath="url(#clip-gd)" />

            {/* Step trajectory */}
            {history.map((pt, i) => {
              if (i === 0) return null;
              const prev = history[i - 1];
              return (
                <line
                  key={`seg-${i}`}
                  x1={toX(prev.theta1)}
                  y1={toY(prev.cost)}
                  x2={toX(pt.theta1)}
                  y2={toY(pt.cost)}
                  stroke="#D97706"
                  strokeWidth="1.6"
                  strokeDasharray="4 2"
                  clipPath="url(#clip-gd)"
                />
              );
            })}

            {history.map((pt, i) => (
              <circle
                key={`dot-${i}`}
                cx={toX(pt.theta1)}
                cy={toY(pt.cost)}
                r={i === history.length - 1 ? 6 : 3.5}
                fill={i === history.length - 1 ? '#DC2626' : '#D97706'}
                stroke="#FFFFFF"
                strokeWidth="1.2"
                clipPath="url(#clip-gd)"
              />
            ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-stone-600">گام فعلی:</span>
              <span className="font-mono tabular-nums font-semibold" dir="ltr">{current.step}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">مقدار پارامتر <InlineMath math="\theta_1" />:</span>
              <span className="font-mono tabular-nums font-semibold text-blue-700" dir="ltr">
                {current.theta1.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">مشتق <InlineMath math="\frac{dJ}{d\theta_1}" />:</span>
              <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr">
                {current.grad.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">مقدار هزینه <InlineMath math="J(\theta_1)" />:</span>
              <span className="font-mono tabular-nums font-semibold" dir="ltr">
                {current.cost.toFixed(4)}
              </span>
            </div>
            <div className="pt-2 border-t border-stone-200 font-medium">
              {isDiverging ? (
                <span className="text-red-700">واگرایی (Divergence): گام‌ها از کمینه دور می‌شوند!</span>
              ) : isConverged ? (
                <span className="text-emerald-700">همگرایی (Convergence): الگوریتم به کمینه θ₁ = 1 رسید.</span>
              ) : alpha > 0.32 ? (
                <span className="text-amber-700">نوسان (Overshooting): به دو طرف دره می‌پرد.</span>
              ) : (
                <span className="text-stone-700">در حال حرکت تدریجی به سمت کمینه...</span>
              )}
            </div>
          </div>

          <div className="max-h-32 overflow-y-auto border border-stone-200 rounded-lg">
            <table className="w-full text-[11px] text-center tabular-nums">
              <thead className="bg-stone-50 text-stone-500 border-b border-stone-200">
                <tr>
                  <th className="py-1.5 px-2">گام</th>
                  <th className="py-1.5 px-2" dir="ltr">θ₁</th>
                  <th className="py-1.5 px-2" dir="ltr">J(θ₁)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-mono" dir="ltr">
                {history.slice(-6).map((row) => (
                  <tr key={row.step}>
                    <td className="py-1 px-2">{row.step}</td>
                    <td className="py-1 px-2">{row.theta1.toFixed(3)}</td>
                    <td className="py-1 px-2">{row.cost.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
