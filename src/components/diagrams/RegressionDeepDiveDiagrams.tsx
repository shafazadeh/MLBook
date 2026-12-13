import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Regression Formulation, Vertical Residuals & SSE/MSE Contour Explorer
   ============================================================================ */
export const RegressionFormulationLab: React.FC = () => {
  const [tab, setTab] = useState<'residuals' | 'contour'>('residuals');
  const [w0, setW0] = useState<number>(1.0);
  const [w1, setW1] = useState<number>(1.4);
  const [outlierY, setOutlierY] = useState<number>(5.0);
  const [showPerp, setShowPerp] = useState<boolean>(false);

  // Clean 4-point dataset + adjustable 4th point (x=4)
  const pts = [
    { x: 1, y: 2.2 },
    { x: 2, y: 3.6 },
    { x: 3, y: 5.0 },
    { x: 4, y: outlierY },
  ];

  const residuals = pts.map((p) => {
    const yHat = w0 + w1 * p.x;
    const e = p.y - yHat;
    return { ...p, yHat, e };
  });

  const sse = residuals.reduce((s, r) => s + r.e * r.e, 0);
  const mse = sse / pts.length;
  const halfMse = sse / (2 * pts.length);
  const sae = residuals.reduce((s, r) => s + Math.abs(r.e), 0);

  // Best OLS on current pts for reference
  const meanX = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const meanY = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  const num = pts.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0);
  const den = pts.reduce((s, p) => s + Math.pow(p.x - meanX, 2), 0);
  const optW1 = num / den;
  const optW0 = meanY - optW1 * meanX;

  const W = 470;
  const H = 225;
  const pad = { l: 42, r: 20, t: 18, b: 32 };
  const xMin = 0;
  const xMax = 5;
  const yMin = 0;
  const yMax = 12;
  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);

  // Contour space: w0 in [-2, 4], w1 in [0, 3]
  const cW0Min = -2;
  const cW0Max = 4;
  const cW1Min = 0;
  const cW1Max = 3;
  const toCW0 = (v: number) => pad.l + ((v - cW0Min) / (cW0Max - cW0Min)) * (W - pad.l - pad.r);
  const toCW1 = (v: number) => H - pad.b - ((v - cW1Min) / (cW1Max - cW1Min)) * (H - pad.t - pad.b);

  return (
    <FigureFrame
      title="آزمایشگاه صورت‌بندی رگرسیون خطی: باقی‌مانده عمودی، توابع هزینه و فضای پارامترها"
      caption="در تب اول خط مدل f(x;w) = w₀ + w₁x را جابجا کنید، فاصله عمودی (باقی‌مانده) را با فاصله عمود هندسی مقایسه کنید و اثر یک داده پرت روی SSE را ببینید. در تب دوم موقعیت همین خط را روی کاسه تابع هزینه J(w₀, w₁) رصد کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('residuals')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'residuals'
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
            }`}
          >
            ۱. خط فرضیه و نگاه هندسی به خطای مربعی
          </button>
          <button
            type="button"
            onClick={() => setTab('contour')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'contour'
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
            }`}
          >
            ۲. تابع هزینه به عنوان تابعی از پارامترها (w₀, w₁)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            {tab === 'residuals' ? (
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                {[1, 2, 3, 4].map((x) => (
                  <text key={x} x={toX(x)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {x}
                  </text>
                ))}
                {[0, 3, 6, 9, 12].map((y) => (
                  <text key={y} x={pad.l - 8} y={toY(y) + 3} textAnchor="end" fontSize="10" fill="#64748b">
                    {y}
                  </text>
                ))}

                {/* Line f(x; w) */}
                <line
                  x1={toX(0)}
                  y1={toY(w0)}
                  x2={toX(5)}
                  y2={toY(w0 + w1 * 5)}
                  stroke="#2563eb"
                  strokeWidth={2.6}
                />

                {/* Vertical residuals & optional perpendicular comparison */}
                {residuals.map((r, idx) => {
                  const cx = toX(r.x);
                  const cy = toY(r.y);
                  const cyHat = toY(r.yHat);
                  // Perpendicular foot in data coordinates: x_p = (x + w1*(y - w0)) / (1 + w1^2)
                  const xp = (r.x + w1 * (r.y - w0)) / (1 + w1 * w1);
                  const yp = w0 + w1 * xp;
                  return (
                    <g key={idx}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={cx}
                        y2={cyHat}
                        stroke={r.e >= 0 ? '#e11d48' : '#d97706'}
                        strokeWidth={2}
                        strokeDasharray="4 2"
                      />
                      {showPerp && (
                        <line
                          x1={cx}
                          y1={cy}
                          x2={toX(xp)}
                          y2={toY(yp)}
                          stroke="#94a3b8"
                          strokeWidth={1.4}
                          strokeDasharray="2 2"
                        />
                      )}
                      <circle cx={cx} cy={cy} r={idx === 3 ? 5.5 : 4.5} fill={idx === 3 ? '#be123c' : '#0f172a'} />
                      <circle cx={cx} cy={cyHat} r={3} fill="#2563eb" />
                    </g>
                  );
                })}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
                  خط آبی: f(x;w) = {w0.toFixed(1)} + {w1.toFixed(1)}x | خط‌چین: باقی‌مانده عمودی e⁽ⁱ⁾
                </text>
              </svg>
            ) : (
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                {[-2, -1, 0, 1, 2, 3, 4].map((v) => (
                  <text key={v} x={toCW0(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                {[0, 1, 2, 3].map((v) => (
                  <text key={v} x={pad.l - 8} y={toCW1(v) + 3} textAnchor="end" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}

                {/* Elliptical contours centered at (optW0, optW1) */}
                {[0.4, 0.8, 1.3, 1.9, 2.6].map((scale, idx) => (
                  <ellipse
                    key={idx}
                    cx={toCW0(optW0)}
                    cy={toCW1(optW1)}
                    rx={scale * 55}
                    ry={scale * 24}
                    transform={`rotate(-18 ${toCW0(optW0)} ${toCW1(optW1)})`}
                    fill="none"
                    stroke={idx === 0 ? '#10b981' : '#94a3b8'}
                    strokeWidth={idx === 0 ? 1.8 : 1.2}
                    strokeDasharray="4 3"
                  />
                ))}

                <circle cx={toCW0(optW0)} cy={toCW1(optW1)} r={5} fill="#059669" />
                <text x={toCW0(optW0)} y={toCW1(optW1) - 9} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
                  کمینه سراسری ŵ
                </text>

                <circle cx={toCW0(w0)} cy={toCW1(w1)} r={6} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
                <text x={toCW0(w0)} y={toCW1(w1) + 15} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#be123c">
                  انتخاب فعلی (w₀, w₁)
                </text>
                <text x={W - pad.r} y={H - pad.b - 6} textAnchor="end" fontSize="10" fill="#475569">
                  محور افقی: w₀ | محور عمودی: w₁
                </text>
              </svg>
            )}
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setW0(Number(optW0.toFixed(2)));
                  setW1(Number(optW1.toFixed(2)));
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
              >
                پرش به خط بهینه ŵ
              </button>
              {tab === 'residuals' && (
                <button
                  type="button"
                  onClick={() => setShowPerp((p) => !p)}
                  className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                    showPerp ? 'bg-slate-800 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {showPerp ? 'مخفی کردن عمود هندسی' : 'نمایش تفاوت با عمود هندسی'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between font-medium">
                  <span>عرض از مبدأ (<InlineMath math="w_0" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{w0.toFixed(1)}</span>
                </div>
                <input type="range" min={-1.5} max={3.5} step={0.1} value={w0} onChange={(e) => setW0(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between font-medium">
                  <span>شیب خط (<InlineMath math="w_1" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{w1.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={2.8} step={0.1} value={w1} onChange={(e) => setW1(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium">
                <span>تست داده پرت در <InlineMath math="x=4" /> (تغییر <InlineMath math="y^{(4)}" />):</span>
                <span dir="ltr" className="font-mono font-bold text-rose-700">{outlierY.toFixed(1)}</span>
              </div>
              <input type="range" min={3.0} max={11.5} step={0.5} value={outlierY} onChange={(e) => setOutlierY(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 tabular-nums">
              <div>
                <div className="text-slate-500">SSE (<InlineMath math="\sum e_i^2" />):</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-rose-700">{sse.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-slate-500">MSE (<InlineMath math="\frac{1}{n}\text{SSE}" />):</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-slate-900">{mse.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-slate-500">قرارداد <InlineMath math="\frac{1}{2n}\text{SSE}" />:</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-slate-900">{halfMse.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-slate-500">SAE (<InlineMath math="\sum |e_i|" />):</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-emerald-700">{sae.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Gradient Descent Contours & Non-Convex Local Minima Explorer
   ============================================================================ */
export const ContourAndNonConvexExplorer: React.FC = () => {
  const [tab, setTab] = useState<'contour-gd' | 'nonconvex'>('contour-gd');

  // Tab 1: Batch GD vs SGD trace on 2D ellipse J(w0, w1)
  const [eta, setEta] = useState<number>(0.18);
  const [steps, setSteps] = useState<number>(12);
  const [mode, setMode] = useState<'batch' | 'sgd'>('batch');

  // Tab 2: Non-convex starting point w^(0)
  const [wStart, setWStart] = useState<number>(-2.4);

  // Contour target minimum at (w0*=1.2, w1*=1.8)
  const wStar0 = 1.2;
  const wStar1 = 1.8;

  const gdPath = useMemo(() => {
    let cw0 = -1.6;
    let cw1 = 0.4;
    const pts: { w0: number; w1: number }[] = [{ w0: cw0, w1: cw1 }];
    for (let k = 0; k < steps; k++) {
      const g0 = 1.2 * (cw0 - wStar0);
      const g1 = 2.6 * (cw1 - wStar1);
      if (mode === 'batch') {
        cw0 -= eta * g0;
        cw1 -= eta * g1;
      } else {
        const jx = k % 2 === 0 ? 0.55 : -0.45;
        const jy = k % 3 === 0 ? -0.45 : 0.35;
        cw0 -= eta * (g0 + jx);
        cw1 -= eta * (g1 + jy);
      }
      pts.push({ w0: Math.max(-2.5, Math.min(4.5, cw0)), w1: Math.max(0, Math.min(3.5, cw1)) });
    }
    return pts;
  }, [eta, steps, mode]);

  const W = 450;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toCX = (v: number) => pad.l + ((v - -2.2) / (4.2 - -2.2)) * (W - pad.l - pad.r);
  const toCY = (v: number) => H - pad.b - ((v - 0) / 3.4) * (H - pad.t - pad.b);

  // Tab 2 non-convex landscape f(w) = 0.16 w^4 - 0.9 w^2 + 0.18 w + 3.2
  // Minima around w ≈ -1.72 (Local, higher) and w ≈ +1.62 (Global, lower)
  const nonConvexF = (w: number) => 0.16 * Math.pow(w, 4) - 0.9 * w * w + 0.18 * w + 3.2;
  const nonConvexGrad = (w: number) => 0.64 * Math.pow(w, 3) - 1.8 * w + 0.18;

  const ncTrace = useMemo(() => {
    let w = wStart;
    const arr: number[] = [w];
    for (let i = 0; i < 18; i++) {
      w = w - 0.15 * nonConvexGrad(w);
      arr.push(w);
    }
    return arr;
  }, [wStart]);

  const finalNC = ncTrace[ncTrace.length - 1];
  const hitGlobal = finalNC > 0;

  const toNX = (v: number) => pad.l + ((v - -2.8) / 5.6) * (W - pad.l - pad.r);
  const toNY = (v: number) => H - pad.b - ((v - 1.2) / 4.2) * (H - pad.t - pad.b);
  const ncCurve = Array.from({ length: 85 }, (_, i) => {
    const x = -2.8 + (i / 84) * 5.6;
    return `${i === 0 ? 'M' : 'L'}${toNX(x).toFixed(1)},${toNY(nonConvexF(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز همگرایی روی خطوط تراز (Contour Plot) و دام کمینه محلی در سطوح غیرمحدب"
      caption="در تب ۱ حرکت نقطه‌های قرمز به سمت ستاره مرکزی (کمینه سراسری) را در Batch GD و SGD مقایسه کنید. در تب ۲ ببینید در یک سطح غیرمحدب چطور انتخاب نقطه شروع w⁽⁰⁾ تعیین می‌کند در چاه محلی گیر بیفتید یا به کمینه سراسری برسید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('contour-gd')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'contour-gd'
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
            }`}
          >
            ۱. خطوط تراز بیضوی و مسیر Batch GD در برابر SGD
          </button>
          <button
            type="button"
            onClick={() => setTab('nonconvex')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'nonconvex'
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
            }`}
          >
            ۲. تابع هزینه غیرمحدب و گیر افتادن در مینیمم محلی
          </button>
        </div>

        {tab === 'contour-gd' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />

                {[0.35, 0.7, 1.15, 1.65, 2.2].map((s, idx) => (
                  <ellipse
                    key={idx}
                    cx={toCX(wStar0)}
                    cy={toCY(wStar1)}
                    rx={s * 68}
                    ry={s * 28}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth={1.2}
                  />
                ))}

                {/* Path line & red footprints */}
                <path
                  d={gdPath.map((p, i) => `${i === 0 ? 'M' : 'L'}${toCX(p.w0).toFixed(1)},${toCY(p.w1).toFixed(1)}`).join(' ')}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth={1.8}
                />
                {gdPath.map((p, i) => (
                  <circle key={i} cx={toCX(p.w0)} cy={toCY(p.w1)} r={i === 0 ? 4.5 : 3.2} fill={i === 0 ? '#0f172a' : '#dc2626'} />
                ))}

                {/* Star at global minimum */}
                <circle cx={toCX(wStar0)} cy={toCY(wStar1)} r={5.5} fill="#059669" stroke="#fff" strokeWidth={1.5} />
                <text x={toCX(wStar0)} y={toCY(wStar1) - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
                  ★ کمینه سراسری
                </text>
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#334155">
                  محور افقی: w₀ | محور عمودی: w₁ (ردپاهای قرمز: مسیر حرکت)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode('batch')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    mode === 'batch' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  Batch GD (هموار)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('sgd')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    mode === 'sgd' ? 'bg-amber-600 border-amber-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  SGD / LMS (پرنوسان)
                </button>
              </div>

              <div>
                <div className="flex justify-between font-medium">
                  <span>نرخ یادگیری (<InlineMath math="\eta" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{eta.toFixed(2)}</span>
                </div>
                <input type="range" min={0.04} max={0.68} step={0.02} value={eta} onChange={(e) => setEta(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between font-medium">
                  <span>تعداد گام‌های اجرا:</span>
                  <span className="font-mono font-bold">{steps}</span>
                </div>
                <input type="range" min={1} max={25} step={1} value={steps} onChange={(e) => setSteps(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700 leading-6">
                {eta > 0.55
                  ? 'هشدار: نرخ یادگیری η خیلی بزرگ است و الگوریتم پرش‌های شدید (نوسان/واگرایی) دارد!'
                  : mode === 'batch'
                  ? 'در Batch GD هر گام عمود بر خطوط تراز به سمت ستاره مرکزی می‌رود.'
                  : 'در SGD به دلیل به‌روزرسانی بر اساس یک نمونه در هر گام، مسیر زیگزاگی ولی بسیار سریع در جریان‌های داده است.'}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <path d={ncCurve} fill="none" stroke="#334155" strokeWidth={2.4} />
                {ncTrace.map((w, i) => (
                  <circle
                    key={i}
                    cx={toNX(w)}
                    cy={toNY(nonConvexF(w))}
                    r={i === 0 ? 5 : i === ncTrace.length - 1 ? 5.5 : 2.8}
                    fill={i === 0 ? '#0284c7' : i === ncTrace.length - 1 ? (hitGlobal ? '#059669' : '#e11d48') : '#64748b'}
                  />
                ))}
                <text x={toNX(-1.72)} y={toNY(nonConvexF(-1.72)) + 16} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#be123c">
                  کمینه محلی (کم‌عمق)
                </text>
                <text x={toNX(1.62)} y={toNY(nonConvexF(1.62)) + 16} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
                  کمینه سراسری (عمیق‌ترین)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setWStart(-2.4)}
                  className="flex-1 py-1.5 px-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-900 font-bold cursor-pointer"
                >
                  شروع چپ (-2.4)
                </button>
                <button
                  type="button"
                  onClick={() => setWStart(0.5)}
                  className="flex-1 py-1.5 px-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 font-bold cursor-pointer"
                >
                  شروع راست (+0.5)
                </button>
              </div>
              <div>
                <div className="flex justify-between font-medium">
                  <span>نقطه شروع (<InlineMath math="w^{(0)}" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{wStart.toFixed(1)}</span>
                </div>
                <input type="range" min={-2.6} max={2.6} step={0.1} value={wStart} onChange={(e) => setWStart(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className={`rounded-lg border p-3 leading-6 ${hitGlobal ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}>
                {hitGlobal
                  ? `از نقطه شروع ${wStart.toFixed(1)} الگوریتم به سمت دره عمیق‌تر حرکت کرد و به کمینه سراسری (w ≈ ${finalNC.toFixed(2)}) رسید.`
                  : `از نقطه شروع ${wStart.toFixed(1)} الگوریتم نتوانست از تپه میانی رد شود و در کمینه محلی (w ≈ ${finalNC.toFixed(2)}) متوقف شد! (در SSE محدب این اتفاق هرگز نمی‌افتد).`}
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Learning Curve (MSE vs n) & Error Decomposition (Structural + Approx)
   ============================================================================ */
export const ErrorDecompositionLearningCurveSim: React.FC = () => {
  const [nTrain, setNTrain] = useState<number>(20);
  const [complexity, setComplexity] = useState<'linear' | 'poly'>('linear');

  // True non-linear target y = 1.5 + 0.5x + 0.25 x^2 (curved)
  // Structural error for linear class on [0, 4] is fixed positive plateau; for quadratic class it is ~0 (noise floor)
  const structuralErr = complexity === 'linear' ? 0.42 : 0.05;
  const approxErr = useMemo(() => {
    const scale = complexity === 'linear' ? 1.8 : 6.2;
    return scale / Math.max(4, nTrain);
  }, [nTrain, complexity]);

  const totalErr = structuralErr + approxErr;
  const trainErr = Math.max(0.03, structuralErr * (1 - 1.4 / Math.max(4, nTrain)) + (complexity === 'poly' ? 0.02 : 0.04));

  const W = 450;
  const H = 195;
  const pad = { l: 42, r: 18, t: 18, b: 30 };

  // Learning curve n in [5 .. 100]
  const toX = (n: number) => pad.l + ((n - 5) / 95) * (W - pad.l - pad.r);
  const toY = (e: number) => H - pad.b - Math.min(1, e / 1.4) * (H - pad.t - pad.b);

  const testCurve = Array.from({ length: 48 }, (_, i) => {
    const n = 5 + i * 2;
    const scale = complexity === 'linear' ? 1.8 : 6.2;
    const val = structuralErr + scale / n;
    return `${i === 0 ? 'M' : 'L'}${toX(n).toFixed(1)},${toY(val).toFixed(1)}`;
  }).join(' ');

  const trainCurve = Array.from({ length: 48 }, (_, i) => {
    const n = 5 + i * 2;
    const val = Math.max(0.03, structuralErr * (1 - 1.4 / n) + (complexity === 'poly' ? 0.02 : 0.04));
    return `${i === 0 ? 'M' : 'L'}${toX(n).toFixed(1)},${toY(val).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز منحنی یادگیری (MSE بر حسب n) و تجزیه خطا به ساختاری + تقریب"
      caption="تعداد داده‌های آموزشی n را زیاد کنید و ببینید خطای تقریب (ناشی از کمبود داده) کاهش می‌یابد تا روی سطح ثابت (Plateau) یعنی خطای ساختاری متوقف شود. سپس مدل چندجمله‌ای را امتحان کنید تا کاهش خطای ساختاری و افزایش خطای تقریب در n کم را ببینید."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
            <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            {[10, 20, 50, 80, 100].map((n) => (
              <text key={n} x={toX(n)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                {n}
              </text>
            ))}

            {/* Structural plateau */}
            <line x1={pad.l} y1={toY(structuralErr)} x2={W - pad.r} y2={toY(structuralErr)} stroke="#d97706" strokeDasharray="5 3" strokeWidth={1.8} />

            <path d={testCurve} fill="none" stroke="#e11d48" strokeWidth={2.5} />
            <path d={trainCurve} fill="none" stroke="#0284c7" strokeWidth={2.2} strokeDasharray="3 2" />

            <circle cx={toX(nTrain)} cy={toY(totalErr)} r={5} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
            <circle cx={toX(nTrain)} cy={toY(trainErr)} r={4.5} fill="#0284c7" stroke="#fff" strokeWidth={1.5} />

            <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#be123c">
              قرمز: خطای آزمون / تعمیم (E_test)
            </text>
            <text x={pad.l + 8} y={pad.t + 26} fontSize="10" fontWeight="bold" fill="#0369a1">
              آبی خط‌چین: خطای آموزش (E_train)
            </text>
            <text x={W - pad.r - 4} y={toY(structuralErr) - 5} textAnchor="end" fontSize="10" fontWeight="bold" fill="#b45309">
              خطای ساختاری (Plateau = {structuralErr.toFixed(2)})
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setComplexity('linear')}
              className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                complexity === 'linear' ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              فضای خطی (ساده‌تر)
            </button>
            <button
              type="button"
              onClick={() => setComplexity('poly')}
              className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                complexity === 'poly' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              چندجمله‌ای درجه ۵ (پیچیده‌تر)
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>حجم داده‌های آموزشی (<InlineMath math="n" />):</span>
              <span className="font-mono font-bold text-rose-700">{nTrain}</span>
            </div>
            <input type="range" min={5} max={100} step={1} value={nTrain} onChange={(e) => setNTrain(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-1.5 tabular-nums">
            <div className="flex justify-between">
              <span>خطای ساختاری (<InlineMath math="\text{Loss}(h^*, f)" />):</span>
              <span dir="ltr" className="font-mono font-bold text-amber-700">{structuralErr.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>خطای تقریب (<InlineMath math="\text{Loss}(h_n, h^*)" />):</span>
              <span dir="ltr" className="font-mono font-bold text-indigo-700">{approxErr.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
              <span>خطای کل تعمیم (<InlineMath math="E_{x,y}" />):</span>
              <span dir="ltr" className="font-mono text-rose-700">{totalErr.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
