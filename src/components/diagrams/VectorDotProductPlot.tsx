import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { dotProduct } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const VectorDotProductPlot: React.FC = () => {
  const [theta, setTheta] = useState<[number, number, number]>([1.5, 0.04, 0.3]);
  const [x1, setX1] = useState<number>(100); // متراژ
  const [x2, setX2] = useState<number>(3);   // تعداد اتاق

  const xVec = [1, x1, x2];
  const result = dotProduct(theta, xVec);

  return (
    <FigureFrame
      title="هم‌ارزی نمایش جمع جبری و ضرب داخلی برداری (θᵀx)"
      caption="با اضافه کردن ویژگی ساختگی x₀ = 1، عرض از مبدأ (θ₀) نیز دقیقاً مانند سایر پارامترها در یک ضرب برداری واحد جای می‌گیرد."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-6">
        <div className="space-y-3">
          <div className="text-xs font-semibold text-stone-600">مقادیر پارامترها (بردار θ)</div>
          <div className="grid grid-cols-3 gap-2 text-xs" dir="ltr">
            {[0, 1, 2].map((idx) => (
              <label key={idx} className="block space-y-1">
                <span className="text-stone-500 font-mono">θ{idx}</span>
                <input
                  type="number"
                  step={idx === 1 ? 0.01 : 0.1}
                  value={theta[idx]}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value) || 0;
                    const copy: [number, number, number] = [...theta] as [number, number, number];
                    copy[idx] = val;
                    setTheta(copy);
                  }}
                  className="w-full rounded-md border border-stone-200 px-2 py-1.5 font-mono tabular-nums text-center focus:outline-none focus:border-blue-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-xs font-semibold text-stone-600">ویژگی‌های یک خانه نمونه (بردار x)</div>
          <div className="grid grid-cols-3 gap-2 text-xs" dir="ltr">
            <div className="space-y-1">
              <span className="text-stone-500 font-mono">x₀ (ثابت)</span>
              <div className="w-full rounded-md border border-stone-200 bg-stone-100 px-2 py-1.5 font-mono tabular-nums text-center text-stone-600">
                1
              </div>
            </div>
            <label className="block space-y-1">
              <span className="text-stone-500 font-mono">x₁ (متراژ)</span>
              <input
                type="number"
                value={x1}
                onChange={(e) => setX1(parseFloat(e.target.value) || 0)}
                className="w-full rounded-md border border-stone-200 px-2 py-1.5 font-mono tabular-nums text-center focus:outline-none focus:border-blue-500"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-stone-500 font-mono">x₂ (اتاق)</span>
              <input
                type="number"
                value={x2}
                onChange={(e) => setX2(parseFloat(e.target.value) || 0)}
                className="w-full rounded-md border border-stone-200 px-2 py-1.5 font-mono tabular-nums text-center focus:outline-none focus:border-blue-500"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Visual Element-by-Element Alignment */}
      <div dir="ltr" className="overflow-x-auto py-3 px-4 rounded-lg bg-stone-50 border border-stone-200 text-sm font-mono tabular-nums">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-stone-700 font-semibold">θᵀx =</span>
          {/* Row vector theta^T */}
          <div className="inline-flex items-center gap-2 border-x-2 border-stone-700 px-3 py-1 rounded-sm bg-white">
            <span className="text-amber-700">{theta[0]}</span>
            <span className="text-blue-700">{theta[1]}</span>
            <span className="text-emerald-700">{theta[2]}</span>
          </div>
          <span className="text-stone-500">·</span>
          {/* Column vector x */}
          <div className="inline-flex flex-col items-center gap-0.5 border-x-2 border-stone-700 px-3 py-1 rounded-sm bg-white text-xs">
            <span className="text-amber-700">1</span>
            <span className="text-blue-700">{x1}</span>
            <span className="text-emerald-700">{x2}</span>
          </div>
          <span className="text-stone-500">=</span>
          <div className="text-xs sm:text-sm">
            (<span className="text-amber-700">{theta[0]} × 1</span>) + (
            <span className="text-blue-700">{theta[1]} × {x1}</span>) + (
            <span className="text-emerald-700">{theta[2]} × {x2}</span>)
          </div>
          <span className="text-stone-500">=</span>
          <span className="font-bold text-stone-900 text-base">
            {result.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="mt-3 text-xs text-stone-600 text-center">
        خروجی مدل: <InlineMath math={`h_\\theta(x) = ${result.toFixed(2)}`} /> (میلیارد تومان)
      </div>
    </FigureFrame>
  );
};
