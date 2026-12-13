import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Hard-Margin SVM Geometry & Dual KKT Solver Lab (Lesson 38)
   ============================================================================ */
export const SvmMarginAndDualLab: React.FC = () => {
  const [tab, setTab] = useState<'margin' | 'dual'>('margin');
  // Tab 1: compare candidate boundaries x = thr on {0, 1} (-1) and {3, 4} (+1), plus scale k
  const [thr, setThr] = useState<number>(2.0);
  const [scaleK, setScaleK] = useState<number>(1.0);
  // Tab 2: Dual alpha slider for symmetric pair (x=1, x=3) and new point xNew
  const [aDual, setADual] = useState<number>(0.5);
  const [xNew, setXNew] = useState<number>(2.6);

  const W = 460;
  const H = 220;
  const pad = { l: 38, r: 24, t: 22, b: 36 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // Map 1D x in [-0.5, 4.5]
  const mapX = (x: number) => pad.l + ((x + 0.5) / 5.0) * plotW;

  // Candidate boundary at x = thr: nearest negative x=1, nearest positive x=3
  const distNeg = thr - 1;
  const distPos = 3 - thr;
  const minOneSide = Math.min(distNeg, distPos);
  const allCorrect = thr > 1 && thr < 3;
  // Optimal normalized w=1, b=-2 scaled by scaleK -> w=scaleK, b=-2*scaleK
  const scaledW = scaleK;
  const scaledB = -2 * scaleK;
  const minSignedMargin = scaleK; // min_i y_i(w*x_i + b) for x=1,3
  const marginWidth = 2 / Math.abs(scaledW);

  // Dual D(a) = 2a - 2a^2 on {0,1,3,4} with alpha_1=alpha_4=0, alpha_2=alpha_3=aDual
  const dualObj = 2 * aDual - 2 * aDual * aDual;
  const wFromDual = 2 * aDual;
  const bFromDual = -1 - wFromDual * 1; // using SV at x=1, y=-1 -> y - w*x = -1 - 2a
  const fNew = bFromDual + aDual * (-1) * 1 * xNew + aDual * 1 * 3 * xNew;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی Hard-Margin SVM، قرارداد مقیاس‌بندی و مسئله دوگان (Dual)"
      caption="روی داده‌های یک‌بعدی کتاب ({۰, ۱} با برچسب −۱ و {۳, ۴} با برچسب +۱)، پهنای Margin را برای مرزهای کاندید A، B، C مقایسه کنید و در تب دوم، ماکزیمم‌سازی D(a) = 2a − 2a² را ببینید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('margin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'margin'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. هندسه Margin بیشینه و مقیاس‌بندی
          </button>
          <button
            type="button"
            onClick={() => setTab('dual')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'dual'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. حل Dual روی <InlineMath math="\{0,1,3,4\}" /> و پیش‌بینی
          </button>
        </div>

        {tab === 'margin' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {/* Margin band around thr */}
                {allCorrect && (
                  <rect
                    x={mapX(thr - minOneSide)}
                    y={pad.t + 12}
                    width={mapX(thr + minOneSide) - mapX(thr - minOneSide)}
                    height={plotH - 28}
                    fill="#ffedd5"
                    fillOpacity={0.75}
                  />
                )}
                {/* Axis line */}
                <line x1={pad.l} y1={H / 2 + 12} x2={W - pad.r} y2={H / 2 + 12} stroke="#64748b" strokeWidth={1.4} />
                {[0, 1, 2, 3, 4].map((v) => (
                  <g key={v}>
                    <line x1={mapX(v)} y1={H / 2 + 7} x2={mapX(v)} y2={H / 2 + 17} stroke="#64748b" strokeWidth={1.2} />
                    <text x={mapX(v)} y={H / 2 + 32} textAnchor="middle" fontSize="11" fill="#475569">
                      {v}
                    </text>
                  </g>
                ))}
                {/* Negative samples 0, 1 */}
                {[0, 1].map((v) => (
                  <g key={v}>
                    <circle
                      cx={mapX(v)}
                      cy={H / 2 + 12}
                      r={7}
                      fill="#e11d48"
                      stroke={v === 1 && Math.abs(thr - 2) < 0.06 ? '#0f172a' : '#fff'}
                      strokeWidth={v === 1 && Math.abs(thr - 2) < 0.06 ? 2.5 : 1.5}
                    />
                    <text x={mapX(v)} y={H / 2 + 16} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">
                      −
                    </text>
                  </g>
                ))}
                {/* Positive samples 3, 4 */}
                {[3, 4].map((v) => (
                  <g key={v}>
                    <circle
                      cx={mapX(v)}
                      cy={H / 2 + 12}
                      r={7}
                      fill="#2563eb"
                      stroke={v === 3 && Math.abs(thr - 2) < 0.06 ? '#0f172a' : '#fff'}
                      strokeWidth={v === 3 && Math.abs(thr - 2) < 0.06 ? 2.5 : 1.5}
                    />
                    <text x={mapX(v)} y={H / 2 + 16} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">
                      +
                    </text>
                  </g>
                ))}
                {/* Boundary vertical line */}
                <line x1={mapX(thr)} y1={pad.t + 8} x2={mapX(thr)} y2={H - pad.b - 6} stroke="#ea580c" strokeWidth={2.5} />
                <text x={mapX(thr)} y={pad.t + 2} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#c2410c">
                  مرز x = {thr.toFixed(1)}
                </text>
                {/* Margin width indicator */}
                {allCorrect && (
                  <text x={mapX(thr)} y={H - 12} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#9a3412">
                    فاصله یک‌طرفه = {minOneSide.toFixed(2)} | پهنای نوار = {(2 * minOneSide).toFixed(2)}
                  </text>
                )}
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5 tabular-nums">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'مرز A (1.2)', v: 1.2 },
                  { label: 'مرز بهینه B (2.0)', v: 2.0 },
                  { label: 'مرز C (2.8)', v: 2.8 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setThr(preset.v)}
                    className={`px-2 py-1 rounded border text-[11px] font-medium cursor-pointer ${
                      Math.abs(thr - preset.v) < 0.05
                        ? 'bg-orange-100 border-orange-500 text-orange-900 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>محل مرز کاندید (<InlineMath math="x_{\text{thr}}" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{thr.toFixed(1)}</span>
                </div>
                <input type="range" min={0.6} max={3.4} step={0.1} value={thr} onChange={(e) => setThr(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب مقیاس‌بندی مثبت <InlineMath math="k" /> برای مرز B:</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{scaleK.toFixed(1)}</span>
                </div>
                <input type="range" min={0.5} max={4} step={0.5} value={scaleK} onChange={(e) => setScaleK(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="flex justify-between">
                  <span>معادله مقیاس‌یافته <InlineMath math="f(x)=wx+b" />:</span>
                  <span dir="ltr" className="font-mono font-bold">
                    {scaledW.toFixed(1)}x {scaledB >= 0 ? '+' : ''}
                    {scaledB.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>کمینه امتیاز <InlineMath math="\min_i y_i f(x_i)" />:</span>
                  <span dir="ltr" className={`font-mono font-bold ${Math.abs(minSignedMargin - 1) < 1e-6 ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {minSignedMargin.toFixed(2)} {Math.abs(minSignedMargin - 1) < 1e-6 ? '(قرارداد ۱ ✓)' : '(نیاز به تقسیم بر k)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>پهنای Margin واقعی (<InlineMath math="2k/\|kw\|" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{(2 * scaleK / Math.abs(scaledW)).toFixed(2)}</span>
                </div>
                <div className="text-[11px] text-slate-600 pt-1">
                  توجه: در <InlineMath math="k=1" /> داریم <InlineMath math="w=1, b=-2" /> و پهنای نوار <InlineMath math="2/\|w\|=" /> <span dir="ltr" className="font-mono font-bold">{marginWidth.toFixed(2)}</span> است.
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'dual' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {/* Plot D(a) = 2a - 2a^2 for a in [0, 1] */}
                <path
                  d={Array.from({ length: 51 }, (_, i) => {
                    const a = i * 0.02;
                    const d = 2 * a - 2 * a * a;
                    const px = pad.l + a * plotW;
                    const py = H - pad.b - (d / 0.6) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="rgba(234,88,12,0.12)"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                />
                {/* Optimal point a=0.5, D=0.5 */}
                <line
                  x1={pad.l + 0.5 * plotW}
                  y1={pad.t}
                  x2={pad.l + 0.5 * plotW}
                  y2={H - pad.b}
                  stroke="#059669"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                />
                <circle cx={pad.l + aDual * plotW} cy={H - pad.b - (dualObj / 0.6) * plotH} r={5.5} fill="#ea580c" stroke="#fff" strokeWidth={1.8} />
                <text x={pad.l + 0.5 * plotW + 8} y={pad.t + 16} fontSize="10.5" fontWeight="bold" fill="#047857">
                  بیشینه Dual در a* = 0.5 (D = 0.5 = ½‖w‖²)
                </text>
                {[0, 0.25, 0.5, 0.75, 1.0].map((v) => (
                  <text key={v} x={pad.l + v * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    a={v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5 tabular-nums">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب مشترک بردارهای پشتیبان <InlineMath math="a = \alpha_2 = \alpha_3" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{aDual.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1} step={0.05} value={aDual} onChange={(e) => setADual(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ورودی آزمون <InlineMath math="x_{\text{new}}" /> (مثال جزوه: ۲٫۶):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{xNew.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={4} step={0.1} value={xNew} onChange={(e) => setXNew(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>مقدار تابع Dual <InlineMath math="D(a)=2a-2a^2" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{dualObj.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>وزن و بایاس <InlineMath math="(w, b)" />:</span>
                  <span dir="ltr" className="font-mono font-bold">({wFromDual.toFixed(2)}, {bFromDual.toFixed(2)})</span>
                </div>
                <div className="flex justify-between">
                  <span>امتیاز <InlineMath math="f(x_{\text{new}})" />:</span>
                  <span dir="ltr" className={`font-mono font-bold ${fNew >= 0 ? 'text-blue-700' : 'text-rose-700'}`}>
                    {fNew.toFixed(2)} ⇒ کلاس {fNew >= 0 ? '+1' : '-1'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  ضرایب نهایی روی <InlineMath math="\{0,1,3,4\}" />: <span dir="ltr" className="font-mono">α = (0, {aDual.toFixed(2)}, {aDual.toFixed(2)}, 0)</span>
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
   2. Soft-Margin SVM: Hinge Loss vs 0-1/Perceptron/SSE & C Slider (Lesson 39)
   ============================================================================ */
export const SoftMarginHingeAndCLab: React.FC = () => {
  const [tab, setTab] = useState<'loss' | 'cparam'>('loss');
  const [mVal, setMVal] = useState<number>(0.5);
  const [cParam, setCParam] = useState<number>(0.25);

  const W = 460;
  const H = 225;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // m in [-2, 3], loss in [0, 4.5]
  const mapX = (m: number) => pad.l + ((m + 2) / 5) * plotW;
  const mapY = (l: number) => H - pad.b - (Math.min(4.5, l) / 4.5) * plotH;

  const loss01 = mVal <= 0 ? 1 : 0;
  const lossHinge = Math.max(0, 1 - mVal);
  const lossPerc = Math.max(0, -mVal);
  const lossSse = Math.pow(mVal - 1, 2);

  // Two-point numeric example: x1=-1 (y=-1), x2=+1 (y=+1), b=0 -> w* = min(2C, 1), a* = min(C, 0.5)
  const wStar = Math.min(2 * cParam, 1);
  const aStar = Math.min(cParam, 0.5);
  const slackStar = Math.max(0, 1 - wStar);
  const marginWidth = wStar > 0 ? 2 / wStar : Infinity;
  const objVal = 0.5 * wStar * wStar + 2 * cParam * slackStar;
  const isSaturated = cParam <= 0.5 + 1e-9;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی تابع زیان Hinge و تأثیر پارامتر C در Soft-Margin SVM"
      caption="در تب اول، Hinge Loss را با 0-1 Loss، Perceptron Loss و SSE بر حسب m = y·f(x) مقایسه کنید. در تب دوم، فرمول دقیق کتاب w* = min(2C, 1) و a* = min(C, 0.5) را با تغییر C آزمایش کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('loss')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'loss'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. مقایسه Hinge با 0-1، Perceptron و SSE
          </button>
          <button
            type="button"
            onClick={() => setTab('cparam')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'cparam'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. اثر پارامتر <InlineMath math="C" /> و وضعیت KKT (<InlineMath math="\alpha_i \le C" />)
          </button>
        </div>

        {tab === 'loss' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#cbd5e1" strokeWidth={1.2} />
                <line x1={mapX(1)} y1={pad.t} x2={mapX(1)} y2={H - pad.b} stroke="#fb923c" strokeDasharray="3 3" strokeWidth={1.2} />
                {/* 0-1 step loss */}
                <path
                  d={`M${mapX(-2)},${mapY(1)} L${mapX(0)},${mapY(1)} L${mapX(0)},${mapY(0)} L${mapX(3)},${mapY(0)}`}
                  fill="none"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                {/* SSE (m-1)^2 */}
                <path
                  d={Array.from({ length: 51 }, (_, i) => {
                    const m = -2 + i * 0.1;
                    return `${i === 0 ? 'M' : 'L'}${mapX(m).toFixed(1)},${mapY(Math.pow(m - 1, 2)).toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#9333ea"
                  strokeWidth={1.6}
                  strokeDasharray="2 2"
                />
                {/* Perceptron max(0,-m) */}
                <path
                  d={`M${mapX(-2)},${mapY(2)} L${mapX(0)},${mapY(0)} L${mapX(3)},${mapY(0)}`}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth={2}
                />
                {/* Hinge max(0,1-m) */}
                <path
                  d={`M${mapX(-2)},${mapY(3)} L${mapX(1)},${mapY(0)} L${mapX(3)},${mapY(0)}`}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth={2.8}
                />
                {/* Vertical probe line at mVal */}
                <line x1={mapX(mVal)} y1={pad.t} x2={mapX(mVal)} y2={H - pad.b} stroke="#0f172a" strokeWidth={1.3} strokeDasharray="2 2" />
                <circle cx={mapX(mVal)} cy={mapY(lossHinge)} r={5} fill="#ea580c" stroke="#fff" strokeWidth={1.6} />
                {[-2, -1, 0, 1, 2, 3].map((v) => (
                  <text key={v} x={mapX(v)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#ea580c">
                  نارنجی: Hinge (لولا در m=1) | آبی: Perceptron | خاکستری: 0-1 | بنفش: SSE
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5 tabular-nums">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مقدار Functional Margin (<InlineMath math="m = y f(x)" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{mVal.toFixed(2)}</span>
                </div>
                <input type="range" min={-2} max={3} step={0.1} value={mVal} onChange={(e) => setMVal(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between"><span>Hinge Loss <InlineMath math="\max(0,1-m)" />:</span><span dir="ltr" className="font-mono font-bold text-orange-700">{lossHinge.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Perceptron Loss <InlineMath math="\max(0,-m)" />:</span><span dir="ltr" className="font-mono font-bold text-blue-700">{lossPerc.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>0-1 Loss:</span><span dir="ltr" className="font-mono font-bold text-slate-700">{loss01}</span></div>
                <div className="flex justify-between"><span>SSE روی امتیاز خام <InlineMath math="(m-1)^2" />:</span><span dir="ltr" className="font-mono font-bold text-purple-700">{lossSse.toFixed(2)}</span></div>
                <div className="pt-1 text-[11px] font-medium text-slate-700">
                  وضعیت: {mVal >= 1 ? 'درست و خارج یا روی Margin (Hinge=0)' : mVal > 0 ? 'درست ولی داخل Margin (فقط Hinge جریمه می‌کند!)' : mVal === 0 ? 'دقیقاً روی مرز تصمیم (ξ=1)' : 'در سمت اشتباه مرز (ξ > 1)'}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'cparam' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3 tabular-nums">
              <div className="flex flex-wrap gap-1.5">
                {[0.1, 0.25, 0.5, 1.0, 2.0].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCParam(v)}
                    className={`px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                      Math.abs(cParam - v) < 0.02
                        ? 'bg-orange-600 border-orange-600 text-white font-bold'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    C={v}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>پارامتر جریمه <InlineMath math="C" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{cParam.toFixed(2)}</span>
                </div>
                <input type="range" min={0.05} max={2.0} step={0.05} value={cParam} onChange={(e) => setCParam(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between"><span>وزن بهینه <InlineMath math="w^*=\min(2C,1)" />:</span><span dir="ltr" className="font-mono font-bold text-blue-700">{wStar.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>ضریب دوگان <InlineMath math="a^*=\min(C,0.5)" />:</span><span dir="ltr" className="font-mono font-bold text-orange-700">{aStar.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>مقدار Slack هر نمونه <InlineMath math="\xi_1=\xi_2" />:</span><span dir="ltr" className="font-mono font-bold">{slackStar.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>پهنای Margin (<InlineMath math="2/w^*" />):</span><span dir="ltr" className="font-mono font-bold">{marginWidth.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>مقدار تابع هدف <InlineMath math="J(w^*)" />:</span><span dir="ltr" className="font-mono">{objVal.toFixed(3)}</span></div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-orange-200 bg-orange-50/40 p-4 space-y-2.5 leading-6">
              <div className="font-bold text-orange-950">تفسیر هندسی و KKT در مثال دو نقطه‌ای (-1 و +1):</div>
              <p className="text-slate-700">
                هر دو نقطه همیشه درست دسته‌بندی می‌شوند (<InlineMath math="\hat{y}=-1,+1" />)، حتی اگر <InlineMath math="C=0.1" /> باشد؛ اما وقتی <InlineMath math="C &lt; 0.5" /> است، مدل وزن را کوچک‌تر نگه می‌دارد تا نوار Margin روی مقیاس امتیاز پهن‌تر شود و در نتیجه <InlineMath math="\xi &gt; 0" /> رخ می‌دهد (نقاط درست ولی داخل Margin).
              </p>
              <div className={`rounded-lg p-2.5 font-semibold ${isSaturated ? 'bg-amber-100/80 text-amber-950' : 'bg-emerald-100/80 text-emerald-950'}`}>
                {isSaturated
                  ? `در C=${cParam.toFixed(2)} داریم α = C = ${aStar.toFixed(2)} (Support Vector اشباع‌شده؛ ξ = ${slackStar.toFixed(2)}). با این حال خطای طبقه‌بندی صفر است!`
                  : `در C=${cParam.toFixed(2)} داریم 0 < α = 0.50 < C (Margin Support Vector آزاد؛ ξ = 0 و دقیقاً روی حاشیه).`}
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Kernel Trick, Polynomial Lift, RBF Gamma/Sigma & Gram PSD Lab (Lesson 40)
   ============================================================================ */
export const KernelTrickAndRbfLab: React.FC = () => {
  const [tab, setTab] = useState<'poly' | 'rbf' | 'gram'>('poly');
  // Tab 1: x=(x1,x2), z=(z1,z2)
  const [x1, setX1] = useState<number>(1);
  const [x2, setX2] = useState<number>(2);
  const [z1, setZ1] = useState<number>(3);
  const [z2, setZ2] = useState<number>(4);
  // Tab 2: RBF gamma and test x for f(x) = -exp(-gamma*(x+1)^2) + exp(-gamma*(x-1)^2)
  const [gamma, setGamma] = useState<number>(1.0);
  const [xProbe, setXProbe] = useState<number>(0.5);
  // Tab 3: Kernel choice for Gram test on 2 points x1=0, x2=d -> K=[[1, k],[k, 1]] vs invalid [[1,2],[2,1]]
  const [rbfDist, setRbfDist] = useState<number>(1.0);
  const [badOffDiag, setBadOffDiag] = useState<number>(2.0);

  // Poly calc: K(x,z) = (1 + x^T z)^2
  const dot = x1 * z1 + x2 * z2;
  const implicitPoly = Math.pow(1 + dot, 2);
  const phiX = [1, Math.SQRT2 * x1, Math.SQRT2 * x2, x1 * x1, x2 * x2, Math.SQRT2 * x1 * x2];
  const phiZ = [1, Math.SQRT2 * z1, Math.SQRT2 * z2, z1 * z1, z2 * z2, Math.SQRT2 * z1 * z2];
  const explicitPoly = phiX.reduce((acc, v, i) => acc + v * phiZ[i], 0);
  const k0Val = 1 + dot + x1 * x1 * z1 * z1 + x2 * x2 * z2 * z2 + x1 * x2 * z1 * z2;

  // RBF calc
  const sigmaEquiv = 1 / Math.sqrt(2 * gamma);
  const fRbf = -Math.exp(-gamma * Math.pow(xProbe + 1, 2)) + Math.exp(-gamma * Math.pow(xProbe - 1, 2));

  // Gram PSD calc
  const kRbf = Math.exp(-gamma * rbfDist * rbfDist);
  const rbfEig1 = 1 + kRbf;
  const rbfEig2 = 1 - kRbf;
  const badEig1 = 1 + badOffDiag;
  const badEig2 = 1 - badOffDiag;

  const W = 460;
  const H = 220;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  return (
    <FigureFrame
      title="شبیه‌ساز Kernel Trick: نگاشت چندجمله‌ای √۲، کرنل RBF (رابطه γ و σ) و اعتبار ماتریس گرام"
      caption="برابری دقیق محاسبه صریح φ(x)ᵀφ(z) با کرنل (1+xᵀz)²، رفتار موضعی/هموار کرنل RBF با تغییر γ و σ، و تست PSD بودن Gram Matrix را مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('poly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'poly'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. کرنل چندجمله‌ای <InlineMath math="(1+x^Tz)^2" /> و ضرایب <InlineMath math="\sqrt{2}" />
          </button>
          <button
            type="button"
            onClick={() => setTab('rbf')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'rbf'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. کرنل RBF، رابطه <InlineMath math="\gamma = \frac{1}{2\sigma^2}" /> و مثال پیش‌بینی
          </button>
          <button
            type="button"
            onClick={() => setTab('gram')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'gram'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. ماتریس گرام و شرط مرسر (PSD)
          </button>
        </div>

        {tab === 'poly' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-3">
                <div>
                  <div className="flex justify-between"><span><InlineMath math="x_1" /></span><span dir="ltr" className="font-mono font-bold">{x1}</span></div>
                  <input type="range" min={-3} max={4} step={1} value={x1} onChange={(e) => setX1(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span><InlineMath math="x_2" /></span><span dir="ltr" className="font-mono font-bold">{x2}</span></div>
                  <input type="range" min={-3} max={4} step={1} value={x2} onChange={(e) => setX2(parseInt(e.target.value, 10))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span><InlineMath math="z_1" /></span><span dir="ltr" className="font-mono font-bold">{z1}</span></div>
                  <input type="range" min={-3} max={4} step={1} value={z1} onChange={(e) => setZ1(parseInt(e.target.value, 10))} className="w-full accent-orange-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span><InlineMath math="z_2" /></span><span dir="ltr" className="font-mono font-bold">{z2}</span></div>
                  <input type="range" min={-3} max={4} step={1} value={z2} onChange={(e) => setZ2(parseInt(e.target.value, 10))} className="w-full accent-orange-600 cursor-pointer" />
                </div>
              </div>
              <div className="text-[11px] text-slate-600 leading-5">
                نکته علمی اسلاید ۵۳–۵۴: کرنل <InlineMath math="K_0" /> بدون ضرایب <InlineMath math="\sqrt{2}" /> برابر{' '}
                <span dir="ltr" className="font-mono font-bold">{k0Val.toFixed(0)}</span> است و با <InlineMath math="(1+x^Tz)^2" /> تفاوت دارد!
              </div>
            </div>
            <div className="lg:col-span-7 rounded-xl border border-orange-200 bg-orange-50/40 p-4 space-y-2">
              <div className="flex justify-between">
                <span>ضرب داخلی پایه <InlineMath math="x^T z" />:</span>
                <span dir="ltr" className="font-mono font-bold">{dot}</span>
              </div>
              <div className="flex justify-between">
                <span>روش مستقیم کرنل <InlineMath math="(1 + x^T z)^2" /> (بدون ساخت ۶ بعد):</span>
                <span dir="ltr" className="font-mono font-bold text-orange-700 text-sm">{implicitPoly}</span>
              </div>
              <div className="flex justify-between">
                <span>روش صریح <InlineMath math="\phi(x)^T \phi(z)" /> با ضرایب <InlineMath math="\sqrt{2}" />:</span>
                <span dir="ltr" className="font-mono font-bold text-emerald-700 text-sm">{explicitPoly.toFixed(0)}</span>
              </div>
              <div dir="ltr" className="font-mono text-[11px] bg-white rounded-lg p-2 border border-orange-100 text-slate-700 overflow-x-auto">
                φ(x) = [1, {(Math.SQRT2 * x1).toFixed(2)}, {(Math.SQRT2 * x2).toFixed(2)}, {x1 * x1}, {x2 * x2}, {(Math.SQRT2 * x1 * x2).toFixed(2)}]
              </div>
            </div>
          </div>
        )}

        {tab === 'rbf' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {/* x in [-3, 3], f in [-1.2, 1.2] */}
                <line x1={pad.l} y1={pad.t + plotH / 2} x2={W - pad.r} y2={pad.t + plotH / 2} stroke="#94a3b8" strokeWidth={1.2} />
                <line x1={pad.l + plotW / 2} y1={pad.t} x2={pad.l + plotW / 2} y2={H - pad.b} stroke="#cbd5e1" strokeWidth={1.2} />
                {/* f(x) = -exp(-gamma*(x+1)^2) + exp(-gamma*(x-1)^2) */}
                <path
                  d={Array.from({ length: 121 }, (_, i) => {
                    const x = -3 + i * 0.05;
                    const y = -Math.exp(-gamma * Math.pow(x + 1, 2)) + Math.exp(-gamma * Math.pow(x - 1, 2));
                    const px = pad.l + ((x + 3) / 6) * plotW;
                    const py = pad.t + ((1.15 - y) / 2.3) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                />
                {/* SVs at x=-1 (-1) and x=+1 (+1) */}
                <circle cx={pad.l + ((-1 + 3) / 6) * plotW} cy={pad.t + plotH / 2} r={5.5} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
                <circle cx={pad.l + ((1 + 3) / 6) * plotW} cy={pad.t + plotH / 2} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.5} />
                {/* Probe point */}
                <circle
                  cx={pad.l + ((xProbe + 3) / 6) * plotW}
                  cy={pad.t + ((1.15 - fRbf) / 2.3) * plotH}
                  r={5.5}
                  fill="#0f172a"
                  stroke="#fff"
                  strokeWidth={1.6}
                />
                {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                  <text key={v} x={pad.l + ((v + 3) / 6) * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5 tabular-nums">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب ضرب‌شونده <InlineMath math="\gamma" /> (بزرگ‌تر = گاوسی باریک‌تر):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{gamma.toFixed(1)}</span>
                </div>
                <input type="range" min={0.2} max={10} step={0.2} value={gamma} onChange={(e) => setGamma(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>نقطه آزمون <InlineMath math="x" /> (مثال جزوه: ۰٫۵):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{xProbe.toFixed(1)}</span>
                </div>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={xProbe} onChange={(e) => setXProbe(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>معادل <InlineMath math="\sigma = 1/\sqrt{2\gamma}" /> در اسلاید ۶۴:</span>
                  <span dir="ltr" className="font-mono font-bold">{sigmaEquiv.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>امتیاز <InlineMath math="f(x)" /> (با SV در −۱ و +۱):</span>
                  <span dir="ltr" className={`font-mono font-bold ${fRbf >= 0 ? 'text-blue-700' : 'text-rose-700'}`}>
                    {fRbf.toFixed(4)}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  وقتی <InlineMath math="\gamma" /> بزرگ است، اثر هر SV بسیار محلی می‌شود و نقاط دور امتیاز نزدیک صفر می‌گیرند.
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'gram' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">
              <div className="font-bold text-emerald-950">کرنل معتبر RBF روی دو نقطه با فاصله <InlineMath math="d" />:</div>
              <div className="space-y-1">
                <div className="flex justify-between"><span>فاصله دو نقطه <InlineMath math="d = \|x_1 - x_2\|" />:</span><span dir="ltr" className="font-mono font-bold">{rbfDist.toFixed(1)}</span></div>
                <input type="range" min={0} max={2.5} step={0.1} value={rbfDist} onChange={(e) => setRbfDist(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div dir="ltr" className="font-mono text-center bg-white rounded-lg p-2 border border-emerald-200 font-bold">
                K_rbf = [ 1.00 , {kRbf.toFixed(3)} ; {kRbf.toFixed(3)} , 1.00 ]
              </div>
              <div className="flex justify-between">
                <span>مقادیر ویژه:</span>
                <span dir="ltr" className="font-mono font-bold text-emerald-700">λ₁={rbfEig1.toFixed(3)}, λ₂={rbfEig2.toFixed(3)} ≥ 0 (PSD ✓)</span>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2.5">
              <div className="font-bold text-rose-950">آزمون ماتریس پیشنهادی غیرمعتبر اسلاید ۷۳:</div>
              <div className="space-y-1">
                <div className="flex justify-between"><span>درایه خارج قطر <InlineMath math="k_{12}" />:</span><span dir="ltr" className="font-mono font-bold">{badOffDiag.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={2.5} step={0.1} value={badOffDiag} onChange={(e) => setBadOffDiag(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div dir="ltr" className="font-mono text-center bg-white rounded-lg p-2 border border-rose-200 font-bold">
                K_test = [ 1.00 , {badOffDiag.toFixed(2)} ; {badOffDiag.toFixed(2)} , 1.00 ]
              </div>
              <div className="flex justify-between">
                <span>مقادیر ویژه (<InlineMath math="a=[1,-1]^T \Rightarrow a^T K a = 2\lambda_2" />):</span>
                <span dir="ltr" className={`font-mono font-bold ${badEig2 < 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
                  [{badEig1.toFixed(2)}, {badEig2.toFixed(2)}] {badEig2 < 0 ? '✗ نامعتبر' : '✓ PSD'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Kernel Ridge Regression & Structured Data (Set / String) Lab (Lesson 41)
   ============================================================================ */
export const KernelRidgeAndSetStringLab: React.FC = () => {
  const [tab, setTab] = useState<'krr' | 'structured'>('krr');
  // Tab 1: x1=1,y1=2 and x2=2,y2=4 with Linear Kernel K=[[1,2],[2,4]], lambda slider
  const [lam, setLam] = useState<number>(1.0);
  const [xNew, setXNew] = useState<number>(3.0);
  // Tab 2: Set & String Bigram Kernel
  const [setAStr, setSetAStr] = useState<string>('a,b,c');
  const [setBStr, setSetBStr] = useState<string>('b,c,d');
  const [str1, setStr1] = useState<string>('ABABA');
  const [str2, setStr2] = useState<string>('ABAAC');

  // Solve (K + lam I) alpha = y for K=[[1,2],[2,4]], y=[2,4]
  const m11 = 1 + lam;
  const m12 = 2;
  const m22 = 4 + lam;
  const det = m11 * m22 - m12 * m12;
  const alpha1 = (m22 * 2 - m12 * 4) / det;
  const alpha2 = (-m12 * 2 + m11 * 4) / det;
  const wPrimal = (1 * 2 + 2 * 4) / (1 * 1 + 2 * 2 + lam);
  const fPred = alpha1 * (1 * xNew) + alpha2 * (2 * xNew);

  // Set kernel calculation
  const { setA, setB, inter, setKVal } = useMemo(() => {
    const parse = (s: string) =>
      Array.from(
        new Set(
          s
            .split(/[,\s]+/)
            .map((t) => t.trim())
            .filter(Boolean)
        )
      );
    const a = parse(setAStr);
    const b = parse(setBStr);
    const bSet = new Set(b);
    const common = a.filter((item) => bSet.has(item));
    return { setA: a, setB: b, inter: common, setKVal: Math.pow(2, common.length) };
  }, [setAStr, setBStr]);

  // String bigram kernel calculation
  const { bigrams, stringKVal } = useMemo(() => {
    const clean1 = str1.trim().toUpperCase();
    const clean2 = str2.trim().toUpperCase();
    const c1: Record<string, number> = {};
    const c2: Record<string, number> = {};
    for (let i = 0; i < clean1.length - 1; i++) {
      const bg = clean1.slice(i, i + 2);
      c1[bg] = (c1[bg] || 0) + 1;
    }
    for (let i = 0; i < clean2.length - 1; i++) {
      const bg = clean2.slice(i, i + 2);
      c2[bg] = (c2[bg] || 0) + 1;
    }
    const keys = Array.from(new Set([...Object.keys(c1), ...Object.keys(c2)])).sort();
    let dotSum = 0;
    const rows = keys.map((bg) => {
      const v1 = c1[bg] || 0;
      const v2 = c2[bg] || 0;
      dotSum += v1 * v2;
      return { bg, v1, v2, prod: v1 * v2 };
    });
    return { bigrams: rows, stringKVal: dotSum };
  }, [str1, str2]);

  const W = 460;
  const H = 210;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی Kernel Ridge Regression و کرنل داده‌های غیربرداری (مجموعه و رشته)"
      caption="اثر λ را بر α = (K + λI)⁻¹y و انقباض خط رگرسیون (Shrinkage) روی مثال (1,2) و (2,4) ببینید، و در تب دوم Set Kernel و Bigram String Kernel را امتحان کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('krr')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'krr'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. حل Kernel Ridge (<InlineMath math="\alpha = (K+\lambda I)^{-1}y" />)
          </button>
          <button
            type="button"
            onClick={() => setTab('structured')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'structured'
                ? 'bg-orange-600 border-orange-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. Set Kernel (<InlineMath math="2^{|A\cap B|}" />) و Bigram String Kernel
          </button>
        </div>

        {tab === 'krr' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {/* Unregularized y = 2x */}
                <line
                  x1={pad.l}
                  y1={H - pad.b}
                  x2={pad.l + (3.5 / 3.5) * plotW}
                  y2={H - pad.b - (7 / 7.5) * plotH}
                  stroke="#94a3b8"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                />
                {/* Ridge line f(x) = wPrimal * x */}
                <line
                  x1={pad.l}
                  y1={H - pad.b}
                  x2={pad.l + plotW}
                  y2={H - pad.b - ((wPrimal * 3.5) / 7.5) * plotH}
                  stroke="#ea580c"
                  strokeWidth={2.5}
                />
                {/* Training points (1,2) and (2,4) */}
                <circle cx={pad.l + (1 / 3.5) * plotW} cy={H - pad.b - (2 / 7.5) * plotH} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.5} />
                <circle cx={pad.l + (2 / 3.5) * plotW} cy={H - pad.b - (4 / 7.5) * plotH} r={5.5} fill="#2563eb" stroke="#fff" strokeWidth={1.5} />
                {/* Predicted point (xNew, fPred) */}
                <circle cx={pad.l + (xNew / 3.5) * plotW} cy={H - pad.b - (fPred / 7.5) * plotH} r={6} fill="#ea580c" stroke="#fff" strokeWidth={1.8} />
                <text x={pad.l + 8} y={pad.t + 14} fontSize="10" fontWeight="bold" fill="#c2410c">
                  خط‌چین خاکستری: y=2x (بدون جریمه) | خط نارنجی: Ridge (w={wPrimal.toFixed(3)})
                </text>
                {[0, 1, 2, 3].map((v) => (
                  <text key={v} x={pad.l + (v / 3.5) * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    x={v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ضریب منظم‌سازی <InlineMath math="\lambda" /> (مثال جزوه: ۱):</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700">{lam.toFixed(2)}</span>
                </div>
                <input type="range" min={0.1} max={5} step={0.1} value={lam} onChange={(e) => setLam(parseFloat(e.target.value))} className="w-full accent-orange-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>ورودی جدید <InlineMath math="x_{\text{new}}" /> (مثال جزوه: ۳):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{xNew.toFixed(1)}</span>
                </div>
                <input type="range" min={0.5} max={3.5} step={0.5} value={xNew} onChange={(e) => setXNew(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span>ماتریس <InlineMath math="K" /> تکین است (<InlineMath math="\det(K)=0" />)، اما <InlineMath math="\det(K+\lambda I)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">{det.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>ضرایب دوگان <InlineMath math="(\alpha_1, \alpha_2)" />:</span>
                  <span dir="ltr" className="font-mono font-bold">({alpha1.toFixed(3)}, {alpha2.toFixed(3)})</span>
                </div>
                <div className="flex justify-between">
                  <span>پیش‌بینی <InlineMath math="f(x_{\text{new}}) = k_x^T\alpha = w x_{\text{new}}" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700 text-sm">{fPred.toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'structured' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <div className="font-bold text-slate-800">۱) Set Kernel (<InlineMath math="k(A,B)=2^{|A\cap B|}" />):</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">مجموعه A (با کاما):</label>
                  <input dir="ltr" value={setAStr} onChange={(e) => setSetAStr(e.target.value)} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-xs" />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">مجموعه B (با کاما):</label>
                  <input dir="ltr" value={setBStr} onChange={(e) => setSetBStr(e.target.value)} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-xs" />
                </div>
              </div>
              <div className="rounded-lg bg-orange-50/60 border border-orange-200 p-2.5 space-y-1 tabular-nums">
                <div className="flex justify-between"><span>اشتراک <InlineMath math="A \cap B" /> ({setA.length} و {setB.length} عضو):</span><span dir="ltr" className="font-mono font-bold">{`{${inter.join(', ')}}`}</span></div>
                <div className="flex justify-between"><span>تعداد زیرمجموعه مشترک <InlineMath math="2^{|A\cap B|}" />:</span><span dir="ltr" className="font-mono font-bold text-orange-700 text-sm">2^{inter.length} = {setKVal}</span></div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <div className="font-bold text-slate-800">۲) String Kernel با Bigram پیوسته:</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">رشته S1:</label>
                  <input dir="ltr" value={str1} onChange={(e) => setStr1(e.target.value)} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-xs" />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">رشته S2:</label>
                  <input dir="ltr" value={str2} onChange={(e) => setStr2(e.target.value)} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-xs" />
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-1 tabular-nums">
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {bigrams.map((r) => (
                    <span key={r.bg} className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px]">
                      {r.bg}: {r.v1}×{r.v2}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between pt-1">
                  <span>ضرب داخلی فراوانی Bigramها <InlineMath math="k(S_1,S_2)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-orange-700 text-sm">{stringKVal}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};
