import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Line Equation, Slope Triangle, Intercept & Power Simulator
   ============================================================================ */
export const LineAndPowerSimulator: React.FC = () => {
  const [tab, setTab] = useState<'line' | 'power'>('line');
  const [theta0, setTheta0] = useState<number>(1);
  const [theta1, setTheta1] = useState<number>(1.2);
  const [uVal, setUVal] = useState<number>(-2);

  // Line plot mapping: x in [-3, 5], y in [-5, 7]
  const W = 520;
  const H = 280;
  const pad = { l: 44, r: 24, t: 20, b: 36 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const xMin = -3, xMax = 5;
  const yMin = -5, yMax = 7;
  const mapX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => pad.t + ((yMax - y) / (yMax - yMin)) * plotH;

  const yAtMin = theta0 + theta1 * xMin;
  const yAtMax = theta0 + theta1 * xMax;

  // Slope triangle from x=1 to x=3 (dx = 2)
  const triX1 = 1;
  const triX2 = 3;
  const triY1 = theta0 + theta1 * triX1;
  const triY2 = theta0 + theta1 * triX2;

  // Power plot mapping: x in [-3.5, 3.5], y in [-1, 10]
  const pXMin = -3.5, pXMax = 3.5;
  const pYMin = -1, pYMax = 10;
  const pMapX = (x: number) => pad.l + ((x - pXMin) / (pXMax - pXMin)) * plotW;
  const pMapY = (y: number) => pad.t + ((pYMax - y) / (pYMax - pYMin)) * plotH;

  const sqPath = useMemo(() => {
    const pts: string[] = [];
    for (let x = -3.1; x <= 3.1; x += 0.1) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${pMapX(x).toFixed(1)} ${pMapY(x * x).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const sqrtPath = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0; x <= 3.5; x += 0.08) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${pMapX(x).toFixed(1)} ${pMapY(Math.sqrt(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const absPath = useMemo(() => {
    return `M ${pMapX(-3.5)} ${pMapY(3.5)} L ${pMapX(0)} ${pMapY(0)} L ${pMapX(3.5)} ${pMapY(3.5)}`;
  }, []);

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی: معادله خط (شیب و عرض از مبدأ) و رفتار توان‌ها"
      caption="در تب اول تغییر θ₀ خط را بالا و پایین می‌برد و تغییر θ₁ شیب مثلثِ (Δy / Δx) را می‌چرخاند. در تب دوم ببینید توان ۲ چگونه اعداد منفی را مثبت می‌کند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('line')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'line'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            آزمایشگاه معادله خط (y = θ₀ + θ₁x)
          </button>
          <button
            type="button"
            onClick={() => setTab('power')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'power'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            مقایسه u² ، قدرمطلق |u| و √x
          </button>
        </div>

        {tab === 'line' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
                <defs>
                  <clipPath id="line-clip">
                    <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                  </clipPath>
                </defs>

                {/* Grid */}
                {[-2, 0, 2, 4].map((gx) => (
                  <g key={`gx-${gx}`}>
                    <line x1={mapX(gx)} y1={pad.t} x2={mapX(gx)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={mapX(gx)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="#64748b">
                      {gx}
                    </text>
                  </g>
                ))}
                {[-4, -2, 0, 2, 4, 6].map((gy) => (
                  <g key={`gy-${gy}`}>
                    <line x1={pad.l} y1={mapY(gy)} x2={W - pad.r} y2={mapY(gy)} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={pad.l - 8} y={mapY(gy) + 4} textAnchor="end" fontSize="11" fill="#64748b">
                      {gy}
                    </text>
                  </g>
                ))}

                {/* Axes */}
                <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#475569" strokeWidth={1.5} />
                <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.5} />

                <g clipPath="url(#line-clip)">
                  {/* Slope Triangle */}
                  <line
                    x1={mapX(triX1)}
                    y1={mapY(triY1)}
                    x2={mapX(triX2)}
                    y2={mapY(triY1)}
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={mapX(triX2)}
                    y1={mapY(triY1)}
                    x2={mapX(triX2)}
                    y2={mapY(triY2)}
                    stroke="#10b981"
                    strokeWidth={2.5}
                  />
                  {/* Main Line */}
                  <line
                    x1={mapX(xMin)}
                    y1={mapY(yAtMin)}
                    x2={mapX(xMax)}
                    y2={mapY(yAtMax)}
                    stroke="#4f46e5"
                    strokeWidth={3}
                  />
                  {/* Intercept point */}
                  <circle cx={mapX(0)} cy={mapY(theta0)} r={6} fill="#e11d48" stroke="#fff" strokeWidth={2} />
                </g>

                {/* Labels inside SVG */}
                <text x={mapX(0) + 10} y={Math.max(pad.t + 14, Math.min(H - pad.b - 6, mapY(theta0) - 8))} fontSize="11" fontWeight="bold" fill="#be123c">
                  θ₀ = {theta0.toFixed(1)}
                </text>
                <text x={(mapX(triX1) + mapX(triX2)) / 2} y={Math.max(pad.t + 14, Math.min(H - pad.b - 6, mapY(triY1) + 15))} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0284c7">
                  Δx = 2
                </text>
                <text x={mapX(triX2) + 6} y={Math.max(pad.t + 14, Math.min(H - pad.b - 6, (mapY(triY1) + mapY(triY2)) / 2))} fontSize="11" fontWeight="bold" fill="#047857">
                  Δy = {(2 * theta1).toFixed(1)}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>عرض از مبدأ (<InlineMath math="\theta_0" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{theta0.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3.5}
                  max={4}
                  step={0.1}
                  value={theta0}
                  onChange={(e) => setTheta0(parseFloat(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>شیب خط (<InlineMath math="\theta_1" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{theta1.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2.5}
                  step={0.1}
                  value={theta1}
                  onChange={(e) => setTheta1(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm space-y-1.5">
                <div dir="ltr" className="font-mono text-center text-indigo-900 font-bold">
                  y = {theta0.toFixed(1)} {theta1 >= 0 ? '+' : '-'} {Math.abs(theta1).toFixed(1)}x
                </div>
                <div className="text-slate-600 text-xs leading-6">
                  نقطه قرمز محل تقاطع با محور عمودی (<InlineMath math="x=0" />) است. مثلث آبی-سبز نشان می‌دهد به ازای <InlineMath math="\Delta x = 2" /> واحد حرکت به راست، <InlineMath math="y" /> به اندازه <InlineMath math="\Delta y = 2 \times \theta_1" /> تغییر می‌کند.
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
                <defs>
                  <clipPath id="pow-clip">
                    <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                  </clipPath>
                </defs>
                {[-3, -2, -1, 0, 1, 2, 3].map((gx) => (
                  <g key={`pgx-${gx}`}>
                    <line x1={pMapX(gx)} y1={pad.t} x2={pMapX(gx)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={pMapX(gx)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="#64748b">
                      {gx}
                    </text>
                  </g>
                ))}
                {[0, 2, 4, 6, 8, 10].map((gy) => (
                  <g key={`pgy-${gy}`}>
                    <line x1={pad.l} y1={pMapY(gy)} x2={W - pad.r} y2={pMapY(gy)} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={pad.l - 8} y={pMapY(gy) + 4} textAnchor="end" fontSize="11" fill="#64748b">
                      {gy}
                    </text>
                  </g>
                ))}
                <line x1={pad.l} y1={pMapY(0)} x2={W - pad.r} y2={pMapY(0)} stroke="#475569" strokeWidth={1.5} />
                <line x1={pMapX(0)} y1={pad.t} x2={pMapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.5} />

                <g clipPath="url(#pow-clip)">
                  <path d={absPath} fill="none" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 4" />
                  <path d={sqPath} fill="none" stroke="#4f46e5" strokeWidth={3} />
                  <path d={sqrtPath} fill="none" stroke="#0d9488" strokeWidth={2.5} />

                  <line x1={pMapX(uVal)} y1={pMapY(0)} x2={pMapX(uVal)} y2={pMapY(uVal * uVal)} stroke="#e11d48" strokeDasharray="3 3" strokeWidth={1.5} />
                  <circle cx={pMapX(uVal)} cy={pMapY(uVal * uVal)} r={6} fill="#4f46e5" stroke="#fff" strokeWidth={2} />
                  <circle cx={pMapX(uVal)} cy={pMapY(Math.abs(uVal))} r={5} fill="#64748b" stroke="#fff" strokeWidth={1.5} />
                  {uVal >= 0 && (
                    <circle cx={pMapX(uVal)} cy={pMapY(Math.sqrt(uVal))} r={5} fill="#0d9488" stroke="#fff" strokeWidth={1.5} />
                  )}
                </g>

                <text x={W - pad.r - 8} y={pad.t + 16} textAnchor="end" fontSize="11" fontWeight="bold" fill="#4f46e5">
                  بنفش: u² (هموار و مثبت)
                </text>
                <text x={W - pad.r - 8} y={pad.t + 32} textAnchor="end" fontSize="11" fontWeight="bold" fill="#64748b">
                  خط‌چین: |u| (گوشه تیز در صفر)
                </text>
                <text x={W - pad.r - 8} y={pad.t + 48} textAnchor="end" fontSize="11" fontWeight="bold" fill="#0d9488">
                  سبز: √x (فقط برای x ≥ 0)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>مقدار ورودی (<InlineMath math="u" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{uVal.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.1}
                  value={uVal}
                  onChange={(e) => setUVal(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-2 tabular-nums">
                <div className="flex justify-between">
                  <span>مربع عدد (<InlineMath math="u^2" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{(uVal * uVal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>قدرمطلق (<InlineMath math="|u|" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-700">{Math.abs(uVal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>ریشه دوم (<InlineMath math="u^{1/2}" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-teal-700">
                    {uVal >= 0 ? Math.sqrt(uVal).toFixed(2) : 'تعریف‌نشده (منفی)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Sigma, Mean, Variance (Geometric Squares) & Std Dev Simulator
   ============================================================================ */
export const SigmaVarianceSimulator: React.FC = () => {
  const [spread, setSpread] = useState<number>(1.5);
  const [shift, setShift] = useState<number>(5);

  const baseOffsets = [-1.6, -0.7, 0.1, 0.8, 1.4];
  const values = baseOffsets.map((o) => Number((shift + o * spread).toFixed(2)));
  const m = values.length;
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / m;
  const sqDiffs = values.map((v) => (v - mean) ** 2);
  const variance = sqDiffs.reduce((a, b) => a + b, 0) / m;
  const stdDev = Math.sqrt(variance);

  const W = 520;
  const H = 220;
  const padL = 32;
  const padR = 32;
  const minAxis = 0;
  const maxAxis = 10;
  const mapX = (v: number) => padL + ((v - minAxis) / (maxAxis - minAxis)) * (W - padL - padR);
  const axisY = 165;
  const pxPerUnit = (W - padL - padR) / (maxAxis - minAxis);

  return (
    <FigureFrame
      title="شبیه‌ساز هندسی میانگین (μ)، واریانس (σ²) و انحراف معیار (σ)"
      caption="هر مربع رنگی، مجذور فاصله یک داده تا میانگین را نشان می‌دهد: (zᵢ - μ)². واریانس دقیقاً میانگین مساحت این مربع‌ها و انحراف معیار ضلعِ مربعِ میانگین است."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
            {/* Number line ticks */}
            <line x1={padL} y1={axisY} x2={W - padR} y2={axisY} stroke="#475569" strokeWidth={1.8} />
            {[0, 2, 4, 6, 8, 10].map((tick) => (
              <g key={tick}>
                <line x1={mapX(tick)} y1={axisY - 5} x2={mapX(tick)} y2={axisY + 5} stroke="#64748b" strokeWidth={1.5} />
                <text x={mapX(tick)} y={axisY + 20} textAnchor="middle" fontSize="11" fill="#64748b">
                  {tick}
                </text>
              </g>
            ))}

            {/* Mean vertical marker */}
            <line
              x1={mapX(mean)}
              y1={20}
              x2={mapX(mean)}
              y2={axisY + 6}
              stroke="#e11d48"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <text x={mapX(mean)} y={15} textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#be123c">
              میانگین μ = {mean.toFixed(2)}
            </text>

            {/* Geometric squares (z_i - mean)^2 */}
            {values.map((val, idx) => {
              const xVal = mapX(val);
              const xMean = mapX(mean);
              const sidePx = Math.abs(val - mean) * pxPerUnit;
              const leftX = Math.min(xVal, xMean);
              return (
                <g key={idx}>
                  <rect
                    x={leftX}
                    y={axisY - sidePx}
                    width={sidePx}
                    height={sidePx}
                    fill="#3b82f6"
                    fillOpacity={0.14}
                    stroke="#2563eb"
                    strokeOpacity={0.55}
                    strokeWidth={1.3}
                  />
                  <circle cx={xVal} cy={axisY} r={5.5} fill="#1d4ed8" stroke="#fff" strokeWidth={1.8} />
                </g>
              );
            })}

            {/* Std Dev bracket */}
            <line
              x1={mapX(mean - stdDev)}
              y1={axisY + 34}
              x2={mapX(mean + stdDev)}
              y2={axisY + 34}
              stroke="#0d9488"
              strokeWidth={3}
            />
            <circle cx={mapX(mean - stdDev)} cy={axisY + 34} r={3.5} fill="#0d9488" />
            <circle cx={mapX(mean + stdDev)} cy={axisY + 34} r={3.5} fill="#0d9488" />
            <text x={mapX(mean)} y={axisY + 49} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f766e">
              بازه یک انحراف معیار: μ ± σ
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm font-medium">
              <span>پراکندگی داده‌ها (Spread)</span>
              <span dir="ltr" className="font-mono font-bold text-blue-700">{spread.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={2.1}
              step={0.05}
              value={spread}
              onChange={(e) => setSpread(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-sm font-medium">
              <span>جابه‌جایی مرکز داده‌ها (Shift)</span>
              <span dir="ltr" className="font-mono font-bold text-rose-700">{shift.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={3.2}
              max={6.8}
              step={0.1}
              value={shift}
              onChange={(e) => setShift(parseFloat(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm space-y-1.5 tabular-nums">
            <div className="flex justify-between">
              <span>مجموع داده‌ها (<InlineMath math="\sum z_i" />):</span>
              <span dir="ltr" className="font-mono font-bold">{sum.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>میانگین (<InlineMath math="\mu" />):</span>
              <span dir="ltr" className="font-mono font-bold text-rose-700">{mean.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>واریانس (<InlineMath math="\sigma^2" /> = میانگین مساحت مربع‌ها):</span>
              <span dir="ltr" className="font-mono font-bold text-blue-700">{variance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>انحراف معیار (<InlineMath math="\sigma = \sqrt{\sigma^2}" />):</span>
              <span dir="ltr" className="font-mono font-bold text-teal-700">{stdDev.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Derivative (Secant -> Tangent) & Chain Rule Simulator
   ============================================================================ */
export const DerivativeChainRuleSimulator: React.FC = () => {
  const [theta, setTheta] = useState<number>(2.3);
  const [h, setH] = useState<number>(1.0);

  // Function: f(θ) = 0.5 * (θ - 1)^2 + 0.8
  const f = (t: number) => 0.5 * (t - 1) * (t - 1) + 0.8;
  const fPrime = (t: number) => t - 1; // exact derivative via chain rule: 0.5 * 2(θ - 1) * 1 = θ - 1

  const f0 = f(theta);
  const f1 = f(theta + h);
  const secantSlope = h > 0.02 ? (f1 - f0) / h : fPrime(theta);
  const exactSlope = fPrime(theta);

  const W = 520;
  const H = 260;
  const pad = { l: 42, r: 22, t: 22, b: 36 };
  const xMin = -1.5, xMax = 4.2;
  const yMin = 0, yMax = 6.5;
  const mapX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const mapY = (y: number) => pad.t + ((yMax - y) / (yMax - yMin)) * (H - pad.t - pad.b);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let x = xMin; x <= xMax; x += 0.08) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Tangent line segment
  const tanX1 = theta - 1.4;
  const tanX2 = theta + 1.4;
  const tanY1 = f0 + exactSlope * (tanX1 - theta);
  const tanY2 = f0 + exactSlope * (tanX2 - theta);

  // Secant line segment
  const secX1 = theta - 0.8;
  const secX2 = theta + h + 0.8;
  const secY1 = f0 + secantSlope * (secX1 - theta);
  const secY2 = f0 + secantSlope * (secX2 - theta);

  return (
    <FigureFrame
      title="شبیه‌ساز مشتق: تبدیل خط قاطع به خط مماس با کوچک شدن گام h → 0"
      caption="روی تابع f(θ) = ½(θ - 1)² + 0.8 وقتی گام h را به سمت صفر کوچک می‌کنید، خط قاطع نارنجی دقیقاً روی خط مماس آبی می‌افتد و شیبش برابر مشتق می‌شود."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
            <defs>
              <clipPath id="deriv-clip">
                <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} />
              </clipPath>
            </defs>

            {[-1, 0, 1, 2, 3, 4].map((gx) => (
              <g key={gx}>
                <line x1={mapX(gx)} y1={pad.t} x2={mapX(gx)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                <text x={mapX(gx)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="#64748b">
                  {gx}
                </text>
              </g>
            ))}
            {[1, 2, 3, 4, 5, 6].map((gy) => (
              <g key={gy}>
                <line x1={pad.l} y1={mapY(gy)} x2={W - pad.r} y2={mapY(gy)} stroke="#e2e8f0" strokeWidth={1} />
                <text x={pad.l - 8} y={mapY(gy) + 4} textAnchor="end" fontSize="11" fill="#64748b">
                  {gy}
                </text>
              </g>
            ))}

            <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#475569" strokeWidth={1.5} />
            <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.5} />

            <g clipPath="url(#deriv-clip)">
              <path d={curvePath} fill="none" stroke="#1e293b" strokeWidth={2.8} />

              {/* Exact Tangent Line */}
              <line
                x1={mapX(tanX1)}
                y1={mapY(tanY1)}
                x2={mapX(tanX2)}
                y2={mapY(tanY2)}
                stroke="#2563eb"
                strokeWidth={2.5}
              />

              {/* Secant Line when h > 0.05 */}
              {h > 0.04 && (
                <>
                  <line
                    x1={mapX(secX1)}
                    y1={mapY(secY1)}
                    x2={mapX(secX2)}
                    y2={mapY(secY2)}
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="5 3"
                  />
                  <circle cx={mapX(theta + h)} cy={mapY(f1)} r={5} fill="#f59e0b" stroke="#fff" strokeWidth={1.8} />
                </>
              )}

              <circle cx={mapX(theta)} cy={mapY(f0)} r={6} fill="#2563eb" stroke="#fff" strokeWidth={2} />
            </g>

            <text x={pad.l + 10} y={pad.t + 16} fontSize="11" fontWeight="bold" fill="#1d4ed8">
              آبی: خط مماس دقیق (شیب = {exactSlope.toFixed(2)})
            </text>
            {h > 0.04 && (
              <text x={pad.l + 10} y={pad.t + 32} fontSize="11" fontWeight="bold" fill="#b45309">
                نارنجی: خط قاطع روی فاصله h (شیب = {secantSlope.toFixed(2)})
              </text>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm font-medium">
              <span>نقطه روی محور (<InlineMath math="\theta" />)</span>
              <span dir="ltr" className="font-mono font-bold text-blue-700">{theta.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-0.8}
              max={3.0}
              step={0.05}
              value={theta}
              onChange={(e) => setTheta(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-sm font-medium">
              <span>اندازه گام (<InlineMath math="h" />)</span>
              <span dir="ltr" className="font-mono font-bold text-amber-700">{h.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.0}
              max={1.4}
              step={0.05}
              value={h}
              onChange={(e) => setH(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm space-y-1.5 tabular-nums">
            <div className="flex justify-between">
              <span>شیب دقیق مشتق <InlineMath math="f'(\theta) = \theta - 1" />:</span>
              <span
                dir="ltr"
                className={`font-mono font-bold ${
                  Math.abs(exactSlope) < 0.08
                    ? 'text-blue-700'
                    : exactSlope > 0
                    ? 'text-emerald-700'
                    : 'text-rose-700'
                }`}
              >
                {exactSlope.toFixed(2)}
              </span>
            </div>
            <div className="text-xs text-slate-600 leading-6">
              {Math.abs(exactSlope) < 0.08
                ? 'در θ = 1 خط مماس کاملاً افقی و مشتق صفر است (نقطه کمینه!).'
                : exactSlope > 0
                ? 'مشتق مثبت است: منحنی در این نقطه رو به بالا می‌رود.'
                : 'مشتق منفی است: منحنی در این نقطه رو به پایین می‌آید.'}
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Vector, Transpose & Dot Product Visualizer
   ============================================================================ */
export const VectorDotProductVisualizer: React.FC = () => {
  const [a1, setA1] = useState<number>(3);
  const [a2, setA2] = useState<number>(1);
  const [b1, setB1] = useState<number>(1.5);
  const [b2, setB2] = useState<number>(2.5);

  const dot = a1 * b1 + a2 * b2;

  const W = 280;
  const H = 240;
  const cx = W / 2;
  const cy = H / 2;
  const scale = 26;

  return (
    <FigureFrame
      title="شبیه‌ساز هندسی بردارها، ترانهاده و ضرب داخلی (aᵀb)"
      caption="دو بردار را تغییر دهید و هم‌زمان تصویر هندسی آن‌ها و محاسبه ضرب داخلی سطری-ستونی را ببینید. وقتی دو بردار عمود شوند، ضرب داخلی دقیقاً صفر می‌شود."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[300px] h-auto bg-slate-50/60 rounded-xl border border-slate-200">
            <defs>
              <marker id="arr-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#2563eb" />
              </marker>
              <marker id="arr-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#0d9488" />
              </marker>
            </defs>

            {[-4, -2, 0, 2, 4].map((g) => (
              <g key={g}>
                <line x1={cx + g * scale} y1={14} x2={cx + g * scale} y2={H - 14} stroke="#e2e8f0" strokeWidth={1} />
                <line x1={14} y1={cy - g * scale} x2={W - 14} y2={cy - g * scale} stroke="#e2e8f0" strokeWidth={1} />
              </g>
            ))}

            <line x1={14} y1={cy} x2={W - 14} y2={cy} stroke="#64748b" strokeWidth={1.3} />
            <line x1={cx} y1={14} x2={cx} y2={H - 14} stroke="#64748b" strokeWidth={1.3} />

            {/* Vector a */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + a1 * scale}
              y2={cy - a2 * scale}
              stroke="#2563eb"
              strokeWidth={3}
              markerEnd="url(#arr-a)"
            />
            <text
              x={cx + a1 * scale + (a1 >= 0 ? 8 : -16)}
              y={cy - a2 * scale + (a2 >= 0 ? -6 : 14)}
              fontSize="12"
              fontWeight="bold"
              fill="#1d4ed8"
            >
              a
            </text>

            {/* Vector b */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + b1 * scale}
              y2={cy - b2 * scale}
              stroke="#0d9488"
              strokeWidth={3}
              markerEnd="url(#arr-b)"
            />
            <text
              x={cx + b1 * scale + (b1 >= 0 ? 8 : -16)}
              y={cy - b2 * scale + (b2 >= 0 ? -6 : 14)}
              fontSize="12"
              fontWeight="bold"
              fill="#0f766e"
            >
              b
            </text>
          </svg>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-blue-800">
                <span>a₁</span>
                <span dir="ltr" className="font-mono">{a1.toFixed(1)}</span>
              </div>
              <input type="range" min={-3.5} max={3.5} step={0.5} value={a1} onChange={(e) => setA1(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-blue-800">
                <span>a₂</span>
                <span dir="ltr" className="font-mono">{a2.toFixed(1)}</span>
              </div>
              <input type="range" min={-3.5} max={3.5} step={0.5} value={a2} onChange={(e) => setA2(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-teal-800">
                <span>b₁</span>
                <span dir="ltr" className="font-mono">{b1.toFixed(1)}</span>
              </div>
              <input type="range" min={-3.5} max={3.5} step={0.5} value={b1} onChange={(e) => setB1(parseFloat(e.target.value))} className="w-full accent-teal-600 cursor-pointer" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-teal-800">
                <span>b₂</span>
                <span dir="ltr" className="font-mono">{b2.toFixed(1)}</span>
              </div>
              <input type="range" min={-3.5} max={3.5} step={0.5} value={b2} onChange={(e) => setB2(parseFloat(e.target.value))} className="w-full accent-teal-600 cursor-pointer" />
            </div>
          </div>

          <div dir="ltr" className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-sm text-center space-y-2">
            <div>
              aᵀ = [{a1.toFixed(1)}, {a2.toFixed(1)}] , &nbsp; b = [{b1.toFixed(1)}, {b2.toFixed(1)}]ᵀ
            </div>
            <div className="text-base font-bold text-slate-900">
              aᵀb = ({a1.toFixed(1)})×({b1.toFixed(1)}) + ({a2.toFixed(1)})×({b2.toFixed(1)}) ={' '}
              <span className={Math.abs(dot) < 0.01 ? 'text-amber-600' : dot > 0 ? 'text-emerald-700' : 'text-rose-700'}>
                {dot.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-600 leading-6">
            {Math.abs(dot) < 0.01
              ? 'ضرب داخلی صفر است: دو بردار دقیقاً بر هم عمود (زاویه ۹۰ درجه) هستند!'
              : dot > 0
              ? 'ضرب داخلی مثبت است: دو بردار زاویه حاده دارند و تقریباً هم‌جهت هستند.'
              : 'ضرب داخلی منفی است: دو بردار زاویه منفرجه دارند و در خلاف جهت هم هستند.'}
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   5. 2x2 Matrix Determinant (Area), Singular Collapse & Inverse Simulator
   ============================================================================ */
export const MatrixTransformDeterminantSim: React.FC = () => {
  const [a, setA] = useState<number>(2);
  const [b, setB] = useState<number>(0.5);
  const [c, setC] = useState<number>(0.5);
  const [d, setD] = useState<number>(1.5);

  const det = a * d - b * c;
  const isSingular = Math.abs(det) < 0.001;

  const inv = isSingular
    ? null
    : {
        a: d / det,
        b: -b / det,
        c: -c / det,
        d: a / det,
      };

  const W = 290;
  const H = 250;
  const cx = 95;
  const cy = 165;
  const scale = 42;

  // Unit square corners (0,0), (1,0), (1,1), (0,1)
  // Transformed corners: (0,0), (a,c), (a+b, c+d), (b,d)
  const p0 = `${cx},${cy}`;
  const p1 = `${cx + a * scale},${cy - c * scale}`;
  const p2 = `${cx + (a + b) * scale},${cy - (c + d) * scale}`;
  const p3 = `${cx + b * scale},${cy - d * scale}`;

  return (
    <FigureFrame
      title="شبیه‌ساز هندسی دترمینان و معکوس ماتریس ۲×۲"
      caption="درایه‌های ماتریس A را تغییر دهید یا حالت «دترمینان صفر» را بزنید. مساحت متوازی‌الاضلاع آبی دقیقاً برابر |det(A)| است؛ وقتی صفر شود شکل روی یک خط مچاله می‌شود و معکوس وجود ندارد!"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setA(1); setB(0); setC(0); setD(1); }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-indigo-300 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            ماتریس همانی (I)
          </button>
          <button
            type="button"
            onClick={() => { setA(2); setB(0.5); setC(0.5); setD(1.5); }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-indigo-300 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            ماتریس معکوس‌پذیر عادی
          </button>
          <button
            type="button"
            onClick={() => { setA(2); setB(1); setC(1); setD(0.5); }}
            className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-800 cursor-pointer"
          >
            ماتریس مچاله‌شده (det = 0 · معکوس‌ناپذیر)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[300px] h-auto bg-slate-50/60 rounded-xl border border-slate-200">
              {[-1, 0, 1, 2, 3].map((g) => (
                <g key={g}>
                  <line x1={cx + g * scale} y1={14} x2={cx + g * scale} y2={H - 14} stroke="#e2e8f0" strokeWidth={1} />
                  <line x1={14} y1={cy - g * scale} x2={W - 14} y2={cy - g * scale} stroke="#e2e8f0" strokeWidth={1} />
                </g>
              ))}
              <line x1={14} y1={cy} x2={W - 14} y2={cy} stroke="#64748b" strokeWidth={1.2} />
              <line x1={cx} y1={14} x2={cx} y2={H - 14} stroke="#64748b" strokeWidth={1.2} />

              {/* Unit square (area = 1) */}
              <rect
                x={cx}
                y={cy - scale}
                width={scale}
                height={scale}
                fill="#94a3b8"
                fillOpacity={0.14}
                stroke="#64748b"
                strokeDasharray="4 3"
                strokeWidth={1.5}
              />

              {/* Transformed parallelogram */}
              <polygon
                points={`${p0} ${p1} ${p2} ${p3}`}
                fill={isSingular ? '#e11d48' : '#4f46e5'}
                fillOpacity={0.22}
                stroke={isSingular ? '#e11d48' : '#4f46e5'}
                strokeWidth={2.5}
              />
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'a (سطر ۱، ستون ۱)', val: a, set: setA },
                { label: 'b (سطر ۱، ستون ۲)', val: b, set: setB },
                { label: 'c (سطر ۲، ستون ۱)', val: c, set: setC },
                { label: 'd (سطر ۲، ستون ۲)', val: d, set: setD },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{item.label}</span>
                    <span dir="ltr" className="font-mono font-bold text-indigo-700">{item.val.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-1}
                    max={2.5}
                    step={0.5}
                    value={item.val}
                    onChange={(e) => item.set(parseFloat(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-2 tabular-nums">
              <div className="flex justify-between items-center">
                <span>دترمینان (<InlineMath math="\det(A) = ad - bc" />):</span>
                <span dir="ltr" className={`font-mono font-bold text-base ${isSingular ? 'text-rose-700' : 'text-indigo-700'}`}>
                  ({a.toFixed(1)}×{d.toFixed(1)}) - ({b.toFixed(1)}×{c.toFixed(1)}) = {det.toFixed(2)}
                </span>
              </div>

              {isSingular ? (
                <div className="text-rose-700 text-xs font-semibold leading-6">
                  چون دترمینان صفر شد، مربعِ اولی روی یک خط مسطح مچاله شده است؛ پس اطلاعات از بین رفته و ماتریس معکوس (<InlineMath math="A^{-1}" />) وجود ندارد!
                </div>
              ) : (
                inv && (
                  <div dir="ltr" className="font-mono text-xs text-center pt-1 text-slate-800">
                    A⁻¹ = [{inv.a.toFixed(2)}, {inv.b.toFixed(2)} ; {inv.c.toFixed(2)}, {inv.d.toFixed(2)}]
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   6. Exponential, Logarithm & Gaussian Area-as-Probability Simulator
   ============================================================================ */
export const ExpLogGaussianBuilderSim: React.FC = () => {
  const [mode, setMode] = useState<'explog' | 'area'>('explog');
  const [u, setU] = useState<number>(1.0);
  const [aBound, setABound] = useState<number>(-1.0);
  const [bBound, setBBound] = useState<number>(1.0);

  const expU = Math.exp(u);
  const expNegU = Math.exp(-u);

  const W = 520;
  const H = 250;
  const pad = { l: 42, r: 22, t: 20, b: 36 };

  // Mode A: exp(x) and ln(x)
  const exMin = -2.5, exMax = 4.5;
  const eyMin = -2.5, eyMax = 5.5;
  const eMapX = (x: number) => pad.l + ((x - exMin) / (exMax - exMin)) * (W - pad.l - pad.r);
  const eMapY = (y: number) => pad.t + ((eyMax - y) / (eyMax - eyMin)) * (H - pad.t - pad.b);

  const expPath = useMemo(() => {
    const pts: string[] = [];
    for (let x = -2.5; x <= 1.75; x += 0.06) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${eMapX(x).toFixed(1)} ${eMapY(Math.exp(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const lnPath = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0.09; x <= 4.5; x += 0.07) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${eMapX(x).toFixed(1)} ${eMapY(Math.log(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Mode B: Standard Gaussian area probability P(a <= Z <= b)
  const gPdf = (z: number) => (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
  const gxMin = -3.5, gxMax = 3.5;
  const gyMin = 0, gyMax = 0.48;
  const gMapX = (x: number) => pad.l + ((x - gxMin) / (gxMax - gxMin)) * (W - pad.l - pad.r);
  const gMapY = (y: number) => pad.t + ((gyMax - y) / (gyMax - gyMin)) * (H - pad.t - pad.b);

  const gCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let z = gxMin; z <= gxMax; z += 0.07) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${gMapX(z).toFixed(1)} ${gMapY(gPdf(z)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const low = Math.min(aBound, bBound);
  const high = Math.max(aBound, bBound);

  const { areaPath, probability } = useMemo(() => {
    const steps = 120;
    const dz = (high - low) / steps;
    let sum = 0;
    const pts: string[] = [`M ${gMapX(low).toFixed(1)} ${gMapY(0).toFixed(1)}`];
    for (let i = 0; i <= steps; i++) {
      const z = low + i * dz;
      const y = gPdf(z);
      pts.push(`L ${gMapX(z).toFixed(1)} ${gMapY(y).toFixed(1)}`);
      if (i > 0) {
        const prevY = gPdf(low + (i - 1) * dz);
        sum += 0.5 * (prevY + y) * dz;
      }
    }
    pts.push(`L ${gMapX(high).toFixed(1)} ${gMapY(0).toFixed(1)} Z`);
    return { areaPath: pts.join(' '), probability: sum };
  }, [low, high]);

  return (
    <FigureFrame
      title="شبیه‌ساز تابع نمایی، لگاریتم و مساحت احتمال در نمودار چگالی (PDF)"
      caption="در تب اول معکوس بودن exp و ln را ببینید. در تب دوم بازه [a, b] را تغییر دهید و ببینید احتمال واقعی دقیقاً برابر با مساحت سایه‌خورده زیر منحنی است."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('explog')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              mode === 'explog'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            آزمایشگاه exp(u) و ln(x)
          </button>
          <button
            type="button"
            onClick={() => setMode('area')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              mode === 'area'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            مساحت زیر منحنی = احتمال واقعی
          </button>
        </div>

        {mode === 'explog' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
                <defs>
                  <clipPath id="explog-clip">
                    <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} />
                  </clipPath>
                </defs>
                {[-2, -1, 0, 1, 2, 3, 4].map((gx) => (
                  <g key={gx}>
                    <line x1={eMapX(gx)} y1={pad.t} x2={eMapX(gx)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={eMapX(gx)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="#64748b">{gx}</text>
                  </g>
                ))}
                {[-2, 0, 2, 4].map((gy) => (
                  <g key={gy}>
                    <line x1={pad.l} y1={eMapY(gy)} x2={W - pad.r} y2={eMapY(gy)} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={pad.l - 8} y={eMapY(gy) + 4} textAnchor="end" fontSize="11" fill="#64748b">{gy}</text>
                  </g>
                ))}
                <line x1={pad.l} y1={eMapY(0)} x2={W - pad.r} y2={eMapY(0)} stroke="#475569" strokeWidth={1.4} />
                <line x1={eMapX(0)} y1={pad.t} x2={eMapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.4} />

                <g clipPath="url(#explog-clip)">
                  {/* y = x symmetry line */}
                  <line x1={eMapX(-2.5)} y1={eMapY(-2.5)} x2={eMapX(4.5)} y2={eMapY(4.5)} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} />
                  <path d={expPath} fill="none" stroke="#2563eb" strokeWidth={2.8} />
                  <path d={lnPath} fill="none" stroke="#0d9488" strokeWidth={2.8} />

                  {/* Mirror pair (u, exp(u)) and (exp(u), u) */}
                  <circle cx={eMapX(u)} cy={eMapY(expU)} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.8} />
                  <circle cx={eMapX(expU)} cy={eMapY(u)} r={5.5} fill="#0d9488" stroke="#fff" strokeWidth={1.8} />
                </g>

                <text x={W - pad.r - 8} y={pad.t + 16} textAnchor="end" fontSize="11" fontWeight="bold" fill="#1d4ed8">
                  آبی: eᵘ (همیشه مثبت و صعودی)
                </text>
                <text x={W - pad.r - 8} y={pad.t + 32} textAnchor="end" fontSize="11" fontWeight="bold" fill="#0f766e">
                  سبز: ln(x) (معکوس eᵘ روی خط y=x)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>توان ورودی (<InlineMath math="u" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{u.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={u}
                  onChange={(e) => setU(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-2 tabular-nums">
                <div className="flex justify-between">
                  <span>مقدار <InlineMath math="\exp(u) = e^u" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{expU.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>لگاریتم نتیجه <InlineMath math="\ln(e^u)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-teal-700">{Math.log(expU).toFixed(2)} = u</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span>مقدار منفی <InlineMath math="e^{-u}" /> (مثل گوسی):</span>
                  <span dir="ltr" className="font-mono font-bold text-violet-700">{expNegU.toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
                {[-3, -2, -1, 0, 1, 2, 3].map((gz) => (
                  <g key={gz}>
                    <line x1={gMapX(gz)} y1={pad.t} x2={gMapX(gz)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={gMapX(gz)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="#64748b">{gz}</text>
                  </g>
                ))}
                <line x1={pad.l} y1={gMapY(0)} x2={W - pad.r} y2={gMapY(0)} stroke="#475569" strokeWidth={1.5} />

                <path d={areaPath} fill="#4f46e5" fillOpacity={0.25} />
                <path d={gCurvePath} fill="none" stroke="#4f46e5" strokeWidth={2.8} />

                <line x1={gMapX(low)} y1={gMapY(0)} x2={gMapX(low)} y2={gMapY(gPdf(low))} stroke="#312e81" strokeWidth={1.5} />
                <line x1={gMapX(high)} y1={gMapY(0)} x2={gMapX(high)} y2={gMapY(gPdf(high))} stroke="#312e81" strokeWidth={1.5} />

                <text x={gMapX(0)} y={pad.t + 16} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#312e81">
                  مساحت سایه‌خورده (احتمال) = {(probability * 100).toFixed(1)}٪
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>کران چپ بازه (a)</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{aBound.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3.2}
                  max={3.2}
                  step={0.1}
                  value={aBound}
                  onChange={(e) => setABound(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span>کران راست بازه (b)</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{bBound.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3.2}
                  max={3.2}
                  step={0.1}
                  value={bBound}
                  onChange={(e) => setBBound(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-1.5 tabular-nums">
                <div className="flex justify-between">
                  <span>احتمال <InlineMath math="P(a \le Z \le b)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">
                    {probability.toFixed(3)} ({(probability * 100).toFixed(1)}٪)
                  </span>
                </div>
                <div className="text-xs text-slate-600 leading-6">
                  دقت کنید وقتی <InlineMath math="a = b" /> شود، مساحت دقیقاً صفر می‌شود؛ اما بین <InlineMath math="-1" /> و <InlineMath math="+1" /> حدود ۶۸.۳٪ کل مساحت (و از <InlineMath math="-3.2" /> تا <InlineMath math="+3.2" /> تقریباً ۱۰۰٪) را در بر می‌گیرد.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};
