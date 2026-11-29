import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { coinLikelihood, coinLogLikelihood } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const LikelihoodCoinPlot: React.FC = () => {
  const [theta, setTheta] = useState<number>(0.5);

  const lVal = coinLikelihood(theta);
  const logLVal = coinLogLikelihood(theta);
  const maxL = coinLikelihood(0.75);
  const maxLogL = coinLogLikelihood(0.75);

  const w = 320;
  const h = 210;
  const pL = 44;
  const pR = 18;
  const pT = 18;
  const pB = 34;

  const toX = (t: number) => pL + t * (w - pL - pR);
  const toYL = (v: number) => h - pB - (v / 0.13) * (h - pT - pB);
  const toYLog = (v: number) => {
    // logL ranges roughly from -6 to -2.2
    const clamped = Math.max(-6.5, Math.min(-2.0, v));
    return h - pB - ((clamped - -6.5) / (-2.0 - -6.5)) * (h - pT - pB);
  };

  const lPath = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYL(coinLikelihood(t)).toFixed(1)}`;
  }).join(' ');

  const logPath = Array.from({ length: 79 }, (_, i) => {
    const t = 0.02 + (i / 78) * 0.96;
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYLog(coinLogLikelihood(t)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="نمودار هماهنگ Likelihood و Log-Likelihood برای ۳ شیر و ۱ خط"
      caption="هر دو تابع L(θ) و ℓ(θ) دقیقاً در نقطه θ̂ = 0.75 به بیشترین مقدار خود می‌رسند؛ زیرا لگاریتم یک تابع اکیداً صعودی است و جای قله را تغییر نمی‌دهد."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-stone-100">
        <div className="flex items-center gap-3 flex-1 min-w-[230px]">
          <label htmlFor="t12-theta" className="text-xs font-medium text-stone-700 whitespace-nowrap">
            احتمال شیر آمدن (<InlineMath math="\theta" />):
          </label>
          <input
            id="t12-theta"
            type="range"
            min={0.05}
            max={0.95}
            step={0.01}
            value={theta}
            onChange={(e) => setTheta(parseFloat(e.target.value))}
            className="w-full max-w-xs accent-blue-600 cursor-pointer"
          />
          <span className="font-mono tabular-nums text-xs font-bold text-blue-700" dir="ltr">
            {theta.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setTheta(0.75)}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
        >
          تنظیم روی بیشینه (θ̂ = 0.75)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Likelihood */}
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-stone-700">
              ۱. تابع درستنمایی <InlineMath math="L(\theta) = \theta^3(1-\theta)" />
            </span>
            <span className="font-mono tabular-nums text-blue-700 font-semibold" dir="ltr">
              L = {lVal.toFixed(4)}
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="9.5" fill="#78716C">{t}</text>
            ))}
            <line x1={toX(0.75)} y1={pT} x2={toX(0.75)} y2={h - pB} stroke="#10B981" strokeDasharray="4 3" />
            <path d={lPath} fill="none" stroke="#2563EB" strokeWidth="2.5" />
            <circle cx={toX(0.75)} cy={toYL(maxL)} r="4" fill="#059669" />
            <circle cx={toX(theta)} cy={toYL(lVal)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Log-Likelihood */}
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-stone-700">
              ۲. لگاریتم درستنمایی <InlineMath math="\ell(\theta) = \log L(\theta)" />
            </span>
            <span className="font-mono tabular-nums text-amber-700 font-semibold" dir="ltr">
              ℓ = {logLVal.toFixed(3)}
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="9.5" fill="#78716C">{t}</text>
            ))}
            <line x1={toX(0.75)} y1={pT} x2={toX(0.75)} y2={h - pB} stroke="#10B981" strokeDasharray="4 3" />
            <path d={logPath} fill="none" stroke="#D97706" strokeWidth="2.5" />
            <circle cx={toX(0.75)} cy={toYLog(maxLogL)} r="4" fill="#059669" />
            <circle cx={toX(theta)} cy={toYLog(logLVal)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </FigureFrame>
  );
};
