import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import {
  NORMAL_EQ_DATA,
  transposeMatrix,
  multiplyMatrices,
  inverse2x2,
} from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const NormalEquationStepper: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  // Highlighted cell (row, col) in X^T X during step 2
  const [activeCell, setActiveCell] = useState<[number, number]>([0, 0]);

  const X = NORMAL_EQ_DATA.map((pt) => [1, pt.x]);
  const y = NORMAL_EQ_DATA.map((pt) => [pt.y]);
  const XT = transposeMatrix(X);
  const XTX = multiplyMatrices(XT, X);
  const XTy = multiplyMatrices(XT, y);
  const { det, inverse: XTXInv } = inverse2x2(XTX);
  const theta = XTXInv ? multiplyMatrices(XTXInv, XTy) : [[0], [0]];

  const steps = [
    { id: 1, label: '۱. ساخت ماتریس X و بردار y' },
    { id: 2, label: '۲. محاسبه Xᵀ و ضرب XᵀX' },
    { id: 3, label: '۳. محاسبه Xᵀy' },
    { id: 4, label: '۴. معکوس ماتریس (XᵀX)⁻¹' },
    { id: 5, label: '۵. به‌دست آوردن θ' },
  ];

  const [hlRow, hlCol] = activeCell;

  return (
    <FigureFrame
      title="محاسبه مرحله‌به‌مرحله معادله نرمال روی داده‌های (1,2)، (2,3) و (3,4)"
      caption="در گام ۲ روی هر خانه از ماتریس حاصل ضرب کلیک کنید تا سطر و ستون در حال ضرب را به صورت تصویری ببینید."
    >
      <div className="flex flex-wrap gap-1.5 pb-4 mb-5 border-b border-stone-100">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(s.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              step === s.id
                ? 'bg-blue-50 border-blue-300 text-blue-800'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            برای هر نمونه، ستون اول را برابر <InlineMath math="x_0 = 1" /> (برای ضرب در <InlineMath math="\theta_0" />) و ستون دوم را برابر <InlineMath math="x_1" /> قرار می‌دهیم:
          </p>
          <div dir="ltr" className="flex flex-wrap items-center justify-center gap-8 py-3 font-mono text-sm tabular-nums">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-700">X =</span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-x-2 border-stone-700 px-3 py-1.5 rounded-sm bg-stone-50">
                {X.map((row, r) =>
                  row.map((val, c) => (
                    <span key={`${r}-${c}`} className={c === 0 ? 'text-amber-700' : 'text-blue-700'}>
                      {val}
                    </span>
                  ))
                )}
              </div>
              <span className="text-xs text-stone-500">(3×2)</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-700">y =</span>
              <div className="grid grid-cols-1 gap-y-1.5 border-x-2 border-stone-700 px-3 py-1.5 rounded-sm bg-stone-50">
                {y.map((row, r) => (
                  <span key={r} className="text-emerald-700 font-semibold">{row[0]}</span>
                ))}
              </div>
              <span className="text-xs text-stone-500">(3×1)</span>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Visual Matrix Multiplication */}
      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            ابتدا ترانهاده <InlineMath math="X^T" /> (با ابعاد <InlineMath math="2 \times 3" />) را می‌سازیم و در <InlineMath math="X" /> (<InlineMath math="3 \times 2" />) ضرب می‌کنیم. روی هر درایه از ماتریس نتیجه کلیک کنید:
          </p>
          <div dir="ltr" className="flex flex-wrap items-center justify-center gap-4 py-3 font-mono text-sm tabular-nums overflow-x-auto">
            {/* X^T */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs text-stone-500">Xᵀ (2×3)</span>
              <div className="grid grid-cols-3 gap-1.5 border-x-2 border-stone-700 px-2.5 py-1.5 rounded-sm bg-white">
                {XT.map((row, r) =>
                  row.map((val, c) => (
                    <span
                      key={`xt-${r}-${c}`}
                      className={`px-2 py-0.5 rounded text-center transition-colors ${
                        r === hlRow ? 'bg-amber-100 text-amber-900 font-bold' : 'text-stone-600'
                      }`}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>

            <span className="text-stone-500 font-bold">×</span>

            {/* X */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs text-stone-500">X (3×2)</span>
              <div className="grid grid-cols-2 gap-1.5 border-x-2 border-stone-700 px-2.5 py-1.5 rounded-sm bg-white">
                {X.map((row, r) =>
                  row.map((val, c) => (
                    <span
                      key={`x-${r}-${c}`}
                      className={`px-2 py-0.5 rounded text-center transition-colors ${
                        c === hlCol ? 'bg-blue-100 text-blue-900 font-bold' : 'text-stone-600'
                      }`}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>

            <span className="text-stone-500 font-bold">=</span>

            {/* X^T X */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs text-stone-500">XᵀX (2×2)</span>
              <div className="grid grid-cols-2 gap-1.5 border-x-2 border-stone-700 px-2.5 py-1.5 rounded-sm bg-white">
                {XTX.map((row, r) =>
                  row.map((val, c) => {
                    const isSel = r === hlRow && c === hlCol;
                    return (
                      <button
                        key={`xtx-${r}-${c}`}
                        type="button"
                        onClick={() => setActiveCell([r, c])}
                        className={`px-2.5 py-1 rounded text-center cursor-pointer transition-colors ${
                          isSel
                            ? 'bg-emerald-600 text-white font-bold'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div dir="ltr" className="rounded-lg bg-stone-50 border border-stone-200 px-4 py-2.5 text-center font-mono text-xs sm:text-sm tabular-nums text-stone-800">
            درایه ({hlRow + 1}, {hlCol + 1}) ={' '}
            {XT[hlRow]
              .map((v, k) => `(${v} × ${X[k][hlCol]})`)
              .join(' + ')}{' '}
            = <span className="font-bold text-emerald-700">{XTX[hlRow][hlCol]}</span>
          </div>
        </div>
      )}

      {/* Step 3: X^T y */}
      {step === 3 && (
        <div className="space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            اکنون بردار سمت راست معادله، یعنی <InlineMath math="X^T y" /> را محاسبه می‌کنیم:
          </p>
          <div dir="ltr" className="flex flex-wrap items-center justify-center gap-4 py-3 font-mono text-sm tabular-nums">
            <div className="grid grid-cols-3 gap-2 border-x-2 border-stone-700 px-3 py-1.5 bg-white">
              {XT.map((row, r) =>
                row.map((val, c) => (
                  <span key={`${r}-${c}`} className="px-1.5 text-amber-800">{val}</span>
                ))
              )}
            </div>
            <span>×</span>
            <div className="grid grid-cols-1 gap-1.5 border-x-2 border-stone-700 px-3 py-1.5 bg-white">
              {y.map((row, r) => (
                <span key={r} className="text-emerald-700">{row[0]}</span>
              ))}
            </div>
            <span>=</span>
            <div className="grid grid-cols-1 gap-1.5 border-x-2 border-stone-700 px-3 py-1.5 bg-blue-50 font-bold text-blue-900">
              {XTy.map((row, r) => (
                <span key={r}>{row[0]}</span>
              ))}
            </div>
          </div>
          <div dir="ltr" className="text-center font-mono text-xs text-stone-600 space-y-1">
            <div>سطر اول: (1×2) + (1×3) + (1×4) = 9</div>
            <div>سطر دوم: (1×2) + (2×3) + (3×4) = 2 + 6 + 12 = 20</div>
          </div>
        </div>
      )}

      {/* Step 4: Determinant & Inverse */}
      {step === 4 && XTXInv && (
        <div className="space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            ابتدا دترمینان <InlineMath math="X^T X" /> را بررسی می‌کنیم تا مطمئن شویم ماتریس معکوس‌پذیر است:
          </p>
          <div dir="ltr" className="text-center font-mono text-sm tabular-nums space-y-2 py-2">
            <div>
              det(XᵀX) = (3 × 14) - (6 × 6) = 42 - 36 = <span className="font-bold text-emerald-700">{det} ≠ 0</span>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <span>(XᵀX)⁻¹ = (1/{det}) ·</span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 border-x-2 border-stone-700 px-3 py-1 bg-white">
                <span>14</span><span>-6</span>
                <span>-6</span><span>3</span>
              </div>
              <span>=</span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 border-x-2 border-stone-700 px-3 py-1 bg-blue-50 font-semibold text-blue-900">
                {XTXInv.map((row, r) =>
                  row.map((val, c) => <span key={`${r}-${c}`}>{val.toFixed(2)}</span>)
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Final Theta */}
      {step === 5 && XTXInv && (
        <div className="space-y-4">
          <p className="text-sm text-stone-700 leading-relaxed">
            در گام نهایی، معکوس ماتریس را در <InlineMath math="X^T y" /> ضرب می‌کنیم و پارامترهای بهینه را در یک گام به دست می‌آوریم:
          </p>
          <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3 py-3 font-mono text-sm tabular-nums">
            <span>θ =</span>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 border-x-2 border-stone-700 px-3 py-1.5 bg-white">
              {XTXInv.map((row, r) =>
                row.map((val, c) => <span key={`${r}-${c}`}>{val.toFixed(2)}</span>)
              )}
            </div>
            <span>×</span>
            <div className="grid grid-cols-1 gap-y-1 border-x-2 border-stone-700 px-3 py-1.5 bg-white">
              {XTy.map((row, r) => (
                <span key={r}>{row[0]}</span>
              ))}
            </div>
            <span>=</span>
            <div className="grid grid-cols-1 gap-y-1 border-x-2 border-emerald-700 px-4 py-1.5 bg-emerald-50 font-bold text-emerald-900">
              <span>{Math.round(theta[0][0])}</span>
              <span>{Math.round(theta[1][0])}</span>
            </div>
          </div>
          <div className="text-center text-sm font-semibold text-emerald-800">
            نتیجه دقیق: <InlineMath math="\theta_0 = 1" /> و <InlineMath math="\theta_1 = 1" /> (یعنی خط <InlineMath math="h_\theta(x) = 1 + x" /> دقیقاً از هر سه نقطه عبور می‌کند).
          </div>
        </div>
      )}
    </FigureFrame>
  );
};
