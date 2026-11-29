import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { CURVED_DATA, evaluatePolynomial } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const PolynomialPlot: React.FC = () => {
  const [degree, setDegree] = useState<1 | 2 | 3>(3);
  const [useSqrt, setUseSqrt] = useState<boolean>(false);
  const [t0, setT0] = useState<number>(0.6);
  const [t1, setT1] = useState<number>(2.1);
  const [t2, setT2] = useState<number>(-0.95);
  const [t3, setT3] = useState<number>(0.15);

  const applyPreset = (d: 1 | 2 | 3) => {
    setUseSqrt(false);
    setDegree(d);
    if (d === 1) {
      setT0(0.8);
      setT1(0.92);
      setT2(0);
      setT3(0);
    } else if (d === 2) {
      setT0(1.6);
      setT1(-0.35);
      setT2(0.24);
      setT3(0);
    } else {
      setT0(0.6);
      setT1(2.1);
      setT2(-0.95);
      setT3(0.15);
    }
  };

  const predict = (x: number) => {
    if (useSqrt) {
      return t0 + t1 * x + t2 * Math.sqrt(Math.max(0, x));
    }
    const coeffs = degree === 1 ? [t0, t1] : degree === 2 ? [t0, t1, t2] : [t0, t1, t2, t3];
    return evaluatePolynomial(x, coeffs);
  };

  const mse =
    CURVED_DATA.reduce((acc, pt) => {
      const err = predict(pt.x) - pt.y;
      return acc + err * err;
    }, 0) /
    (2 * CURVED_DATA.length);

  const w = 460;
  const h = 260;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const xMin = 0;
  const xMax = 5.5;
  const yMin = 0;
  const yMax = 7;

  const toX = (x: number) => pL + ((x - xMin) / (xMax - xMin)) * (w - pL - pR);
  const toY = (y: number) => h - pB - ((y - yMin) / (yMax - yMin)) * (h - pT - pB);

  const curvePath = Array.from({ length: 90 }, (_, i) => {
    const x = xMin + (i / 89) * (xMax - xMin);
    const y = predict(x);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="تغییر شکل منحنی با درجه چندجمله‌ای و ضرایب θ"
      caption="اگرچه منحنی خروجی نسبت به ورودی x غیرخطی است، اما مدل همچنان نسبت به پارامترهای θ خطی باقی می‌ماند و می‌توان آن را با همان الگوریتم Gradient Descent آموزش داد."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-stone-100">
        <div className="flex flex-wrap items-center gap-1.5">
          {([1, 2, 3] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => applyPreset(d)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                !useSqrt && degree === d
                  ? 'bg-blue-50 border-blue-300 text-blue-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              درجه {d}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setUseSqrt(true);
              setT0(0.2);
              setT1(0.45);
              setT2(1.25);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              useSqrt
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            تبدیل غیرچندجمله‌ای (√x)
          </button>
        </div>

        <div className="text-xs text-stone-600">
          خطای هزینه <InlineMath math="J(\theta)" />:{' '}
          <span className="font-mono tabular-nums font-bold text-stone-900" dir="ltr">
            {mse.toFixed(3)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            <defs>
              <clipPath id="clip-poly">
                <rect x={pL} y={pT} width={w - pL - pR} height={h - pT - pB} />
              </clipPath>
            </defs>
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            {[1, 2, 3, 4, 5].map((tx) => (
              <text key={tx} x={toX(tx)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{tx}</text>
            ))}
            {[2, 4, 6].map((ty) => (
              <text key={ty} x={pL - 8} y={toY(ty) + 3} textAnchor="end" fontSize="10" fill="#78716C">{ty}</text>
            ))}

            <path
              d={curvePath}
              fill="none"
              stroke={useSqrt ? '#D97706' : '#2563EB'}
              strokeWidth="2.5"
              clipPath="url(#clip-poly)"
            />

            {CURVED_DATA.map((pt, i) => (
              <circle key={i} cx={toX(pt.x)} cy={toY(pt.y)} r="5" fill="#1C1917" />
            ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-lg border border-stone-200 bg-stone-50 p-2.5 text-center text-xs" dir="ltr">
            {useSqrt ? (
              <InlineMath math={`h_\\theta(x) = ${t0.toFixed(2)} + ${t1.toFixed(2)}x + ${t2.toFixed(2)}\\sqrt{x}`} />
            ) : (
              <InlineMath
                math={`h_\\theta(x) = ${t0.toFixed(2)} + ${t1.toFixed(2)}x${
                  degree >= 2 ? ` + (${t2.toFixed(2)})x^2` : ''
                }${degree === 3 ? ` + (${t3.toFixed(2)})x^3` : ''}`}
              />
            )}
          </div>

          <div className="space-y-2 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span><InlineMath math="\theta_0" /> (ثابت)</span>
                <span className="font-mono tabular-nums" dir="ltr">{t0.toFixed(2)}</span>
              </div>
              <input type="range" min={-2} max={4} step={0.05} value={t0} onChange={(e) => setT0(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span><InlineMath math="\theta_1" /> (ضریب <InlineMath math="x" />)</span>
                <span className="font-mono tabular-nums" dir="ltr">{t1.toFixed(2)}</span>
              </div>
              <input type="range" min={-2} max={4} step={0.05} value={t1} onChange={(e) => setT1(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </div>

            {(useSqrt || degree >= 2) && (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span><InlineMath math="\theta_2" /> ({useSqrt ? 'ضریب √x' : 'ضریب x²'})</span>
                  <span className="font-mono tabular-nums" dir="ltr">{t2.toFixed(2)}</span>
                </div>
                <input type="range" min={-2} max={2} step={0.05} value={t2} onChange={(e) => setT2(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
            )}

            {!useSqrt && degree === 3 && (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span><InlineMath math="\theta_3" /> (ضریب <InlineMath math="x^3" />)</span>
                  <span className="font-mono tabular-nums" dir="ltr">{t3.toFixed(2)}</span>
                </div>
                <input type="range" min={-0.5} max={0.5} step={0.01} value={t3} onChange={(e) => setT3(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
            )}
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
