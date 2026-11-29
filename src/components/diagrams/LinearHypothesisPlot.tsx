import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { HOUSING_SIMPLE_DATA, predictLinear } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const LinearHypothesisPlot: React.FC = () => {
  const [theta0, setTheta0] = useState<number>(0.5);
  const [theta1, setTheta1] = useState<number>(1.0);

  const width = 480;
  const height = 280;
  const padL = 48;
  const padR = 20;
  const padT = 20;
  const padB = 40;

  const xMin = 0;
  const xMax = 6;
  const yMin = 0;
  const yMax = 8;

  const toSvgX = (x: number) =>
    padL + ((x - xMin) / (xMax - xMin)) * (width - padL - padR);
  const toSvgY = (y: number) =>
    height - padB - ((y - yMin) / (yMax - yMin)) * (height - padT - padB);

  const yStart = predictLinear(xMin, theta0, theta1);
  const yEnd = predictLinear(xMax, theta0, theta1);

  return (
    <FigureFrame
      title="آزمایشگر تعاملی تابع فرضیه: تغییر عرض از مبدأ (θ₀) و شیب خط (θ₁)"
      caption="خطوط نقطه‌چین قرمز نشان‌دهنده خطای پیش‌بینی (فاصله عمودی میان پیش‌بینی مدل و مقدار واقعی) برای هر نقطه داده هستند."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
            {/* Grid lines */}
            {[1, 2, 3, 4, 5, 6].map((gx) => (
              <g key={`gx-${gx}`}>
                <line
                  x1={toSvgX(gx)}
                  y1={padT}
                  x2={toSvgX(gx)}
                  y2={height - padB}
                  stroke="#F5F5F4"
                  strokeWidth="1"
                />
                <text
                  x={toSvgX(gx)}
                  y={height - padB + 16}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#78716C"
                  className="tabular-nums"
                >
                  {gx}
                </text>
              </g>
            ))}
            {[2, 4, 6, 8].map((gy) => (
              <g key={`gy-${gy}`}>
                <line
                  x1={padL}
                  y1={toSvgY(gy)}
                  x2={width - padR}
                  y2={toSvgY(gy)}
                  stroke="#F5F5F4"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={toSvgY(gy) + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="#78716C"
                  className="tabular-nums"
                >
                  {gy}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line
              x1={padL}
              y1={height - padB}
              x2={width - padR}
              y2={height - padB}
              stroke="#A8A29E"
              strokeWidth="1.5"
            />
            <line
              x1={padL}
              y1={padT}
              x2={padL}
              y2={height - padB}
              stroke="#A8A29E"
              strokeWidth="1.5"
            />
            <text x={width / 2} y={height - 6} textAnchor="middle" fontSize="11" fill="#57534E">
              متراژ مقیاس‌شده (x)
            </text>
            <text
              x={14}
              y={height / 2}
              textAnchor="middle"
              fontSize="11"
              fill="#57534E"
              transform={`rotate(-90 14 ${height / 2})`}
            >
              قیمت (y)
            </text>

            {/* Clip region for line */}
            <defs>
              <clipPath id="plot-clip-t4">
                <rect x={padL} y={padT} width={width - padL - padR} height={height - padT - padB} />
              </clipPath>
            </defs>

            {/* Residuals */}
            {HOUSING_SIMPLE_DATA.map((pt, i) => {
              const pred = predictLinear(pt.x, theta0, theta1);
              return (
                <line
                  key={`res-${i}`}
                  x1={toSvgX(pt.x)}
                  y1={toSvgY(pt.y)}
                  x2={toSvgX(pt.x)}
                  y2={toSvgY(pred)}
                  stroke="#DC2626"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              );
            })}

            {/* Hypothesis line */}
            <line
              x1={toSvgX(xMin)}
              y1={toSvgY(yStart)}
              x2={toSvgX(xMax)}
              y2={toSvgY(yEnd)}
              stroke="#2563EB"
              strokeWidth="2.5"
              clipPath="url(#plot-clip-t4)"
            />

            {/* Intercept marker */}
            {yStart >= yMin && yStart <= yMax && (
              <circle cx={toSvgX(0)} cy={toSvgY(theta0)} r="4.5" fill="#D97706" />
            )}

            {/* Data points */}
            {HOUSING_SIMPLE_DATA.map((pt, i) => (
              <circle
                key={`pt-${i}`}
                cx={toSvgX(pt.x)}
                cy={toSvgY(pt.y)}
                r="5"
                fill="#1C1917"
              />
            ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-lg bg-stone-50 border border-stone-200 px-3.5 py-3 text-center">
            <div className="text-xs text-stone-500 mb-1">معادله خط فعلی</div>
            <div className="text-sm font-semibold text-blue-800" dir="ltr">
              <InlineMath
                math={`h_\\theta(x) = ${theta0.toFixed(2)} + ${theta1.toFixed(2)}x`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="t4-theta0" className="font-medium text-stone-700">
                عرض از مبدأ (<InlineMath math="\theta_0" />)
              </label>
              <span className="font-mono tabular-nums text-amber-700 font-semibold" dir="ltr">
                {theta0.toFixed(2)}
              </span>
            </div>
            <input
              id="t4-theta0"
              type="range"
              min={-2}
              max={4}
              step={0.1}
              value={theta0}
              onChange={(e) => setTheta0(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="t4-theta1" className="font-medium text-stone-700">
                شیب خط (<InlineMath math="\theta_1" />)
              </label>
              <span className="font-mono tabular-nums text-blue-700 font-semibold" dir="ltr">
                {theta1.toFixed(2)}
              </span>
            </div>
            <input
              id="t4-theta1"
              type="range"
              min={-0.5}
              max={2.5}
              step={0.05}
              value={theta1}
              onChange={(e) => setTheta1(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setTheta0(0.75);
              setTheta1(1.09);
            }}
            className="w-full py-2 px-3 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors"
          >
            تنظیم به بهترین برازش تقریبی
          </button>
        </div>
      </div>
    </FigureFrame>
  );
};
