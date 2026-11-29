import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import {
  HOUSING_SIMPLE_DATA,
  computeCost1D,
  regressionGaussianLogLikelihood,
  predictLinear,
} from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const LeastSquaresEquivPlot: React.FC = () => {
  const [theta1, setTheta1] = useState<number>(0.6);
  const [sigma, setSigma] = useState<number>(0.8);

  // Fix theta0 = 0.65 (optimal intercept for HOUSING_SIMPLE_DATA) to cleanly sweep 1D theta1
  const fixedTheta0 = 0.65;
  const optTheta1 = 1.09;

  const currentJ = computeCost1D(HOUSING_SIMPLE_DATA, fixedTheta0, theta1);
  const currentLogL = regressionGaussianLogLikelihood(
    HOUSING_SIMPLE_DATA,
    fixedTheta0,
    theta1,
    sigma
  );

  const w = 310;
  const h = 210;
  const pL = 44;
  const pR = 16;
  const pT = 18;
  const pB = 34;

  const tMin = 0.2;
  const tMax = 2.0;

  const toX = (t: number) => pL + ((t - tMin) / (tMax - tMin)) * (w - pL - pR);

  // Cost range
  const jMax = 6.5;
  const toYJ = (j: number) => h - pB - (Math.min(j, jMax) / jMax) * (h - pT - pB);

  // Log-likelihood range
  const logVals = Array.from({ length: 60 }, (_, i) => {
    const t = tMin + (i / 59) * (tMax - tMin);
    return regressionGaussianLogLikelihood(HOUSING_SIMPLE_DATA, fixedTheta0, t, sigma);
  });
  const maxLogL = Math.max(...logVals);
  const minLogL = Math.min(...logVals);
  const logSpan = Math.max(1, maxLogL - minLogL);
  const toYLog = (l: number) =>
    h - pB - ((l - minLogL) / logSpan) * (h - pT - pB) * 0.88 - 8;

  const jPath = Array.from({ length: 60 }, (_, i) => {
    const t = tMin + (i / 59) * (tMax - tMin);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYJ(computeCost1D(HOUSING_SIMPLE_DATA, fixedTheta0, t)).toFixed(1)}`;
  }).join(' ');

  const logPath = Array.from({ length: 60 }, (_, i) => {
    const t = tMin + (i / 59) * (tMax - tMin);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYLog(logVals[i]).toFixed(1)}`;
  }).join(' ');

  const optJ = computeCost1D(HOUSING_SIMPLE_DATA, fixedTheta0, optTheta1);
  const optLogL = regressionGaussianLogLikelihood(
    HOUSING_SIMPLE_DATA,
    fixedTheta0,
    optTheta1,
    sigma
  );

  // Small fit preview coords
  const fw = 640;
  const fh = 130;
  const fxToX = (x: number) => 50 + (x / 6) * (fw - 80);
  const fyToY = (y: number) => fh - 22 - (y / 8) * (fh - 36);

  return (
    <FigureFrame
      title="هم‌ارزی دقیق کمینه تابع هزینه J(θ) و بیشینه Log-Likelihood ℓ(θ)"
      caption="دقیقاً همان مقدار θ₁ که خطاهای مربعی را کمینه می‌کند (کف کاسه آبی)، درستنمایی گوسی را بیشینه می‌کند (قله منحنی نارنجی)؛ حتی اگر σ را تغییر دهید، مکان θ₁ بهینه تغییر نمی‌کند."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 mb-4 border-b border-stone-100">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="t14-theta1" className="font-medium text-stone-700">
              تغییر شیب خط (<InlineMath math="\theta_1" />)
            </label>
            <span className="font-mono tabular-nums font-bold text-blue-700" dir="ltr">
              θ₁ = {theta1.toFixed(2)}
            </span>
          </div>
          <input
            id="t14-theta1"
            type="range"
            min={0.25}
            max={1.95}
            step={0.02}
            value={theta1}
            onChange={(e) => setTheta1(parseFloat(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="t14-sigma" className="font-medium text-stone-700">
              انحراف معیار ثابت (<InlineMath math="\sigma" />)
            </label>
            <span className="font-mono tabular-nums font-bold text-stone-800" dir="ltr">
              σ = {sigma.toFixed(2)}
            </span>
          </div>
          <input
            id="t14-sigma"
            type="range"
            min={0.4}
            max={1.5}
            step={0.05}
            value={sigma}
            onChange={(e) => setSigma(parseFloat(e.target.value))}
            className="w-full accent-stone-600 cursor-pointer"
          />
        </div>
      </div>

      {/* Synchronized Fit Preview */}
      <div className="mb-4">
        <svg viewBox={`0 0 ${fw} ${fh}`} className="w-full h-auto bg-stone-50/40 rounded-lg border border-stone-100">
          <line x1="50" y1={fh - 22} x2={fw - 30} y2={fh - 22} stroke="#CBD5E1" strokeWidth="1" />
          <line
            x1={fxToX(0)}
            y1={fyToY(predictLinear(0, fixedTheta0, theta1))}
            x2={fxToX(5.6)}
            y2={fyToY(predictLinear(5.6, fixedTheta0, theta1))}
            stroke="#2563EB"
            strokeWidth="2.2"
          />
          {HOUSING_SIMPLE_DATA.map((pt, i) => (
            <circle key={i} cx={fxToX(pt.x)} cy={fyToY(pt.y)} r="4" fill="#1C1917" />
          ))}
        </svg>
      </div>

      {/* Dual Synchronized Plots */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-stone-700">
              ۱. تابع هزینه <InlineMath math="J(\theta_1)" /> (به دنبال کمینه)
            </span>
            <span className="font-mono tabular-nums text-blue-700 font-semibold" dir="ltr">
              J = {currentJ.toFixed(3)}
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={toX(optTheta1)} y1={pT} x2={toX(optTheta1)} y2={h - pB} stroke="#10B981" strokeDasharray="4 3" />
            {[0.5, 1.0, 1.5].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="9.5" fill="#78716C">{t}</text>
            ))}
            <path d={jPath} fill="none" stroke="#2563EB" strokeWidth="2.5" />
            <circle cx={toX(optTheta1)} cy={toYJ(optJ)} r="4" fill="#059669" />
            <circle cx={toX(theta1)} cy={toYJ(currentJ)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-stone-700">
              ۲. لگاریتم درستنمایی <InlineMath math="\ell(\theta_1)" /> (به دنبال بیشینه)
            </span>
            <span className="font-mono tabular-nums text-amber-700 font-semibold" dir="ltr">
              ℓ = {currentLogL.toFixed(2)}
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={toX(optTheta1)} y1={pT} x2={toX(optTheta1)} y2={h - pB} stroke="#10B981" strokeDasharray="4 3" />
            {[0.5, 1.0, 1.5].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="9.5" fill="#78716C">{t}</text>
            ))}
            <path d={logPath} fill="none" stroke="#D97706" strokeWidth="2.5" />
            <circle cx={toX(optTheta1)} cy={toYLog(optLogL)} r="4" fill="#059669" />
            <circle cx={toX(theta1)} cy={toYLog(currentLogL)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="mt-3 text-center">
        <button
          type="button"
          onClick={() => setTheta1(optTheta1)}
          className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors"
        >
          انتقال به نقطه بهینه مشترک (θ₁* = 1.09)
        </button>
      </div>
    </FigureFrame>
  );
};
