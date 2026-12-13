import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

const gaussianPdfLocal = (x: number, mu: number, sigma: number) => {
  const s = Math.max(0.08, sigma);
  return (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-Math.pow(x - mu, 2) / (2 * s * s));
};

/* ============================================================================
   1. Density Estimation (Parametric vs Nonparametric) & MLE 1D Mean Shifting
   ============================================================================ */
export const DensityAndMleShiftSim: React.FC = () => {
  const [tab, setTab] = useState<'paradigm' | 'mle-shift'>('mle-shift');
  const [mu, setMu] = useState<number>(3.2);
  const [bandwidth, setBandwidth] = useState<number>(0.45);

  // Sample points matching PDF pages 2-4 around x in [1.5 .. 4.5], mean = 3.0
  const obsPoints = [1.8, 2.3, 2.7, 3.0, 3.1, 3.4, 3.7, 4.0];
  const sampleMean = obsPoints.reduce((a, b) => a + b, 0) / obsPoints.length; // 3.0

  // For Tab 1: bimodal observed data to contrast Parametric Normal vs Nonparametric KDE
  const bimodalPts = [1.6, 1.9, 2.1, 2.3, 4.9, 5.1, 5.4, 5.7];
  const bimodalMean = bimodalPts.reduce((a, b) => a + b, 0) / bimodalPts.length;
  const bimodalStd = Math.sqrt(
    bimodalPts.reduce((s, v) => s + Math.pow(v - bimodalMean, 2), 0) / bimodalPts.length
  );

  const W = 500;
  const H = 225;
  const pad = { l: 42, r: 20, t: 18, b: 32 };
  const xMin = 0.5;
  const xMax = 7.0;
  const toX = (v: number) => pad.l + ((v - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (d: number, maxD = 0.52) => H - pad.b - (d / maxD) * (H - pad.t - pad.b);

  // Compute Likelihood and Log-Likelihood at current mu (sigma = 1)
  const logLikAt = (m: number) =>
    obsPoints.reduce((acc, xi) => acc + Math.log(gaussianPdfLocal(xi, m, 1)), 0);
  const likAt = (m: number) => Math.exp(logLikAt(m));

  const currentLogL = logLikAt(mu);
  const currentLik = likAt(mu);
  const maxLogL = logLikAt(sampleMean);
  const maxLik = likAt(sampleMean);

  const curveGaussianShift = Array.from({ length: 85 }, (_, i) => {
    const x = xMin + (i / 84) * (xMax - xMin);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(gaussianPdfLocal(x, mu, 1), 0.48).toFixed(1)}`;
  }).join(' ');

  const logCurvePath = useMemo(() => {
    const minL = logLikAt(0.8);
    const span = Math.max(1, maxLogL - minL);
    return Array.from({ length: 65 }, (_, i) => {
      const th = 0.8 + (i / 64) * 5.2;
      const val = logLikAt(th);
      const px = pad.l + ((th - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
      const py = 128 - ((val - minL) / span) * 95;
      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const paramBimodalPath = Array.from({ length: 85 }, (_, i) => {
    const x = xMin + (i / 84) * (xMax - xMin);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(gaussianPdfLocal(x, bimodalMean, bimodalStd), 0.55).toFixed(1)}`;
  }).join(' ');

  const kdePath = Array.from({ length: 85 }, (_, i) => {
    const x = xMin + (i / 84) * (xMax - xMin);
    const val =
      bimodalPts.reduce((s, xi) => s + gaussianPdfLocal(x, xi, bandwidth), 0) / bimodalPts.length;
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(val, 0.55).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="شبیه‌ساز برآورد چگالی (پارامتریک در برابر ناپارامتریک) و جابجایی منحنی در MLE"
      caption="در تب اول ببینید چطور جابجایی میانگین μ ارتفاع ستون‌های احتمال نقاط را تغییر می‌دهد و قله تابع لگاریتم-بیشماری دقیقاً روی بهترین انطباق می‌نشیند. در تب دوم تفاوت مدل پارامتریک و ناپارامتریک را مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('mle-shift')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'mle-shift'
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
            }`}
          >
            انطباق منحنی نرمال روی داده‌ها و قله MLE
          </button>
          <button
            type="button"
            onClick={() => setTab('paradigm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
              tab === 'paradigm'
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
            }`}
          >
            مقایسه رویکرد پارامتریک و ناپارامتریک
          </button>
        </div>

        {tab === 'mle-shift' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-3">
              {/* Top SVG: Shifted Gaussian + vertical likelihood segments */}
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                {[1, 2, 3, 4, 5, 6].map((v) => (
                  <text key={v} x={toX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                {obsPoints.map((xi, idx) => {
                  const pVal = gaussianPdfLocal(xi, mu, 1);
                  return (
                    <g key={idx}>
                      <line
                        x1={toX(xi)}
                        y1={H - pad.b}
                        x2={toX(xi)}
                        y2={toY(pVal, 0.48)}
                        stroke={Math.abs(mu - sampleMean) < 0.35 ? '#059669' : '#dc2626'}
                        strokeWidth={1.9}
                      />
                      <circle cx={toX(xi)} cy={H - pad.b} r={4} fill="#0f172a" />
                    </g>
                  );
                })}
                <path d={curveGaussianShift} fill="none" stroke="#2563eb" strokeWidth={2.5} />
                <line x1={toX(mu)} y1={pad.t} x2={toX(mu)} y2={H - pad.b} stroke="#2563eb" strokeDasharray="4 3" strokeWidth={1.4} />
                <text x={toX(mu)} y={pad.t - 3} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
                  μ = {mu.toFixed(2)}
                </text>
              </svg>

              {/* Bottom SVG: Log-Likelihood L(theta) */}
              <svg viewBox={`0 0 ${W} 150`} className="w-full h-auto bg-slate-50/70 rounded-xl border border-slate-200">
                <line x1={pad.l} y1={128} x2={W - pad.r} y2={128} stroke="#64748b" strokeWidth={1.2} />
                {[1, 2, 3, 4, 5, 6].map((v) => (
                  <text key={v} x={toX(v)} y={143} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <path d={logCurvePath} fill="none" stroke="#d97706" strokeWidth={2.4} />
                <line x1={toX(sampleMean)} y1={22} x2={toX(sampleMean)} y2={128} stroke="#059669" strokeDasharray="4 3" />
                <circle cx={toX(sampleMean)} cy={33} r={4.5} fill="#059669" />
                <circle
                  cx={toX(mu)}
                  cy={128 - ((currentLogL - logLikAt(0.8)) / Math.max(1, maxLogL - logLikAt(0.8))) * 95}
                  r={5.5}
                  fill="#dc2626"
                  stroke="#fff"
                  strokeWidth={1.5}
                />
                <text x={pad.l + 8} y={20} fontSize="10.5" fontWeight="bold" fill="#92400e">
                  منحنی مقعر لگاریتم-بیشماری L(θ) و نقطه بهینه سراسری θ̂_ML = {sampleMean.toFixed(1)}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span>جابجا کردن میانگین مدل (<InlineMath math="\mu" /> یا <InlineMath math="\theta" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-blue-700">{mu.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={5.5}
                  step={0.1}
                  value={mu}
                  onChange={(e) => setMu(parseFloat(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={() => setMu(sampleMean)}
                className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                پرش به بیشینه سراسری (θ̂_ML = 3.0)
              </button>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 text-xs tabular-nums">
                <div className="flex justify-between">
                  <span>بیشماری احتمال <InlineMath math="p(\mathcal{D}\mid\mu)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-900">{currentLik.toExponential(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>بیشینه ممکن <InlineMath math="p(\mathcal{D}\mid\hat{\mu}_{ML})" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-700">{maxLik.toExponential(2)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1.5">
                  <span>لگاریتم-بیشماری <InlineMath math="\mathcal{L}(\mu)" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-800">{currentLogL.toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-6">
                توجه کنید عدد احتمال حاصل‌ضرب حدود <span dir="ltr" className="font-mono">10⁻⁵</span> بسیار کوچک است (خطر Underflow برای داده‌های زیاد)، اما لگاریتم آن عددی معمولی و خوش‌رفتار (<InlineMath math="\mathcal{L}(\mu)" />) است که شیب آن دقیقاً در <InlineMath math="\hat{\mu}_{ML}=3.0" /> صفر می‌شود.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                {[1, 2, 3, 4, 5, 6].map((v) => (
                  <text key={v} x={toX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <path d={paramBimodalPath} fill="none" stroke="#d97706" strokeWidth={2.4} strokeDasharray="6 3" />
                <path d={kdePath} fill="none" stroke="#0284c7" strokeWidth={2.8} />
                {bimodalPts.map((xi, i) => (
                  <circle key={i} cx={toX(xi)} cy={H - pad.b} r={4.5} fill="#0f172a" />
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill="#b45309">
                  خط‌چین نارنجی: رویکرد پارامتریک (فرض یک توزیع نرمال)
                </text>
                <text x={pad.l + 8} y={pad.t + 28} fontSize="10.5" fontWeight="bold" fill="#0369a1">
                  خط آبی: رویکرد ناپارامتریک (ساخته‌شده مستقیماً از داده‌ها)
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>پهنای هموارسازی در ناپارامتریک:</span>
                  <span dir="ltr" className="font-mono font-bold text-sky-700">{bandwidth.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={1.2}
                  step={0.05}
                  value={bandwidth}
                  onChange={(e) => setBandwidth(parseFloat(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 leading-6 text-slate-700">
                <div>• <strong>پارامتریک:</strong> فقط دو پارامتر (<InlineMath math="\mu, \sigma" />) دارد، اما اگر داده واقعاً دو قله‌ای باشد، مدل تک‌نرمال آن را از دست می‌دهد.</div>
                <div>• <strong>ناپارامتریک:</strong> فرم ثابتی فرض نمی‌گیرد و شکل چگالی مستقیماً از کنار هم گذاشتن خود نمونه‌ها ساخته می‌شود.</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. MLE in Basic Distributions: Bernoulli, Multinomial & Gaussian
   ============================================================================ */
export const MleDistributionsSim: React.FC = () => {
  const [dist, setDist] = useState<'bernoulli' | 'multinomial' | 'gaussian'>('bernoulli');

  // Bernoulli state
  const [nTotal, setNTotal] = useState<number>(3);
  const [mHeads, setMHeads] = useState<number>(3);

  // Multinomial state (3 states)
  const [c1, setC1] = useState<number>(5);
  const [c2, setC2] = useState<number>(3);
  const [c3, setC3] = useState<number>(2);

  // Gaussian sample scale
  const [sampleSizeN, setSampleSizeN] = useState<number>(5);

  const safeHeads = Math.min(mHeads, nTotal);
  const thetaML = safeHeads / nTotal;

  const W = 440;
  const H = 195;
  const pad = { l: 42, r: 18, t: 18, b: 30 };

  const bernPath = useMemo(() => {
    const fn = (t: number) => {
      const safe = Math.min(0.999, Math.max(0.001, t));
      return Math.pow(safe, safeHeads) * Math.pow(1 - safe, nTotal - safeHeads);
    };
    const maxV = Math.max(1e-6, fn(Math.min(0.999, Math.max(0.001, thetaML))));
    return Array.from({ length: 81 }, (_, i) => {
      const t = i / 80;
      const px = pad.l + t * (W - pad.l - pad.r);
      const py = H - pad.b - (fn(t) / maxV) * (H - pad.t - pad.b);
      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nTotal, safeHeads]);

  // Multinomial totals
  const multN = c1 + c2 + c3;
  const p1 = c1 / multN;
  const p2 = c2 / multN;
  const p3 = c3 / multN;

  // Gaussian synthetic samples up to 20
  const baseVals = [4.2, 5.8, 3.6, 6.1, 5.3, 4.7, 5.5, 4.1, 6.4, 4.9, 5.1, 3.9, 5.9, 4.4, 5.7, 5.0, 4.6, 6.2, 4.8, 5.2];
  const activeVals = baseVals.slice(0, sampleSizeN);
  const gMean = activeVals.reduce((a, b) => a + b, 0) / activeVals.length;
  const sse = activeVals.reduce((s, v) => s + Math.pow(v - gMean, 2), 0);
  const varML = sse / activeVals.length;
  const varUnbiased = activeVals.length > 1 ? sse / (activeVals.length - 1) : varML;

  return (
    <FigureFrame
      title="شبیه‌ساز برآوردگر MLE در سه توزیع پایه‌ای (برنولی، چندجمله‌ای و نرمال)"
      caption="در توزیع برنولی حالت ۳ شیر از ۳ پرتاب (بیش‌برازش در داده‌های کم) را امتحان کنید؛ در چندجمله‌ای قید مجموع ۱ را ببینید و در نرمال تفاوت مخرج N (برآورد ML) و N-1 را با بزرگ‌تر شدن N مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bernoulli' as const, label: '۱. توزیع برنولی (سکه و Overfitting)' },
            { id: 'multinomial' as const, label: '۲. توزیع چندجمله‌ای (One-Hot و لاگرانژ)' },
            { id: 'gaussian' as const, label: '۳. توزیع نرمال (میانگین و واریانس N)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setDist(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                dist === t.id
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {dist === 'bernoulli' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <text key={t} x={pad.l + t * (W - pad.l - pad.r)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {t}
                  </text>
                ))}
                <path d={bernPath} fill="none" stroke="#2563eb" strokeWidth={2.5} />
                <line
                  x1={pad.l + thetaML * (W - pad.l - pad.r)}
                  y1={pad.t}
                  x2={pad.l + thetaML * (W - pad.l - pad.r)}
                  y2={H - pad.b}
                  stroke="#059669"
                  strokeDasharray="4 3"
                  strokeWidth={1.6}
                />
                <circle cx={pad.l + thetaML * (W - pad.l - pad.r)} cy={pad.t} r={5} fill="#059669" />
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill="#047857">
                  θ̂_ML = {safeHeads}/{nTotal} = {thetaML.toFixed(2)}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-6 space-y-3 text-xs">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNTotal(3);
                    setMHeads(3);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-800 font-bold cursor-pointer hover:bg-rose-100"
                >
                  حالت جزوه: D = {'{1, 1, 1}'} (بیش‌برازش!)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNTotal(10);
                    setMHeads(7);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50"
                >
                  مثال متعادل: ۷ شیر از ۱۰ پرتاب
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد کل پرتاب‌ها (<InlineMath math="N" />):</span>
                  <span className="font-mono font-bold">{nTotal}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={nTotal}
                  onChange={(e) => {
                    const nxt = parseInt(e.target.value, 10);
                    setNTotal(nxt);
                    if (mHeads > nxt) setMHeads(nxt);
                  }}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد شیرها (<InlineMath math="m = \sum x^{(i)}" />):</span>
                  <span className="font-mono font-bold text-emerald-700">{safeHeads}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={nTotal}
                  step={1}
                  value={safeHeads}
                  onChange={(e) => setMHeads(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              {(safeHeads === nTotal || safeHeads === 0) && (
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-rose-900 leading-6">
                  <strong>هشدار بیش‌برازش (Overfitting):</strong> چون همه مشاهدات یکسان بوده‌اند، MLE نتیجه قطعی <InlineMath math={`\\hat{\\theta}_{ML} = ${thetaML.toFixed(0)}`} /> می‌دهد و احتمال حالت دیگر را صفر مطلق می‌پندارد!
                </div>
              )}
            </div>
          </div>
        )}

        {dist === 'multinomial' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3">
              {[
                { label: 'حالت ۱ (One-Hot: [1,0,0]ᵀ)', count: c1, set: setC1, p: p1, bar: 'bg-blue-600' },
                { label: 'حالت ۲ (One-Hot: [0,1,0]ᵀ)', count: c2, set: setC2, p: p2, bar: 'bg-emerald-600' },
                { label: 'حالت ۳ (One-Hot: [0,0,1]ᵀ)', count: c3, set: setC3, p: p3, bar: 'bg-amber-600' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-1.5">
                  <div className="flex justify-between font-medium">
                    <span>{item.label}</span>
                    <span dir="ltr" className="font-mono font-bold">
                      N_{idx + 1} = {item.count} ⇒ θ̂_{idx + 1} = {item.p.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={15}
                    step={1}
                    disabled={multN === item.count && item.count === 1}
                    value={item.count}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (idx === 0 && val + c2 + c3 > 0) item.set(val);
                      if (idx === 1 && c1 + val + c3 > 0) item.set(val);
                      if (idx === 2 && c1 + c2 + val > 0) item.set(val);
                    }}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className={`h-full ${item.bar} transition-all`} style={{ width: `${item.p * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 leading-7">
              <div className="font-bold text-slate-900 text-sm">نتیجه بهینه‌سازی مقید با ضریب لاگرانژ (<InlineMath math="\lambda = N" />):</div>
              <div className="tabular-nums text-slate-700">
                تعداد کل نمونه‌ها: <InlineMath math={`N = ${c1} + ${c2} + ${c3} = ${multN}`} />
              </div>
              <div dir="ltr" className="font-mono text-center bg-slate-50 rounded-lg p-2.5 border border-slate-200">
                θ̂ = [{p1.toFixed(2)}, {p2.toFixed(2)}, {p3.toFixed(2)}]ᵀ , &nbsp; ∑θ̂ₖ = {(p1 + p2 + p3).toFixed(2)}
              </div>
              <p className="text-slate-600 leading-6">
                قید سیمپلکس احتمالی (<InlineMath math="\sum_{k=1}^K \theta_k = 1" />) با ضریب لاگرانژ <InlineMath math="\lambda" /> وارد تابع هدف می‌شود و در نقطه بهینه <InlineMath math="\hat{\theta}_k = \frac{N_k}{N}" /> دقیقاً جمع احتمالات را برابر ۱ نگه می‌دارد.
              </p>
            </div>
          </div>
        )}

        {dist === 'gaussian' && (
          <div className="space-y-3 text-xs">
            <div className="space-y-1 max-w-md mx-auto">
              <div className="flex justify-between font-medium">
                <span>تعداد نمونه‌های تصادفی مشاهده‌شده (<InlineMath math="N" />):</span>
                <span className="font-mono font-bold text-blue-700">{sampleSizeN}</span>
              </div>
              <input
                type="range"
                min={2}
                max={20}
                step={1}
                value={sampleSizeN}
                onChange={(e) => setSampleSizeN(parseInt(e.target.value, 10))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 tabular-nums">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-center space-y-1">
                <div className="font-bold text-blue-900">میانگین MLE (<InlineMath math="\hat{\mu}_{ML}" />)</div>
                <div dir="ltr" className="text-lg font-mono font-bold text-blue-700">{gMean.toFixed(3)}</div>
                <div className="text-slate-600">میانگین حسابی نمونه‌ها</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-center space-y-1">
                <div className="font-bold text-amber-900">واریانس MLE (مخرج <InlineMath math="N" />)</div>
                <div dir="ltr" className="text-lg font-mono font-bold text-amber-700">{varML.toFixed(3)}</div>
                <div className="text-slate-600">اریب به سمت کمتر تخمین‌زدن</div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-center space-y-1">
                <div className="font-bold text-emerald-900">واریانس نمونه نااریب (مخرج <InlineMath math="N-1" />)</div>
                <div dir="ltr" className="text-lg font-mono font-bold text-emerald-700">{varUnbiased.toFixed(3)}</div>
                <div className="text-slate-600">اختلاف در <InlineMath math="N \to \infty" /> ناپدید می‌شود</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. MAP Estimation & Beta Conjugate Prior Updater
   ============================================================================ */
export const MapAndBetaConjugateSim: React.FC = () => {
  const [tab, setTab] = useState<'beta-map' | 'gaussian-map'>('beta-map');

  // Tab 1: Beta-Bernoulli MAP
  const [alpha1, setAlpha1] = useState<number>(2);
  const [alpha0, setAlpha0] = useState<number>(2);
  const [mSuccess, setMSuccess] = useState<number>(3);
  const [nTrials, setNTrials] = useState<number>(3);

  // Tab 2: Gaussian MAP
  const [mu0, setMu0] = useState<number>(2.0);
  const [sigma0, setSigma0] = useState<number>(1.5);
  const [muML, setMuML] = useState<number>(6.0);
  const [sigmaData] = useState<number>(1.5);
  const [nGauss, setNGauss] = useState<number>(2);

  const safeM = Math.min(mSuccess, nTrials);
  const postA1 = alpha1 + safeM;
  const postA0 = alpha0 + (nTrials - safeM);

  const mleTheta = safeM / nTrials;
  const mapTheta =
    postA1 > 1 && postA0 > 1
      ? (postA1 - 1) / (postA1 + postA0 - 2)
      : postA1 >= postA0
      ? 1
      : 0;

  const logGammaInt = (n: number) => {
    let s = 0;
    for (let k = 2; k < n; k++) s += Math.log(k);
    return s;
  };
  const betaPdf = (t: number, a: number, b: number) => {
    const safe = Math.min(0.995, Math.max(0.005, t));
    const logB = logGammaInt(a) + logGammaInt(b) - logGammaInt(a + b);
    return Math.exp((a - 1) * Math.log(safe) + (b - 1) * Math.log(1 - safe) - logB);
  };

  const W = 450;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (t: number) => pad.l + t * (W - pad.l - pad.r);

  const maxB = Math.max(
    3.0,
    betaPdf(mapTheta, postA1, postA0) * 1.15,
    betaPdf(alpha1 / (alpha1 + alpha0), alpha1, alpha0) * 1.15
  );
  const toYB = (v: number) => H - pad.b - (v / maxB) * (H - pad.t - pad.b);

  const priorBetaPath = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYB(betaPdf(t, alpha1, alpha0)).toFixed(1)}`;
  }).join(' ');

  const postBetaPath = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYB(betaPdf(t, postA1, postA0)).toFixed(1)}`;
  }).join(' ');

  // Gaussian MAP values
  const prec0 = 1 / (sigma0 * sigma0);
  const precD = nGauss / (sigmaData * sigmaData);
  const mapMu = nGauss === 0 ? mu0 : (precD * muML + prec0 * mu0) / (precD + prec0);
  const wPrior = prec0 / (precD + prec0);
  const wData = precD / (precD + prec0);

  return (
    <FigureFrame
      title="شبیه‌ساز تخمین بیشینه‌احتمال پسین (MAP) و پیشین مزدوج بتا-برنولی"
      caption="ببینید چطور توزیع پیشین بتا (شکل‌گرفته از شبه‌شمارش‌های α₁ و α₀) پس از مشاهده داده‌ها به‌روز می‌شود و مانع رسیدن به نتیجه افراطی ۱ یا ۰ در داده‌های کم می‌شود."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('beta-map')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'beta-map'
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
            }`}
          >
            مثال سکه و پیشین مزدوج بتا (Beta)
          </button>
          <button
            type="button"
            onClick={() => setTab('gaussian-map')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'gaussian-map'
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
            }`}
          >
            میانگین گوسی با پیشین گوسی (دقت Precision)
          </button>
        </div>

        {tab === 'beta-map' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <text key={t} x={toX(t)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                    {t}
                  </text>
                ))}
                <path d={priorBetaPath} fill="none" stroke="#d97706" strokeWidth={2.2} strokeDasharray="5 3" />
                <path d={postBetaPath} fill="none" stroke="#4f46e5" strokeWidth={2.8} />
                <line x1={toX(mapTheta)} y1={pad.t} x2={toX(mapTheta)} y2={H - pad.b} stroke="#4f46e5" strokeDasharray="3 3" />
                <line x1={toX(mleTheta)} y1={pad.t} x2={toX(mleTheta)} y2={H - pad.b} stroke="#dc2626" strokeDasharray="2 3" />

                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#b45309">
                  نارنجی: پیشین Beta({alpha1}, {alpha0})
                </text>
                <text x={pad.l + 8} y={pad.t + 26} fontSize="10" fontWeight="bold" fill="#4338ca">
                  بنفش: پسین Beta({postA1}, {postA0}) ← θ̂_MAP = {mapTheta.toFixed(2)}
                </text>
                <text x={pad.l + 8} y={pad.t + 40} fontSize="10" fontWeight="bold" fill="#dc2626">
                  قرمز: برآورد θ̂_ML = {mleTheta.toFixed(2)}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setAlpha1(2);
                  setAlpha0(2);
                  setNTrials(3);
                  setMSuccess(3);
                }}
                className="w-full py-1.5 px-3 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold cursor-pointer"
              >
                بازگردانی به مثال جزوه: D={'{1,1,1}'} با Beta(2,2) ⇒ 0.80
              </button>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex justify-between font-medium">
                    <span>پیشین <InlineMath math="\alpha_1" /></span>
                    <span className="font-mono font-bold">{alpha1}</span>
                  </div>
                  <input type="range" min={1} max={10} step={1} value={alpha1} onChange={(e) => setAlpha1(parseInt(e.target.value, 10))} className="w-full accent-amber-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between font-medium">
                    <span>پیشین <InlineMath math="\alpha_0" /></span>
                    <span className="font-mono font-bold">{alpha0}</span>
                  </div>
                  <input type="range" min={1} max={10} step={1} value={alpha0} onChange={(e) => setAlpha0(parseInt(e.target.value, 10))} className="w-full accent-amber-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between font-medium">
                    <span>کل پرتاب‌ها <InlineMath math="N" /></span>
                    <span className="font-mono font-bold">{nTrials}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={nTrials}
                    onChange={(e) => {
                      const nv = parseInt(e.target.value, 10);
                      setNTrials(nv);
                      if (mSuccess > nv) setMSuccess(nv);
                    }}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-medium">
                    <span>شیرها <InlineMath math="m" /></span>
                    <span className="font-mono font-bold">{safeM}</span>
                  </div>
                  <input type="range" min={0} max={nTrials} step={1} value={safeM} onChange={(e) => setMSuccess(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700 leading-6 tabular-nums">
                پسین = <InlineMath math={`\\text{Beta}(${alpha1}+${safeM},\\, ${alpha0}+${nTrials - safeM}) = \\text{Beta}(${postA1},\\, ${postA0})`} />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="font-bold text-slate-800">میانگین وزن‌دار بر اساس دقت (<InlineMath math="\lambda_D = N/\sigma^2, \; \lambda_0 = 1/\sigma_0^2" />):</div>
                <div className="relative h-8 bg-slate-100 rounded-full border border-slate-200">
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-amber-600"
                    style={{ left: `${Math.min(95, Math.max(5, (mu0 / 8) * 100))}%` }}
                    title="پیشین"
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-sky-600"
                    style={{ left: `${Math.min(95, Math.max(5, (muML / 8) * 100))}%` }}
                    title="MLE"
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-indigo-700 border-2 border-white shadow-sm"
                    style={{ left: `${Math.min(95, Math.max(5, (mapMu / 8) * 100))}%` }}
                    title="MAP"
                  />
                </div>
                <div className="flex justify-between text-[11px] tabular-nums font-bold">
                  <span className="text-amber-700">پیشین μ₀ = {mu0.toFixed(1)} (وزن {(wPrior * 100).toFixed(0)}٪)</span>
                  <span className="text-indigo-700">μ̂_MAP = {mapMu.toFixed(2)}</span>
                  <span className="text-sky-700">داده μ̂_ML = {muML.toFixed(1)} (وزن {(wData * 100).toFixed(0)}٪)</span>
                </div>
              </div>
              <p className="text-slate-600 leading-6">
                وقتی <InlineMath math="N = 0" /> باشد، وزن داده صفر شده و تخمین دقیقاً برابر <InlineMath math="\mu_0" /> است. وقتی <InlineMath math="N \to \infty" /> یا <InlineMath math="\sigma_0^2 \gg \sigma^2" /> شود، وزن داده نزدیک ۱۰۰٪ شده و <InlineMath math="\hat{\mu}_{MAP} \to \hat{\mu}_{ML}" /> می‌شود.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div>
                <div className="flex justify-between font-medium">
                  <span>تعداد نمونه‌ها (<InlineMath math="N" />):</span>
                  <span className="font-mono font-bold text-indigo-700">{nGauss}</span>
                </div>
                <input type="range" min={0} max={40} step={1} value={nGauss} onChange={(e) => setNGauss(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between font-medium">
                  <span>انحراف معیار پیشین (<InlineMath math="\sigma_0" />):</span>
                  <span className="font-mono font-bold text-amber-700">{sigma0.toFixed(1)}</span>
                </div>
                <input type="range" min={0.4} max={5.0} step={0.2} value={sigma0} onChange={(e) => setSigma0(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex justify-between font-medium">
                    <span>پیشین <InlineMath math="\mu_0" /></span>
                    <span className="font-mono font-bold">{mu0.toFixed(1)}</span>
                  </div>
                  <input type="range" min={1} max={7} step={0.5} value={mu0} onChange={(e) => setMu0(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between font-medium">
                    <span>داده <InlineMath math="\hat{\mu}_{ML}" /></span>
                    <span className="font-mono font-bold">{muML.toFixed(1)}</span>
                  </div>
                  <input type="range" min={1} max={7} step={0.5} value={muML} onChange={(e) => setMuML(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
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
   4. Full Bayesian Predictive Distribution & Asymptotic Convergence Simulator
   ============================================================================ */
export const BayesianPredictiveComparatorSim: React.FC = () => {
  const [a1, setA1] = useState<number>(1);
  const [a0, setA0] = useState<number>(1);
  const [nObs, setNObs] = useState<number>(2);
  const [mHeads, setMHeads] = useState<number>(2);
  const [scaleN, setScaleN] = useState<number>(1); // asymptotic multiplier

  const effN = nObs * scaleN;
  const effM = Math.min(mHeads, nObs) * scaleN;
  const pA1 = a1 + effM;
  const pA0 = a0 + (effN - effM);

  const mleVal = effM / effN;
  const mapVal =
    pA1 > 1 && pA0 > 1 ? (pA1 - 1) / (pA1 + pA0 - 2) : pA1 >= pA0 ? 1 : 0;
  const bayesPred = pA1 / (pA1 + pA0);

  const W = 450;
  const H = 195;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (t: number) => pad.l + t * (W - pad.l - pad.r);

  const logGammaInt = (n: number) => {
    let s = 0;
    for (let k = 2; k < n; k++) s += Math.log(k);
    return s;
  };
  const betaPdf = (t: number, alpha: number, beta: number) => {
    const safe = Math.min(0.996, Math.max(0.004, t));
    const logB = logGammaInt(alpha) + logGammaInt(beta) - logGammaInt(alpha + beta);
    return Math.exp((alpha - 1) * Math.log(safe) + (beta - 1) * Math.log(1 - safe) - logB);
  };

  const peakSample = Math.max(betaPdf(mapVal, pA1, pA0), betaPdf(bayesPred, pA1, pA0), 2.5);
  const toY = (v: number) => H - pad.b - Math.min(1, v / (peakSample * 1.15)) * (H - pad.t - pad.b);

  const postCurve = Array.from({ length: 85 }, (_, i) => {
    const t = i / 84;
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(betaPdf(t, pA1, pA0)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="مقایسه زنده تخمین نقطه‌ای (MLE و MAP) در برابر توزیع پیش‌بین بیزی و همگرایی حدی"
      caption="در حالت پیش‌فرض (α₁=α₀=1 و m=2, N=2 از سؤال ۳ جزوه)، هر دو روش MLE و MAP مقدار 1.0 می‌دهند اما استنتاج بیزی با حفظ کل عدم قطعیت مقدار منطقی 0.75 را برآورد می‌کند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              setA1(1);
              setA0(1);
              setNObs(2);
              setMHeads(2);
              setScaleN(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-900 font-bold cursor-pointer hover:bg-indigo-100"
          >
            مثال جزوه (α₁=α₀=1, m=2, N=2)
          </button>
          <button
            type="button"
            onClick={() => {
              setA1(2);
              setA0(2);
              setNObs(3);
              setMHeads(3);
              setScaleN(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 font-bold cursor-pointer hover:bg-amber-100"
          >
            سکه سه‌شیر با Beta(2,2)
          </button>
          <button
            type="button"
            onClick={() => {
              setA1(2);
              setA0(2);
              setNObs(4);
              setMHeads(3);
              setScaleN(15);
            }}
            className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 font-bold cursor-pointer hover:bg-emerald-100"
          >
            شبیه‌سازی N بزرگ (همگرایی هر سه روش!)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
              <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <text key={t} x={toX(t)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                  {t}
                </text>
              ))}
              <path d={postCurve} fill="none" stroke="#4f46e5" strokeWidth={2.6} />
              <line x1={toX(mapVal)} y1={pad.t} x2={toX(mapVal)} y2={H - pad.b} stroke="#d97706" strokeWidth={2} strokeDasharray="4 3" />
              <line x1={toX(bayesPred)} y1={pad.t} x2={toX(bayesPred)} y2={H - pad.b} stroke="#059669" strokeWidth={2.4} />
              <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#4338ca">
                توزیع پسین کامل p(θ|D) = Beta({pA1}, {pA0})
              </text>
              <text x={pad.l + 8} y={pad.t + 26} fontSize="10" fontWeight="bold" fill="#047857">
                پیش‌بین بیزی (امید ریاضی): {bayesPred.toFixed(3)}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs">
            <div className="grid grid-cols-3 gap-2 tabular-nums text-center">
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-2">
                <div className="text-rose-800 font-bold">MLE</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-rose-900">{mleVal.toFixed(3)}</div>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-2">
                <div className="text-amber-800 font-bold">MAP (مد)</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-amber-900">{mapVal.toFixed(3)}</div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-2">
                <div className="text-emerald-800 font-bold">پیش‌بین بیزی</div>
                <div dir="ltr" className="font-mono font-bold text-sm text-emerald-900">{bayesPred.toFixed(3)}</div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>ضریب بزرگ‌نمایی تعداد داده (<InlineMath math={`N = ${effN}`} />):</span>
                <span className="font-mono font-bold text-indigo-700">×{scaleN}</span>
              </div>
              <input type="range" min={1} max={25} step={1} value={scaleN} onChange={(e) => setScaleN(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between font-medium">
                  <span>پیشین <InlineMath math="\alpha_1" /></span>
                  <span className="font-mono font-bold">{a1}</span>
                </div>
                <input type="range" min={1} max={6} step={1} value={a1} onChange={(e) => setA1(parseInt(e.target.value, 10))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between font-medium">
                  <span>پیشین <InlineMath math="\alpha_0" /></span>
                  <span className="font-mono font-bold">{a0}</span>
                </div>
                <input type="range" min={1} max={6} step={1} value={a0} onChange={(e) => setA0(parseInt(e.target.value, 10))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
            </div>

            <p className="text-slate-600 leading-6">
              با افزایش ضریب حجم داده (<InlineMath math="N \to \infty" />)، توزیع پسین شبیه یک قله دلتای تیز می‌شود و هر سه عدد <strong>MLE</strong>، <strong>MAP</strong> و <strong>پیش‌بین بیزی</strong> بر هم منطبق می‌گردند!
            </p>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
