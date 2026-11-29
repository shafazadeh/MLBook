import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { SCALING_RAW_DATA, normalizeFeatures } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const FeatureScalingPlot: React.FC = () => {
  const [steps, setSteps] = useState<number>(20);

  const { mean1, mean2, range1, range2, scaled } = useMemo(
    () => normalizeFeatures(SCALING_RAW_DATA),
    []
  );

  // Run real 2-feature GD on scaled data vs unscaled data (with safe small alpha on unscaled)
  const gdComparison = useMemo(() => {
    const m = SCALING_RAW_DATA.length;
    // Unscaled GD (safe max alpha is tiny ~0.00005 because x1 ~ 150)
    let u0 = 0, u1 = 0, u2 = 0;
    const alphaUnscaled = 0.00005;
    const unscaledCosts: number[] = [];

    // Scaled GD (alpha = 0.3 works smoothly!)
    let s0 = 0, s1 = 0, s2 = 0;
    const alphaScaled = 0.35;
    const scaledCosts: number[] = [];

    for (let it = 0; it <= steps; it++) {
      let uCost = 0;
      let du0 = 0, du1 = 0, du2 = 0;
      for (const p of SCALING_RAW_DATA) {
        const err = u0 + u1 * p.x1 + u2 * p.x2 - p.y;
        uCost += err * err;
        du0 += err;
        du1 += err * p.x1;
        du2 += err * p.x2;
      }
      unscaledCosts.push(uCost / (2 * m));
      u0 -= alphaUnscaled * (du0 / m);
      u1 -= alphaUnscaled * (du1 / m);
      u2 -= alphaUnscaled * (du2 / m);

      let sCost = 0;
      let ds0 = 0, ds1 = 0, ds2 = 0;
      for (const p of scaled) {
        const err = s0 + s1 * p.x1 + s2 * p.x2 - p.y;
        sCost += err * err;
        ds0 += err;
        ds1 += err * p.x1;
        ds2 += err * p.x2;
      }
      scaledCosts.push(sCost / (2 * m));
      s0 -= alphaScaled * (ds0 / m);
      s1 -= alphaScaled * (ds1 / m);
      s2 -= alphaScaled * (ds2 / m);
    }

    return { unscaledCosts, scaledCosts };
  }, [steps, scaled]);

  const w = 300;
  const h = 210;
  const pL = 42;
  const pR = 16;
  const pT = 16;
  const pB = 34;

  // Raw scatter coords
  const rawToX = (x1: number) => pL + ((x1 - 40) / 190) * (w - pL - pR);
  const rawToY = (x2: number) => h - pB - ((x2 - 0) / 6) * (h - pT - pB);

  // Scaled scatter coords (-0.6 to +0.6)
  const scToX = (x1: number) => pL + ((x1 + 0.65) / 1.3) * (w - pL - pR);
  const scToY = (x2: number) => h - pB - ((x2 + 0.65) / 1.3) * (h - pT - pB);

  // Cost curve coords
  const cw = 640;
  const ch = 175;
  const maxC = Math.max(gdComparison.unscaledCosts[0], 7);
  const cToX = (i: number) => pL + (i / Math.max(1, steps)) * (cw - pL - pR);
  const cToY = (c: number) => ch - pB - (Math.min(c, maxC) / maxC) * (ch - pT - pB);

  const unscaledLine = gdComparison.unscaledCosts
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${cToX(i).toFixed(1)},${cToY(c).toFixed(1)}`)
    .join(' ');
  const scaledLine = gdComparison.scaledCosts
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${cToX(i).toFixed(1)},${cToY(c).toFixed(1)}`)
    .join(' ');

  return (
    <FigureFrame
      title="مقایسه داده‌ها و سرعت همگرایی قبل و بعد از مقیاس‌بندی ویژگی‌ها (Feature Scaling)"
      caption={`پیش از مقیاس‌بندی، متراژ (بازه 60 تا 210) بسیار بزرگ‌تر از تعداد اتاق (بازه 1 تا 5) است؛ پس از Mean Normalization (میانگین‌ها: μ₁=${mean1.toFixed(0)}, μ₂=${mean2.toFixed(1)} و بازه‌ها: s₁=${range1}, s₂=${range2})، هر دو ویژگی در بازه [-0.5, +0.5] قرار می‌گیرند و گرادیان بسیار سریع‌تر همگرا می‌شود.`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <div className="text-xs font-semibold text-stone-600 mb-2">
            قبل از مقیاس‌بندی (مقیاس‌های نامتوازن)
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#57534E">متراژ x₁ (60 تا 210)</text>
            <text x={14} y={h / 2} textAnchor="middle" fontSize="10" fill="#57534E" transform={`rotate(-90 14 ${h / 2})`}>اتاق x₂ (1 تا 5)</text>
            {SCALING_RAW_DATA.map((pt, i) => (
              <circle key={i} cx={rawToX(pt.x1)} cy={rawToY(pt.x2)} r="4.5" fill="#D97706" />
            ))}
          </svg>
        </div>

        <div>
          <div className="text-xs font-semibold text-stone-600 mb-2">
            بعد از Mean Normalization (<InlineMath math="x'_j = \frac{x_j - \mu_j}{s_j}" />)
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <line x1={pL} y1={scToY(0)} x2={w - pR} y2={scToY(0)} stroke="#D6D3D1" strokeDasharray="3 3" />
            <line x1={scToX(0)} y1={pT} x2={scToX(0)} y2={h - pB} stroke="#D6D3D1" strokeDasharray="3 3" />
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#57534E">x'₁ (نرمال‌شده حول صفر)</text>
            <text x={14} y={h / 2} textAnchor="middle" fontSize="10" fill="#57534E" transform={`rotate(-90 14 ${h / 2})`}>x'₂ (نرمال‌شده)</text>
            {scaled.map((pt, i) => (
              <circle key={i} cx={scToX(pt.x1)} cy={scToY(pt.x2)} r="4.5" fill="#2563EB" />
            ))}
          </svg>
        </div>
      </div>

      {/* Convergence curve */}
      <div className="pt-4 border-t border-stone-100">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
          <span className="text-xs font-semibold text-stone-700">
            مقایسه نمودار هزینه در طول آموزش ({steps} تکرار)
          </span>
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="t9-steps" className="text-stone-600">تعداد تکرارها:</label>
            <input
              id="t9-steps"
              type="range"
              min={5}
              max={50}
              step={5}
              value={steps}
              onChange={(e) => setSteps(parseInt(e.target.value, 10))}
              className="w-28 accent-blue-600 cursor-pointer"
            />
            <span className="font-mono tabular-nums font-semibold" dir="ltr">{steps}</span>
          </div>
        </div>
        <svg viewBox={`0 0 ${cw} ${ch}`} className="w-full h-auto bg-stone-50/40 rounded-lg border border-stone-100">
          <line x1={pL} y1={ch - pB} x2={cw - pR} y2={ch - pB} stroke="#A8A29E" strokeWidth="1.2" />
          <line x1={pL} y1={pT} x2={pL} y2={ch - pB} stroke="#A8A29E" strokeWidth="1.2" />
          <text x={cw / 2} y={ch - 6} textAnchor="middle" fontSize="10" fill="#57534E">شماره تکرار (Iteration)</text>
          <text x={14} y={ch / 2} textAnchor="middle" fontSize="10" fill="#57534E" transform={`rotate(-90 14 ${ch / 2})`}>J(θ)</text>
          <path d={unscaledLine} fill="none" stroke="#D97706" strokeWidth="2.2" />
          <path d={scaledLine} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        </svg>
        <div className="mt-2 flex flex-wrap gap-6 text-xs text-stone-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-amber-600 inline-block" />
            <span>بدون مقیاس‌بندی (هزینه نهایی: <span className="font-mono tabular-nums" dir="ltr">{gdComparison.unscaledCosts[gdComparison.unscaledCosts.length - 1].toFixed(3)}</span>)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-blue-600 inline-block" />
            <span>با مقیاس‌بندی (هزینه نهایی: <span className="font-mono tabular-nums" dir="ltr">{gdComparison.scaledCosts[gdComparison.scaledCosts.length - 1].toFixed(3)}</span>)</span>
          </span>
        </div>
      </div>
    </FigureFrame>
  );
};
