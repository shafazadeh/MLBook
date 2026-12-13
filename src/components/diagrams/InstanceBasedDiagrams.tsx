import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Density Estimation Lab: Histogram, Parzen Window, Gaussian KDE & kNN Density (Lesson 46)
   ============================================================================ */
export const DensityHistogramParzenKnnLab: React.FC = () => {
  const [tab, setTab] = useState<'parzen' | 'kde' | 'knn'>('parzen');

  // Tab 1: Square Parzen window on [1, 2, 2.5, 4, 8]
  const parzenData = [1, 2, 2.5, 4, 8];
  const [queryP, setQueryP] = useState<number>(2.2);
  const [bwH, setBwH] = useState<number>(2.0);

  // Tab 2: Gaussian KDE on slide 12-13 samples
  const kdeSamples = [1, 1.2, 1.4, 1.5, 1.6, 2, 2.1, 2.15, 4, 4.3, 4.7, 4.75, 5];
  const [kdeH, setKdeH] = useState<number>(0.5);
  const [dimD, setDimD] = useState<number>(3);

  // Tab 3: kNN density on [0, 1, 2, 5, 10]
  const knnSamples = [0, 1, 2, 5, 10];
  const [queryKnn, setQueryKnn] = useState<number>(1.2);
  const [kVal, setKVal] = useState<number>(2);

  // Parzen calculation
  const halfH = bwH / 2;
  const insideParzen = parzenData.filter((x) => Math.abs(queryP - x) <= halfH);
  const parzenDensity = insideParzen.length / (parzenData.length * bwH);

  // Gaussian KDE curve points
  const W = 460;
  const H = 200;
  const pad = { l: 40, r: 18, t: 18, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const kdeGrid = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    let maxY = 0.01;
    for (let i = 0; i <= 120; i++) {
      const x = -0.5 + (i / 120) * 7.0; // [-0.5, 6.5]
      const density =
        kdeSamples.reduce((acc, xi) => {
          const u = (x - xi) / kdeH;
          return acc + Math.exp(-0.5 * u * u) / (Math.sqrt(2 * Math.PI) * kdeH);
        }, 0) / kdeSamples.length;
      if (density > maxY) maxY = density;
      pts.push({ x, y: density });
    }
    return { pts, maxY };
  }, [kdeH]);

  // kNN density calculation
  const sortedDists = knnSamples
    .map((x) => ({ x, d: Math.abs(queryKnn - x) }))
    .sort((a, b) => a.d - b.d);
  const rk = Math.max(0.01, sortedDists[kVal - 1].d);
  const vol1D = 2 * rk;
  const knnDensity = kVal / (knnSamples.length * vol1D);

  return (
    <FigureFrame
      title="شبیه‌ساز تخمین چگالی ناپارامتری: پنجره مربعی Parzen، کرنل گوسی (KDE) و چگالی kNN"
      caption="در تب اول پنجره ثابت Parzen را روی داده‌های [۱، ۲، ۲٫۵، ۴، ۸] آزمایش کنید؛ در تب دوم اثر پهنای h بر Bias و Variance را در داده‌های اسلاید ۱۲–۱۳ ببینید؛ و در تب سوم متغیر شدن حجم ناحیه در kNN Density را بررسی کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('parzen')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'parzen' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. پنجره مربعی Parzen (حجم ثابت)
          </button>
          <button
            type="button"
            onClick={() => setTab('kde')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'kde' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. Gaussian KDE و نفرین ابعاد
          </button>
          <button
            type="button"
            onClick={() => setTab('knn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'knn' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. چگالی kNN (حجم متغیر تا k همسایه)
          </button>
        </div>

        {tab === 'parzen' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 460 155" className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1="25" y1="100" x2="435" y2="100" stroke="#64748b" strokeWidth="1.4" />
                {/* Window rectangle */}
                <rect
                  x={Math.max(25, 25 + ((queryP - halfH) / 10) * 410)}
                  y="36"
                  width={Math.min(435, 25 + ((queryP + halfH) / 10) * 410) - Math.max(25, 25 + ((queryP - halfH) / 10) * 410)}
                  height="64"
                  fill="rgba(147,51,234,0.14)"
                  stroke="#9333ea"
                  strokeWidth="1.6"
                  strokeDasharray="4 2"
                />
                {/* Query x */}
                <line
                  x1={25 + (queryP / 10) * 410}
                  y1="26"
                  x2={25 + (queryP / 10) * 410}
                  y2="112"
                  stroke="#7e22ce"
                  strokeWidth="2.2"
                />
                <text x={25 + (queryP / 10) * 410} y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7e22ce">
                  x={queryP.toFixed(1)}
                </text>
                {parzenData.map((val) => {
                  const inside = Math.abs(queryP - val) <= halfH;
                  const cx = 25 + (val / 10) * 410;
                  return (
                    <g key={val}>
                      <circle cx={cx} cy="100" r="6" fill={inside ? '#9333ea' : '#cbd5e1'} stroke="#fff" strokeWidth="1.5" />
                      <text x={cx} y="122" textAnchor="middle" fontSize="10" fontWeight={inside ? 'bold' : 'normal'} fill={inside ? '#6b21a8' : '#64748b'}>
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text x="230" y="143" textAnchor="middle" fontSize="10" fill="#475569">
                  بازه پنجره: [{(queryP - halfH).toFixed(2)}, {(queryP + halfH).toFixed(2)}] ← {insideParzen.length} نمونه داخل پنجره
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>نقطه پرس‌وجو (<InlineMath math="x" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{queryP.toFixed(1)}</span></div>
                <input type="range" min={0} max={9} step={0.1} value={queryP} onChange={(e) => setQueryP(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>عرض پنجره (<InlineMath math="h" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{bwH.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={5.0} step={0.5} value={bwH} onChange={(e) => setBwH(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-3 space-y-1">
                <div className="flex justify-between"><span>نقاط داخل پنجره:</span><span dir="ltr" className="font-mono font-bold">{insideParzen.length} / {parzenData.length}</span></div>
                <div className="flex justify-between"><span>چگالی <InlineMath math="\hat p(x) = \frac{k}{n h}" />:</span><span dir="ltr" className="font-mono font-bold text-purple-700 text-sm">{parzenDensity.toFixed(3)}</span></div>
              </div>
            </div>
          </div>
        )}

        {tab === 'kde' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <path
                  d={kdeGrid.pts
                    .map((pt, i) => {
                      const px = pad.l + ((pt.x + 0.5) / 7.0) * plotW;
                      const py = H - pad.b - (pt.y / kdeGrid.maxY) * plotH * 0.9;
                      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="rgba(147,51,234,0.12)"
                  stroke="#9333ea"
                  strokeWidth={2.4}
                />
                {kdeSamples.map((s, idx) => {
                  const sx = pad.l + ((s + 0.5) / 7.0) * plotW;
                  return <line key={idx} x1={sx} y1={H - pad.b - 5} x2={sx} y2={H - pad.b + 5} stroke="#0f172a" strokeWidth={1.6} />;
                })}
                {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                  <text key={v} x={pad.l + ((v + 0.5) / 7.0) * plotW} y={H - pad.b + 16} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                ))}
                <text x={pad.l + 8} y={pad.t + 12} fontSize="10.5" fontWeight="bold" fill="#7e22ce">
                  Gaussian KDE (h = {kdeH}) — اسلاید ۱۲ و ۱۳
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[0.02, 0.1, 0.5, 1.5].map((hOpt) => (
                  <button
                    key={hOpt}
                    type="button"
                    onClick={() => setKdeH(hOpt)}
                    className={`px-2.5 py-1 rounded border font-mono text-[11px] cursor-pointer ${
                      kdeH === hOpt ? 'bg-purple-600 border-purple-600 text-white font-bold' : 'bg-white border-slate-300'
                    }`}
                  >
                    h={hOpt}
                  </button>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 text-[11.5px]">
                <div className="font-bold text-slate-800">اثر پهنا (<InlineMath math="h" />):</div>
                <div>
                  {kdeH <= 0.1
                    ? 'قله‌های تیز روی تک‌تک نمونه‌ها ← Bias کم، Variance زیاد (حفظ نویز).'
                    : kdeH === 0.5
                    ? 'دو خوشه [۱..۲٫۱۵] و [۴..۵] به‌صورت نرم و واضح دیده می‌شوند (تعادل مناسب).'
                    : 'قله‌ها بیش‌ازحد هموار و دو خوشه در هم ادغام می‌شوند ← Bias زیاد، Variance کم.'}
                </div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span>نفرین ابعاد (<InlineMath math="d" /> ویژگی، ۱۰ تقسیم در هر محور):</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-800">d = {dimD}</span>
                </div>
                <input type="range" min={1} max={6} step={1} value={dimD} onChange={(e) => setDimD(parseInt(e.target.value, 10))} className="w-full accent-amber-600 cursor-pointer" />
                <div className="flex justify-between">
                  <span>تعداد سلول‌های شبکه (<InlineMath math="10^d" />):</span>
                  <span dir="ltr" className="font-mono font-bold text-amber-900">{Math.pow(10, dimD).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'knn' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 460 155" className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1="25" y1="100" x2="435" y2="100" stroke="#64748b" strokeWidth="1.4" />
                {/* Variable window centered at queryKnn with radius rk */}
                <rect
                  x={Math.max(25, 25 + ((queryKnn - rk) / 11) * 410)}
                  y="40"
                  width={Math.min(435, 25 + ((queryKnn + rk) / 11) * 410) - Math.max(25, 25 + ((queryKnn - rk) / 11) * 410)}
                  height="60"
                  fill="rgba(2,132,199,0.14)"
                  stroke="#0284c7"
                  strokeWidth="1.6"
                  strokeDasharray="4 2"
                />
                <line x1={25 + (queryKnn / 11) * 410} y1="26" x2={25 + (queryKnn / 11) * 410} y2="112" stroke="#0369a1" strokeWidth="2.2" />
                <text x={25 + (queryKnn / 11) * 410} y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">
                  x={queryKnn.toFixed(1)}
                </text>
                {knnSamples.map((val) => {
                  const isNeighbor = Math.abs(queryKnn - val) <= rk + 1e-6;
                  const cx = 25 + (val / 11) * 410;
                  return (
                    <g key={val}>
                      <circle cx={cx} cy="100" r="6" fill={isNeighbor ? '#0284c7' : '#cbd5e1'} stroke="#fff" strokeWidth="1.5" />
                      <text x={cx} y="122" textAnchor="middle" fontSize="10" fontWeight={isNeighbor ? 'bold' : 'normal'} fill={isNeighbor ? '#0369a1' : '#64748b'}>
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text x="230" y="143" textAnchor="middle" fontSize="10" fill="#475569">
                  شعاع kامین همسایه r_k = {rk.toFixed(2)} | طول بازه V_k = 2r_k = {vol1D.toFixed(2)}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setQueryKnn(1.2)} className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-[11px] cursor-pointer">پرس‌وجوی شلوغ (x=1.2)</button>
                <button type="button" onClick={() => setQueryKnn(8.0)} className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-[11px] cursor-pointer">پرس‌وجوی خلوت (x=8.0)</button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>پرس‌وجو (<InlineMath math="x" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{queryKnn.toFixed(1)}</span></div>
                <input type="range" min={0} max={10} step={0.1} value={queryKnn} onChange={(e) => setQueryKnn(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد همسایه‌ها (<InlineMath math="k" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{kVal}</span></div>
                <input type="range" min={1} max={5} step={1} value={kVal} onChange={(e) => setKVal(parseInt(e.target.value, 10))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="flex justify-between"><span>حجم <InlineMath math="V_k(x) = 2r_k" />:</span><span dir="ltr" className="font-mono font-bold">{vol1D.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>چگالی تخمینی <InlineMath math="\hat p(x)=\frac{k}{nV_k}" />:</span><span dir="ltr" className="font-mono font-bold text-purple-700 text-sm">{knnDensity.toFixed(4)}</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Generative Bayes Classifier, Lazy kNN, Voronoi & Cover-Hart Error Bound (Lesson 47)
   ============================================================================ */
export const KnnClassificationVoronoiLab: React.FC = () => {
  const [tab, setTab] = useState<'knn' | 'generative' | 'bounds'>('knn');

  // Tab 1: House area example from section 11
  const [xSecond, setXSecond] = useState<50 | 51>(51);
  const [kVote, setKVote] = useState<1 | 3 | 5>(3);

  // Tab 2: Generative Bayes classifier inputs
  const [densA, setDensA] = useState<number>(0.4);
  const [priorA, setPriorA] = useState<number>(0.2);
  const [densB, setDensB] = useState<number>(0.2);

  // Tab 3: Cover-Hart Bayes error bound R*
  const [bayesR, setBayesR] = useState<number>(0.1);
  const [kBound, setKBound] = useState<number>(5);

  const houses = useMemo(
    () =>
      [
        { x: 40, c: 'A' as const },
        { x: xSecond, c: 'A' as const },
        { x: 60, c: 'A' as const },
        { x: 67, c: 'B' as const },
        { x: 80, c: 'B' as const },
        { x: 95, c: 'B' as const },
      ].sort((a, b) => Math.abs(65 - a.x) - Math.abs(65 - b.x)),
    [xSecond]
  );
  const selected = houses.slice(0, kVote);
  const votesA = selected.filter((h) => h.c === 'A').length;
  const votesB = selected.filter((h) => h.c === 'B').length;
  const tie = votesA === votesB;

  const priorB = Math.max(0, 1 - priorA);
  const scoreA = densA * priorA;
  const scoreB = densB * priorB;
  const sumScore = Math.max(1e-9, scoreA + scoreB);
  const postA = scoreA / sumScore;
  const postB = scoreB / sumScore;

  const r1NNTight = 2 * bayesR * (1 - bayesR);
  const r1NNLoose = 2 * bayesR;
  const rkNNUpper = bayesR + Math.sqrt((2 * r1NNTight) / kBound);

  return (
    <FigureFrame
      title="شبیه‌ساز طبقه‌بندی بیزی مولد، kNN تنبل (Lazy)، و کران خطای Bayes/Cover-Hart"
      caption="در تب اول اثر تغییر یک داده (۵۰→۵۱) بر تساوی و رأی‌گیری kNN در مثال متراژ خانه را ببینید؛ در تب دوم تقابل چگالی و احتمال پیشین (Prior) در طبقه‌بند مولد، و در تب سوم کران‌های نظری خطای 1NN و kNN را بررسی کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('knn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'knn' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. رأی‌گیری kNN و تساوی فاصله‌ها (x=65)
          </button>
          <button
            type="button"
            onClick={() => setTab('generative')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'generative' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. طبقه‌بند مولد بیزی (چگالی × Prior)
          </button>
          <button
            type="button"
            onClick={() => setTab('bounds')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'bounds' ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. کران خطای مجانبی 1NN و kNN
          </button>
        </div>

        {tab === 'knn' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setXSecond(50)} className={`px-2.5 py-1 rounded border cursor-pointer ${xSecond === 50 ? 'bg-amber-600 border-amber-600 text-white font-bold' : 'bg-white border-slate-300'}`}>داده دوم = ۵۰ (تساوی فاصله ۱۵ با ۸۰)</button>
                <button type="button" onClick={() => setXSecond(51)} className={`px-2.5 py-1 rounded border cursor-pointer ${xSecond === 51 ? 'bg-purple-600 border-purple-600 text-white font-bold' : 'bg-white border-slate-300'}`}>داده دوم = ۵۱ (بدون تساوی)</button>
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-medium">تعداد همسایه‌ها (<InlineMath math="k" />):</span>
                {([1, 3, 5] as const).map((k) => (
                  <button key={k} type="button" onClick={() => setKVote(k)} className={`px-3 py-1 rounded border font-mono cursor-pointer ${kVote === k ? 'bg-purple-600 border-purple-600 text-white font-bold' : 'bg-white border-slate-300'}`}>
                    k={k}
                  </button>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1">
                {houses.map((h, i) => (
                  <div key={i} className={`flex justify-between px-2 py-0.5 rounded ${i < kVote ? 'bg-purple-50 font-bold text-purple-900' : 'text-slate-400'}`}>
                    <span>متراژ {h.x} (کلاس {h.c})</span>
                    <span dir="ltr" className="font-mono">d = {Math.abs(65 - h.x)} {i < kVote ? '✓' : ''}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>رأی‌های کلاس A / کلاس B:</span><span dir="ltr" className="font-mono font-bold">{votesA} A / {votesB} B</span></div>
              <div className="flex justify-between"><span>احتمال محلی <InlineMath math="\widehat P(A|x)" /> و <InlineMath math="\widehat P(B|x)" />:</span><span dir="ltr" className="font-mono">{(votesA / kVote).toFixed(2)} / {(votesB / kVote).toFixed(2)}</span></div>
              <div className="border-t border-purple-200 pt-2 font-bold text-purple-900">
                پیش‌بینی: {tie ? 'وابسته به سیاست شکستن تساوی فاصله ۵۰ و ۸۰!' : votesA > votesB ? 'کلاس A برنده' : 'کلاس B برنده'}
              </div>
            </div>
          </div>
        )}

        {tab === 'generative' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>چگالی کلاس A (<InlineMath math="\hat p(x|A)" />):</span><span dir="ltr" className="font-mono font-bold">{densA.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={1.0} step={0.05} value={densA} onChange={(e) => setDensA(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>چگالی کلاس B (<InlineMath math="\hat p(x|B)" />):</span><span dir="ltr" className="font-mono font-bold">{densB.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={1.0} step={0.05} value={densB} onChange={(e) => setDensB(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>احتمال پیشین <InlineMath math="P(A)" /> (بنابراین <InlineMath math="P(B)=1-P(A)" />):</span><span dir="ltr" className="font-mono font-bold">{priorA.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={priorA} onChange={(e) => setPriorA(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>امتیاز A (<InlineMath math="\hat p(x|A)P(A)" />):</span><span dir="ltr" className="font-mono font-bold">{scoreA.toFixed(3)} (پسین {(postA * 100).toFixed(1)}٪)</span></div>
              <div className="flex justify-between"><span>امتیاز B (<InlineMath math="\hat p(x|B)P(B)" />):</span><span dir="ltr" className="font-mono font-bold">{scoreB.toFixed(3)} (پسین {(postB * 100).toFixed(1)}٪)</span></div>
              <div className="border-t border-slate-200 pt-2 font-bold text-purple-800">
                تصمیم بیزی: کلاس {scoreA >= scoreB ? 'A' : 'B'} برنده می‌شود {densA > densB && scoreB > scoreA ? '(با وجود چگالی کمتر، Prior غالب شد!)' : ''}
              </div>
            </div>
          </div>
        )}

        {tab === 'bounds' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>خطای بهینه بیز (<InlineMath math="R^*" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{(bayesR * 100).toFixed(1)}٪</span></div>
                <input type="range" min={0.01} max={0.45} step={0.01} value={bayesR} onChange={(e) => setBayesR(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>پارامتر همسایگی (<InlineMath math="k" />) در کران اسلاید ۳۱:</span><span dir="ltr" className="font-mono font-bold text-sky-700">{kBound}</span></div>
                <input type="range" min={1} max={50} step={1} value={kBound} onChange={(e) => setKBound(parseInt(e.target.value, 10))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>کمینه ممکن (<InlineMath math="R^*" />):</span><span dir="ltr" className="font-mono font-bold">{(bayesR * 100).toFixed(2)}٪</span></div>
              <div className="flex justify-between"><span>کران دقیق دودویی Cover-Hart <InlineMath math="2R^*(1-R^*)" />:</span><span dir="ltr" className="font-mono font-bold text-purple-700">{(r1NNTight * 100).toFixed(2)}٪</span></div>
              <div className="flex justify-between"><span>کران کلی <InlineMath math="2R^*" />:</span><span dir="ltr" className="font-mono font-bold text-slate-600">{(r1NNLoose * 100).toFixed(2)}٪</span></div>
              <div className="flex justify-between border-t border-purple-200 pt-2">
                <span>کران بالای kNN اسلاید ۳۱ (<InlineMath math="R^*+\sqrt{2R_\infty^{NN}/k}" />):</span>
                <span dir="ltr" className="font-mono font-bold text-sky-800">{(Math.min(1, rkNNUpper) * 100).toFixed(2)}٪</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Distance Metrics & Weighted kNN Classification Lab (Lesson 48)
   ============================================================================ */
export const DistanceMetricsAndWeightedKnnLab: React.FC = () => {
  const [weightType, setWeightType] = useState<'uniform' | 'inv2' | 'inv1' | 'gaussian'>('inv2');
  const [sigma, setSigma] = useState<number>(1.5);
  const [dB, setDB] = useState<number>(1.0); // distance to neighbor 1 (class B), neighbors 2 & 3 are A at d=2 and d=4

  const neighbors = [
    { id: 1, d: dB, cls: 'B' as const },
    { id: 2, d: 2.0, cls: 'A' as const },
    { id: 3, d: 4.0, cls: 'A' as const },
  ];

  const computeWeight = (d: number) => {
    if (weightType === 'uniform') return 1;
    if (weightType === 'inv2') return d <= 1e-6 ? 1e6 : 1 / (d * d);
    if (weightType === 'inv1') return d <= 1e-6 ? 1e6 : 1 / d;
    return Math.exp(-(d * d) / (2 * sigma * sigma));
  };

  const exactMatch = neighbors.find((n) => n.d === 0);
  const scored = neighbors.map((n) => ({ ...n, w: computeWeight(n.d) }));
  const totalA = exactMatch ? (exactMatch.cls === 'A' ? 1 : 0) : scored.filter((n) => n.cls === 'A').reduce((s, n) => s + n.w, 0);
  const totalB = exactMatch ? (exactMatch.cls === 'B' ? 1 : 0) : scored.filter((n) => n.cls === 'B').reduce((s, n) => s + n.w, 0);
  const sumAB = Math.max(1e-9, totalA + totalB);

  return (
    <FigureFrame
      title="شبیه‌ساز مقایسه kNN معمولی با Weighted kNN و توابع وزن‌دهی فاصله"
      caption="روی مثال بخش ۱۵ (همسایه ۱ کلاس B در فاصله r، همسایه ۲ کلاس A در فاصله ۲ و همسایه ۳ کلاس A در فاصله ۴) ببینید چگونه وزن‌دهی معکوس مربع فاصله رأی اکثریت ساده را معکوس می‌کند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'uniform', label: 'رأی یکنواخت (Uniform)' },
            { id: 'inv2', label: 'معکوس مربع (1/r²)' },
            { id: 'inv1', label: 'معکوس فاصله (1/r)' },
            { id: 'gaussian', label: 'کرنل گوسی exp(-r²/2σ²)' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setWeightType(opt.id as 'uniform' | 'inv2' | 'inv1' | 'gaussian')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                weightType === opt.id ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between font-medium"><span>فاصله همسایه نزدیک کلاس B (<InlineMath math="r_1" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{dB.toFixed(1)}</span></div>
              <input type="range" min={0} max={3.5} step={0.1} value={dB} onChange={(e) => setDB(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
            </div>
            {weightType === 'gaussian' && (
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>پهنای گوسی (<InlineMath math="\sigma" />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{sigma.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={4.0} step={0.1} value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
            )}
            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
              {scored.map((n) => (
                <div key={n.id} className="flex justify-between font-mono">
                  <span>همسایه {n.id} (کلاس {n.cls}، d={n.d.toFixed(1)})</span>
                  <span className="font-bold text-purple-700">w = {n.d === 0 && (weightType === 'inv1' || weightType === 'inv2') ? '∞ (تطابق دقیق)' : n.w.toFixed(4)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2">
            <div className="flex justify-between"><span>مجموع وزن کلاس A:</span><span dir="ltr" className="font-mono font-bold">{totalA.toFixed(4)} ({((totalA / sumAB) * 100).toFixed(1)}٪)</span></div>
            <div className="flex justify-between"><span>مجموع وزن کلاس B:</span><span dir="ltr" className="font-mono font-bold">{totalB.toFixed(4)} ({((totalB / sumAB) * 100).toFixed(1)}٪)</span></div>
            <div className="border-t border-purple-200 pt-2 font-bold text-sm text-purple-900">
              پیش‌بینی نهایی: کلاس {totalB > totalA ? 'B' : 'A'} {dB === 0 ? '(مدیریت فاصله صفر بدون تقسیم بر صفر!)' : ''}
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. kNN Regression vs Kernel Regression vs Locally Weighted Linear Regression (Lesson 49)
   ============================================================================ */
export const KernelAndLocalLinearRegressionLab: React.FC = () => {
  const [xq, setXq] = useState<number>(4.0);
  const [hKern, setHKern] = useState<number>(1.0);
  const [kReg, setKReg] = useState<number>(2);

  // Training points from Section 18 & Python Example 3: (1,3), (2,5), (3,7)
  const train = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
  ];

  // 1) kNN regression
  const sortedTrain = [...train].sort((a, b) => Math.abs(xq - a.x) - Math.abs(xq - b.x));
  const yKnn = sortedTrain.slice(0, kReg).reduce((s, p) => s + p.y, 0) / kReg;

  // 2) Kernel regression (Gaussian)
  const wGauss = train.map((p) => Math.exp(-0.5 * Math.pow((xq - p.x) / hKern, 2)));
  const sumW = Math.max(1e-12, wGauss.reduce((a, b) => a + b, 0));
  const yKernel = train.reduce((s, p, i) => s + wGauss[i] * p.y, 0) / sumW;

  // 3) Locally weighted linear regression (exact centered WLS)
  const sumWx = train.reduce((s, p, i) => s + wGauss[i] * p.x, 0);
  const sumWxx = train.reduce((s, p, i) => s + wGauss[i] * p.x * p.x, 0);
  const sumWy = train.reduce((s, p, i) => s + wGauss[i] * p.y, 0);
  const sumWxy = train.reduce((s, p, i) => s + wGauss[i] * p.x * p.y, 0);
  const det = sumW * sumWxx - sumWx * sumWx;
  const th0 = Math.abs(det) > 1e-8 ? (sumWxx * sumWy - sumWx * sumWxy) / det : yKernel;
  const th1 = Math.abs(det) > 1e-8 ? (sumW * sumWxy - sumWx * sumWy) / det : 0;
  const yLocalLin = th0 + th1 * xq;

  const W = 460;
  const H = 205;
  const pad = { l: 42, r: 20, t: 18, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const mapX = (x: number) => pad.l + ((x - 0.5) / 4.0) * plotW;
  const mapY = (y: number) => H - pad.b - ((y - 1) / 9.0) * plotH;

  // Precompute grid curves for Kernel & Local linear
  const kernelCurve = useMemo(() => {
    return Array.from({ length: 81 }, (_, idx) => {
      const gx = 0.5 + (idx / 80) * 4.0;
      const ws = train.map((p) => Math.exp(-0.5 * Math.pow((gx - p.x) / hKern, 2)));
      const sw = Math.max(1e-12, ws.reduce((a, b) => a + b, 0));
      const gy = train.reduce((s, p, i) => s + ws[i] * p.y, 0) / sw;
      return `${idx === 0 ? 'M' : 'L'}${mapX(gx).toFixed(1)},${mapY(gy).toFixed(1)}`;
    }).join(' ');
  }, [hKern]);

  return (
    <FigureFrame
      title="مقایسه رگرسیون kNN، رگرسیون کرنلی (Nadaraya-Watson) و رگرسیون خطی وزن‌دار محلی"
      caption="روی داده‌های (۱،۳)، (۲،۵)، (۳،۷) از رابطه y=2x+1 ببینید چرا kNN و Kernel Regression در خارج بازه [۳، ۷] برای برون‌یابی (مثل x=4) ناتوانند، اما خط محلی WLS دقیقاً ۹ را پیش‌بینی می‌کند."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
            <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
            {/* True / Local linear line y=2x+1 */}
            <line x1={mapX(0.5)} y1={mapY(2)} x2={mapX(4.5)} y2={mapY(10)} stroke="#9333ea" strokeWidth={2.2} />
            {/* Kernel regression curve */}
            <path d={kernelCurve} fill="none" stroke="#d97706" strokeWidth={2.2} strokeDasharray="5 3" />
            {/* Training points */}
            {train.map((p) => (
              <circle key={p.x} cx={mapX(p.x)} cy={mapY(p.y)} r={5.5} fill="#0f172a" stroke="#fff" strokeWidth={1.5} />
            ))}
            {/* Query vertical line & predicted points */}
            <line x1={mapX(xq)} y1={pad.t} x2={mapX(xq)} y2={H - pad.b} stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={mapX(xq)} cy={mapY(yKnn)} r={4.5} fill="#0284c7" />
            <circle cx={mapX(xq)} cy={mapY(yKernel)} r={4.5} fill="#d97706" />
            <circle cx={mapX(xq)} cy={mapY(yLocalLin)} r={5} fill="#9333ea" />
            {[1, 2, 3, 4].map((xv) => (
              <text key={xv} x={mapX(xv)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">x={xv}</text>
            ))}
            <text x={pad.l + 6} y={pad.t + 12} fontSize="10" fontWeight="bold" fill="#7e22ce">بنفش: خط محلی WLS | خط‌چین نارنجی: کرنل | آبی: kNN</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="space-y-1">
            <div className="flex justify-between font-medium"><span>نقطه پرس‌وجو (<InlineMath math="x_q" />):</span><span dir="ltr" className="font-mono font-bold text-purple-700">{xq.toFixed(1)}</span></div>
            <input type="range" min={0.5} max={4.4} step={0.1} value={xq} onChange={(e) => setXq(parseFloat(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between font-medium"><span>پهنای گوسی کرنل (<InlineMath math="h" />):</span><span dir="ltr" className="font-mono font-bold text-amber-700">{hKern.toFixed(1)}</span></div>
            <input type="range" min={0.4} max={2.5} step={0.1} value={hKern} onChange={(e) => setHKern(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">k در رگرسیون kNN:</span>
            {[1, 2, 3].map((k) => (
              <button key={k} type="button" onClick={() => setKReg(k)} className={`px-2.5 py-0.5 rounded border font-mono cursor-pointer ${kReg === k ? 'bg-sky-600 border-sky-600 text-white font-bold' : 'bg-white border-slate-300'}`}>k={k}</button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
            <div className="flex justify-between"><span>kNN Regression (<InlineMath math={`k=${kReg}`} />):</span><span dir="ltr" className="font-mono font-bold text-sky-700">{yKnn.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Kernel Regression (وزن گوسی):</span><span dir="ltr" className="font-mono font-bold text-amber-700">{yKernel.toFixed(2)}</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5"><span>Locally Weighted Linear:</span><span dir="ltr" className="font-mono font-bold text-purple-700 text-sm">{yLocalLin.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
