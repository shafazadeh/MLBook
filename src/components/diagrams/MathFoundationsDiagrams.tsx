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

/* ============================================================================
   7. Sign Function, Decision Hyperplane (w^T x = 0) & Vector Addition (w + yx)
   ============================================================================ */
export const SignHyperplaneVectorSim: React.FC = () => {
  const [tab, setTab] = useState<'hyperplane' | 'addition'>('hyperplane');

  // Tab 1: Hyperplane w0 + w1*x1 + w2*x2 = 0 and test point (px1, px2)
  const [w0, setW0] = useState<number>(-2);
  const [w1, setW1] = useState<number>(1);
  const [w2, setW2] = useState<number>(1);
  const [px1, setPx1] = useState<number>(2);
  const [px2, setPx2] = useState<number>(1.5);

  // Tab 2: Vector addition w + y*x
  const [vw1, setVw1] = useState<number>(1.2);
  const [vw2, setVw2] = useState<number>(2.0);
  const [vx1, setVx1] = useState<number>(2.4);
  const [vx2, setVx2] = useState<number>(0.6);
  const [ySign, setYSign] = useState<1 | -1>(1);

  const W = 520;
  const H = 280;
  const pad = { l: 42, r: 22, t: 20, b: 36 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const minC = -4;
  const maxC = 4;
  const mapX = (x: number) => pad.l + ((x - minC) / (maxC - minC)) * plotW;
  const mapY = (y: number) => pad.t + ((maxC - y) / (maxC - minC)) * plotH;

  const wTx = w0 * 1 + w1 * px1 + w2 * px2;
  const predSign = wTx > 0 ? '+1' : wTx < 0 ? '-1' : '0 (روی مرز)';

  const gridCells = useMemo(() => {
    const cells: { x: number; y: number; cw: number; ch: number; pos: boolean }[] = [];
    const steps = 16;
    const step = (maxC - minC) / steps;
    for (let ix = 0; ix < steps; ix++) {
      for (let iy = 0; iy < steps; iy++) {
        const cx = minC + (ix + 0.5) * step;
        const cy = minC + (iy + 0.5) * step;
        const val = w0 + w1 * cx + w2 * cy;
        const xLeft = mapX(minC + ix * step);
        const xRight = mapX(minC + (ix + 1) * step);
        const yTop = mapY(minC + (iy + 1) * step);
        const yBottom = mapY(minC + iy * step);
        cells.push({
          x: xLeft,
          y: yTop,
          cw: xRight - xLeft + 0.4,
          ch: yBottom - yTop + 0.4,
          pos: val >= 0,
        });
      }
    }
    return cells;
  }, [w0, w1, w2]);

  let linePts: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (Math.abs(w2) > 0.05) {
    const xA = minC;
    const yA = -(w0 + w1 * xA) / w2;
    const xB = maxC;
    const yB = -(w0 + w1 * xB) / w2;
    linePts = { x1: xA, y1: yA, x2: xB, y2: yB };
  } else if (Math.abs(w1) > 0.05) {
    const xConst = -w0 / w1;
    linePts = { x1: xConst, y1: minC, x2: xConst, y2: maxC };
  }

  const nw1 = vw1 + ySign * vx1;
  const nw2 = vw2 + ySign * vx2;
  const angleDeg = (ax: number, ay: number, bx: number, by: number) => {
    const na = Math.hypot(ax, ay);
    const nb = Math.hypot(bx, by);
    if (na < 1e-6 || nb < 1e-6) return 0;
    const cos = Math.min(1, Math.max(-1, (ax * bx + ay * by) / (na * nb)));
    return (Math.acos(cos) * 180) / Math.PI;
  };
  const oldAngle = angleDeg(vw1, vw2, vx1, vx2);
  const newAngle = angleDeg(nw1, nw2, vx1, vx2);

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی: تابع علامت، ابرصفحه تصمیم (wᵀx = 0) و جمع برداری (w + yx)"
      caption="در تب اول ببینید تغییر w₀ خط مرز را جابه‌جا می‌کند و (w₁, w₂) جهت نیم‌فضای +1 را می‌چرخاند. در تب دوم اثر هندسی جمع برداری روی زاویه بین w و x را ببینید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('hyperplane')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'hyperplane'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            ابرصفحه تصمیم و تابع sign
          </button>
          <button
            type="button"
            onClick={() => setTab('addition')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'addition'
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            جمع بردارها (w + yx) و تغییر زاویه
          </button>
        </div>

        {tab === 'hyperplane' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-auto bg-white rounded-xl border border-slate-200"
              >
                <defs>
                  <clipPath id="hyp-clip">
                    <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                  </clipPath>
                </defs>

                <g clipPath="url(#hyp-clip)">
                  {gridCells.map((c, idx) => (
                    <rect
                      key={idx}
                      x={c.x}
                      y={c.y}
                      width={c.cw}
                      height={c.ch}
                      fill={c.pos ? '#eff6ff' : '#fff1f2'}
                    />
                  ))}
                </g>

                {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                  <g key={v}>
                    <line x1={mapX(v)} y1={pad.t} x2={mapX(v)} y2={H - pad.b} stroke="#cbd5e1" strokeWidth={0.7} />
                    <line x1={pad.l} y1={mapY(v)} x2={W - pad.r} y2={mapY(v)} stroke="#cbd5e1" strokeWidth={0.7} />
                    <text x={mapX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10.5" fill="#64748b">{v}</text>
                    <text x={pad.l - 8} y={mapY(v) + 4} textAnchor="end" fontSize="10.5" fill="#64748b">{v}</text>
                  </g>
                ))}
                <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#475569" strokeWidth={1.3} />
                <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.3} />

                <g clipPath="url(#hyp-clip)">
                  {linePts && (
                    <line
                      x1={mapX(linePts.x1)}
                      y1={mapY(linePts.y1)}
                      x2={mapX(linePts.x2)}
                      y2={mapY(linePts.y2)}
                      stroke="#1e293b"
                      strokeWidth={2.8}
                    />
                  )}

                  {(Math.abs(w1) > 0.05 || Math.abs(w2) > 0.05) && (
                    <>
                      <line
                        x1={mapX(0)}
                        y1={mapY(0)}
                        x2={mapX(w1)}
                        y2={mapY(w2)}
                        stroke="#2563eb"
                        strokeWidth={2.4}
                        strokeDasharray="4 3"
                      />
                      <circle cx={mapX(w1)} cy={mapY(w2)} r={4.5} fill="#2563eb" />
                    </>
                  )}

                  <circle
                    cx={mapX(px1)}
                    cy={mapY(px2)}
                    r={6.5}
                    fill={wTx >= 0 ? '#1d4ed8' : '#e11d48'}
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                </g>

                <text x={pad.l + 10} y={pad.t + 16} fontSize="11" fontWeight="bold" fill="#1d4ed8">
                  ناحیه آبی: wᵀx &gt; 0 (خروجی +1)
                </text>
                <text x={W - pad.r - 10} y={pad.t + 16} textAnchor="end" fontSize="11" fontWeight="bold" fill="#be123c">
                  ناحیه قرمز: wᵀx &lt; 0 (خروجی -1)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span>بایاس / منفی آستانه (<InlineMath math="w_0" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-800">{w0.toFixed(1)}</span>
                </div>
                <input type="range" min={-4} max={4} step={0.5} value={w0} onChange={(e) => setW0(parseFloat(e.target.value))} className="w-full accent-slate-700 cursor-pointer" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>وزن <InlineMath math="w_1" /></span>
                    <span dir="ltr" className="font-mono font-bold text-blue-700">{w1.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-3} max={3} step={0.5} value={w1} onChange={(e) => setW1(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>وزن <InlineMath math="w_2" /></span>
                    <span dir="ltr" className="font-mono font-bold text-blue-700">{w2.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-3} max={3} step={0.5} value={w2} onChange={(e) => setW2(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-100">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>نقطه <InlineMath math="x_1" /></span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-700">{px1.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-3.5} max={3.5} step={0.5} value={px1} onChange={(e) => setPx1(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>نقطه <InlineMath math="x_2" /></span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-700">{px2.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-3.5} max={3.5} step={0.5} value={px2} onChange={(e) => setPx2(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-1.5 tabular-nums">
                <div dir="ltr" className="font-mono text-center text-slate-800">
                  wᵀx = ({w0.toFixed(1)})(1) + ({w1.toFixed(1)})({px1.toFixed(1)}) + ({w2.toFixed(1)})({px2.toFixed(1)}) = <strong>{wTx.toFixed(2)}</strong>
                </div>
                <div className="text-center font-bold text-sm">
                  خروجی <InlineMath math="\text{sign}(w^T x)" /> ={' '}
                  <span dir="ltr" className={wTx > 0 ? 'text-blue-700' : wTx < 0 ? 'text-rose-700' : 'text-slate-700'}>
                    {predSign}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200">
                <defs>
                  <clipPath id="add-clip">
                    <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                  </clipPath>
                </defs>
                {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                  <g key={v}>
                    <line x1={mapX(v)} y1={pad.t} x2={mapX(v)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <line x1={pad.l} y1={mapY(v)} x2={W - pad.r} y2={mapY(v)} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={mapX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10.5" fill="#64748b">{v}</text>
                    <text x={pad.l - 8} y={mapY(v) + 4} textAnchor="end" fontSize="10.5" fill="#64748b">{v}</text>
                  </g>
                ))}
                <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#475569" strokeWidth={1.3} />
                <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.3} />

                <g clipPath="url(#add-clip)">
                  <line
                    x1={mapX(vw1)}
                    y1={mapY(vw2)}
                    x2={mapX(nw1)}
                    y2={mapY(nw2)}
                    stroke="#94a3b8"
                    strokeDasharray="4 3"
                    strokeWidth={1.6}
                  />
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(vx1)} y2={mapY(vx2)} stroke="#059669" strokeWidth={2.5} />
                  <circle cx={mapX(vx1)} cy={mapY(vx2)} r={4.5} fill="#059669" />

                  {ySign === -1 && (
                    <>
                      <line x1={mapX(0)} y1={mapY(0)} x2={mapX(-vx1)} y2={mapY(-vx2)} stroke="#059669" strokeWidth={1.8} strokeDasharray="4 3" />
                      <circle cx={mapX(-vx1)} cy={mapY(-vx2)} r={3.5} fill="#059669" />
                    </>
                  )}

                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(vw1)} y2={mapY(vw2)} stroke="#dc2626" strokeWidth={2.5} />
                  <circle cx={mapX(vw1)} cy={mapY(vw2)} r={4.5} fill="#dc2626" />

                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(nw1)} y2={mapY(nw2)} stroke="#2563eb" strokeWidth={3} />
                  <circle cx={mapX(nw1)} cy={mapY(nw2)} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.5} />
                </g>

                <text x={W - pad.r - 10} y={pad.t + 16} textAnchor="end" fontSize="11" fontWeight="bold" fill="#dc2626">
                  قرمز: بردار فعلی w
                </text>
                <text x={W - pad.r - 10} y={pad.t + 32} textAnchor="end" fontSize="11" fontWeight="bold" fill="#059669">
                  سبز: بردار نمونه x
                </text>
                <text x={W - pad.r - 10} y={pad.t + 48} textAnchor="end" fontSize="11" fontWeight="bold" fill="#1d4ed8">
                  آبی: بردار جدید w + yx
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setYSign(1)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border cursor-pointer ${
                    ySign === 1 ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  حالت y = +1 (w + x)
                </button>
                <button
                  type="button"
                  onClick={() => setYSign(-1)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border cursor-pointer ${
                    ySign === -1 ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  حالت y = -1 (w - x)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>w₁</span>
                    <span dir="ltr" className="font-mono font-bold text-rose-700">{vw1.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-2.5} max={2.5} step={0.2} value={vw1} onChange={(e) => setVw1(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>w₂</span>
                    <span dir="ltr" className="font-mono font-bold text-rose-700">{vw2.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-2.5} max={2.5} step={0.2} value={vw2} onChange={(e) => setVw2(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>x₁</span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-700">{vx1.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-2.5} max={2.5} step={0.2} value={vx1} onChange={(e) => setVx1(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>x₂</span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-700">{vx2.toFixed(1)}</span>
                  </div>
                  <input type="range" min={-2.5} max={2.5} step={0.2} value={vx2} onChange={(e) => setVx2(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-1.5 tabular-nums">
                <div dir="ltr" className="font-mono text-center text-slate-800">
                  w_new = [{vw1.toFixed(1)}, {vw2.toFixed(1)}] {ySign === 1 ? '+' : '-'} [{vx1.toFixed(1)}, {vx2.toFixed(1)}] ={' '}
                  <strong className="text-blue-700">[{nw1.toFixed(1)}, {nw2.toFixed(1)}]</strong>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span>زاویه قبلی w با x: <strong>{oldAngle.toFixed(0)}°</strong></span>
                  <span>زاویه جدید: <strong className="text-blue-700">{newAngle.toFixed(0)}°</strong></span>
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
   8. Bayes Rule, Lagrange Multiplier & Integral Expectation Simulator
   ============================================================================ */
export const BayesLagrangeIntegralSim: React.FC = () => {
  const [tab, setTab] = useState<'bayes' | 'lagrange' | 'integral'>('bayes');

  // Tab 1: Bayes Prior * Likelihood -> Posterior (Gaussian 1D intuition)
  const [priorMu, setPriorMu] = useState<number>(2);
  const [priorSigma, setPriorSigma] = useState<number>(1.2);
  const [dataMean, setDataMean] = useState<number>(5.5);
  const [nObs, setNObs] = useState<number>(3);

  // Tab 2: Lagrange multiplier optimization of f(x, y) = 4*ln(x) + 6*ln(y) s.t. x + y = 1
  const [n1, setN1] = useState<number>(3);
  const [n2, setN2] = useState<number>(7);
  const [theta1Try, setTheta1Try] = useState<number>(0.3);

  // Tab 3: Integral expectation E[theta] = int_0^1 theta * p(theta) d_theta
  const [a1, setA1] = useState<number>(4);
  const [a0, setA0] = useState<number>(2);

  // Calculations for Tab 1 (Normal-Normal conjugate)
  const dataSigma = 1.4;
  const prec0 = 1 / (priorSigma * priorSigma);
  const precD = nObs / (dataSigma * dataSigma);
  const postMu = (prec0 * priorMu + precD * dataMean) / (prec0 + precD);
  const postSigma = Math.sqrt(1 / (prec0 + precD));

  const gauss = (z: number, m: number, s: number) =>
    (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-Math.pow(z - m, 2) / (2 * s * s));

  const W = 480;
  const H = 220;
  const pad = { l: 38, r: 18, t: 18, b: 32 };

  // Tab 1 SVG helpers
  const xMin = -1;
  const xMax = 8;
  const toX1 = (v: number) => pad.l + ((v - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const maxY1 = Math.max(
    gauss(postMu, postMu, postSigma),
    gauss(dataMean, dataMean, dataSigma / Math.sqrt(Math.max(1, nObs))),
    0.75
  );
  const toY1 = (y: number) => H - pad.b - (y / (maxY1 * 1.1)) * (H - pad.t - pad.b);
  const buildGaussPath = (m: number, s: number) =>
    Array.from({ length: 81 }, (_, i) => {
      const z = xMin + (i / 80) * (xMax - xMin);
      return `${i === 0 ? 'M' : 'L'}${toX1(z).toFixed(1)},${toY1(gauss(z, m, s)).toFixed(1)}`;
    }).join(' ');

  // Tab 2 Lagrange helpers: objective g(p) = n1*ln(p) + n2*ln(1-p)
  const totalN = n1 + n2;
  const optTheta1 = n1 / totalN;
  const objVal = (p: number) => {
    const safeP = Math.min(0.98, Math.max(0.02, p));
    return n1 * Math.log(safeP) + n2 * Math.log(1 - safeP);
  };
  const optObj = objVal(optTheta1);
  const tryObj = objVal(theta1Try);
  const toX2 = (p: number) => pad.l + p * (W - pad.l - pad.r);
  const minObjPlot = optObj - 12;
  const maxObjPlot = optObj + 1.5;
  const toY2 = (val: number) =>
    H - pad.b - ((Math.max(minObjPlot, val) - minObjPlot) / (maxObjPlot - minObjPlot)) * (H - pad.t - pad.b);
  const lagrangePath = Array.from({ length: 77 }, (_, i) => {
    const p = 0.02 + (i / 76) * 0.96;
    return `${i === 0 ? 'M' : 'L'}${toX2(p).toFixed(1)},${toY2(objVal(p)).toFixed(1)}`;
  }).join(' ');

  // Tab 3 Beta density + Expectation vs Mode
  const logGammaInt = (n: number) => {
    let s = 0;
    for (let k = 2; k < n; k++) s += Math.log(k);
    return s;
  };
  const betaPdf = (t: number, alpha1: number, alpha0: number) => {
    const safe = Math.min(0.995, Math.max(0.005, t));
    const logB = logGammaInt(alpha1) + logGammaInt(alpha0) - logGammaInt(alpha1 + alpha0);
    return Math.exp((alpha1 - 1) * Math.log(safe) + (alpha0 - 1) * Math.log(1 - safe) - logB);
  };
  const betaMean = a1 / (a1 + a0);
  const betaMode = a1 > 1 && a0 > 1 ? (a1 - 1) / (a1 + a0 - 2) : a1 >= a0 ? 1 : 0;
  const maxBetaY = Math.max(3.2, betaPdf(betaMode, a1, a0) * 1.15);
  const toY3 = (val: number) => H - pad.b - (val / maxBetaY) * (H - pad.t - pad.b);
  const betaPath = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return `${i === 0 ? 'M' : 'L'}${toX2(t).toFixed(1)},${toY3(betaPdf(t, a1, a0)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی: قضیه بیز، ضرایب لاگرانژ و تفاوت امید ریاضی (انتگرال) با بیشینه (مد)"
      caption="در تب ۱ ترکیب پیشین و داده را با قضیه بیز ببینید؛ در تب ۲ قید جمع ۱ را با روش لاگرانژ امتحان کنید؛ در تب ۳ ببینید چرا میانگین (امید ریاضی انتگرالی) با نقطه قله (مد) متفاوت است."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bayes' as const, label: '۱. قضیه بیز (پیشین × درستنمایی)' },
            { id: 'lagrange' as const, label: '۲. بهینه‌سازی مقید (ضرایب لاگرانژ)' },
            { id: 'integral' as const, label: '۳. انتگرال امید ریاضی در برابر مد' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'bayes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((v) => (
                  <text key={v} x={toX1(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                {/* Prior */}
                <path d={buildGaussPath(priorMu, priorSigma)} fill="none" stroke="#d97706" strokeWidth={2.2} strokeDasharray="5 3" />
                {/* Likelihood */}
                <path d={buildGaussPath(dataMean, dataSigma / Math.sqrt(nObs))} fill="none" stroke="#0284c7" strokeWidth={2.2} strokeDasharray="3 2" />
                {/* Posterior */}
                <path d={buildGaussPath(postMu, postSigma)} fill="none" stroke="#4f46e5" strokeWidth={3} />
                <line x1={toX1(postMu)} y1={pad.t} x2={toX1(postMu)} y2={H - pad.b} stroke="#4f46e5" strokeDasharray="3 3" strokeWidth={1.2} />

                <text x={pad.l + 8} y={pad.t + 14} fontSize="10" fontWeight="bold" fill="#b45309">
                  نارنجی: پیشین (μ₀={priorMu.toFixed(1)})
                </text>
                <text x={pad.l + 8} y={pad.t + 28} fontSize="10" fontWeight="bold" fill="#0369a1">
                  آبی: داده (x̄={dataMean.toFixed(1)}, N={nObs})
                </text>
                <text x={pad.l + 8} y={pad.t + 42} fontSize="10.5" fontWeight="bold" fill="#4338ca">
                  بنفش: پسین (مرکز={postMu.toFixed(2)})
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>باور قبلی (میانگین پیشین <InlineMath math="\mu_0" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-700">{priorMu.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={7} step={0.5} value={priorMu} onChange={(e) => setPriorMu(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>اطمینان پیشین (پهنای <InlineMath math="\sigma_0" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-700">{priorSigma.toFixed(1)}</span>
                </div>
                <input type="range" min={0.4} max={3} step={0.2} value={priorSigma} onChange={(e) => setPriorSigma(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>میانگین داده‌های مشاهده‌شده (<InlineMath math="\bar{x}" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{dataMean.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={7} step={0.5} value={dataMean} onChange={(e) => setDataMean(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد داده‌ها (<InlineMath math="N" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{nObs}</span>
                </div>
                <input type="range" min={0} max={25} step={1} value={nObs} onChange={(e) => setNObs(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700 leading-6">
                با <InlineMath math="N=0" /> پسین روی پیشین می‌ماند؛ هرچه <InlineMath math="N" /> زیاد شود، منحنی بنفش باریک‌تر شده و به سمت داده (<InlineMath math="\bar{x}" />) می‌رود.
              </div>
            </div>
          </div>
        )}

        {tab === 'lagrange' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 0.25, 0.5, 0.75, 1].map((p) => (
                  <text key={p} x={toX2(p)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {p}
                  </text>
                ))}
                <path d={lagrangePath} fill="none" stroke="#2563eb" strokeWidth={2.5} />
                <line x1={toX2(optTheta1)} y1={pad.t} x2={toX2(optTheta1)} y2={H - pad.b} stroke="#059669" strokeDasharray="4 3" />
                <circle cx={toX2(optTheta1)} cy={toY2(optObj)} r={5.5} fill="#059669" />
                <circle cx={toX2(theta1Try)} cy={toY2(tryObj)} r={6} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
                <text x={toX2(optTheta1)} y={toY2(optObj) - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065f46">
                  قله لاگرانژ: θ₁* = {optTheta1.toFixed(2)}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5 text-xs">
              <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-2.5 leading-6 text-slate-800">
                بیشینه‌سازی <InlineMath math="N_1 \ln\theta_1 + N_2 \ln\theta_2" /> با قید <InlineMath math="\theta_1 + \theta_2 = 1" />. فرمول لاگرانژ همیشه نقطه <InlineMath math="\theta_1^* = \frac{N_1}{N_1+N_2}" /> را می‌دهد!
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex justify-between font-medium">
                    <span>تعداد <InlineMath math="N_1" /></span>
                    <span className="font-mono font-bold">{n1}</span>
                  </div>
                  <input type="range" min={1} max={15} step={1} value={n1} onChange={(e) => setN1(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between font-medium">
                    <span>تعداد <InlineMath math="N_2" /></span>
                    <span className="font-mono font-bold">{n2}</span>
                  </div>
                  <input type="range" min={1} max={15} step={1} value={n2} onChange={(e) => setN2(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>آزمایش مقدار دلخواه <InlineMath math="\theta_1" /> (با <InlineMath math="\theta_2 = 1-\theta_1" />)</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{theta1Try.toFixed(2)}</span>
                </div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={theta1Try} onChange={(e) => setTheta1Try(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 tabular-nums flex justify-between">
                <span>مقدار تابع هدف فعلی: <strong dir="ltr">{tryObj.toFixed(2)}</strong></span>
                <span className="text-emerald-700">حداکثر ممکن: <strong dir="ltr">{optObj.toFixed(2)}</strong></span>
              </div>
            </div>
          </div>
        )}

        {tab === 'integral' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <text key={t} x={toX2(t)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {t}
                  </text>
                ))}
                <path d={betaPath} fill="none" stroke="#4f46e5" strokeWidth={2.5} />
                <line x1={toX2(betaMode)} y1={pad.t} x2={toX2(betaMode)} y2={H - pad.b} stroke="#d97706" strokeWidth={2} strokeDasharray="4 3" />
                <line x1={toX2(betaMean)} y1={pad.t} x2={toX2(betaMean)} y2={H - pad.b} stroke="#059669" strokeWidth={2.2} />
                <text x={pad.l + 8} y={pad.t + 14} fontSize="10.5" fontWeight="bold" fill="#b45309">
                  خط نارنجی: مد / قله (Mode = {betaMode.toFixed(2)})
                </text>
                <text x={pad.l + 8} y={pad.t + 30} fontSize="10.5" fontWeight="bold" fill="#047857">
                  خط سبز: امید ریاضی / مرکز تعادل (E[θ] = {betaMean.toFixed(2)})
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>پارامتر اول <InlineMath math="\alpha_1" /> (کشش به سمت ۱)</span>
                  <span className="font-mono font-bold text-indigo-700">{a1}</span>
                </div>
                <input type="range" min={1} max={10} step={1} value={a1} onChange={(e) => setA1(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>پارامتر دوم <InlineMath math="\alpha_0" /> (کشش به سمت ۰)</span>
                  <span className="font-mono font-bold text-indigo-700">{a0}</span>
                </div>
                <input type="range" min={1} max={10} step={1} value={a0} onChange={(e) => setA0(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5 leading-6 text-slate-700">
                <div>• <strong>مد (Mode)</strong> بلندترین نقطه منحنی است (مبنای MAP).</div>
                <div>• <strong>امید ریاضی (<InlineMath math="\int_0^1 \theta p(\theta)\,d\theta" />)</strong> مرکز جرمِ کل مساحت زیر منحنی است (مبنای پیش‌بین بیزی) و وقتی منحنی نامتقارن باشد همیشه از قله فاصله می‌گیرد!</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   9. Convexity (Hessian), Polynomial Term Combinatorics & L1/L2 Outlier Sim
   ============================================================================ */
export const ConvexityHessianCombinatoricsSim: React.FC = () => {
  const [tab, setTab] = useState<'convex' | 'comb' | 'l1l2'>('convex');

  // Tab 1: Convex vs Non-convex curve & curvature
  const [curvature, setCurvature] = useState<number>(1.2);
  const [wTry, setWTry] = useState<number>(-1.8);
  const [isNonConvex, setIsNonConvex] = useState<boolean>(false);

  // Tab 2: Polynomial degree 2 dimension d
  const [dimD, setDimD] = useState<number>(3);

  // Tab 3: Outlier magnitude e_k vs normal errors e_i = 1
  const [outlierE, setOutlierE] = useState<number>(10);

  const W = 460;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const xMin = -3;
  const xMax = 3;
  const toX = (v: number) => pad.l + ((v - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);

  const evalF = (x: number) =>
    isNonConvex
      ? 0.25 * Math.pow(x, 4) - 1.2 * x * x + 0.35 * x + 2.5
      : 0.5 * curvature * x * x + 0.5;
  const evalSlope = (x: number) =>
    isNonConvex ? Math.pow(x, 3) - 2.4 * x + 0.35 : curvature * x;
  const evalSecond = (x: number) =>
    isNonConvex ? 3 * x * x - 2.4 : curvature;

  const yMaxPlot = isNonConvex ? 6.5 : Math.max(5.5, 0.5 * curvature * 9 + 1);
  const toY = (v: number) =>
    H - pad.b - Math.min(1, Math.max(0, v / yMaxPlot)) * (H - pad.t - pad.b);

  const curvePath = Array.from({ length: 85 }, (_, i) => {
    const x = xMin + (i / 84) * (xMax - xMin);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(evalF(x)).toFixed(1)}`;
  }).join(' ');

  const yTry = evalF(wTry);
  const slopeTry = evalSlope(wTry);
  const secTry = evalSecond(wTry);

  // Tab 2 counts for degree-2 polynomial with d variables
  const linearCount = dimD;
  const squareCount = dimD;
  const interCount = (dimD * (dimD - 1)) / 2;
  const totalParams = 1 + linearCount + squareCount + interCount;

  // Tab 3 L1 vs L2
  const l2Ratio = outlierE * outlierE; // vs 1^2 = 1
  const l1Ratio = Math.abs(outlierE); // vs |1| = 1

  return (
    <FigureFrame
      title="شبیه‌ساز تحدب (ماتریس هسیان)، شمارش ترکیبیاتی جملات و مقایسه خطای L1 در برابر L2"
      caption="در تب ۱ تفاوت مشتق دوم مثبت (کاسه محدب یکتا) و سطح غیرمحدب را ببینید؛ در تب ۲ ببینید با d ویژگی چند پارامتر درجه ۲ ساخته می‌شود؛ در تب ۳ اثر داده پرت را در SSE و SAE مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'convex' as const, label: '۱. تحدب و مشتق دوم / هسیان' },
            { id: 'comb' as const, label: '۲. شمارش ترکیبیاتی چندجمله‌ای درجه ۲' },
            { id: 'l1l2' as const, label: '۳. حساسیت داده پرت (SSE در برابر L₁)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'convex' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[-2, -1, 0, 1, 2].map((v) => (
                  <text key={v} x={toX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <path d={curvePath} fill="none" stroke={isNonConvex ? '#e11d48' : '#2563eb'} strokeWidth={2.6} />
                {/* Tangent line segment */}
                <line
                  x1={toX(wTry - 0.8)}
                  y1={toY(yTry - 0.8 * slopeTry)}
                  x2={toX(wTry + 0.8)}
                  y2={toY(yTry + 0.8 * slopeTry)}
                  stroke="#d97706"
                  strokeWidth={2}
                  strokeDasharray="4 2"
                />
                <circle cx={toX(wTry)} cy={toY(yTry)} r={5.5} fill="#d97706" stroke="#fff" strokeWidth={1.5} />
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill={isNonConvex ? '#be123c' : '#1d4ed8'}>
                  {isNonConvex ? 'غیرمحدب: دو دره و یک قله میانی (خطر گیر افتادن)' : 'محدب (Convex): مشتق دوم مثبت و تنها یک کمینه سراسری'}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsNonConvex(false)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    !isNonConvex ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  کاسه محدب (SSE)
                </button>
                <button
                  type="button"
                  onClick={() => setIsNonConvex(true)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    isNonConvex ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  سطح غیرمحدب
                </button>
              </div>

              {!isNonConvex && (
                <div className="space-y-1">
                  <div className="flex justify-between font-medium">
                    <span>انحنای کاسه (مقدار هسیان <InlineMath math="H > 0" />):</span>
                    <span dir="ltr" className="font-mono font-bold text-blue-700">{curvature.toFixed(1)}</span>
                  </div>
                  <input type="range" min={0.4} max={2.5} step={0.1} value={curvature} onChange={(e) => setCurvature(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
              )}

              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>انتخاب نقطه آزمایشی <InlineMath math="w" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-700">{wTry.toFixed(1)}</span>
                </div>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={wTry} onChange={(e) => setWTry(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 tabular-nums">
                <div className="flex justify-between">
                  <span>شیب خط مماس (<InlineMath math="J'(w)" />):</span>
                  <span dir="ltr" className="font-mono font-bold">{slopeTry.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>مشتق دوم / انحنا (<InlineMath math="J''(w)" />):</span>
                  <span dir="ltr" className={`font-mono font-bold ${secTry > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {secTry.toFixed(2)} ({secTry > 0 ? 'تقعر رو به بالا' : 'تقعر رو به پایین'})
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'comb' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد ویژگی‌های ورودی اولیه (<InlineMath math="d" />):</span>
                  <span className="font-mono font-bold text-indigo-700">{dimD}</span>
                </div>
                <input type="range" min={1} max={8} step={1} value={dimD} onChange={(e) => setDimD(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>

              <div className="grid grid-cols-2 gap-2.5 tabular-nums">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <div className="text-slate-600">۱. عرض از مبدأ (<InlineMath math="w_0" />)</div>
                  <div className="font-mono font-bold text-base text-slate-900">1</div>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-2.5">
                  <div className="text-blue-800">۲. جملات خطی (<InlineMath math="x_j" />)</div>
                  <div className="font-mono font-bold text-base text-blue-900">{linearCount}</div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-2.5">
                  <div className="text-emerald-800">۳. توان دوم خالص (<InlineMath math="x_j^2" />)</div>
                  <div className="font-mono font-bold text-base text-emerald-900">{squareCount}</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-2.5">
                  <div className="text-amber-800">۴. تعاملی (<InlineMath math="x_j x_k, \, j<k" />)</div>
                  <div className="font-mono font-bold text-base text-amber-900">{interCount}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2.5 leading-7">
              <div className="font-bold text-indigo-950 text-sm">جمع کل پارامترهای چندجمله‌ای درجه ۲:</div>
              <div dir="ltr" className="text-center font-mono bg-white rounded-lg p-2.5 border border-indigo-100 text-sm font-bold text-indigo-800">
                1 + {linearCount} + {squareCount} + {interCount} = {totalParams} = ({dimD}+1)({dimD}+2)/2
              </div>
              <p className="text-slate-700 leading-6">
                این عدد دقیقاً برابر تعداد ترکیب‌های با تکرار <InlineMath math="\binom{d+2}{2}" /> است! ببینید چطور تعداد پارامترها تقریباً به صورت مربعی (<InlineMath math="O(d^2)" />) با <InlineMath math="d" /> رشد می‌کند.
              </p>
            </div>
          </div>
        )}

        {tab === 'l1l2' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>بزرگی خطای یک نمونه پرت (<InlineMath math="e^{(k)}" /> در برابر خطای معمولی <InlineMath math="1" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{outlierE}</span>
                </div>
                <input type="range" min={2} max={20} step={1} value={outlierE} onChange={(e) => setOutlierE(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
              </div>

              <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 tabular-nums">
                <div>
                  <div className="flex justify-between font-bold text-rose-800 mb-1">
                    <span>در معیار SSE / خطای مربعی (<InlineMath math="L_2" />):</span>
                    <span dir="ltr">{l2Ratio}× وزن نمونه معمولی!</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-rose-600 transition-all" style={{ width: `${Math.min(100, (l2Ratio / 400) * 100)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold text-emerald-800 mb-1">
                    <span>در معیار SAE / قدرمطلق خطا (<InlineMath math="L_1" />):</span>
                    <span dir="ltr">{l1Ratio}× وزن نمونه معمولی</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-emerald-600 transition-all" style={{ width: `${Math.min(100, (l1Ratio / 400) * 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2 leading-7 text-slate-700">
              <div className="font-bold text-slate-900">چرا تغییر از <InlineMath math="L_2" /> به <InlineMath math="L_1" /> حساسیت به داده پرت را می‌کاهد؟</div>
              <p>
                وقتی یک نمونه پرت خطای <InlineMath math={String(outlierE)} /> دارد (نسبت به خطای <InlineMath math="1" /> سایر نمونه‌ها)، در خطای مربعی سهم آن برابر <InlineMath math={`${outlierE}^2 = ${l2Ratio}`} /> می‌شود؛ اما در خطای قدرمطلق سهم آن تنها برابر <InlineMath math={`|${outlierE}| = ${l1Ratio}`} /> است — یعنی سهم داده پرت دقیقاً <InlineMath math={String(outlierE)} /> برابر کمتر می‌شود!
              </p>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   10. Basis Functions (Gaussian/Sigmoid), Eigenvalue Shift (λI) & Cond Expectation
   ============================================================================ */
export const NormEigenCondExpSim: React.FC = () => {
  const [tab, setTab] = useState<'basis' | 'eigen' | 'expect'>('basis');

  // Tab 1: Gaussian RBF & Sigmoid basis parameters
  const [center, setCenter] = useState<number>(0);
  const [width, setWidth] = useState<number>(1.0);
  const [basisType, setBasisType] = useState<'gaussian' | 'sigmoid'>('gaussian');

  // Tab 2: Eigenvalues of ΦᵀΦ (one zero = singular!) + λI shift
  const [lambdaShift, setLambdaShift] = useState<number>(0.5);
  const baseEigs = [3.2, 1.1, 0.0]; // Singular because min eigenvalue = 0!
  const shiftedEigs = baseEigs.map((e) => e + lambdaShift);
  const condNum =
    shiftedEigs[2] > 1e-6 ? shiftedEigs[0] / shiftedEigs[2] : Infinity;

  // Tab 3: Conditional distribution spread σ_noise around h(x)
  const [noiseStd, setNoiseStd] = useState<number>(0.7);
  const [spreadD, setSpreadD] = useState<number>(0.8);

  const W = 460;
  const H = 200;
  const pad = { l: 38, r: 18, t: 18, b: 30 };

  // Tab 1 plot x in [-4, 4]
  const toX = (x: number) => pad.l + ((x - -4) / 8) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - Math.max(0, Math.min(1.15, y)) / 1.15 * (H - pad.t - pad.b);

  const basisCurve = Array.from({ length: 85 }, (_, i) => {
    const x = -4 + (i / 84) * 8;
    const val =
      basisType === 'gaussian'
        ? Math.exp(-Math.pow(x - center, 2) / (2 * width * width))
        : 1 / (1 + Math.exp(-(x - center) / Math.max(0.15, width)));
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(val).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز توابع پایه (گاوسی/سیگموید)، جابجایی مقادیر ویژه با λI و تجزیه امید ریاضی"
      caption="در تب ۱ اثر مرکز c_j و پهنای σ_j/s_j را ببینید؛ در تب ۲ ببینید چطور افزودن λI مقدار ویژه صفر ماتریس تکین را مثبت می‌کند؛ در تب ۳ اجزای نویز و واریانس را بررسی کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'basis' as const, label: '۱. توابع پایه گاوسی و سیگموید' },
            { id: 'eigen' as const, label: '۲. جابجایی مقادیر ویژه (ΦᵀΦ + λI)' },
            { id: 'expect' as const, label: '۳. امید شرطی و تجزیه واریانس + نویز' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'basis' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={toX(0)} y1={pad.t} x2={toX(0)} y2={H - pad.b} stroke="#cbd5e1" strokeDasharray="3 3" />
                {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                  <text key={v} x={toX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <line x1={toX(center)} y1={pad.t + 6} x2={toX(center)} y2={H - pad.b} stroke="#d97706" strokeDasharray="4 2" strokeWidth={1.5} />
                <path d={basisCurve} fill="none" stroke="#4f46e5" strokeWidth={2.6} />
                <circle cx={toX(center)} cy={toY(basisType === 'gaussian' ? 1 : 0.5)} r={5} fill="#d97706" stroke="#fff" strokeWidth={1.4} />
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill="#3730a3">
                  {basisType === 'gaussian'
                    ? `φ(x) = exp(-(x - (${center.toFixed(1)}))² / (2·${width.toFixed(1)}²))`
                    : `φ(x) = σ((x - (${center.toFixed(1)})) / ${width.toFixed(1)})`}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBasisType('gaussian')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    basisType === 'gaussian' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  تابع پایه گاوسی
                </button>
                <button
                  type="button"
                  onClick={() => setBasisType('sigmoid')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    basisType === 'sigmoid' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  تابع سیگموید
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مرکز / محل گذار (<InlineMath math="c_j" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-700">{center.toFixed(1)}</span>
                </div>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={center} onChange={(e) => setCenter(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>{basisType === 'gaussian' ? <>پهنای زنگوله (<InlineMath math="\sigma_j" />):</> : <>مقیاس گذار (<InlineMath math="s_j" />):</>}</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{width.toFixed(1)}</span>
                </div>
                <input type="range" min={0.3} max={2.2} step={0.1} value={width} onChange={(e) => setWidth(parseFloat(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700 leading-6">
                {basisType === 'gaussian'
                  ? 'هرچه σ_j کوچک‌تر باشد، تابع پایه فقط به نقاط نزدیک مرکز c_j واکنش محلی نشان می‌دهد و با دور شدن به سرعت صفر می‌شود.'
                  : 'سیگموید یک گذار نرم از ۰ به ۱ می‌سازد؛ در نقطه x = c_j مقدار آن دقیقاً 0.5 است و با s_j شیب گذار تغییر می‌کند.'}
              </div>
            </div>
          </div>
        )}

        {tab === 'eigen' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7 space-y-2.5 rounded-xl border border-slate-200 bg-white p-4">
              <div className="font-bold text-slate-800 mb-1">مقادیر ویژه ماتریس <InlineMath math="\Phi^T\Phi + \lambda I" /> (فرض: کمترین مقدار ویژه <InlineMath math="\Phi^T\Phi" /> برابر <InlineMath math="0" /> بوده است)</div>
              {shiftedEigs.map((val, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between tabular-nums">
                    <span>مقدار ویژه <InlineMath math={`\\mu_{${idx + 1}} + \\lambda`} />:</span>
                    <span dir="ltr" className={`font-mono font-bold ${val > 0.001 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {baseEigs[idx].toFixed(1)} + {lambdaShift.toFixed(2)} = {val.toFixed(2)} {val <= 0.001 ? '(منفرد!)' : '✓ > 0'}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden flex">
                    <div className="h-full bg-blue-500" style={{ width: `${(baseEigs[idx] / 5) * 100}%` }} />
                    <div className="h-full bg-emerald-500" style={{ width: `${(lambdaShift / 5) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مقدار جریمه ریج (<InlineMath math="\lambda" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">{lambdaShift.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1.5} step={0.05} value={lambdaShift} onChange={(e) => setLambdaShift(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div className={`rounded-xl border p-3 leading-6 ${lambdaShift > 0 ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-rose-200 bg-rose-50 text-rose-950'}`}>
                {lambdaShift === 0 ? (
                  <div>
                    <strong>ماتریس تکین (Singular):</strong> چون کوچک‌ترین مقدار ویژه برابر صفر است، دترمینان صفر و معکوس‌گیری ناممکن است!
                  </div>
                ) : (
                  <div>
                    <strong>مثبت معین و قطعی‌الوارون:</strong> تمام مقادیر ویژه حداقل به اندازه <InlineMath math="\lambda" /> به سمت مثبت جابجا شدند؛ عدد شرط ماتریس از <InlineMath math="\infty" /> به <span dir="ltr" className="font-mono font-bold">{condNum.toFixed(1)}</span> بهبود یافت!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'expect' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>انحراف‌معیار نویز تصادفی <InlineMath math="\sigma_{\text{noise}}" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-800">{noiseStd.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1.2} step={0.05} value={noiseStd} onChange={(e) => setNoiseStd(parseFloat(e.target.value))} className="w-full accent-slate-700 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ناپایداری فرضیه روی <InlineMath math="\mathcal{D}" /> مختلف (انحراف واریانس):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{spreadD.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1.4} step={0.05} value={spreadD} onChange={(e) => setSpreadD(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2 tabular-nums">
              <div className="font-bold text-slate-900">جمع مربعات خطای مورد انتظار روی <InlineMath math="(\mathcal{D}, \epsilon)" />:</div>
              <div className="flex justify-between"><span>نویز تقلیل‌ناپذیر (<InlineMath math="\sigma^2 = \mathbb{E}[\epsilon^2]" />):</span><span dir="ltr" className="font-mono font-bold">{(noiseStd * noiseStd).toFixed(2)}</span></div>
              <div className="flex justify-between"><span>واریانس مدل (<InlineMath math="\mathbb{E}_\mathcal{D}[(f_\mathcal{D}-\bar{f})^2]" />):</span><span dir="ltr" className="font-mono font-bold text-rose-700">{(spreadD * spreadD).toFixed(2)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold text-indigo-900">
                <span>سهم ضرب‌های متقاطع (<InlineMath math="2\mathbb{E}[AB], 2\mathbb{E}[AC], 2\mathbb{E}[BC]" />):</span>
                <span dir="ltr" className="font-mono text-emerald-700">0.00 (صفر!)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   11. Completing the Square, Sum of Independent Gaussians & PDF Area (68% / 95%)
   ============================================================================ */
export const CompletingSquareGaussianSim: React.FC = () => {
  const [tab, setTab] = useState<'square' | 'sum' | 'area'>('square');

  // Tab 1: ax^2 + bx + c -> a(x - mu)^2 + rest
  const [coeffA, setCoeffA] = useState<number>(3);
  const [coeffB, setCoeffB] = useState<number>(-20);
  const muSq = -coeffB / (2 * coeffA);
  const varPost = 1 / coeffA;

  // Tab 2: Sum of independent Gaussians y_new = w + eps
  const [varW, setVarW] = useState<number>(0.33);
  const [varEps, setVarEps] = useState<number>(1.0);
  const totalVar = varW + varEps;

  // Tab 3: Normal interval band z in [1, 2]
  const [zBand, setZBand] = useState<number>(1.0);
  const approxArea = zBand <= 1.05 ? 68.3 : zBand <= 1.55 ? 86.6 : zBand <= 1.98 ? 95.0 : 99.7;

  const W = 450;
  const H = 195;
  const pad = { l: 38, r: 18, t: 18, b: 30 };

  const normPdf = (x: number, m: number, v: number) =>
    (1 / Math.sqrt(2 * Math.PI * v)) * Math.exp(-Math.pow(x - m, 2) / (2 * v));

  return (
    <FigureFrame
      title="شبیه‌ساز تکمیل مربع در نمای گاوسی، جمع واریانس دو متغیر مستقل و مساحت ۶۸٪ / ۹۵٪"
      caption="در تب ۱ ببینید چطور یک چندجمله‌ای درجه‌دوم با تکمیل مربع دقیقاً مرکز و واریانس توزیع گاوسی پسین را مشخص می‌کند؛ در تب ۲ جمع عدم قطعیت‌های مستقل و در تب ۳ تفاوت چگالی با احتمال بازه را ببینید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'square' as const, label: '۱. تکمیل مربع در توزیع پسین' },
            { id: 'sum' as const, label: '۲. جمع دو متغیر گاوسی مستقل' },
            { id: 'area' as const, label: '۳. چگالی (PDF) در برابر مساحت بازه' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'square' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب توان دوم (<InlineMath math="a" /> در <InlineMath math="aw^2 + bw" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{coeffA}</span>
                </div>
                <input type="range" min={1} max={6} step={1} value={coeffA} onChange={(e) => setCoeffA(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب توان اول (<InlineMath math="b" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{coeffB}</span>
                </div>
                <input type="range" min={-24} max={-4} step={2} value={coeffB} onChange={(e) => setCoeffB(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-2 leading-7">
              <div className="font-bold text-indigo-950">تبدیل مستقیم به فرم نرمال:</div>
              <div dir="ltr" className="font-mono bg-white rounded-lg p-2 border border-indigo-100 text-center text-indigo-900 font-bold">
                {coeffA}w² {coeffB >= 0 ? `+ ${coeffB}` : `- ${Math.abs(coeffB)}`}w = {coeffA}(w - {muSq.toFixed(2)})² + const
              </div>
              <div className="text-slate-700">
                با مقایسه با <InlineMath math="\frac{(w - \mu)^2}{v}" /> در نمای <InlineMath math="\exp(-\frac{1}{2}\dots)" />، بلافاصله میانگین پسین <span dir="ltr" className="font-mono font-bold text-indigo-700">μ = {muSq.toFixed(2)}</span> و واریانس <span dir="ltr" className="font-mono font-bold text-emerald-700">v = 1/{coeffA} = {varPost.toFixed(2)}</span> استخراج می‌شوند!
              </div>
            </div>
          </div>
        )}

        {tab === 'sum' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[-3, -2, -1, 0, 1, 2, 3].map((x) => {
                  const px = pad.l + ((x - -3.5) / 7) * (W - pad.l - pad.r);
                  return (
                    <text key={x} x={px} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                      {x}
                    </text>
                  );
                })}
                <path
                  d={Array.from({ length: 85 }, (_, i) => {
                    const x = -3.5 + (i / 84) * 7;
                    const px = pad.l + ((x - -3.5) / 7) * (W - pad.l - pad.r);
                    const py = H - pad.b - Math.min(1, normPdf(x, 0, varW) / 1.1) * (H - pad.t - pad.b);
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2}
                  strokeDasharray="4 2"
                />
                <path
                  d={Array.from({ length: 85 }, (_, i) => {
                    const x = -3.5 + (i / 84) * 7;
                    const px = pad.l + ((x - -3.5) / 7) * (W - pad.l - pad.r);
                    const py = H - pad.b - Math.min(1, normPdf(x, 0, totalVar) / 1.1) * (H - pad.t - pad.b);
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="rgba(79,70,229,0.12)"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                />
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#3730a3">
                  خط‌چین آبی: عدم قطعیت پارامتر ({varW.toFixed(2)}) | بنفش: کل توزیع پیش‌بین ({totalVar.toFixed(2)})
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>واریانس پارامتر <InlineMath math="\text{Var}(w)" /> (عدم قطعیت مدل):</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{varW.toFixed(2)}</span>
                </div>
                <input type="range" min={0.1} max={1.2} step={0.05} value={varW} onChange={(e) => setVarW(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>واریانس نویز <InlineMath math="\sigma^2" /> (پراکندگی ذاتی):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{varEps.toFixed(2)}</span>
                </div>
                <input type="range" min={0.2} max={1.5} step={0.1} value={varEps} onChange={(e) => setVarEps(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 p-2.5 text-indigo-950 font-semibold">
                واریانس کل پیش‌بینی = <span dir="ltr" className="font-mono">{varW.toFixed(2)} + {varEps.toFixed(2)} = {totalVar.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'area' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <path
                  d={
                    Array.from({ length: 61 }, (_, i) => {
                      const z = -zBand + (i / 60) * 2 * zBand;
                      const px = pad.l + ((z - -3.2) / 6.4) * (W - pad.l - pad.r);
                      const py = H - pad.b - (normPdf(z, 0, 1) / 0.45) * (H - pad.t - pad.b);
                      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                    }).join(' ') +
                    ` L${(pad.l + ((zBand - -3.2) / 6.4) * (W - pad.l - pad.r)).toFixed(1)},${H - pad.b} L${(pad.l + ((-zBand - -3.2) / 6.4) * (W - pad.l - pad.r)).toFixed(1)},${H - pad.b} Z`
                  }
                  fill="rgba(79,70,229,0.22)"
                />
                <path
                  d={Array.from({ length: 85 }, (_, i) => {
                    const z = -3.2 + (i / 84) * 6.4;
                    const px = pad.l + ((z - -3.2) / 6.4) * (W - pad.l - pad.r);
                    const py = H - pad.b - (normPdf(z, 0, 1) / 0.45) * (H - pad.t - pad.b);
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth={2.4}
                />
                <text x={W / 2} y={pad.t + 12} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#3730a3">
                  بازه [−{zBand.toFixed(2)}σ, +{zBand.toFixed(2)}σ] ≈ {approxArea}٪ جرم احتمال
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { z: 1.0, label: '±1σ (۶۸٪)' },
                  { z: 1.96, label: '±1.96σ (۹۵٪)' },
                  { z: 3.0, label: '±3σ (۹۹.۷٪)' },
                ].map((opt) => (
                  <button
                    key={opt.z}
                    type="button"
                    onClick={() => setZBand(opt.z)}
                    className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer ${
                      Math.abs(zBand - opt.z) < 0.1 ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                چون <InlineMath math="y" /> پیوسته است، مقدار تابع روی یک نقطه فقط <strong>چگالی احتمال</strong> را می‌دهد (مثلاً در <InlineMath math="0" /> حدود <InlineMath math="0.399" />). احتمال واقعی فقط از مساحت (انتگرال) زیر منحنی روی یک بازه به دست می‌آید!
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   12. Hyperplane Distance, Outer Product (v v^T) & Rayleigh Quotient / Subgradient
   ============================================================================ */
export const ProjectionOuterRayleighSim: React.FC = () => {
  const [tab, setTab] = useState<'distance' | 'outer' | 'rayleigh'>('distance');

  // Tab 1: Line 2x1 + x2 - 5 = 0, movable point (px, py) and positive scale c
  const [px, setPx] = useState<number>(3);
  const [py, setPy] = useState<number>(2);
  const [scaleC, setScaleC] = useState<number>(1);

  // Tab 2: Outer product v v^T and quadratic form w^T (v v^T) w = (w^T v)^2
  const [v1, setV1] = useState<number>(2);
  const [v2, setV2] = useState<number>(1);
  const [pw1, setPw1] = useState<number>(1);
  const [pw2, setPw2] = useState<number>(1);

  // Tab 3: Subgradient corner at z=0 in max(0, -y*z) vs Rayleigh quotient angle
  const [thetaDeg, setThetaDeg] = useState<number>(117);

  // Tab 1 calculations: base w=(2,1), w0=-5
  const rawScore = scaleC * (2 * px + py - 5);
  const normW = scaleC * Math.sqrt(2 * 2 + 1 * 1);
  const signedDist = rawScore / normW;
  const footX = px - signedDist * (2 / Math.sqrt(5));
  const footY = py - signedDist * (1 / Math.sqrt(5));

  // Tab 2 calculations
  const m11 = v1 * v1;
  const m12 = v1 * v2;
  const m22 = v2 * v2;
  const wTv = pw1 * v1 + pw2 * v2;
  const quadForm = pw1 * (m11 * pw1 + m12 * pw2) + pw2 * (m12 * pw1 + m22 * pw2);

  // Tab 3 Rayleigh quotient using hand example SB & SW from Section 19:
  // v = (-4, -2), SW = diag(16, 4)
  const rad = (thetaDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const numR = Math.pow(-4 * ux - 2 * uy, 2);
  const denR = 16 * ux * ux + 4 * uy * uy;
  const rayleighJ = denR > 1e-6 ? numR / denR : 0;

  const W = 450;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const mapX1 = (x: number) => pad.l + ((x + 1) / 6) * (W - pad.l - pad.r);
  const mapY1 = (y: number) => H - pad.b - ((y + 0.5) / 6.5) * (H - pad.t - pad.b);

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی: فاصله علامت‌دار تا ابرصفحه، ضرب بیرونی و بیشینه‌سازی نسبت ریلی"
      caption="در تب ۱ ثابت بودن فاصله هندسی هنگام تغییر مقیاس ضرایب را امتحان کنید؛ در تب ۲ ببینید ضرب بیرونی چطور یک ماتریس متقارن می‌سازد؛ در تب ۳ تغییر زاویه بردار w روی نسبت ریلی را مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'distance' as const, label: '۱. فاصله از ابرصفحه و بی‌تفاوتی به مقیاس' },
            { id: 'outer' as const, label: '۲. ضرب بیرونی (vvᵀ) و ماتریس پراکندگی' },
            { id: 'rayleigh' as const, label: '۳. نسبت ریلی J(w) و جهت بهینه' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-fuchsia-600 border-fuchsia-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-fuchsia-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'distance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {[0, 1, 2, 3, 4].map((g) => (
                  <g key={g}>
                    <line x1={mapX1(g)} y1={pad.t} x2={mapX1(g)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                    <line x1={pad.l} y1={mapY1(g)} x2={W - pad.r} y2={mapY1(g)} stroke="#e2e8f0" strokeWidth={1} />
                    <text x={mapX1(g)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">{g}</text>
                    <text x={pad.l - 8} y={mapY1(g) + 3} textAnchor="end" fontSize="10" fill="#64748b">{g}</text>
                  </g>
                ))}
                {/* Boundary line 2x1 + x2 - 5 = 0 -> x2 = 5 - 2x1 */}
                <line x1={mapX1(0)} y1={mapY1(5)} x2={mapX1(2.7)} y2={mapY1(-0.4)} stroke="#1e293b" strokeWidth={2.5} />
                {/* Orthogonal segment from foot to point */}
                <line x1={mapX1(footX)} y1={mapY1(footY)} x2={mapX1(px)} y2={mapY1(py)} stroke="#c026d3" strokeWidth={2.2} strokeDasharray="4 3" />
                <circle cx={mapX1(footX)} cy={mapY1(footY)} r={4} fill="#64748b" />
                <circle cx={mapX1(px)} cy={mapY1(py)} r={6} fill={signedDist >= 0 ? '#059669' : '#e11d48'} stroke="#fff" strokeWidth={1.8} />
                <text x={W - pad.r - 8} y={pad.t + 14} textAnchor="end" fontSize="10.5" fontWeight="bold" fill="#1e293b">
                  خط مرز: 2x₁ + x₂ - 5 = 0
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مختصات <InlineMath math="x_1" /> نقطه:</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{px.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={4.5} step={0.5} value={px} onChange={(e) => setPx(parseFloat(e.target.value))} className="w-full accent-fuchsia-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مختصات <InlineMath math="x_2" /> نقطه:</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{py.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={5} step={0.5} value={py} onChange={(e) => setPy(parseFloat(e.target.value))} className="w-full accent-fuchsia-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب مقیاس مثبت <InlineMath math="c" /> روی ضرایب خط:</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">×{scaleC}</span>
                </div>
                <input type="range" min={1} max={10} step={1} value={scaleC} onChange={(e) => setScaleC(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 tabular-nums">
                <div className="flex justify-between">
                  <span>امتیاز خام (<InlineMath math="c(w^Tx+w_0)" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{rawScore.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>طول بردار وزن (<InlineMath math="\|cw\|" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-700">{normW.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1">
                  <span>فاصله علامت‌دار <InlineMath math="r" /> (ثابت!):</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{signedDist.toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'outer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <div className="flex justify-between"><span>v₁</span><span dir="ltr" className="font-mono font-bold">{v1}</span></div>
                  <input type="range" min={-3} max={3} step={1} value={v1} onChange={(e) => setV1(parseInt(e.target.value, 10))} className="w-full accent-fuchsia-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between"><span>v₂</span><span dir="ltr" className="font-mono font-bold">{v2}</span></div>
                  <input type="range" min={-3} max={3} step={1} value={v2} onChange={(e) => setV2(parseInt(e.target.value, 10))} className="w-full accent-fuchsia-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between"><span>جهت آزمایشی w₁</span><span dir="ltr" className="font-mono font-bold">{pw1}</span></div>
                  <input type="range" min={-2} max={2} step={1} value={pw1} onChange={(e) => setPw1(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between"><span>جهت آزمایشی w₂</span><span dir="ltr" className="font-mono font-bold">{pw2}</span></div>
                  <input type="range" min={-2} max={2} step={1} value={pw2} onChange={(e) => setPw2(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-fuchsia-200 bg-fuchsia-50/40 p-4 space-y-2 tabular-nums">
              <div className="font-bold text-fuchsia-950">ماتریس ضرب بیرونی <InlineMath math="v v^T" />:</div>
              <div dir="ltr" className="font-mono bg-white rounded-lg p-2.5 border border-fuchsia-100 text-center text-sm font-bold text-slate-800">
                [{m11}, {m12} ; {m12}, {m22}]
              </div>
              <div className="text-slate-700 leading-6">
                بررسی اتحاد کلیدی <InlineMath math="w^T(vv^T)w = (w^Tv)^2" />:
                <div dir="ltr" className="font-mono font-bold text-fuchsia-800 mt-1 text-center">
                  wᵀ(vvᵀ)w = {quadForm} &nbsp;|&nbsp; (wᵀv)² = ({wTv})² = {wTv * wTv}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'rayleigh' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 45, 90, 135, 180].map((d) => {
                  const x = pad.l + (d / 180) * (W - pad.l - pad.r);
                  return (
                    <text key={d} x={x} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                      {d}°
                    </text>
                  );
                })}
                <path
                  d={Array.from({ length: 91 }, (_, i) => {
                    const deg = i * 2;
                    const r = (deg * Math.PI) / 180;
                    const cx = Math.cos(r);
                    const cy = Math.sin(r);
                    const j = Math.pow(-4 * cx - 2 * cy, 2) / (16 * cx * cx + 4 * cy * cy);
                    const x = pad.l + (deg / 180) * (W - pad.l - pad.r);
                    const y = H - pad.b - (j / 2.3) * (H - pad.t - pad.b);
                    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="rgba(192,38,211,0.12)"
                  stroke="#c026d3"
                  strokeWidth={2.5}
                />
                {/* Optimal LDA peak around 116.6 deg (w = [-0.25, -0.5]) */}
                <line
                  x1={pad.l + (116.6 / 180) * (W - pad.l - pad.r)}
                  y1={pad.t}
                  x2={pad.l + (116.6 / 180) * (W - pad.l - pad.r)}
                  y2={H - pad.b}
                  stroke="#059669"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                />
                <circle
                  cx={pad.l + (thetaDeg / 180) * (W - pad.l - pad.r)}
                  cy={H - pad.b - (rayleighJ / 2.3) * (H - pad.t - pad.b)}
                  r={5.5}
                  fill="#c026d3"
                  stroke="#fff"
                  strokeWidth={1.8}
                />
                <text x={pad.l + 8} y={pad.t + 14} fontSize="10.5" fontWeight="bold" fill="#047857">
                  قله دقیق در ≈ 116.6° (J = 2.00)؛ راه‌حل S_W⁻¹(μ₁−μ₂)
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>زاویه بردار واحد <InlineMath math="w = (\cos\theta, \sin\theta)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{thetaDeg}°</span>
                </div>
                <input type="range" min={0} max={180} step={1} value={thetaDeg} onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))} className="w-full accent-fuchsia-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 tabular-nums">
                <div className="flex justify-between">
                  <span>نسبت ریلی <InlineMath math="J(w) = \frac{w^T S_B w}{w^T S_W w}" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700 text-sm">{rayleighJ.toFixed(3)}</span>
                </div>
                <div className="text-slate-600 leading-6">
                  توجه کنید نسبت <InlineMath math="J(w)" /> فقط به <strong>جهت (زاویه)</strong> بستگی دارد، نه طول <InlineMath math="w" />؛ به همین دلیل مشتق نسبت مساوی صفر به معادله <InlineMath math="S_B w = \lambda S_W w" /> منتهی می‌شود.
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
   13. KKT Duality, PSD Gram Matrix & Exponential Taylor Series Simulator
   ============================================================================ */
export const KktGramTaylorSim: React.FC = () => {
  const [tab, setTab] = useState<'kkt' | 'psd' | 'taylor'>('kkt');
  // Tab 1: min u^2 s.t. u >= 2 -> L(u, alpha) = u^2 + alpha*(2 - u)
  const [uVal, setUVal] = useState<number>(2.0);
  const [alphaVal, setAlphaVal] = useState<number>(4.0);
  // Tab 2: K = [[1, k12], [k12, 1]] and test vector a = [a1, a2]
  const [k12, setK12] = useState<number>(0.5);
  const [a1, setA1] = useState<number>(1);
  const [a2, setA2] = useState<number>(-1);
  // Tab 3: Taylor partial sum of e^t at t = 2*x*z
  const [tVal, setTVal] = useState<number>(1.5);
  const [maxOrder, setMaxOrder] = useState<number>(4);

  const W = 460;
  const H = 225;
  const pad = { l: 44, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const dualVal = 2 * alphaVal - (alphaVal * alphaVal) / 4;
  const lagVal = uVal * uVal + alphaVal * (2 - uVal);
  const kktSatisfied =
    uVal >= 2 - 1e-6 &&
    alphaVal >= 0 &&
    Math.abs(alphaVal * (2 - uVal)) < 0.05 &&
    Math.abs(2 * uVal - alphaVal) < 0.05;

  const eig1 = 1 + k12;
  const eig2 = 1 - k12;
  const isPsd = eig1 >= -1e-9 && eig2 >= -1e-9;
  const quadForm = a1 * a1 + 2 * k12 * a1 * a2 + a2 * a2;

  const taylorTerms = useMemo(() => {
    const terms: { k: number; term: number; cum: number }[] = [];
    let fact = 1;
    let cum = 0;
    for (let k = 0; k <= maxOrder; k++) {
      if (k > 0) fact *= k;
      const term = Math.pow(tVal, k) / fact;
      cum += term;
      terms.push({ k, term, cum });
    }
    return terms;
  }, [tVal, maxOrder]);
  const exactExp = Math.exp(tVal);
  const approxExp = taylorTerms[taylorTerms.length - 1]?.cum ?? 1;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی دوگانگی KKT، آزمون PSD ماتریس گرام و سری تیلور تابع نمایی"
      caption="سه پیش‌نیاز ریاضی SVM و روش‌های کرنل را به‌صورت زنده آزمایش کنید: نقطه زینی لاگرانژی و Complementary Slackness، مقادیر ویژه ماتریس ۲×۲ گرام، و همگرایی سری تیلور از k=0."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('kkt')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'kkt'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. دوگانگی لاگرانژ و KKT
          </button>
          <button
            type="button"
            onClick={() => setTab('psd')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'psd'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. ماتریس گرام PSD و <InlineMath math="a^T K a \ge 0" />
          </button>
          <button
            type="button"
            onClick={() => setTab('taylor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'taylor'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. سری تیلور <InlineMath math="e^t" /> از <InlineMath math="k=0" />
          </button>
        </div>

        {tab === 'kkt' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <rect
                  x={pad.l}
                  y={pad.t}
                  width={(2 / 4) * plotW}
                  height={plotH}
                  fill="#fee2e2"
                  fillOpacity={0.55}
                />
                <text x={pad.l + 0.25 * plotW} y={pad.t + 16} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#b91c1c">
                  ناحیه غیرمجاز (u &lt; 2)
                </text>
                <text x={pad.l + 0.75 * plotW} y={pad.t + 16} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
                  ناحیه مجاز (u ≥ 2)
                </text>
                <line
                  x1={pad.l + (2 / 4) * plotW}
                  y1={pad.t}
                  x2={pad.l + (2 / 4) * plotW}
                  y2={H - pad.b}
                  stroke="#059669"
                  strokeDasharray="4 3"
                  strokeWidth={1.6}
                />
                <path
                  d={Array.from({ length: 65 }, (_, i) => {
                    const u = i * 0.05;
                    const yVal = Math.min(10, u * u);
                    const px = pad.l + (u / 4) * plotW;
                    const py = H - pad.b - (yVal / 10) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth={2.4}
                />
                <path
                  d={Array.from({ length: 65 }, (_, i) => {
                    const u = i * 0.05;
                    const lVal = Math.max(-1, Math.min(10, u * u + alphaVal * (2 - u)));
                    const px = pad.l + (u / 4) * plotW;
                    const py = H - pad.b - (lVal / 10) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth={1.9}
                  strokeDasharray="5 3"
                />
                <circle cx={pad.l + (2 / 4) * plotW} cy={H - pad.b - (4 / 10) * plotH} r={6} fill="#059669" stroke="#fff" strokeWidth={2} />
                <circle
                  cx={pad.l + (uVal / 4) * plotW}
                  cy={H - pad.b - (Math.min(10, uVal * uVal) / 10) * plotH}
                  r={5}
                  fill="#2563eb"
                  stroke="#fff"
                  strokeWidth={1.6}
                />
                <text x={pad.l + (2 / 4) * plotW + 8} y={H - pad.b - (4 / 10) * plotH + 4} fontSize="10" fontWeight="bold" fill="#047857">
                  بهینه: u*=2, α*=4 ⇒ p*=d*=4
                </text>
                {[0, 1, 2, 3, 4].map((v) => (
                  <text key={v} x={pad.l + (v / 4) * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    u={v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5 tabular-nums">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>متغیر Primal (<InlineMath math="u" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{uVal.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={3.2} step={0.1} value={uVal} onChange={(e) => setUVal(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب دوگان (<InlineMath math="\alpha \ge 0" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{alphaVal.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={8} step={0.2} value={alphaVal} onChange={(e) => setAlphaVal(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>تابع لاگرانژ <InlineMath math="\mathcal{L}(u,\alpha)" />:</span>
                  <span dir="ltr" className="font-mono font-bold">{lagVal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>تابع دوگان <InlineMath math="D(\alpha)=2\alpha-\alpha^2/4" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{dualVal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>شرط مکمل <InlineMath math="\alpha(2-u)" />:</span>
                  <span dir="ltr" className="font-mono font-bold">{(alphaVal * (2 - uVal)).toFixed(2)}</span>
                </div>
                <div className={`pt-1 font-bold ${kktSatisfied ? 'text-emerald-700' : 'text-slate-600'}`}>
                  {kktSatisfied
                    ? 'شرایط KKT دقیقاً برقرار است (نقطه زینی u*=2, α*=4)!'
                    : uVal < 2
                    ? 'قید u ≥ 2 نقض شده؛ با افزایش α مقدار L به ∞ میل می‌کند.'
                    : 'قید فعال/غیرفعال را با نقطه‌چین نارنجی دنبال کنید.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'psd' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="font-bold text-slate-800">تست ماتریس متقارن ۲×۲ پیشنهادی برای Gram:</div>
                <div dir="ltr" className="font-mono text-center text-base font-bold bg-slate-50 py-2.5 rounded-lg border border-slate-200">
                  K = [ 1.00 , {k12.toFixed(2)} ; {k12.toFixed(2)} , 1.00 ]
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>درایه خارج قطر <InlineMath math="k_{12}=k_{21}" /> (مثل ۲ در مثال نامعتبر):</span>
                    <span dir="ltr" className="font-mono font-bold text-orange-700">{k12.toFixed(2)}</span>
                  </div>
                  <input type="range" min={-2} max={2} step={0.1} value={k12} onChange={(e) => setK12(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between"><span><InlineMath math="a_1" /></span><span dir="ltr" className="font-mono">{a1}</span></div>
                    <input type="range" min={-2} max={2} step={1} value={a1} onChange={(e) => setA1(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between"><span><InlineMath math="a_2" /></span><span dir="ltr" className="font-mono">{a2}</span></div>
                    <input type="range" min={-2} max={2} step={1} value={a2} onChange={(e) => setA2(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border p-4 space-y-2 tabular-nums bg-slate-50 border-slate-200">
              <div className="flex justify-between">
                <span>مقادیر ویژه <InlineMath math="\lambda_1 = 1+k_{12},\; \lambda_2 = 1-k_{12}" />:</span>
                <span dir="ltr" className="font-mono font-bold">
                  [{eig1.toFixed(2)}, {eig2.toFixed(2)}]
                </span>
              </div>
              <div className="flex justify-between">
                <span>مقدار فرم مربعی <InlineMath math="a^T K a" /> برای <InlineMath math={`a=[${a1},${a2}]^T`} />:</span>
                <span dir="ltr" className={`font-mono font-bold text-sm ${quadForm < -1e-9 ? 'text-rose-700' : 'text-emerald-700'}`}>
                  {quadForm.toFixed(2)}
                </span>
              </div>
              <div className={`rounded-lg p-2.5 font-medium leading-6 ${isPsd ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}`}>
                {isPsd
                  ? 'ماتریس PSD است (هر دو مقدار ویژه ≥ 0). مثلاً با k₁₂=1 مقدارهای ویژه ۲ و ۰ می‌شوند و همچنان PSD مجاز است!'
                  : 'ماتریس PSD نیست! با انتخاب a=[1,-1]ᵀ و k₁₂=2 داریم aᵀKa = -2 < 0 که با مربع طول ‖Σaᵢφ(xᵢ)‖² در تناقض است.'}
              </div>
            </div>
          </div>
        )}

        {tab === 'taylor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3 tabular-nums">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ورودی <InlineMath math="t = 2xz" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{tVal.toFixed(2)}</span>
                </div>
                <input type="range" min={-1} max={2.5} step={0.25} value={tVal} onChange={(e) => setTVal(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد جملات بسط (<InlineMath math="k = 0 \dots M" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">M = {maxOrder}</span>
                </div>
                <input type="range" min={0} max={8} step={1} value={maxOrder} onChange={(e) => setMaxOrder(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>مجموع جزئی از <InlineMath math="k=0" /> تا <InlineMath math={`M=${maxOrder}`} />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-800">{approxExp.toFixed(5)}</span>
                </div>
                <div className="flex justify-between">
                  <span>مقدار دقیق <InlineMath math="e^t" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">{exactExp.toFixed(5)}</span>
                </div>
                <div className="text-slate-600 pt-1 leading-6">
                  توجه: اگر جمع به‌اشتباه از <InlineMath math="k=1" /> شروع می‌شد، جمله ثابت <InlineMath math="\frac{t^0}{0!}=1" /> حذف می‌شد و برای <InlineMath math="t=0" /> مقدار ۰ به‌جای ۱ می‌داد!
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-3 space-y-1.5 max-h-56 overflow-y-auto tabular-nums">
              <div className="font-bold text-slate-800 pb-1 border-b border-slate-100">جمله‌های <InlineMath math="t^k / k!" /> (ساخت بی‌نهایت ویژگی RBF):</div>
              {taylorTerms.map((item) => (
                <div key={item.k} className="flex justify-between font-mono text-[11px] bg-slate-50 px-2.5 py-1 rounded">
                  <span className="font-bold text-slate-700">k = {item.k}</span>
                  <span dir="ltr">term = {item.term.toFixed(4)}</span>
                  <span dir="ltr" className="text-orange-700 font-bold">sum = {item.cum.toFixed(4)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   14. Base-2 Logarithm, Information Bits, Entropy & Boolean Logic Simulator
   ============================================================================ */
export const EntropyInfoLogicSim: React.FC = () => {
  const [tab, setTab] = useState<'bits' | 'entropy' | 'logic'>('bits');
  // Tab 1: probability p and independent q -> -log2(p), -log2(pq)
  const [pEvent, setPEvent] = useState<number>(0.25);
  const [qEvent, setQEvent] = useState<number>(0.5);
  // Tab 2: K classes and class distribution slider
  const [kClasses, setKClasses] = useState<number>(2);
  const [p1Slider, setP1Slider] = useState<number>(0.5);
  // Tab 3: Boolean variables x1, x2, x4, x5
  const [bx1, setBx1] = useState<number>(1);
  const [bx2, setBx2] = useState<number>(1);
  const [bx4, setBx4] = useState<number>(0);
  const [bx5, setBx5] = useState<number>(0);

  const infoP = -Math.log2(pEvent);
  const infoQ = -Math.log2(qEvent);
  const infoPQ = -Math.log2(pEvent * qEvent);

  const W = 460;
  const H = 215;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // Binary entropy helper
  const hBin = (p: number) => {
    if (p <= 0 || p >= 1) return 0;
    return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  };
  // Multi-class distribution: p1 = p1Slider, rest uniform over (K-1)
  const classProbs = useMemo(() => {
    if (kClasses === 2) return [p1Slider, 1 - p1Slider];
    const rem = (1 - p1Slider) / (kClasses - 1);
    return [p1Slider, ...Array.from({ length: kClasses - 1 }, () => rem)];
  }, [kClasses, p1Slider]);
  const multiH = useMemo(
    () => classProbs.reduce((acc, pk) => (pk > 1e-12 ? acc - pk * Math.log2(pk) : acc), 0),
    [classProbs]
  );
  const maxH = Math.log2(kClasses);

  // Boolean expressions from Decision Tree slides 25-26
  const outAnd = bx1 && bx5 ? 1 : 0;
  const outOr = bx1 || bx4 ? 1 : 0;
  const outCombined = (bx1 && bx5) || (bx2 && !bx4) ? 1 : 0;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی لگاریتم مبنای ۲، نظریه اطلاعات (بیت و آنتروپی) و منطق بولی"
      caption="جمع‌پذیری اطلاعات رخدادهای مستقل (-log₂(pq) = -log₂p - log₂q)، رشد حداکثر آنتروپی تا log₂K در K کلاس، و ارزیابی جبر منطقی درخت تصمیم را ببینید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('bits')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'bits'
                ? 'bg-green-600 border-green-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. لگاریتم مبنای ۲ و جمع‌پذیری بیت‌ها
          </button>
          <button
            type="button"
            onClick={() => setTab('entropy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'entropy'
                ? 'bg-green-600 border-green-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. منحنی آنتروپی و حداکثر <InlineMath math="\log_2 K" />
          </button>
          <button
            type="button"
            onClick={() => setTab('logic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'logic'
                ? 'bg-green-600 border-green-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. عملگرهای منطقی (<InlineMath math="\land, \lor, \neg" />)
          </button>
        </div>

        {tab === 'bits' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>احتمال رخداد اول (<InlineMath math="p" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-green-700">{pEvent.toFixed(3)}</span>
                </div>
                <input type="range" min={0.05} max={1} step={0.05} value={pEvent} onChange={(e) => setPEvent(parseFloat(e.target.value))} className="w-full accent-green-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>احتمال رخداد مستقل دوم (<InlineMath math="q" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{qEvent.toFixed(3)}</span>
                </div>
                <input type="range" min={0.05} max={1} step={0.05} value={qEvent} onChange={(e) => setQEvent(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[1, 0.5, 0.25, 0.125].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setPEvent(v)}
                    className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 font-mono text-[11px] cursor-pointer"
                  >
                    p={v}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-green-200 bg-green-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>میزان شگفتی/اطلاعات <InlineMath math="-\log_2 p" />:</span><span dir="ltr" className="font-mono font-bold text-green-800">{infoP.toFixed(3)} bit</span></div>
              <div className="flex justify-between"><span>اطلاعات رخداد دوم <InlineMath math="-\log_2 q" />:</span><span dir="ltr" className="font-mono font-bold text-blue-800">{infoQ.toFixed(3)} bit</span></div>
              <div className="flex justify-between border-t border-green-200 pt-2">
                <span>احتمال مشترک <InlineMath math="pq" /> ← اطلاعات <InlineMath math="-\log_2(pq)" />:</span>
                <span dir="ltr" className="font-mono font-bold text-slate-900">{infoPQ.toFixed(3)} bit</span>
              </div>
              <div className="text-[11px] text-slate-700 leading-5">
                هر چه احتمال کوچک‌تر باشد، <InlineMath math="-\log_2 p" /> بزرگ‌تر است؛ چون لگاریتم ضرب <InlineMath math="pq" /> را به جمع تبدیل می‌کند، اطلاعات دو پیشامد مستقل دقیقاً با هم جمع می‌شوند!
              </div>
            </div>
          </div>
        )}

        {tab === 'entropy' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {/* Binary entropy curve H(p) */}
                <path
                  d={Array.from({ length: 101 }, (_, i) => {
                    const p = i * 0.01;
                    const px = pad.l + p * plotW;
                    const py = H - pad.b - (hBin(p) / 2.1) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="rgba(22,163,74,0.10)"
                  stroke="#16a34a"
                  strokeWidth={2.3}
                />
                {/* Max line for current K */}
                <line
                  x1={pad.l}
                  y1={H - pad.b - (maxH / 2.1) * plotH}
                  x2={W - pad.r}
                  y2={H - pad.b - (maxH / 2.1) * plotH}
                  stroke="#0284c7"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                />
                <circle
                  cx={pad.l + p1Slider * plotW}
                  cy={H - pad.b - (multiH / 2.1) * plotH}
                  r={5.5}
                  fill="#16a34a"
                  stroke="#fff"
                  strokeWidth={1.8}
                />
                <text x={pad.l + 8} y={H - pad.b - (maxH / 2.1) * plotH - 6} fontSize="10" fontWeight="bold" fill="#0369a1">
                  بیشینه آنتروپی برای K={kClasses} کلاس: log₂({kClasses}) = {maxH.toFixed(2)} bit
                </text>
                {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                  <text key={v} x={pad.l + v * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    p₁={v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2 items-center">
                <span className="font-medium">تعداد کلاس‌ها (<InlineMath math="K" />):</span>
                {[2, 3, 4].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKClasses(k)}
                    className={`px-2.5 py-1 rounded border font-mono text-xs cursor-pointer ${
                      kClasses === k ? 'bg-green-600 border-green-600 text-white font-bold' : 'bg-white border-slate-300 text-slate-700'
                    }`}
                  >
                    K={k}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>احتمال کلاس اول (<InlineMath math="p_1" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-green-700">{p1Slider.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1} step={0.05} value={p1Slider} onChange={(e) => setP1Slider(parseFloat(e.target.value))} className="w-full accent-green-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="flex justify-between"><span>آنتروپی فعلی <InlineMath math="H(Y)" />:</span><span dir="ltr" className="font-mono font-bold text-green-700">{multiH.toFixed(3)} bit</span></div>
                <div className="flex justify-between"><span>حد بالای <InlineMath math="\log_2 K" />:</span><span dir="ltr" className="font-mono font-bold text-sky-700">{maxH.toFixed(3)} bit</span></div>
                <div className="text-[11px] text-slate-600 pt-1">
                  وقتی همه <InlineMath math="K" /> کلاس هم‌احتمال (<InlineMath math="p_k = 1/K" />) شوند، آنتروپی به بیشینه <InlineMath math="\log_2 K" /> می‌رسد (مثلاً در <InlineMath math="K=4" /> تا ۲ بیت).
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'logic' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {[
                { label: 'x₁', val: bx1, set: setBx1 },
                { label: 'x₂', val: bx2, set: setBx2 },
                { label: 'x₄', val: bx4, set: setBx4 },
                { label: 'x₅', val: bx5, set: setBx5 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => item.set(item.val === 1 ? 0 : 1)}
                  className={`p-3 rounded-xl border text-center font-mono font-bold transition-colors cursor-pointer ${
                    item.val === 1 ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label} = {item.val}
                </button>
              ))}
            </div>
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 tabular-nums">
              <div className="flex justify-between items-center">
                <span>عطف (<InlineMath math="x_1 \land x_5" />):</span>
                <span dir="ltr" className={`font-mono font-bold px-2 py-0.5 rounded ${outAnd ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-700'}`}>{outAnd}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>فصل (<InlineMath math="x_1 \lor x_4" />):</span>
                <span dir="ltr" className={`font-mono font-bold px-2 py-0.5 rounded ${outOr ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-700'}`}>{outOr}</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-200 pt-2">
                <span>فرمول اسلاید ۲۶ (<InlineMath math="(x_1 \land x_5) \lor (x_2 \land \neg x_4)" />):</span>
                <span dir="ltr" className={`font-mono font-bold px-2 py-0.5 rounded ${outCombined ? 'bg-green-600 text-white' : 'bg-rose-100 text-rose-800'}`}>{outCombined}</span>
              </div>
              <div className="text-[11px] text-slate-600 pt-1">
                هر مسیر درخت از ریشه تا برگ معادل یک عبارت AND (عطف) است و اجتماع مسیرهای منتهی به ۱ معادل OR (فصل) است (فرم Disjunction of Conjunctions).
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   15. Binomial Region Count, Minkowski/Mahalanobis Distances & WLS (Topic 15)
   ============================================================================ */
export const DensityDistanceWlsSim: React.FC = () => {
  const [tab, setTab] = useState<'binomial' | 'metric' | 'wls'>('binomial');

  // Tab 1: Binomial K ~ Bin(n, P) -> E[K] = nP and density p_hat = k/(nV)
  const [nSamples, setNSamples] = useState<number>(100);
  const [volV, setVolV] = useState<number>(0.5);
  const [kInside, setKInside] = useState<number>(20);

  // Tab 2: Distance metrics between (0,0) and (dx, dy)
  const [dx, setDx] = useState<number>(3);
  const [dy, setDy] = useState<number>(4);
  const [w2, setW2] = useState<number>(3);

  // Tab 3: WLS fit on 3 points (1, 3), (2, 5), (3, 7) with query x_q = 4
  const [sigmaWls, setSigmaWls] = useState<number>(1.0);

  const pRegionHat = Math.min(1, kInside / Math.max(1, nSamples));
  const densityHat = kInside / (Math.max(1, nSamples) * Math.max(0.05, volV));

  const dEuclid = Math.hypot(dx, dy);
  const dManh = Math.abs(dx) + Math.abs(dy);
  const dWeighted = Math.sqrt(dx * dx + w2 * dy * dy);
  const dMahalDiag = Math.sqrt((dx * dx) / 4 + dy * dy); // A = diag(1/4, 1)

  const wlsPoints = [
    { x: 1, y: 3 },
    { x: 2, y: 5.5 },
    { x: 3, y: 6.5 },
  ];
  const xq = 4;
  const wlsWeights = wlsPoints.map((pt) =>
    Math.exp(-((xq - pt.x) * (xq - pt.x)) / (2 * sigmaWls * sigmaWls))
  );
  const sumW = wlsWeights.reduce((a, b) => a + b, 0);
  const sumWx = wlsPoints.reduce((acc, pt, i) => acc + wlsWeights[i] * pt.x, 0);
  const sumWxx = wlsPoints.reduce((acc, pt, i) => acc + wlsWeights[i] * pt.x * pt.x, 0);
  const sumWy = wlsPoints.reduce((acc, pt, i) => acc + wlsWeights[i] * pt.y, 0);
  const sumWxy = wlsPoints.reduce((acc, pt, i) => acc + wlsWeights[i] * pt.x * pt.y, 0);
  const det = sumW * sumWxx - sumWx * sumWx;
  const theta0 = Math.abs(det) > 1e-8 ? (sumWxx * sumWy - sumWx * sumWxy) / det : sumWy / sumW;
  const theta1 = Math.abs(det) > 1e-8 ? (sumW * sumWxy - sumWx * sumWy) / det : 0;
  const predWls = theta0 + theta1 * xq;
  const predConst = sumWy / sumW;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی احتمال ناحیه (دوجمله‌ای)، متریک‌های فاصله و کمترین مربعات وزن‌دار (WLS)"
      caption="در تب اول تبدیل شمارش دوجمله‌ای k به چگالی k/(nV) را ببینید؛ در تب دوم اثر وزن ویژگی و مقیاس Mahalanobis روی فاصله را بیازمایید؛ و در تب سوم برازش خط محلی وزن‌دار را با میانگین وزن‌دار مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('binomial')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'binomial'
                ? 'bg-purple-600 border-purple-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. شمارش دوجمله‌ای و چگالی k/(nV)
          </button>
          <button
            type="button"
            onClick={() => setTab('metric')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'metric'
                ? 'bg-purple-600 border-purple-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. اقلیدسی، منهتن، وزن‌دار و ماهالانوبیس
          </button>
          <button
            type="button"
            onClick={() => setTab('wls')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'wls'
                ? 'bg-purple-600 border-purple-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. رگرسیون خطی وزن‌دار محلی (WLS)
          </button>
        </div>

        {tab === 'binomial' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>کل نمونه‌ها (<InlineMath math="n" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-purple-700">{nSamples}</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={200}
                  step={10}
                  value={nSamples}
                  onChange={(e) => {
                    const nxt = parseInt(e.target.value, 10);
                    setNSamples(nxt);
                    if (kInside > nxt) setKInside(nxt);
                  }}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد نقاط داخل ناحیه <InlineMath math="R" /> (<InlineMath math="k" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-purple-700">{kInside}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={nSamples}
                  step={1}
                  value={kInside}
                  onChange={(e) => setKInside(parseInt(e.target.value, 10))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>حجم/طول ناحیه (<InlineMath math="V" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{volV.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={2.0}
                  step={0.05}
                  value={volV}
                  onChange={(e) => setVolV(parseFloat(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2">
              <div className="flex justify-between">
                <span>تخمین احتمال ناحیه <InlineMath math="\hat P = k/n" />:</span>
                <span dir="ltr" className="font-mono font-bold text-slate-800">{pRegionHat.toFixed(3)}</span>
              </div>
              <div className="flex justify-between border-t border-purple-200 pt-2">
                <span>چگالی تخمینی <InlineMath math="\hat p(x) = \frac{k}{nV}" />:</span>
                <span dir="ltr" className="font-mono font-bold text-purple-700 text-sm">{densityHat.toFixed(3)}</span>
              </div>
              <div className="text-[11px] text-slate-700 leading-5 pt-1">
                نکته مهم: اگر <InlineMath math="V=0.2" /> و <InlineMath math="\hat P=0.4" /> باشد، چگالی <InlineMath math="\hat p(x)=2.0 > 1" /> می‌شود! چگالی می‌تواند بزرگ‌تر از ۱ باشد چون فقط انتگرال روی فضا باید ۱ شود، نه مقدار نقطه‌ای <InlineMath math="p(x)" />.
              </div>
            </div>
          </div>
        )}

        {tab === 'metric' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>اختلاف محور اول (<InlineMath math="|x_1 - z_1|" />):</span>
                  <span dir="ltr" className="font-mono font-bold">{dx}</span>
                </div>
                <input type="range" min={0} max={6} step={1} value={dx} onChange={(e) => setDx(parseInt(e.target.value, 10))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>اختلاف محور دوم (<InlineMath math="|x_2 - z_2|" />):</span>
                  <span dir="ltr" className="font-mono font-bold">{dy}</span>
                </div>
                <input type="range" min={0} max={6} step={1} value={dy} onChange={(e) => setDy(parseInt(e.target.value, 10))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>وزن ویژگی دوم (<InlineMath math="w_2" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-700">{w2}</span>
                </div>
                <input type="range" min={0} max={5} step={0.5} value={w2} onChange={(e) => setW2(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>فاصله اقلیدسی (<InlineMath math="L_2" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{dEuclid.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>فاصله منهتن (<InlineMath math="L_1" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{dManh.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>اقلیدسی وزن‌دار (<InlineMath math="w_1=1, w_2" />):</span><span dir="ltr" className="font-mono font-bold text-amber-700">{dWeighted.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>ماهالانوبیس (<InlineMath math="A=\mathrm{diag}(1/4,1)" />):</span><span dir="ltr" className="font-mono font-bold text-emerald-700">{dMahalDiag.toFixed(3)}</span></div>
            </div>
          </div>
        )}

        {tab === 'wls' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>پهنای کرنل گوسی (<InlineMath math="\sigma" />) در پرس‌وجوی <InlineMath math="x=4" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-purple-700">{sigmaWls.toFixed(2)}</span>
                </div>
                <input type="range" min={0.4} max={3.0} step={0.1} value={sigmaWls} onChange={(e) => setSigmaWls(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                <div className="font-bold text-slate-800">وزن‌های <InlineMath math="a_i(4)=\exp(-(4-x_i)^2/(2\sigma^2))" />:</div>
                {wlsPoints.map((pt, idx) => (
                  <div key={pt.x} className="flex justify-between font-mono">
                    <span>({pt.x}, {pt.y})</span>
                    <span className="text-purple-700">a_{idx + 1} = {wlsWeights[idx].toFixed(4)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>میانگین وزن‌دار محلی (Nadaraya-Watson):</span><span dir="ltr" className="font-mono font-bold text-amber-700">{predConst.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>خط محلی WLS: <InlineMath math="\hat y(x)=\theta_0+\theta_1 x" /></span><span dir="ltr" className="font-mono font-bold text-purple-800">{theta0.toFixed(2)} + {theta1.toFixed(2)}x</span></div>
              <div className="flex justify-between border-t border-purple-200 pt-2">
                <span className="font-bold">پیش‌بینی خط محلی در <InlineMath math="x=4" />:</span>
                <span dir="ltr" className="font-mono font-bold text-purple-700 text-sm">{predWls.toFixed(3)}</span>
              </div>
              <div className="text-[11px] text-slate-700 leading-5 pt-1">
                میانگین وزن‌دار بین مقادیر y (۳ تا ۶٫۵) گیر می‌افتد، اما خط محلی WLS با برآورد شیب محلی می‌تواند روند را در <InlineMath math="x=4" /> ادامه دهد.
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   16. Pearson Mean-Centering Cosine, KL Divergence & Subset Combinatorics (Topic 16)
   ============================================================================ */
export const PearsonKlCombinatoricsSim: React.FC = () => {
  const [tab, setTab] = useState<'pearson' | 'kl' | 'combo'>('pearson');

  // Tab 1: Pearson correlation presets or custom slope/noise
  const [pearsonPreset, setPearsonPreset] = useState<'x1' | 'x2' | 'x3' | 'nonlinear'>('x1');

  // Tab 2: Binary KL divergence between P=[p0, 1-p0] and Q=[q0, 1-q0]
  const [p0, setP0] = useState<number>(0.8);
  const [q0, setQ0] = useState<number>(0.2);

  // Tab 3: Combinatorics d and k for 2^d, C(d,k), SFS evaluations
  const [dimD, setDimD] = useState<number>(8);
  const [selK, setSelK] = useState<number>(3);

  const pearsonData = useMemo(() => {
    if (pearsonPreset === 'x1') return { x: [1, 2, 3, 4], y: [0, 0, 1, 1], desc: 'X₁ هم‌جهت با Y (رابطه خطی مثبت قوی)' };
    if (pearsonPreset === 'x2') return { x: [1, 2, 2, 1], y: [0, 0, 1, 1], desc: 'X₂ متقارن نسبت به نیمه اول و دوم ← همبستگی صفر' };
    if (pearsonPreset === 'x3') return { x: [4, 3, 2, 1], y: [0, 0, 1, 1], desc: 'X₃ = 5 - X₁ (رابطه خطی منفی دقیق و تکراری با X₁)' };
    return { x: [-2, -1, 1, 2], y: [4, 1, 1, 4], desc: 'Y = X²: وابستگی قطعی غیرخطی ولی کسینوس مرکززدایی‌شده دقیقاً صفر!' };
  }, [pearsonPreset]);

  const meanX = pearsonData.x.reduce((a, b) => a + b, 0) / pearsonData.x.length;
  const meanY = pearsonData.y.reduce((a, b) => a + b, 0) / pearsonData.y.length;
  const dxVec = pearsonData.x.map((v) => v - meanX);
  const dyVec = pearsonData.y.map((v) => v - meanY);
  const dotXY = dxVec.reduce((s, v, i) => s + v * dyVec[i], 0);
  const normX = Math.sqrt(dxVec.reduce((s, v) => s + v * v, 0));
  const normY = Math.sqrt(dyVec.reduce((s, v) => s + v * v, 0));
  const rVal = normX * normY > 0 ? dotXY / (normX * normY) : 0;

  const klPQ =
    p0 * Math.log2(p0 / q0) + (1 - p0) * Math.log2((1 - p0) / (1 - q0));
  const klQP =
    q0 * Math.log2(q0 / p0) + (1 - q0) * Math.log2((1 - q0) / (1 - p0));
  const symKL = klPQ + klQP;

  const comb = (n: number, k: number) => {
    if (k < 0 || k > n) return 0;
    let res = 1;
    for (let i = 1; i <= Math.min(k, n - k); i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  };
  const totalSubsets = Math.pow(2, dimD);
  const fixedKCount = comb(dimD, Math.min(selK, dimD));
  const sfsEvals = Math.round((Math.min(selK, dimD) * (2 * dimD - Math.min(selK, dimD) + 1)) / 2);

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی کسینوس بردار مرکززدایی‌شده (پیرسون)، واگرایی KL دوطرفه و ترکیبیات 2ᵈ"
      caption="در تب اول ببینید چرا همبستگی پیرسون دقیقاً کسینوس زاویه بردارهای مرکززدایی‌شده است (و در Y=X² صفر می‌شود)؛ در تب دوم نامتقارن بودن D_KL را بیازمایید؛ و در تب سوم رشد نمایی 2ᵈ را با تعداد ارزیابی‌های SFS مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('pearson')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'pearson' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. کسینوس مرکززدایی‌شده (Pearson)
          </button>
          <button
            type="button"
            onClick={() => setTab('kl')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'kl' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. واگرایی KL و معیار دوطرفه d(k)
          </button>
          <button
            type="button"
            onClick={() => setTab('combo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'combo' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. ترکیبیات زیرمجموعه‌های 2ᵈ و SFS
          </button>
        </div>

        {tab === 'pearson' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'x1', label: 'X₁=[1,2,3,4], Y=[0,0,1,1]' },
                  { id: 'x2', label: 'X₂=[1,2,2,1], Y=[0,0,1,1]' },
                  { id: 'x3', label: 'X₃=[4,3,2,1], Y=[0,0,1,1]' },
                  { id: 'nonlinear', label: 'غیرخطی Y=X²' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPearsonPreset(opt.id as 'x1' | 'x2' | 'x3' | 'nonlinear')}
                    className={`px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                      pearsonPreset === opt.id ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                <div className="font-bold text-slate-800">{pearsonData.desc}</div>
                <div>بردار مرکززدایی‌شده X: <span dir="ltr" className="font-mono font-bold">[{dxVec.map((v) => v.toFixed(1)).join(', ')}]</span></div>
                <div>بردار مرکززدایی‌شده Y: <span dir="ltr" className="font-mono font-bold">[{dyVec.map((v) => v.toFixed(1)).join(', ')}]</span></div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>ضرب داخلی انحراف‌ها <InlineMath math="\sum \tilde x_i \tilde y_i" />:</span><span dir="ltr" className="font-mono font-bold">{dotXY.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>مخرج <InlineMath math="\|\tilde x\|\|\tilde y\|" />:</span><span dir="ltr" className="font-mono">{(normX * normY).toFixed(3)}</span></div>
              <div className="flex justify-between border-t border-pink-200 pt-2">
                <span className="font-bold">ضریب پیرسون (<InlineMath math="r" />) و <InlineMath math="|r|" />:</span>
                <span dir="ltr" className="font-mono font-bold text-pink-700 text-sm">{rVal.toFixed(4)} (|{Math.abs(rVal).toFixed(4)}|)</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'kl' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>احتمال مقدار صفر در کلاس + (<InlineMath math="P(0)" />):</span><span dir="ltr" className="font-mono font-bold text-pink-700">{p0.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={p0} onChange={(e) => setP0(parseFloat(e.target.value))} className="w-full accent-pink-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>احتمال مقدار صفر در کلاس − (<InlineMath math="Q(0)" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{q0.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={q0} onChange={(e) => setQ0(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <button type="button" onClick={() => { setP0(0.8); setQ0(0.2); }} className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-[11px] cursor-pointer">بازنشانی به مثال جزوه (0.8 در برابر 0.2)</button>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span><InlineMath math="D_{KL}(P\|Q)" /> (بر حسب bit):</span><span dir="ltr" className="font-mono font-bold">{klPQ.toFixed(4)}</span></div>
              <div className="flex justify-between"><span><InlineMath math="D_{KL}(Q\|P)" /> (بر حسب bit):</span><span dir="ltr" className="font-mono font-bold">{klQP.toFixed(4)}</span></div>
              <div className="flex justify-between border-t border-pink-200 pt-2">
                <span className="font-bold">معیار دوطرفه اسلاید ۱۳ <InlineMath math="d(k)" />:</span>
                <span dir="ltr" className="font-mono font-bold text-pink-700 text-sm">{symKL.toFixed(4)} bits</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'combo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد ویژگی‌های اولیه (<InlineMath math="d" />):</span><span dir="ltr" className="font-mono font-bold text-pink-700">{dimD}</span></div>
                <input type="range" min={2} max={20} step={1} value={dimD} onChange={(e) => { const v = parseInt(e.target.value, 10); setDimD(v); if (selK > v) setSelK(v); }} className="w-full accent-pink-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد ویژگی انتخابی (<InlineMath math="k" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{Math.min(selK, dimD)}</span></div>
                <input type="range" min={1} max={dimD} step={1} value={Math.min(selK, dimD)} onChange={(e) => setSelK(parseInt(e.target.value, 10))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>کل زیرمجموعه‌ها (<InlineMath math="2^d" />):</span><span dir="ltr" className="font-mono font-bold text-rose-700">{totalSubsets.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>زیرمجموعه‌های دقیقاً <InlineMath math="k" /> عضوی (<InlineMath math="\binom{d}{k}" />):</span><span dir="ltr" className="font-mono font-bold text-slate-900">{fixedKCount.toLocaleString()}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="font-bold">تعداد ارزیابی‌های SFS (<InlineMath math="\frac{k(2d-k+1)}{2}" />):</span>
                <span dir="ltr" className="font-mono font-bold text-pink-700 text-sm">{sfsEvals}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};







