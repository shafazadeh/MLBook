import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Probabilistic Curve Fitting, Gaussian Noise Bell & Best Mean Predictor (Lesson 30)
   ============================================================================ */
export const ProbabilisticCurveNoiseLab: React.FC = () => {
  const [tab, setTab] = useState<'curve' | 'mean-opt'>('curve');
  const [w0, setW0] = useState<number>(1.0);
  const [w1, setW1] = useState<number>(2.0);
  const [sigma, setSigma] = useState<number>(1.0);
  const [yPredTry, setYPredTry] = useState<number>(6.0);

  const pts = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 8 },
  ];

  const yAt3 = w0 + w1 * 3;
  const mseOnPts =
    pts.reduce((s, p) => s + Math.pow(p.y - (w0 + w1 * p.x), 2), 0) / pts.length;

  // For tab 2: equiprobable targets {4, 6, 8}
  const targets = [4, 6, 8];
  const sqErrs = targets.map((t) => Math.pow(t - yPredTry, 2));
  const avgSqErr = sqErrs.reduce((a, b) => a + b, 0) / targets.length;

  const W = 460;
  const H = 205;
  const pad = { l: 42, r: 24, t: 18, b: 30 };
  const toX = (x: number) => pad.l + (x / 4.2) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - 0) / 11) * (H - pad.t - pad.b);

  // Sideways Gaussian bell centered at x = 3 around yAt3
  const normPdf = (dy: number) =>
    (1 / (Math.sqrt(2 * Math.PI) * sigma)) * Math.exp(-(dy * dy) / (2 * sigma * sigma));

  const bellPath = Array.from({ length: 65 }, (_, i) => {
    const dy = -3.4 * sigma + (i / 64) * 6.8 * sigma;
    const yVal = yAt3 + dy;
    const density = normPdf(dy);
    const px = toX(3) + density * 95;
    const py = toY(yVal);
    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${Math.max(pad.t, Math.min(H - pad.b, py)).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="آزمایشگاه برازش منحنی احتمالاتی: توزیع شرطی y|x ~ N(f(x;w), σ²) و بهینگی میانگین"
      caption="در تب ۱ خط f(x;w) و پراکندگی نویز σ را تغییر دهید تا منحنی زنگوله‌ای توزیع خروجی در x=3 را ببینید؛ در تب ۲ ببینید چرا برای معیار خطای مربعی، میانگین (عدد ۶) کمترین خطا را می‌سازد."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('curve')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'curve' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. مدل ساعت مطالعه و چگالی گاوسی در x = 3
          </button>
          <button
            type="button"
            onClick={() => setTab('mean-opt')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'mean-opt' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. چرا میانگین شرطی بهترین پیش‌بینی است؟ (مثال ۴، ۶، ۸)
          </button>
        </div>

        {tab === 'curve' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
                {[1, 2, 3].map((x) => (
                  <text key={x} x={toX(x)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#475569">
                    {x}
                  </text>
                ))}
                {/* Vertical guide at x=3 */}
                <line x1={toX(3)} y1={pad.t} x2={toX(3)} y2={H - pad.b} stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth={1.3} />
                {/* Sideways bell curve */}
                <path d={bellPath} fill="rgba(79,70,229,0.16)" stroke="#4f46e5" strokeWidth={2.2} />
                {/* Regression line */}
                <line x1={toX(0)} y1={toY(w0)} x2={toX(3.8)} y2={toY(w0 + w1 * 3.8)} stroke="#e11d48" strokeWidth={2.4} />
                {/* Mean center at x=3 */}
                <circle cx={toX(3)} cy={toY(yAt3)} r={4.8} fill="#4f46e5" stroke="#fff" strokeWidth={1.4} />
                {/* Data points */}
                {pts.map((p, i) => (
                  <circle key={i} cx={toX(p.x)} cy={toY(p.y)} r={5} fill="#0f172a" stroke="#fff" strokeWidth={1.4} />
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#3730a3">
                  مرکز توزیع در x=3: {yAt3.toFixed(2)} | σ = {sigma.toFixed(1)}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>عرض از مبدأ (<InlineMath math="w_0" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{w0.toFixed(2)}</span>
                </div>
                <input type="range" min={-1} max={3} step={0.1} value={w0} onChange={(e) => setW0(parseFloat(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>شیب (<InlineMath math="w_1" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-rose-700">{w1.toFixed(2)}</span>
                </div>
                <input type="range" min={0.5} max={3.5} step={0.1} value={w1} onChange={(e) => setW1(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>انحراف‌معیار نویز (<InlineMath math="\sigma" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-slate-700">{sigma.toFixed(2)}</span>
                </div>
                <input type="range" min={0.3} max={2.0} step={0.1} value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-slate-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 space-y-1 tabular-nums">
                <div className="flex justify-between">
                  <span>پیش‌بینی در <InlineMath math="x=3" />:</span>
                  <span dir="ltr" className="font-mono font-bold">{yAt3.toFixed(2)} (واقعی: 8)</span>
                </div>
                <div className="flex justify-between">
                  <span>MSE روی ۳ نمونه:</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{mseOnPts.toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>مقدار پیش‌بینی آزمایشی شما برای نمرات <InlineMath math="\{4, 6, 8\}" />:</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{yPredTry.toFixed(1)}</span>
                </div>
                <input type="range" min={3} max={9} step={0.5} value={yPredTry} onChange={(e) => setYPredTry(parseFloat(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="flex gap-2">
                {[4, 6, 8].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setYPredTry(v)}
                    className={`flex-1 py-1.5 rounded-lg border font-mono font-bold cursor-pointer ${
                      yPredTry === v ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    پیش‌بینی = {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2 tabular-nums">
              <div className="flex justify-between">
                <span>مربع خطاها (<InlineMath math="(y-\hat{y})^2" />):</span>
                <span dir="ltr" className="font-mono">[{sqErrs.map((v) => v.toFixed(1)).join(', ')}]</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
                <span>میانگین مربع خطاها (MSE):</span>
                <span dir="ltr" className={`font-mono ${Math.abs(yPredTry - 6) < 0.01 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {avgSqErr.toFixed(2)} {Math.abs(yPredTry - 6) < 0.01 ? '(کمترین ممکن! ✓)' : ''}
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
   2. MLE Likelihood vs Least Squares & Noise Variance Estimator Lab (Lesson 31)
   ============================================================================ */
export const MleLikelihoodAndNoiseLab: React.FC = () => {
  const [linePreset, setLinePreset] = useState<'A' | 'B' | 'OPT'>('A');
  const [sigma, setSigma] = useState<number>(1.0);

  const pts = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 8 },
  ];

  const params =
    linePreset === 'A'
      ? { w0: 1, w1: 2, name: 'خط آزمایشی A: f(x) = 1 + 2x' }
      : linePreset === 'B'
      ? { w0: 0, w1: 2, name: 'خط آزمایشی B: f(x) = 2x' }
      : { w0: 1 / 3, w1: 2.5, name: 'خط بهینه MLE: f(x) = 1/3 + 2.5x' };

  const stats = useMemo(() => {
    let sse = 0;
    let logLik = 0;
    let lik = 1;
    pts.forEach((p) => {
      const r = p.y - (params.w0 + params.w1 * p.x);
      sse += r * r;
      const pi =
        (1 / (Math.sqrt(2 * Math.PI) * sigma)) *
        Math.exp(-(r * r) / (2 * sigma * sigma));
      lik *= pi;
      logLik += Math.log(pi);
    });
    const mleVar = sse / pts.length;
    return { sse, mse: mleVar, lik, logLik, nll: -logLik, mleStd: Math.sqrt(mleVar) };
  }, [linePreset, sigma]);

  return (
    <FigureFrame
      title="آزمایشگاه MLE: مقایسه Likelihood دو خط، هم‌ارزی با کمترین مربعات و تخمین σ²"
      caption="بین خط A (1+2x)، خط B (2x) و خط بهینه MLE (1/3 + 2.5x) جابجا شوید؛ ببینید بیشینه‌کردن Likelihood و Log-Likelihood دقیقاً همان کمینه‌کردن SSE و NLL است!"
    >
      <div className="space-y-4 text-xs">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'A' as const, label: 'خط A: 1 + 2x (SSE = 1)' },
            { id: 'B' as const, label: 'خط B: 2x (SSE = 6)' },
            { id: 'OPT' as const, label: 'بهینه MLE: 1/3 + 2.5x (SSE = 1/6)' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setLinePreset(btn.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                linePreset === btn.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="font-bold text-slate-900">{params.name}</div>
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>انحراف‌معیار مفروض نویز (<InlineMath math="\sigma" />):</span>
                <span dir="ltr" className="font-mono font-bold text-indigo-700">{sigma.toFixed(2)}</span>
              </div>
              <input type="range" min={0.2} max={2.0} step={0.05} value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
            </div>
            <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 p-3 text-indigo-950 leading-6">
              تخمین MLE برای واریانس نویز خط فعلی برابر <InlineMath math="\hat{\sigma}_{ML}^2 = \frac{\text{SSE}}{n}" /> یعنی <span dir="ltr" className="font-mono font-bold">{stats.mse.toFixed(4)}</span> (<InlineMath math="\hat{\sigma} \approx" /> <span dir="ltr" className="font-mono font-bold">{stats.mleStd.toFixed(3)}</span>) است.
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-500">Likelihood (<InlineMath math="L" />)</div>
              <div dir="ltr" className="font-mono font-bold text-sm text-emerald-700 mt-1">{stats.lik.toExponential(2)}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-500">Log-Lik (<InlineMath math="\ln L" />)</div>
              <div dir="ltr" className="font-mono font-bold text-sm text-indigo-700 mt-1">{stats.logLik.toFixed(2)}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-500">NLL (<InlineMath math="-\ln L" />)</div>
              <div dir="ltr" className="font-mono font-bold text-sm text-amber-700 mt-1">{stats.nll.toFixed(2)}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-500">SSE (<InlineMath math="\sum r_i^2" />)</div>
              <div dir="ltr" className="font-mono font-bold text-sm text-rose-700 mt-1">{stats.sse.toFixed(3)}</div>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. MAP Prior vs Likelihood Shrinkage Lab (y1=4, y2=6 Example) (Lesson 32)
   ============================================================================ */
export const MapPriorShrinkageLab: React.FC = () => {
  const [sigma2, setSigma2] = useState<number>(1.0);
  const [alpha2, setAlpha2] = useState<number>(1.0);

  // Observations y1=4, y2=6 (n=2, sum=10) -> MLE = 5
  const ySum = 10;
  const nObs = 2;
  const lambda = sigma2 / alpha2;
  const wMle = ySum / nObs; // 5.0
  const wMap = ySum / (nObs + lambda);
  const postVar = 1 / (nObs / sigma2 + 1 / alpha2);

  const W = 450;
  const H = 195;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (w: number) => pad.l + ((w - -2) / 9.5) * (W - pad.l - pad.r);
  const normPdf = (x: number, m: number, v: number) =>
    (1 / Math.sqrt(2 * Math.PI * v)) * Math.exp(-Math.pow(x - m, 2) / (2 * v));

  // Normalize visual peak height
  const priorPath = Array.from({ length: 90 }, (_, i) => {
    const w = -2 + (i / 89) * 9.5;
    const val = normPdf(w, 0, alpha2);
    const py = H - pad.b - Math.min(1, val / 0.85) * (H - pad.t - pad.b);
    return `${i === 0 ? 'M' : 'L'}${toX(w).toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');

  const likPath = Array.from({ length: 90 }, (_, i) => {
    const w = -2 + (i / 89) * 9.5;
    const val = normPdf(w, wMle, sigma2 / nObs);
    const py = H - pad.b - Math.min(1, val / 0.85) * (H - pad.t - pad.b);
    return `${i === 0 ? 'M' : 'L'}${toX(w).toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');

  const postPath = Array.from({ length: 90 }, (_, i) => {
    const w = -2 + (i / 89) * 9.5;
    const val = normPdf(w, wMap, postVar);
    const py = H - pad.b - Math.min(1, val / 0.85) * (H - pad.t - pad.b);
    return `${i === 0 ? 'M' : 'L'}${toX(w).toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="آزمایشگاه مثال عددی مشترک (y₁=4, y₂=6): کشمکش Prior و Likelihood در MAP"
      caption="واریانس نویز σ² و واریانس باور اولیه α² را تغییر دهید؛ ببینید ضریب L2 یعنی λ = σ²/α² چگونه مقدار MAP را بین 0 (مرکز پیشین) و 5 (تخمین MLE) جابجا می‌کند!"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
            <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            {[0, 1, 2, 3, 4, 5, 6].map((v) => (
              <text key={v} x={toX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#475569">
                {v}
              </text>
            ))}
            <path d={priorPath} fill="none" stroke="#0284c7" strokeDasharray="5 3" strokeWidth={2} />
            <path d={likPath} fill="none" stroke="#10b981" strokeDasharray="5 3" strokeWidth={2} />
            <path d={postPath} fill="rgba(79,70,229,0.14)" stroke="#4f46e5" strokeWidth={2.7} />
            <circle cx={toX(wMap)} cy={H - pad.b} r={4.5} fill="#4f46e5" />
            <circle cx={toX(wMle)} cy={H - pad.b} r={4.5} fill="#059669" />
            <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#3730a3">
              آبی: پیشین N(0, α²) | سبز: Likelihood (مرکز ۵) | بنفش: پسین (قله MAP)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>واریانس نویز داده‌ها (<InlineMath math="\sigma^2" />):</span>
              <span dir="ltr" className="font-mono font-bold text-rose-700">{sigma2.toFixed(1)}</span>
            </div>
            <input type="range" min={0.2} max={4.0} step={0.2} value={sigma2} onChange={(e) => setSigma2(parseFloat(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>واریانس باور اولیه (<InlineMath math="\alpha^2" />):</span>
              <span dir="ltr" className="font-mono font-bold text-sky-700">{alpha2.toFixed(1)}</span>
            </div>
            <input type="range" min={0.1} max={10.0} step={0.1} value={alpha2} onChange={(e) => setAlpha2(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-1.5 tabular-nums">
            <div className="flex justify-between"><span>ضریب ریج (<InlineMath math="\lambda = \sigma^2/\alpha^2" />):</span><span dir="ltr" className="font-mono font-bold text-amber-700">{lambda.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>تخمین <InlineMath math="\hat{w}_{ML}" /> (بدون پیشین):</span><span dir="ltr" className="font-mono font-bold text-emerald-700">5.00</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
              <span>تخمین <InlineMath math="\hat{w}_{MAP} = \frac{10}{2 + \lambda}" />:</span>
              <span dir="ltr" className="font-mono text-indigo-700">{wMap.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Bayesian Posterior, Uncertainty (Aleatoric/Epistemic) & 9-RBF Curve (Lesson 33)
   ============================================================================ */
export const BayesianPredictiveUncertaintyLab: React.FC = () => {
  const [tab, setTab] = useState<'rbf' | 'const-uncert'>('rbf');
  const [nPoints, setNPoints] = useState<number>(4);
  const [showSamples, setShowSamples] = useState<boolean>(true);
  const [alpha2, setAlpha2] = useState<number>(1.0);

  // Sinusoidal observed points (slide 19/20 style on [0, 1])
  const allObs = [
    { x: 0.08, y: 0.52 },
    { x: 0.19, y: 0.94 },
    { x: 0.72, y: -0.96 },
    { x: 0.88, y: -0.62 },
    { x: 0.34, y: 0.78 },
    { x: 0.48, y: 0.12 },
    { x: 0.59, y: -0.58 },
    { x: 0.95, y: -0.25 },
  ];
  const obs = allObs.slice(0, nPoints);

  const W = 460;
  const H = 205;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const toX = (x: number) => pad.l + x * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - -1.65) / 3.3) * (H - pad.t - pad.b);

  // Compute epistemic uncertainty distance to nearest observed point
  const epistemicAt = (x: number) => {
    const minDist = Math.min(...obs.map((p) => Math.abs(x - p.x)));
    return 0.08 + 0.55 * (1 - Math.exp(-Math.pow(minDist / 0.14, 2)));
  };

  // Mean curve approaches sin(2*pi*x) better as nPoints grows
  const predMean = (x: number) => {
    const blend = Math.min(1, nPoints / 7);
    const rough = 0.65 * Math.sin(2 * Math.PI * x + 0.25) - 0.15 * Math.cos(3 * Math.PI * x);
    return (1 - blend) * rough + blend * Math.sin(2 * Math.PI * x);
  };

  const upperPts = Array.from({ length: 80 }, (_, i) => {
    const x = i / 79;
    const y = Math.min(1.6, predMean(x) + epistemicAt(x));
    return `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  });
  const lowerPts = Array.from({ length: 80 }, (_, i) => {
    const x = (79 - i) / 79;
    const y = Math.max(-1.6, predMean(x) - epistemicAt(x));
    return `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  });
  const bandPolygon = [...upperPts, ...lowerPts].join(' ');

  const meanPath = Array.from({ length: 80 }, (_, i) => {
    const x = i / 79;
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(predMean(x)).toFixed(1)}`;
  }).join(' ');

  const trueSinPath = Array.from({ length: 80 }, (_, i) => {
    const x = i / 79;
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(Math.sin(2 * Math.PI * x)).toFixed(1)}`;
  }).join(' ');

  // Sampled posterior curves w^(k) ~ p(w|D) (slide 20 style)
  const sampleCurves = [-1, -0.45, 0.4, 0.95].map((amp, kIdx) =>
    Array.from({ length: 80 }, (_, i) => {
      const x = i / 79;
      const unc = epistemicAt(x);
      const y = predMean(x) + amp * unc * 0.72 * Math.sin((kIdx + 2.5) * Math.PI * x);
      return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(Math.max(-1.6, Math.min(1.6, y))).toFixed(1)}`;
    }).join(' ')
  );

  // Tab 2 constant example: y1=4, y2=6, sigma2=1
  const postVar = 1 / (2 + 1 / alpha2);
  const postMean = postVar * 10;
  const predTotalVar = 1 + postVar;

  return (
    <FigureFrame
      title="شبیه‌ساز رگرسیون بیزی: ناحیه عدم قطعیت پیش‌بین (اسلاید ۱۹) و نمونه‌برداری از پسین (اسلاید ۲۰)"
      caption="تعداد نقاط مشاهده‌شده (N) را زیاد کنید تا ببینید چگونه منحنی قرمز به تابع سینوسی سبز نزدیک می‌شود، نوار صورتی (۱σ) در محل نقاط باریک شده و منحنی‌های نمونه‌برداری‌شده به هم نزدیک می‌شوند!"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('rbf')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'rbf' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۱. مدل ۹ تابع پایه گاوسی روی موج سینوسی (اسلاید ۱۹ و ۲۰)
          </button>
          <button
            type="button"
            onClick={() => setTab('const-uncert')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === 'const-uncert' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            ۲. تفکیک Aleatoric و Epistemic در مثال عددی (۴، ۶)
          </button>
        </div>

        {tab === 'rbf' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="#cbd5e1" strokeWidth={1.1} />
                {/* ±1σ pink predictive band */}
                <polygon points={bandPolygon} fill="rgba(244,63,94,0.16)" />
                {/* Sampled posterior functions */}
                {showSamples &&
                  sampleCurves.map((pth, i) => (
                    <path key={i} d={pth} fill="none" stroke="#fb7185" strokeOpacity={0.65} strokeWidth={1.4} />
                  ))}
                {/* True sinusoidal curve */}
                <path d={trueSinPath} fill="none" stroke="#10b981" strokeWidth={2.2} strokeDasharray="4 2" />
                {/* Predictive mean */}
                <path d={meanPath} fill="none" stroke="#e11d48" strokeWidth={2.6} />
                {/* Observed blue points */}
                {obs.map((p, i) => (
                  <circle key={i} cx={toX(p.x)} cy={toY(p.y)} r={5} fill="#0284c7" stroke="#fff" strokeWidth={1.5} />
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#be123c">
                  سبز: تابع واقعی | قرمز: میانگین پیش‌بین | صورتی: ۱ انحراف معیار (۶۸٪)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد نقاط مشاهده‌شده (<InlineMath math="N" />):</span>
                  <span className="font-mono font-bold text-indigo-700">{nPoints} نقطه</span>
                </div>
                <input type="range" min={1} max={8} step={1} value={nPoints} onChange={(e) => setNPoints(parseInt(e.target.value, 10))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                <input type="checkbox" checked={showSamples} onChange={(e) => setShowSamples(e.target.checked)} className="accent-rose-600 cursor-pointer" />
                <span>نمایش منحنی‌های نمونه‌برداری‌شده از پسین (<InlineMath math="w^{(k)} \sim p(w\mid\mathcal{D})" />)</span>
              </label>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                وقتی <InlineMath math="N" /> کم است، نوار صورتی در فضاهای خالی پهن و منحنی‌های نمونه‌برداری‌شده از هم جدا هستند؛ با افزودن داده، عدم قطعیت Epistemic کاهش یافته و منحنی‌ها همگرا می‌شوند!
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>واریانس باور اولیه (<InlineMath math="\alpha^2" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-indigo-700">{alpha2.toFixed(1)}</span>
                </div>
                <input type="range" min={0.1} max={5.0} step={0.1} value={alpha2} onChange={(e) => setAlpha2(parseFloat(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 leading-6 text-slate-700">
                در توزیع پسین گاوسی، <InlineMath math="w\mid\mathcal{D} \sim \mathcal{N}(m_N, S_N)" /> هم میانگین و هم واریانس پارامتر را می‌دهد؛ و در پیش‌بینی <InlineMath math="y_{\text{new}} = w + \epsilon_{\text{new}}" /> هر دو عدم قطعیت با هم جمع می‌شوند!
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-2 tabular-nums">
              <div className="flex justify-between"><span>میانگین پسین (<InlineMath math="m_N" />):</span><span dir="ltr" className="font-mono font-bold text-indigo-700">{postMean.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>واریانس پارامتر (Epistemic: <InlineMath math="S_N" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{postVar.toFixed(3)}</span></div>
              <div className="flex justify-between"><span>واریانس نویز مشاهده (Aleatoric: <InlineMath math="\sigma^2" />):</span><span dir="ltr" className="font-mono font-bold text-rose-700">1.000</span></div>
              <div className="flex justify-between border-t border-indigo-200 pt-1.5 font-bold">
                <span>واریانس کل توزیع پیش‌بین:</span>
                <span dir="ltr" className="font-mono text-emerald-800">{predTotalVar.toFixed(3)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};
