import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Linear Classifier Score, Decision Boundary, Signed Distance & Circle Map (Lesson 34)
   ============================================================================ */
export const LinearClassifierGeometryLab: React.FC = () => {
  const [mode, setMode] = useState<'linear' | 'circle'>('linear');
  const [px, setPx] = useState<number>(3);
  const [py, setPy] = useState<number>(2);
  const [scaleC, setScaleC] = useState<number>(1);
  const [radius, setRadius] = useState<number>(1.0);

  // Linear slide model: f(x) = scaleC * (2x1 + x2 - 5)
  const w1 = 2 * scaleC;
  const w2 = 1 * scaleC;
  const w0 = -5 * scaleC;
  const scoreLin = w1 * px + w2 * py + w0;
  const normW = Math.sqrt(w1 * w1 + w2 * w2);
  const signedDist = scoreLin / normW;
  const footX = px - signedDist * (w1 / normW);
  const footY = py - signedDist * (w2 / normW);

  // Non-linear circle map: f(x) = x1^2 + x2^2 - R^2
  const scoreCircle = px * px + py * py - radius * radius;

  const W = 460;
  const H = 225;
  const pad = { l: 40, r: 22, t: 18, b: 32 };
  const minC = mode === 'linear' ? -0.5 : -2.5;
  const maxC = mode === 'linear' ? 5.0 : 2.5;
  const mapX = (x: number) => pad.l + ((x - minC) / (maxC - minC)) * (W - pad.l - pad.r);
  const mapY = (y: number) => H - pad.b - ((y - minC) / (maxC - minC)) * (H - pad.t - pad.b);

  const circleRx = ((radius) / (maxC - minC)) * (W - pad.l - pad.r);
  const circleRy = ((radius) / (maxC - minC)) * (H - pad.t - pad.b);

  return (
    <FigureFrame
      title="آزمایشگاه هندسه مرز تصمیم خطی، فاصله علامت‌دار و نگاشت غیرخطی دایره‌ای"
      caption="در تب ۱ نقطه (x₁, x₂) را جابجا کنید و اثر ضرب کردن وزن‌ها در c را بر امتیاز خام در برابر ثابت ماندن فاصله هندسی r ببینید؛ در تب ۲ ببینید با افزودن ویژگی‌های x₁² و x₂² چگونه یک دایره مرز تصمیم می‌شود."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('linear');
              setPx(3);
              setPy(2);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              mode === 'linear'
                ? 'bg-fuchsia-600 border-fuchsia-600 text-white'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. خط تصمیم (2x₁ + x₂ − 5 = 0) و فاصله r
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('circle');
              setPx(0.5);
              setPy(0.5);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              mode === 'circle'
                ? 'bg-fuchsia-600 border-fuchsia-600 text-white'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. مرز غیرخطی دایره‌ای (x₁² + x₂² = R²)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
              <defs>
                <clipPath id="lc-geom-clip">
                  <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} />
                </clipPath>
              </defs>

              {(mode === 'linear' ? [0, 1, 2, 3, 4] : [-2, -1, 0, 1, 2]).map((g) => (
                <g key={g}>
                  <line x1={mapX(g)} y1={pad.t} x2={mapX(g)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                  <line x1={pad.l} y1={mapY(g)} x2={W - pad.r} y2={mapY(g)} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={mapX(g)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {g}
                  </text>
                  <text x={pad.l - 8} y={mapY(g) + 3} textAnchor="end" fontSize="10" fill="#64748b">
                    {g}
                  </text>
                </g>
              ))}

              <g clipPath="url(#lc-geom-clip)">
                {mode === 'linear' ? (
                  <>
                    {/* Spam region x2 > 5 - 2x1 */}
                    <polygon
                      points={`${mapX(0)},${mapY(5)} ${mapX(5)},${mapY(5)} ${mapX(5)},${mapY(-0.5)} ${mapX(2.75)},${mapY(-0.5)}`}
                      fill="#dbeafe"
                      fillOpacity={0.35}
                    />
                    <line
                      x1={mapX(0)}
                      y1={mapY(5)}
                      x2={mapX(2.75)}
                      y2={mapY(-0.5)}
                      stroke="#1e293b"
                      strokeWidth={2.6}
                    />
                    {/* Orthogonal normal w arrow starting from (1.5, 2) on line */}
                    <line
                      x1={mapX(1.5)}
                      y1={mapY(2)}
                      x2={mapX(2.3)}
                      y2={mapY(2.4)}
                      stroke="#2563eb"
                      strokeWidth={2.4}
                    />
                    <circle cx={mapX(2.3)} cy={mapY(2.4)} r={3.5} fill="#2563eb" />
                    {/* Distance segment */}
                    <line
                      x1={mapX(footX)}
                      y1={mapY(footY)}
                      x2={mapX(px)}
                      y2={mapY(py)}
                      stroke="#c026d3"
                      strokeWidth={2}
                      strokeDasharray="4 3"
                    />
                    {/* Sample spam/normal dots from slide */}
                    {[
                      { x: 1, y: 0, pos: false },
                      { x: 0, y: 1, pos: false },
                      { x: 3, y: 2, pos: true },
                      { x: 4, y: 3, pos: true },
                    ].map((d, idx) => (
                      <circle
                        key={idx}
                        cx={mapX(d.x)}
                        cy={mapY(d.y)}
                        r={4}
                        fill={d.pos ? '#2563eb' : '#e11d48'}
                        fillOpacity={0.45}
                      />
                    ))}
                    <circle
                      cx={mapX(px)}
                      cy={mapY(py)}
                      r={6.5}
                      fill={scoreLin >= 0 ? '#1d4ed8' : '#e11d48'}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  </>
                ) : (
                  <>
                    <rect
                      x={pad.l}
                      y={pad.t}
                      width={W - pad.l - pad.r}
                      height={H - pad.t - pad.b}
                      fill="#dbeafe"
                      fillOpacity={0.28}
                    />
                    <ellipse
                      cx={mapX(0)}
                      cy={mapY(0)}
                      rx={circleRx}
                      ry={circleRy}
                      fill="#ffe4e6"
                      fillOpacity={0.65}
                      stroke="#1e293b"
                      strokeWidth={2.6}
                    />
                    <circle
                      cx={mapX(px)}
                      cy={mapY(py)}
                      r={6.5}
                      fill={scoreCircle >= 0 ? '#1d4ed8' : '#e11d48'}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  </>
                )}
              </g>

              <text x={W - pad.r - 8} y={pad.t + 14} textAnchor="end" fontSize="10.5" fontWeight="bold" fill="#1e293b">
                {mode === 'linear' ? 'آبی: Spam (f ≥ 0) | قرمز: Normal (f < 0)' : 'بیرون دایره: +1 | داخل دایره: -1'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>ویژگی <InlineMath math="x_1" />:</span>
                <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{px.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={mode === 'linear' ? 0 : -2}
                max={mode === 'linear' ? 4.5 : 2}
                step={0.5}
                value={px}
                onChange={(e) => setPx(parseFloat(e.target.value))}
                className="w-full accent-fuchsia-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>ویژگی <InlineMath math="x_2" />:</span>
                <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{py.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={mode === 'linear' ? 0 : -2}
                max={mode === 'linear' ? 4.5 : 2}
                step={0.5}
                value={py}
                onChange={(e) => setPy(parseFloat(e.target.value))}
                className="w-full accent-fuchsia-600 cursor-pointer"
              />
            </div>

            {mode === 'linear' ? (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between font-medium">
                    <span>ضریب مقیاس مثبت وزن‌ها (<InlineMath math="c" />):</span>
                    <span dir="ltr" className="font-mono font-bold text-indigo-700">×{scaleC}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={scaleC}
                    onChange={(e) => setScaleC(parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 tabular-nums">
                  <div className="flex justify-between">
                    <span>امتیاز خطی <InlineMath math="f(x)" />:</span>
                    <span dir="ltr" className="font-mono font-bold text-indigo-700">{scoreLin.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>فاصله علامت‌دار <InlineMath math="r = f(x)/\|w\|" />:</span>
                    <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{signedDist.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-1">
                    <span>پیش‌بینی کلاس:</span>
                    <span className={`font-bold ${scoreLin >= 0 ? 'text-blue-700' : 'text-rose-700'}`}>
                      {scoreLin >= 0 ? 'Spam (+1)' : 'Normal (-1)'}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between font-medium">
                    <span>شعاع دایره مرز (<InlineMath math="R" />):</span>
                    <span dir="ltr" className="font-mono font-bold text-indigo-700">{radius.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={radius}
                    onChange={(e) => setRadius(parseFloat(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 tabular-nums">
                  <div dir="ltr" className="font-mono text-center text-slate-700">
                    wᵀφ(x) = x₁² + x₂² − {radius.toFixed(1)}² = <strong className="text-fuchsia-700">{scoreCircle.toFixed(2)}</strong>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-1">
                    <span>موقعیت نسبت به مرز:</span>
                    <span className={`font-bold ${scoreCircle > 0 ? 'text-blue-700' : scoreCircle < 0 ? 'text-rose-700' : 'text-slate-700'}`}>
                      {scoreCircle > 0 ? 'خارج دایره (+1)' : scoreCircle < 0 ? 'داخل دایره (-1)' : 'دقیقاً روی مرز (0)'}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Loss Functions Comparison & Perceptron / Pocket Trace Lab (Lesson 35)
   ============================================================================ */
export const PerceptronLossAndPocketLab: React.FC = () => {
  const [tab, setTab] = useState<'losses' | 'or-trace' | 'pocket'>('losses');
  const [zScore, setZScore] = useState<number>(-1.0);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [pocketEpoch, setPocketEpoch] = useState<number>(3);

  // Tab 1 losses for true y = +1
  const sseVal = Math.pow(zScore - 1, 2);
  const zeroOneVal = zScore < 0 ? 1 : 0;
  const percVal = Math.max(0, -zScore);

  // Exact OR gate 20-step trace from Section 11 (first 6 & key transitions + final)
  const orTrace = [
    { step: 1, x: '(0,0)', y: -1, wBefore: '(0,0,0)', score: 0, margin: 0, wAfter: '(-1,0,0)', updated: true },
    { step: 2, x: '(0,1)', y: 1, wBefore: '(-1,0,0)', score: -1, margin: -1, wAfter: '(0,0,1)', updated: true },
    { step: 3, x: '(1,0)', y: 1, wBefore: '(0,0,1)', score: 0, margin: 0, wAfter: '(1,1,1)', updated: true },
    { step: 4, x: '(1,1)', y: 1, wBefore: '(1,1,1)', score: 3, margin: 3, wAfter: '(1,1,1)', updated: false },
    { step: 5, x: '(0,0)', y: -1, wBefore: '(1,1,1)', score: 1, margin: -1, wAfter: '(0,1,1)', updated: true },
    { step: 9, x: '(0,0)', y: -1, wBefore: '(0,1,1)', score: 0, margin: 0, wAfter: '(-1,1,1)', updated: true },
    { step: 10, x: '(0,1)', y: 1, wBefore: '(-1,1,1)', score: 0, margin: 0, wAfter: '(0,1,2)', updated: true },
    { step: 13, x: '(0,0)', y: -1, wBefore: '(0,1,2)', score: 0, margin: 0, wAfter: '(-1,1,2)', updated: true },
    { step: 15, x: '(1,0)', y: 1, wBefore: '(-1,1,2)', score: 0, margin: 0, wAfter: '(0,2,2)', updated: true },
    { step: 17, x: '(0,0)', y: -1, wBefore: '(0,2,2)', score: 0, margin: 0, wAfter: '(-1,2,2)', updated: true },
    { step: 20, x: '(1,1)', y: 1, wBefore: '(-1,2,2)', score: 3, margin: 3, wAfter: '(-1,2,2) ✓ همگرا', updated: false },
  ];
  const curOr = orTrace[stepIdx];

  // Pocket sequence from Section 13: [40%, 20%, 30%, 10%, 25%]
  const pocketHistory = [
    { step: 1, currErr: 40, bestErr: 40, note: 'شروع: وزن اول در جیب ذخیره می‌شود.' },
    { step: 2, currErr: 20, bestErr: 20, note: 'بهبود پیدا شد! وزن جدید جایگزین Pocket شد.' },
    { step: 3, currErr: 30, bestErr: 20, note: 'وزن فعلی بدتر شد، اما Pocket همان ۲۰٪ قبلی را حفظ می‌کند.' },
    { step: 4, currErr: 10, bestErr: 10, note: 'رکورد جدید! وزن مرحله ۴ (۱۰٪ خطا) در Pocket ذخیره می‌شود.' },
    { step: 5, currErr: 25, bestErr: 10, note: 'پایان با خطای فعلی ۲۵٪، اما خروجی نهایی وزن مرحله ۴ (۱۰٪) است!' },
  ];
  const curPocket = pocketHistory[pocketEpoch];

  const W = 450;
  const H = 195;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const mapX = (z: number) => pad.l + ((z + 4) / 8) * (W - pad.l - pad.r);
  const mapY = (v: number) => H - pad.b - (Math.min(12, v) / 12) * (H - pad.t - pad.b);

  return (
    <FigureFrame
      title="آزمایشگاه مقایسه تابع زیان‌ها (SSE، 0-1، Perceptron)، ردگیری گام‌به‌گام OR و الگوریتم Pocket"
      caption="در تب ۱ ببینید چرا SSE به امتیازهای درستِ خیلی بزرگ جریمه می‌دهد و 0-1 پله‌ای است؛ در تب ۲ گام‌های حل دستی OR و در تب ۳ نگهداری بهترین وزن در Pocket را بررسی کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'losses' as const, label: '۱. مقایسه SSE و 0-1 و Perceptron' },
            { id: 'or-trace' as const, label: '۲. اجرای گام‌به‌گام OR (اسلاید ۲۲)' },
            { id: 'pocket' as const, label: '۳. شبیه‌ساز Pocket روی داده نویزی' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
                tab === t.id ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'losses' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#94a3b8" strokeDasharray="4 3" strokeWidth={1.2} />
                {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
                  <text key={z} x={mapX(z)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    {z}
                  </text>
                ))}
                {/* SSE (z-1)^2 */}
                <path
                  d={Array.from({ length: 81 }, (_, i) => {
                    const z = -4 + (i / 80) * 8;
                    const y = Math.pow(z - 1, 2);
                    return `${i === 0 ? 'M' : 'L'}${mapX(z).toFixed(1)},${mapY(y).toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth={2}
                  strokeDasharray="4 2"
                />
                {/* 0-1 Loss */}
                <path
                  d={`M${mapX(-4).toFixed(1)},${mapY(1).toFixed(1)} L${mapX(0).toFixed(1)},${mapY(1).toFixed(1)} L${mapX(0).toFixed(1)},${mapY(0).toFixed(1)} L${mapX(4).toFixed(1)},${mapY(0).toFixed(1)}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2.2}
                />
                {/* Perceptron Loss max(0, -z) */}
                <path
                  d={`M${mapX(-4).toFixed(1)},${mapY(4).toFixed(1)} L${mapX(0).toFixed(1)},${mapY(0).toFixed(1)} L${mapX(4).toFixed(1)},${mapY(0).toFixed(1)}`}
                  fill="none"
                  stroke="#c026d3"
                  strokeWidth={2.8}
                />
                <circle cx={mapX(zScore)} cy={mapY(percVal)} r={5} fill="#c026d3" stroke="#fff" strokeWidth={1.5} />
                <text x={W - pad.r - 6} y={pad.t + 14} textAnchor="end" fontSize="10" fontWeight="bold" fill="#e11d48">
                  قرمز چین‌دار: SSE | آبی: 0-1 Loss | بنفش: Perceptron
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>امتیاز خام <InlineMath math="z" /> (وقتی <InlineMath math="y = +1" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{zScore.toFixed(1)}</span>
                </div>
                <input type="range" min={-3.5} max={4.0} step={0.5} value={zScore} onChange={(e) => setZScore(parseFloat(e.target.value))} className="w-full accent-fuchsia-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 tabular-nums">
                <div className="flex justify-between">
                  <span>جریمه SSE <InlineMath math="(z-1)^2" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{sseVal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>خطای 0-1 (<InlineMath math="\mathbf{1}[z < 0]" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{zeroOneVal}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1">
                  <span>زیان پرسپترون <InlineMath math="\max(0, -yz)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{percVal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'or-trace' && (
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-slate-800">
                مرحله {curOr.step} از ۲۰ (داده افزوده <InlineMath math="\tilde{x} = [1, x_1, x_2]^T" /> و <InlineMath math="\eta = 1" />):
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  disabled={stepIdx === 0}
                  className="px-3 py-1 rounded-lg border border-slate-200 bg-white disabled:opacity-40 cursor-pointer"
                >
                  گام قبل
                </button>
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.min(orTrace.length - 1, i + 1))}
                  disabled={stepIdx === orTrace.length - 1}
                  className="px-3 py-1 rounded-lg bg-fuchsia-600 text-white disabled:opacity-40 cursor-pointer"
                >
                  گام بعد
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 rounded-xl border border-fuchsia-200 bg-fuchsia-50/40 p-3.5 text-center tabular-nums">
              <div>
                <div className="text-slate-500 text-xs">ورودی و برچسب</div>
                <div dir="ltr" className="font-mono font-bold">{curOr.x} , y={curOr.y > 0 ? '+1' : '-1'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-xs">وزن قبلی</div>
                <div dir="ltr" className="font-mono font-bold">{curOr.wBefore}</div>
              </div>
              <div>
                <div className="text-slate-500 text-xs">امتیاز و Margin</div>
                <div dir="ltr" className={`font-mono font-bold ${curOr.margin <= 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
                  z={curOr.score} | yz={curOr.margin}
                </div>
              </div>
              <div>
                <div className="text-slate-500 text-xs">نیاز به اصلاح؟</div>
                <div className="font-bold">{curOr.updated ? 'بله (yz ≤ 0)' : 'خیر (درست)'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-xs">وزن جدید</div>
                <div dir="ltr" className="font-mono font-bold text-fuchsia-800">{curOr.wAfter}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'pocket' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {pocketHistory.map((p, idx) => {
                  const x = pad.l + 40 + idx * 80;
                  const hCurr = (p.currErr / 50) * (H - pad.t - pad.b - 15);
                  const hBest = (p.bestErr / 50) * (H - pad.t - pad.b - 15);
                  const active = idx === pocketEpoch;
                  return (
                    <g key={p.step} opacity={idx <= pocketEpoch ? 1 : 0.25}>
                      <rect x={x - 18} y={H - pad.b - hCurr} width={16} height={hCurr} fill="#fb7185" rx={2} />
                      <rect x={x + 2} y={H - pad.b - hBest} width={16} height={hBest} fill="#059669" rx={2} stroke={active ? '#064e3b' : 'none'} strokeWidth={1.5} />
                      <text x={x} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fontWeight={active ? 'bold' : 'normal'} fill="#334155">
                        مرحله {p.step}
                      </text>
                    </g>
                  );
                })}
                <text x={W - pad.r - 6} y={pad.t + 14} textAnchor="end" fontSize="10" fontWeight="bold" fill="#047857">
                  صورتی: خطای وزن فعلی | سبز: خطای بهترین وزن داخل Pocket
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>انتخاب مرحله مشاهده (<InlineMath math="1 \dots 5" />):</span>
                  <span className="font-bold text-fuchsia-700">مرحله {curPocket.step}</span>
                </div>
                <input type="range" min={0} max={4} step={1} value={pocketEpoch} onChange={(e) => setPocketEpoch(parseInt(e.target.value, 10))} className="w-full accent-fuchsia-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>خطای وزن جاری (current_w):</span>
                  <span className="font-bold text-rose-700">{curPocket.currErr}٪</span>
                </div>
                <div className="flex justify-between">
                  <span>خطای جیب (best_w):</span>
                  <span className="font-bold text-emerald-700">{curPocket.bestErr}٪</span>
                </div>
                <div className="text-slate-600 pt-1 border-t border-slate-200 leading-6">{curPocket.note}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Fisher LDA Projection Explorer (Lesson 36)
   ============================================================================ */
export const FisherLdaProjectionLab: React.FC = () => {
  // Exact 2D points from Section 19 (Slide 40)
  const C1 = [
    { x: 0, y: 1 },
    { x: 4, y: 1 },
    { x: 2, y: 0 },
    { x: 2, y: 2 },
  ];
  const C2 = [
    { x: 4, y: 3 },
    { x: 8, y: 3 },
    { x: 6, y: 2 },
    { x: 6, y: 4 },
  ];
  // Angle in degrees for unit direction u = (cos a, sin a).
  // Optimal LDA direction (-0.25, -0.5) has angle atan2(-0.5, -0.25) ≈ -116.57° (or +63.43° opposite sign)
  // Mean difference direction (-4, -2) has angle atan2(-2, -4) ≈ -153.43° (or +26.57°)
  const [angleDeg, setAngleDeg] = useState<number>(63);

  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);

  const proj1 = C1.map((p) => p.x * ux + p.y * uy);
  const proj2 = C2.map((p) => p.x * ux + p.y * uy);
  const mu1p = 2 * ux + 1 * uy;
  const mu2p = 6 * ux + 3 * uy;
  const meanDiffSq = Math.pow(mu1p - mu2p, 2);
  const scatter1 = proj1.reduce((s, z) => s + Math.pow(z - mu1p, 2), 0);
  const scatter2 = proj2.reduce((s, z) => s + Math.pow(z - mu2p, 2), 0);
  const withinScatter = scatter1 + scatter2;
  const fisherJ = withinScatter > 1e-6 ? meanDiffSq / withinScatter : 0;

  const W = 450;
  const H = 220;
  const pad = { l: 38, r: 18, t: 18, b: 34 };
  const mapX = (x: number) => pad.l + ((x + 0.5) / 9) * (W - pad.l - pad.r);
  const mapY = (y: number) => H - pad.b - ((y + 0.5) / 5) * (H - pad.t - pad.b);

  return (
    <FigureFrame
      title="آزمایشگاه تصویرسازی و معیار فیشر (LDA) روی مثال عددی اسلاید ۴۰"
      caption="زاویه خط تصویر را تغییر دهید یا دو دکمه مقایسه را بزنید: می‌بینید جهت اختلاف میانگین‌ها (≈26.6°) فقط میانگین‌ها را دور می‌کند اما جهت بهینه Fisher LDA (≈63.4°) هم‌پوشانی محور افقی پرپراکندگی را کنترل کرده و امتیاز J(w) را به ۲ می‌رساند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAngleDeg(27)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              Math.abs(angleDeg - 27) <= 2 ? 'bg-amber-600 border-amber-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            جهت اختلاف میانگین‌ها μ₂−μ₁ (J ≈ 1.47)
          </button>
          <button
            type="button"
            onClick={() => setAngleDeg(63)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              Math.abs(angleDeg - 63) <= 2 ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            جهت بهینه Fisher LDA: S_W⁻¹(μ₁−μ₂) (J = 2.00)
          </button>
          <button
            type="button"
            onClick={() => setAngleDeg(0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              angleDeg === 0 ? 'bg-slate-700 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            فقط محور افقی x₁ (هم‌پوشانی نقطه ۴!)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
              {[0, 2, 4, 6, 8].map((gx) => (
                <g key={gx}>
                  <line x1={mapX(gx)} y1={pad.t} x2={mapX(gx)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={mapX(gx)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">{gx}</text>
                </g>
              ))}
              {[0, 1, 2, 3, 4].map((gy) => (
                <g key={gy}>
                  <line x1={pad.l} y1={mapY(gy)} x2={W - pad.r} y2={mapY(gy)} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={pad.l - 8} y={mapY(gy) + 3} textAnchor="end" fontSize="10" fill="#64748b">{gy}</text>
                </g>
              ))}

              {/* Projection ray centered around (4, 2) */}
              <line
                x1={mapX(4 - 3.5 * ux)}
                y1={mapY(2 - 3.5 * uy)}
                x2={mapX(4 + 3.5 * ux)}
                y2={mapY(2 + 3.5 * uy)}
                stroke="#c026d3"
                strokeWidth={2.2}
                strokeDasharray="5 3"
              />

              {/* C1 and C2 points */}
              {C1.map((p, idx) => (
                <circle key={`c1-${idx}`} cx={mapX(p.x)} cy={mapY(p.y)} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.6} />
              ))}
              {C2.map((p, idx) => (
                <circle key={`c2-${idx}`} cx={mapX(p.x)} cy={mapY(p.y)} r={5.5} fill="#e11d48" stroke="#fff" strokeWidth={1.6} />
              ))}

              <text x={pad.l + 8} y={pad.t + 14} fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
                آبی: کلاس ۱ (مرکز 2,1)
              </text>
              <text x={W - pad.r - 8} y={pad.t + 14} textAnchor="end" fontSize="10.5" fontWeight="bold" fill="#be123c">
                قرمز: کلاس ۲ (مرکز 6,3)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>زاویه خط تصویر (<InlineMath math="\theta" />):</span>
                <span dir="ltr" className="font-mono font-bold text-fuchsia-700">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={1}
                value={angleDeg}
                onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
                className="w-full accent-fuchsia-600 cursor-pointer"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 tabular-nums">
              <div className="flex justify-between">
                <span>صورت (فاصله میانگین‌ها <InlineMath math="(\mu'_1-\mu'_2)^2" />):</span>
                <span dir="ltr" className="font-mono font-bold text-indigo-700">{meanDiffSq.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>مخرج (پراکندگی داخل <InlineMath math="s_1'^2 + s_2'^2" />):</span>
                <span dir="ltr" className="font-mono font-bold text-rose-700">{withinScatter.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1">
                <span>معیار فیشر <InlineMath math="J(w)" />:</span>
                <span dir="ltr" className="font-mono font-bold text-fuchsia-700 text-sm">{fisherJ.toFixed(3)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Multi-class Linear Machine Decision Regions & Perceptron Update Lab (Lesson 37)
   ============================================================================ */
export const MulticlassLinearAndPerceptronLab: React.FC = () => {
  const [tab, setTab] = useState<'regions' | 'mc-perc'>('regions');
  const [px, setPx] = useState<number>(2);
  const [py, setPy] = useState<number>(1);
  const [numClasses, setNumClasses] = useState<number>(5);
  const [updatedOnce, setUpdatedOnce] = useState<boolean>(false);

  // Numeric example from Section 21:
  // f1 = 2x1 + x2 - 1, f2 = -x1 + 2x2, f3 = x1 - x2 + 1
  const f1 = 2 * px + py - 1;
  const f2 = -px + 2 * py;
  const f3 = px - py + 1;
  const winner = f1 >= f2 && f1 >= f3 ? 1 : f2 >= f1 && f2 >= f3 ? 2 : 3;

  // Multi-class Perceptron numeric example from Section 22:
  // x = (2,1), true y = 2, initial w1=(1,0), w2=(0,0), w3=(0,1)
  const w1Vec = updatedOnce ? [-1, -1] : [1, 0];
  const w2Vec = updatedOnce ? [2, 1] : [0, 0];
  const w3Vec = [0, 1];
  const s1 = w1Vec[0] * 2 + w1Vec[1] * 1;
  const s2 = w2Vec[0] * 2 + w2Vec[1] * 1;
  const s3 = w3Vec[0] * 2 + w3Vec[1] * 1;

  const W = 380;
  const H = 220;
  const pad = { l: 34, r: 16, t: 16, b: 28 };
  const minC = -2;
  const maxC = 4;
  const mapX = (x: number) => pad.l + ((x - minC) / (maxC - minC)) * (W - pad.l - pad.r);
  const mapY = (y: number) => H - pad.b - ((y - minC) / (maxC - minC)) * (H - pad.t - pad.b);

  // Coarse grid coloring for convex decision regions
  const cells: { x: number; y: number; cw: number; ch: number; cls: 1 | 2 | 3 }[] = [];
  const N = 18;
  const step = (maxC - minC) / N;
  for (let ix = 0; ix < N; ix++) {
    for (let iy = 0; iy < N; iy++) {
      const cx = minC + (ix + 0.5) * step;
      const cy = minC + (iy + 0.5) * step;
      const a = 2 * cx + cy - 1;
      const b = -cx + 2 * cy;
      const c = cx - cy + 1;
      const cls: 1 | 2 | 3 = a >= b && a >= c ? 1 : b >= a && b >= c ? 2 : 3;
      cells.push({
        x: mapX(minC + ix * step),
        y: mapY(minC + (iy + 1) * step),
        cw: mapX(minC + (ix + 1) * step) - mapX(minC + ix * step) + 0.4,
        ch: mapY(minC + iy * step) - mapY(minC + (iy + 1) * step) + 0.4,
        cls,
      });
    }
  }

  return (
    <FigureFrame
      title="آزمایشگاه ماشین خطی چندکلاسه (Linear Machine)، مقایسه OvR/OvO و پرسپترون چندکلاسه"
      caption="در تب ۱ نواحی محدب ۳ کلاس (f₁, f₂, f₃) و تعداد مدل‌های OvR و OvO برای K کلاس را ببینید؛ در تب ۲ گام به‌روزرسانی پرسپترون چندکلاسه را روی مثال عددی x=(2,1) اجرا کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('regions')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'regions' ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. نواحی تصمیم محدب و تعداد مدل‌های OvR / OvO
          </button>
          <button
            type="button"
            onClick={() => setTab('mc-perc')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'mc-perc' ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. به‌روزرسانی وزن در پرسپترون چندکلاسه
          </button>
        </div>

        {tab === 'regions' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {cells.map((c, idx) => (
                  <rect
                    key={idx}
                    x={c.x}
                    y={c.y}
                    width={c.cw}
                    height={c.ch}
                    fill={c.cls === 1 ? '#dbeafe' : c.cls === 2 ? '#fae8ff' : '#d1fae5'}
                  />
                ))}
                {/* Pairwise boundary f1 = f2 -> x2 = 3x1 - 1 */}
                <line x1={mapX(-0.33)} y1={mapY(-2)} x2={mapX(1.66)} y2={mapY(4)} stroke="#475569" strokeWidth={1.5} strokeDasharray="3 3" />
                <circle
                  cx={mapX(px)}
                  cy={mapY(py)}
                  r={6.5}
                  fill={winner === 1 ? '#1d4ed8' : winner === 2 ? '#a21caf' : '#047857'}
                  stroke="#fff"
                  strokeWidth={2}
                />
                <text x={W - pad.r - 6} y={pad.t + 14} textAnchor="end" fontSize="10" fontWeight="bold" fill="#1e293b">
                  آبی: کلاس ۱ | بنفش: کلاس ۲ | سبز: کلاس ۳
                </text>
              </svg>
            </div>
            <div className="lg:col-span-6 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <div className="flex justify-between font-medium"><span>x₁</span><span dir="ltr" className="font-mono font-bold">{px}</span></div>
                  <input type="range" min={-1.5} max={3.5} step={0.5} value={px} onChange={(e) => setPx(parseFloat(e.target.value))} className="w-full accent-fuchsia-600 cursor-pointer" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between font-medium"><span>x₂</span><span dir="ltr" className="font-mono font-bold">{py}</span></div>
                  <input type="range" min={-1.5} max={3.5} step={0.5} value={py} onChange={(e) => setPy(parseFloat(e.target.value))} className="w-full accent-fuchsia-600 cursor-pointer" />
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 tabular-nums">
                <div dir="ltr" className="font-mono text-center text-slate-800">
                  f₁={f1.toFixed(1)} | f₂={f2.toFixed(1)} | f₃={f3.toFixed(1)}
                </div>
                <div className="text-center font-bold text-fuchsia-800">
                  برنده با argmax: کلاس {winner} {f1 === f2 && winner === 1 ? '(حالت تساوی بین ۱ و ۲!)' : ''}
                </div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3 space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span>محاسبه تعداد مدل‌ها برای <InlineMath math={`K = ${numClasses}`} /> کلاس:</span>
                  <span dir="ltr" className="font-mono text-indigo-700">OvR: {numClasses} | OvO: {(numClasses * (numClasses - 1)) / 2}</span>
                </div>
                <input type="range" min={2} max={10} step={1} value={numClasses} onChange={(e) => setNumClasses(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                ورودی <InlineMath math="x=(2,1)" /> با کلاس واقعی <strong>۲</strong> و <InlineMath math="\eta=1" />:
              </div>
              <button
                type="button"
                onClick={() => setUpdatedOnce((v) => !v)}
                className="px-4 py-1.5 rounded-lg bg-fuchsia-600 text-white font-semibold cursor-pointer hover:bg-fuchsia-700"
              >
                {updatedOnce ? 'بازگشت به حالت اولیه (قبل از Update)' : 'اعمال یک گام اصلاح: w₂ += x و w₁ -= x'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center tabular-nums">
              <div className={`rounded-xl border p-3.5 ${!updatedOnce ? 'border-rose-300 bg-rose-50/60' : 'border-slate-200 bg-slate-50'}`}>
                <div className="font-bold text-slate-800">کلاس ۱ (پیش‌بینی اشتباه اولیه)</div>
                <div dir="ltr" className="font-mono mt-1">w₁ = ({w1Vec[0]}, {w1Vec[1]})</div>
                <div className="font-bold mt-1 text-rose-700">امتیاز f₁ = {s1}</div>
              </div>
              <div className={`rounded-xl border p-3.5 ${updatedOnce ? 'border-emerald-300 bg-emerald-50/70' : 'border-slate-200 bg-slate-50'}`}>
                <div className="font-bold text-slate-800">کلاس ۲ (کلاس واقعی ✓)</div>
                <div dir="ltr" className="font-mono mt-1">w₂ = ({w2Vec[0]}, {w2Vec[1]})</div>
                <div className="font-bold mt-1 text-emerald-700">امتیاز f₂ = {s2}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="font-bold text-slate-800">کلاس ۳ (بدون تغییر)</div>
                <div dir="ltr" className="font-mono mt-1">w₃ = ({w3Vec[0]}, {w3Vec[1]})</div>
                <div className="font-bold mt-1 text-slate-700">امتیاز f₃ = {s3}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};
