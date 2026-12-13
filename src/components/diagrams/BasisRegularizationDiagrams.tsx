import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Basis Functions (Poly / Gaussian RBF / Sigmoid) & Overfitting Lab (Lesson 26)
   ============================================================================ */
export const BasisFunctionsAndPolyFitLab: React.FC = () => {
  const [tab, setTab] = useState<'poly' | 'basis' | 'u-curve'>('poly');
  const [degree, setDegree] = useState<number>(3);
  const [sigma, setSigma] = useState<number>(0.75);
  const [basisKind, setBasisKind] = useState<'gaussian' | 'sigmoid'>('gaussian');
  const [nSamples, setNSamples] = useState<number>(10);

  // Sample training points roughly along y = sin(1.3x) + 0.15x with mild noise
  const trainPts = useMemo(() => {
    const base = [
      { x: -2.0, y: -0.9 },
      { x: -1.5, y: -1.15 },
      { x: -1.0, y: -0.75 },
      { x: -0.5, y: -0.55 },
      { x: 0.0, y: 0.1 },
      { x: 0.5, y: 0.55 },
      { x: 1.0, y: 1.05 },
      { x: 1.5, y: 0.72 },
      { x: 2.0, y: 0.25 },
      { x: 2.3, y: 0.08 },
    ];
    return base.slice(0, Math.min(base.length, nSamples));
  }, [nSamples]);

  // Approximate fitted curves for degrees 0, 1, 3, 5, 7 for pedagogical clarity
  const evalPoly = (x: number, deg: number) => {
    if (deg === 0) return -0.06;
    if (deg === 1) return 0.42 * x - 0.05;
    if (deg <= 3) return 0.92 * x - 0.16 * Math.pow(x, 3) + 0.04;
    if (deg <= 5) return 0.96 * x - 0.21 * Math.pow(x, 3) + 0.015 * Math.pow(x, 5) + 0.08 * Math.sin(3.4 * x);
    // High-degree m=7 wiggly interpolation passing near points with wild inter-point oscillation
    return (
      0.92 * x -
      0.17 * Math.pow(x, 3) +
      0.01 * Math.pow(x, 5) +
      0.28 * Math.sin(5.2 * x) * (1 + 0.15 * x * x)
    );
  };

  const W = 460;
  const H = 210;
  const pad = { l: 40, r: 18, t: 18, b: 30 };
  const toX = (x: number) => pad.l + ((x - -2.5) / 5.0) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - -1.8) / 3.6) * (H - pad.t - pad.b);

  const polyPath = Array.from({ length: 100 }, (_, i) => {
    const x = -2.4 + (i / 99) * 4.8;
    const y = Math.max(-1.75, Math.min(1.75, evalPoly(x, degree)));
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  const truePath = Array.from({ length: 80 }, (_, i) => {
    const x = -2.4 + (i / 79) * 4.8;
    const y = Math.sin(1.25 * x);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  const centers = [-1.5, 0, 1.5];

  // U-curve values for degree m in 0..8
  const trainErr = (m: number) => Math.max(0.02, 0.72 * Math.exp(-0.45 * m));
  const testErr = (m: number) => {
    const under = 0.75 * Math.exp(-0.58 * m);
    const over = m > 3 ? 0.06 * Math.pow(m - 3, 2.2) * (12 / Math.max(6, nSamples)) : 0;
    return under + over + 0.08;
  };

  return (
    <FigureFrame
      title="آزمایشگاه توابع پایه (چندجمله‌ای، گاوسی و سیگموید) و منحنی پیچیدگی در برابر بیش‌برازش"
      caption="در تب ۱ درجه چندجمله‌ای m را از ۰ تا ۷ تغییر دهید و کم‌برازش و بیش‌برازش را ببینید؛ در تب ۲ توابع پایه گاوسی و سیگموید را مقایسه کنید؛ در تب ۳ منحنی U-شکل خطای آزمون بر حسب m را بررسی کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'poly' as const, label: '۱. درجه چندجمله‌ای (m = 0..7)' },
            { id: 'basis' as const, label: '۲. توابع پایه گاوسی و سیگموید' },
            { id: 'u-curve' as const, label: '۳. نمودار خطای آموزش و آزمون (شکل U)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'poly' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="#cbd5e1" strokeWidth={1} />
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <path d={truePath} fill="none" stroke="#10b981" strokeDasharray="5 3" strokeWidth={1.8} />
                <path d={polyPath} fill="none" stroke="#e11d48" strokeWidth={2.5} />
                {trainPts.map((p, idx) => (
                  <circle key={idx} cx={toX(p.x)} cy={toY(p.y)} r={4.2} fill="#0f172a" stroke="#fff" strokeWidth={1.2} />
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#047857">
                  سبز خط‌چین: روند واقعی | قرمز: مدل چندجمله‌ای درجه m = {degree}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>درجه چندجمله‌ای (<InlineMath math="m" />):</span>
                  <span className="font-mono font-bold text-rose-700">m = {degree}</span>
                </div>
                <input type="range" min={0} max={7} step={1} value={degree} onChange={(e) => setDegree(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[0, 1, 3, 5, 7].map((mVal) => (
                  <button
                    key={mVal}
                    type="button"
                    onClick={() => setDegree(mVal)}
                    className={`px-2.5 py-1 rounded border font-mono font-bold cursor-pointer ${
                      degree === mVal ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    m={mVal}
                  </button>
                ))}
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                {degree === 0 && 'm = 0: مدل فقط مقدار ثابتی پیش‌بینی می‌کند (یک خط افقی) — کم‌برازش شدید!'}
                {degree === 1 && 'm = 1: مدل خطی ساده است و فقط یک خط مستقیم می‌سازد (کم‌برازش برای روند خمیده).'}
                {(degree === 2 || degree === 3) && 'm = 3: مدل انعطاف مناسبی دارد و روند خمیده واقعی داده‌ها را بدون نوسان‌های کاذب دنبال می‌کند.'}
                {degree >= 4 && degree <= 5 && 'm = 5: پیچ‌وخم‌های مدل زیاد شده و شروع به پیروی از جزئیات محلی نقاط آموزشی می‌کند.'}
                {degree >= 6 && 'm = 7: بیش‌برازش (Overfitting)! منحنی از نزدیک نقاط رد می‌شود اما بین نقاط نوسان‌های شدید دارد و روی داده جدید ضعیف است.'}
              </div>
            </div>
          </div>
        )}

        {tab === 'basis' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {centers.map((c, idx) => {
                  const colors = ['#0284c7', '#059669', '#d97706'];
                  const pth = Array.from({ length: 85 }, (_, i) => {
                    const x = -2.5 + (i / 84) * 5.0;
                    const val =
                      basisKind === 'gaussian'
                        ? Math.exp(-Math.pow(x - c, 2) / (2 * sigma * sigma))
                        : 1 / (1 + Math.exp(-(x - c) / Math.max(0.15, sigma)));
                    const py = H - pad.b - val * (H - pad.t - pad.b - 18);
                    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ');
                  return <path key={idx} d={pth} fill="none" stroke={colors[idx]} strokeWidth={2.3} />;
                })}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#334155">
                  سه تابع پایه با مراکز c₁ = -1.5 , c₂ = 0 , c₃ = +1.5
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBasisKind('gaussian')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    basisKind === 'gaussian' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  توابع گاوسی / RBF
                </button>
                <button
                  type="button"
                  onClick={() => setBasisKind('sigmoid')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg border font-bold cursor-pointer ${
                    basisKind === 'sigmoid' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  توابع سیگموید
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>{basisKind === 'gaussian' ? <>پهنای تابع (<InlineMath math="\sigma_j" />):</> : <>مقیاس گذار (<InlineMath math="s_j" />):</>}</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">{sigma.toFixed(2)}</span>
                </div>
                <input type="range" min={0.25} max={1.6} step={0.05} value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                مدل پیش‌بینی <InlineMath math="f(x; \mathbf{w}) = w_0 + \sum_{j=1}^m w_j \phi_j(x)" /> را با ترکیب خطی همین توابع پایه می‌سازد؛ بنابراین با وجود غیرخطی بودن <InlineMath math="\phi_j(x)" />، همچنان یک <strong>مدل خطی در پارامترها</strong> محسوب می‌شود.
              </div>
            </div>
          </div>
        )}

        {tab === 'u-curve' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((m) => {
                  const cx = pad.l + (m / 8) * (W - pad.l - pad.r);
                  return (
                    <text key={m} x={cx} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                      {m}
                    </text>
                  );
                })}
                <path
                  d={Array.from({ length: 9 }, (_, m) => {
                    const cx = pad.l + (m / 8) * (W - pad.l - pad.r);
                    const cy = H - pad.b - Math.min(1, trainErr(m) / 1.5) * (H - pad.t - pad.b);
                    return `${m === 0 ? 'M' : 'L'}${cx.toFixed(1)},${cy.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2.4}
                />
                <path
                  d={Array.from({ length: 9 }, (_, m) => {
                    const cx = pad.l + (m / 8) * (W - pad.l - pad.r);
                    const cy = H - pad.b - Math.min(1, testErr(m) / 1.5) * (H - pad.t - pad.b);
                    return `${m === 0 ? 'M' : 'L'}${cx.toFixed(1)},${cy.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth={2.5}
                />
                <text x={pad.l + 10} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#be123c">
                  قرمز (شکل U): خطای آزمون (E_gen) | آبی: خطای آموزش (E_train)
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد نمونه‌های آموزشی (<InlineMath math="n" />):</span>
                  <span className="font-mono font-bold text-emerald-700">{nSamples}</span>
                </div>
                <input type="range" min={5} max={10} step={1} value={nSamples} onChange={(e) => setNSamples(parseInt(e.target.value, 10))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5 leading-6 text-slate-700">
                <div>• <strong>پیچیدگی خیلی کم:</strong> کم‌برازش (Underfitting)</div>
                <div>• <strong>پیچیدگی مناسب (کف U):</strong> تعادل بهتر میان برازش و تعمیم</div>
                <div>• <strong>پیچیدگی خیلی زیاد:</strong> بیش‌برازش (Overfitting)؛ با کم شدن داده <InlineMath math="n" /> اوج خطای آزمون بسیار شدیدتر می‌شود!</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. K-Fold Cross-Validation & Ridge Regularization Shrinkage Lab (Lesson 27)
   ============================================================================ */
export const CrossValidationAndRidgeLab: React.FC = () => {
  const [tab, setTab] = useState<'cv' | 'ridge'>('cv');
  const [kFolds, setKFolds] = useState<number>(5);
  const [activeFold, setActiveFold] = useState<number>(0);

  // Ridge lambda (expressed via log10 lambda from -5 to +2, or -18 style)
  const [logLam, setLogLam] = useState<number>(-1.5);
  const lambda = Math.pow(10, logLam);

  // Slide 25 table
  const slide25Rows = [
    { m: 1, cvMse: '0.30', note: 'کمترین خطا و مدل پایدار ✓' },
    { m: 3, cvMse: '1.45', note: 'کمی انعطاف بیشتر' },
    { m: 5, cvMse: '45.44', note: 'شروع بیش‌برازش شدید' },
    { m: 7, cvMse: '31759', note: 'انفجار خطا به دلیل نوسانات شدید در نقاط تست!' },
  ];

  // For m=9 Ridge shrinkage visualization: weight magnitudes shrink smoothly with lambda
  const rawWeights = [0.4, 2.5, -18, 95, -240, 380, -310, 140, -35];
  const shrunkWeights = rawWeights.map((w, idx) => {
    const scale = 1 / (1 + lambda * (1 + idx * 1.4) * 3.5);
    return w * scale;
  });
  const maxAbsW = Math.max(...shrunkWeights.map((w) => Math.abs(w)));

  const W = 450;
  const H = 185;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (x: number) => pad.l + ((x - -2.2) / 4.4) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - -1.7) / 3.4) * (H - pad.t - pad.b);

  const ridgeCurve = Array.from({ length: 90 }, (_, i) => {
    const x = -2.1 + (i / 89) * 4.2;
    const shrink = 1 / (1 + lambda * 4.5);
    const overShrink = lambda > 3 ? 1 / (1 + (lambda - 3) * 0.6) : 1;
    // As lambda grows from 0 -> moderate -> huge: wiggle disappears first, then slope flattens toward 0
    const y =
      overShrink * (0.9 * Math.sin(1.2 * x)) +
      shrink * 0.42 * Math.sin(5.8 * x);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(Math.max(-1.6, Math.min(1.6, y))).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز اعتبارسنجی متقاطع (K-Fold CV) و مهار انفجار وزن‌ها با منظم‌سازی ریج"
      caption="در تب ۱ نحوه چرخش بخش اعتبارسنجی در K-Fold CV و مثال عددی اسلاید ۲۵ را ببینید. در تب ۲ اسلایدر λ را تغییر دهید تا مهار وزن‌های نجومی در چندجمله‌ای درجه ۹ را مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('cv')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'cv' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. اعتبارسنجی متقاطع K-Fold و مثال درجه ۵/۷
          </button>
          <button
            type="button"
            onClick={() => setTab('ridge')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'ridge' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. منظم‌سازی ریج (L₂) و مهار رشد وزن‌ها
          </button>
        </div>

        {tab === 'cv' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">تقسیم داده‌های آموزشی به K = {kFolds} بخش (Fold):</span>
                <div className="flex gap-1.5">
                  {[3, 5, 10].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        setKFolds(k);
                        setActiveFold(0);
                      }}
                      className={`px-2.5 py-1 rounded border font-mono font-bold cursor-pointer ${
                        kFolds === k ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      K={k}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3">
                <div className="text-[11px] text-slate-500 mb-1">روی هر تکرار (Iteration) کلیک کنید تا بخش اعتبارسنجی جابجا شود:</div>
                {Array.from({ length: Math.min(kFolds, 5) }, (_, rowIdx) => (
                  <button
                    key={rowIdx}
                    type="button"
                    onClick={() => setActiveFold(rowIdx)}
                    className={`w-full flex items-center gap-1.5 p-1 rounded-lg cursor-pointer transition-colors ${
                      activeFold === rowIdx ? 'bg-emerald-50 ring-1 ring-emerald-400' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-16 text-right font-mono font-bold text-slate-600">دور {rowIdx + 1}:</span>
                    <div className="flex-1 flex gap-1">
                      {Array.from({ length: kFolds }, (_, fIdx) => (
                        <div
                          key={fIdx}
                          className={`flex-1 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
                            fIdx === rowIdx ? 'bg-amber-500 text-white' : 'bg-emerald-100 text-emerald-900'
                          }`}
                        >
                          {fIdx === rowIdx ? 'Val' : 'Train'}
                        </div>
                      ))}
                    </div>
                  </button>
                ))}
                {kFolds === 10 && <div className="text-center text-slate-400 text-[11px]">(نمایش ۵ تکرار نخست از ۱۰ تکرار)</div>}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
              <div className="font-bold text-slate-900">مثال واقعی اسلاید ۲۵ (5-Fold CV روی چندجمله‌ای‌ها):</div>
              <div className="divide-y divide-slate-200 bg-white rounded-lg border border-slate-200">
                {slide25Rows.map((r) => (
                  <div key={r.m} className="flex items-center justify-between px-3 py-2 tabular-nums">
                    <span className="font-mono font-bold text-slate-800">m = {r.m}</span>
                    <span dir="ltr" className={`font-mono font-bold ${r.m === 1 ? 'text-emerald-700' : r.m >= 5 ? 'text-rose-700' : 'text-slate-700'}`}>
                      MSE = {r.cvMse}
                    </span>
                    <span className="text-[11px] text-slate-500">{r.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="#cbd5e1" />
                <path d={ridgeCurve} fill="none" stroke="#059669" strokeWidth={2.6} />
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#065f46">
                  منحنی ریج با جریمه λ = {lambda < 0.01 ? lambda.toExponential(1) : lambda.toFixed(2)} | حداکثر |wⱼ| ≈ {maxAbsW.toFixed(1)}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تنظیم ابرپارامتر (<InlineMath math="\log_{10}\lambda" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">
                    λ = {lambda < 0.01 ? lambda.toExponential(1) : lambda.toFixed(2)}
                  </span>
                </div>
                <input type="range" min={-4} max={1.8} step={0.1} value={logLam} onChange={(e) => setLogLam(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                {logLam <= -2.5 && 'λ → 0: جریمه بی‌اثر است؛ وزن‌های m=9 به شدت بزرگ شده و مدل دچار بیش‌برازش شدید و نوسان وحشتناک می‌شود!'}
                {logLam > -2.5 && logLam <= 0.3 && 'مقدار بهینه λ: تعادل ایده‌آل میان سادگی مدل و دقت برازش! نوسان‌های کاذب مهار شده‌اند.'}
                {logLam > 0.3 && 'λ خیلی بزرگ: جریمه بر خطای داده غالب می‌شود؛ وزن‌ها به سمت صفر میل می‌کنند (w → 0) و مدل دچار کم‌برازش می‌شود.'}
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Bias-Variance Trade-off & Error Decomposition Lab (Lesson 28)
   ============================================================================ */
export const BiasVarianceDecompositionLab: React.FC = () => {
  const [complexity, setComplexity] = useState<number>(4.5);

  const bias2 = 1.35 * Math.exp(-0.42 * complexity);
  const variance = 0.03 * Math.exp(0.45 * complexity);
  const noise = 0.18;
  const totalError = bias2 + variance + noise;

  const W = 450;
  const H = 195;
  const pad = { l: 40, r: 18, t: 18, b: 30 };
  const toX = (c: number) => pad.l + ((c - 1) / 8) * (W - pad.l - pad.r);
  const toY = (e: number) => H - pad.b - Math.min(1, e / 2.2) * (H - pad.t - pad.b);

  const makePath = (fn: (c: number) => number) =>
    Array.from({ length: 65 }, (_, i) => {
      const c = 1 + (i / 64) * 8;
      return `${i === 0 ? 'M' : 'L'}${toX(c).toFixed(1)},${toY(fn(c)).toFixed(1)}`;
    }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز موازنه بایاس و واریانس: Expected Error = Bias² + Variance + Noise"
      caption="پیچیدگی فضای فرضیه را از کم (سمت چپ: بایاس بالا / کم‌برازش) تا زیاد (سمت راست: واریانس بالا / بیش‌برازش) تغییر دهید و نقطه بهینه مجموع خطای کل را ببینید."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
            <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />

            {/* Noise floor */}
            <line x1={pad.l} y1={toY(noise)} x2={W - pad.r} y2={toY(noise)} stroke="#94a3b8" strokeDasharray="4 3" strokeWidth={1.6} />

            <path d={makePath((c) => 1.35 * Math.exp(-0.42 * c))} fill="none" stroke="#0284c7" strokeWidth={2.2} />
            <path d={makePath((c) => 0.03 * Math.exp(0.45 * c))} fill="none" stroke="#e11d48" strokeWidth={2.2} />
            <path d={makePath((c) => 1.35 * Math.exp(-0.42 * c) + 0.03 * Math.exp(0.45 * c) + noise)} fill="none" stroke="#0f172a" strokeWidth={2.8} />

            <line x1={toX(complexity)} y1={pad.t} x2={toX(complexity)} y2={H - pad.b} stroke="#059669" strokeDasharray="3 3" strokeWidth={1.5} />
            <circle cx={toX(complexity)} cy={toY(totalError)} r={5} fill="#0f172a" stroke="#fff" strokeWidth={1.5} />
            <circle cx={toX(complexity)} cy={toY(bias2)} r={4} fill="#0284c7" />
            <circle cx={toX(complexity)} cy={toY(variance)} r={4} fill="#e11d48" />

            <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#0f172a">
              سیاه: خطای کل | آبی: Bias² | قرمز: Variance | خط‌چین: نویز σ²
            </text>
            <text x={pad.l + 10} y={H - pad.b + 15} fontSize="10" fill="#0369a1">
              کم‌پیچیده (بایاس بالا)
            </text>
            <text x={W - pad.r - 10} y={H - pad.b + 15} textAnchor="end" fontSize="10" fill="#be123c">
              پرپیچیده (واریانس بالا)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>پیچیدگی فضای فرضیه (<InlineMath math="\mathcal{H}" />):</span>
              <span dir="ltr" className="font-mono font-bold text-emerald-700">{complexity.toFixed(1)}</span>
            </div>
            <input type="range" min={1} max={9} step={0.2} value={complexity} onChange={(e) => setComplexity(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-1.5 tabular-nums">
            <div className="flex justify-between"><span>مجذور بایاس (<InlineMath math="\text{Bias}^2" />):</span><span dir="ltr" className="font-mono font-bold text-blue-700">{bias2.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>واریانس (<InlineMath math="\text{Variance}" />):</span><span dir="ltr" className="font-mono font-bold text-rose-700">{variance.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>نویز تقلیل‌ناپذیر (<InlineMath math="\sigma_{\text{noise}}^2" />):</span><span dir="ltr" className="font-mono font-bold text-slate-600">{noise.toFixed(2)}</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
              <span>خطای کل تعمیم:</span>
              <span dir="ltr" className="font-mono text-slate-950">{totalError.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Yaser Abu-Mostafa Sine Case Study (N=2, H0 vs H1 vs Regularized H1) (Lesson 29)
   ============================================================================ */
export const AbuMostafaSineCaseStudyLab: React.FC = () => {
  const [modelType, setModelType] = useState<'h0' | 'h1' | 'h1reg'>('h0');
  const [seed, setSeed] = useState<number>(1);
  const [logLam, setLogLam] = useState<number>(-0.4);

  // Deterministic pseudo-random generator for N=2 sample pairs on [-1, 1]
  const sampledLines = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number; a: number; b: number }[] = [];
    for (let k = 0; k < 14; k++) {
      const s1 = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453;
      const s2 = Math.sin(seed * 93.989 + k * 41.123) * 24634.6345;
      const x1 = -0.92 + ((s1 - Math.floor(s1)) * 1.84);
      const x2 = -0.92 + ((s2 - Math.floor(s2)) * 1.84);
      const y1 = Math.sin(Math.PI * x1);
      const y2 = Math.sin(Math.PI * x2);

      if (modelType === 'h0') {
        lines.push({ x1, y1, x2, y2, a: 0, b: 0.5 * (y1 + y2) });
      } else {
        const lam = modelType === 'h1' ? 0 : Math.pow(10, logLam);
        const dx = Math.abs(x2 - x1) < 0.08 ? (x2 >= x1 ? 0.08 : -0.08) : x2 - x1;
        // Shrink slope a toward 0 with Ridge lambda
        const rawA = (y2 - y1) / dx;
        const clampedRawA = Math.max(-3.2, Math.min(3.2, rawA));
        const a = clampedRawA / (1 + lam * 2.2);
        const b = 0.5 * (y1 + y2 - a * (x1 + x2));
        lines.push({ x1, y1, x2, y2, a, b });
      }
    }
    return lines;
  }, [modelType, seed, logLam]);

  // Exact Slide 58 / 62 values + smooth interpolation for regularized H1
  const stats = useMemo(() => {
    if (modelType === 'h0') {
      return { bias: 0.50, variance: 0.25, total: 0.75, label: 'مدل ثابت H₀ : h(x) = b' };
    }
    if (modelType === 'h1') {
      return { bias: 0.21, variance: 1.69, total: 1.90, label: 'مدل خطی بدون منظم‌سازی H₁ : h(x) = ax + b' };
    }
    const lam = Math.pow(10, logLam);
    // At slide optimum logLam ≈ -0.4 -> bias ≈ 0.23, variance ≈ 0.33, total ≈ 0.56
    const t = Math.min(1, lam / 3.0);
    const bias = 0.21 + 0.29 * Math.pow(t, 0.75);
    const variance = 1.69 / (1 + lam * 10.5);
    return {
      bias: Number(bias.toFixed(2)),
      variance: Number(variance.toFixed(2)),
      total: Number((bias + variance).toFixed(2)),
      label: 'برنده نهایی: مدل خطی منظم‌شده H₁ + Ridge',
    };
  }, [modelType, logLam]);

  const W = 450;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (x: number) => pad.l + ((x - -1) / 2) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - -1.7) / 3.4) * (H - pad.t - pad.b);

  const sinPath = Array.from({ length: 85 }, (_, i) => {
    const x = -1 + (i / 84) * 2;
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(Math.sin(Math.PI * x)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز مثال مشهور y = sin(πx) با N = 2 نمونه (اسلایدهای یاسر ابومصطفی)"
      caption="برای هر سه مدل (H₀ خط افقی، H₁ خط شیب‌دار بدون جریمه و H₁ منظم‌شده)، ۱۴ بار به‌طور تصادفی فقط ۲ نقطه نمونه کشیده شده است؛ خطوط خاکستری پراکندگی فرضیه‌ها (واریانس) را نشان می‌دهند!"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setModelType('h0')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              modelType === 'h0' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. مدل ثابت H₀ : h(x) = b
          </button>
          <button
            type="button"
            onClick={() => setModelType('h1')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              modelType === 'h1' ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. خطی بدون جریمه H₁ : ax + b
          </button>
          <button
            type="button"
            onClick={() => setModelType('h1reg')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              modelType === 'h1reg' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۳. خطی منظم‌شده H₁ + Ridge (برنده!)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200 overflow-hidden">
              <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="#cbd5e1" strokeWidth={1.2} />
              {/* Grey sampled hypotheses f_D(x) */}
              {sampledLines.map((ln, idx) => (
                <line
                  key={idx}
                  x1={toX(-1)}
                  y1={toY(Math.max(-1.65, Math.min(1.65, ln.a * -1 + ln.b)))}
                  x2={toX(1)}
                  y2={toY(Math.max(-1.65, Math.min(1.65, ln.a * 1 + ln.b)))}
                  stroke="#94a3b8"
                  strokeOpacity={0.45}
                  strokeWidth={1.6}
                />
              ))}
              {/* Average hypothesis g_bar(x) = 0 */}
              <line x1={toX(-1)} y1={toY(0)} x2={toX(1)} y2={toY(0)} stroke="#d97706" strokeWidth={2.2} strokeDasharray="5 3" />
              {/* True y = sin(pi x) */}
              <path d={sinPath} fill="none" stroke="#0f172a" strokeWidth={2.5} />
              <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#0f172a">
                سیاه: y = sin(πx) | نارنجی: میانگین فرضیه‌ها ḡ(x)=0 | خاکستری: نوار واریانس
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            {modelType === 'h1reg' && (
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تنظیم جریمه منظم‌سازی (<InlineMath math="\ln \lambda" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">λ ≈ {Math.pow(10, logLam).toFixed(2)}</span>
                </div>
                <input type="range" min={-2.5} max={1.2} step={0.1} value={logLam} onChange={(e) => setLogLam(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
            )}

            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="w-full py-1.5 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer"
            >
              نمونه‌برداری مجدد از ۲ نقطه تصادفی (N = 2)
            </button>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-1.5 tabular-nums">
              <div className="font-bold text-slate-900">{stats.label}</div>
              <div className="flex justify-between"><span>بایاس (Bias):</span><span dir="ltr" className="font-mono font-bold text-blue-700">{stats.bias.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>واریانس (Variance):</span><span dir="ltr" className="font-mono font-bold text-rose-700">{stats.variance.toFixed(2)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
                <span>خطای کل تعمیم (Total):</span>
                <span dir="ltr" className={`font-mono ${stats.total <= 0.65 ? 'text-emerald-700' : stats.total >= 1.2 ? 'text-rose-700' : 'text-blue-700'}`}>
                  {stats.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
