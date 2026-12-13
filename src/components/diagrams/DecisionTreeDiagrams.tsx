import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

const binEnt = (pos: number, neg: number) => {
  const tot = pos + neg;
  if (tot === 0) return 0;
  const p = pos / tot;
  const q = neg / tot;
  return (p > 0 ? -p * Math.log2(p) : 0) + (q > 0 ? -q * Math.log2(q) : 0);
};

/* ============================================================================
   1. ID3 Impurity, Entropy & Information Gain Lab (Lesson 42)
   ============================================================================ */
export const Id3EntropyAndGainLab: React.FC = () => {
  const [tab, setTab] = useState<'jar' | 'split'>('jar');
  // Tab 1: binary jar Yes / No sliders
  const [yesCount, setYesCount] = useState<number>(9);
  const [noCount, setNoCount] = useState<number>(1);
  // Tab 2: Compare Slide 12 (29+, 35-) splits A1 vs A2 or custom
  const [b1Pos, setB1Pos] = useState<number>(21);
  const [b1Neg, setB1Neg] = useState<number>(5);
  const [b2Pos, setB2Pos] = useState<number>(8);
  const [b2Neg, setB2Neg] = useState<number>(30);

  const totalJar = Math.max(1, yesCount + noCount);
  const pYes = yesCount / totalJar;
  const jarH = binEnt(yesCount, noCount);
  const jarGini = 1 - (pYes * pYes + (1 - pYes) * (1 - pYes));

  const parentPos = b1Pos + b2Pos;
  const parentNeg = b1Neg + b2Neg;
  const parentTotal = Math.max(1, parentPos + parentNeg);
  const parentH = binEnt(parentPos, parentNeg);
  const h1 = binEnt(b1Pos, b1Neg);
  const h2 = binEnt(b2Pos, b2Neg);
  const n1 = b1Pos + b1Neg;
  const n2 = b2Pos + b2Neg;
  const condH = (n1 / parentTotal) * h1 + (n2 / parentTotal) * h2;
  const ig = parentH - condH;
  const simpleAvg = (h1 + h2) / 2;

  const W = 460;
  const H = 205;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی ناخالصی گره‌ها، آنتروپی و Information Gain"
      caption="در تب اول، ظرف‌های خالص (۱۰،۰)، متعادل (۵،۵) و نسبی (۹،۱) را روی منحنی آنتروپی ببینید. در تب دوم، مثال صفحه ۱۲ (۲۹ مثبت، ۳۵ منفی) بین تقسیم A1 و A2 و اهمیت میانگین وزنی را بیازمایید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('jar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'jar'
                ? 'bg-green-600 border-green-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. ظرف نمونه‌ها و منحنی آنتروپی
          </button>
          <button
            type="button"
            onClick={() => setTab('split')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'split'
                ? 'bg-green-600 border-green-600 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. مقایسه تقسیم‌های A1 در برابر A2 (مثال صفحه ۱۲)
          </button>
        </div>

        {tab === 'jar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <path
                  d={Array.from({ length: 101 }, (_, i) => {
                    const p = i * 0.01;
                    const val = binEnt(p, 1 - p);
                    const px = pad.l + p * plotW;
                    const py = H - pad.b - (val / 1.1) * plotH;
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  }).join(' ')}
                  fill="rgba(22,163,74,0.12)"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                />
                <circle
                  cx={pad.l + pYes * plotW}
                  cy={H - pad.b - (jarH / 1.1) * plotH}
                  r={5.5}
                  fill="#15803d"
                  stroke="#fff"
                  strokeWidth={1.8}
                />
                {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                  <text key={v} x={pad.l + v * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    p={v}
                  </text>
                ))}
                <text x={pad.l + 8} y={pad.t + 14} fontSize="10" fontWeight="bold" fill="#15803d">
                  H(p=0.5) = 1.00 bit | H(0)=H(1)=0
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'ظرف A (۱۰، ۰)', y: 10, n: 0 },
                  { label: 'ظرف B (۵، ۵)', y: 5, n: 5 },
                  { label: 'ظرف C (۹، ۱)', y: 9, n: 1 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setYesCount(preset.y);
                      setNoCount(preset.n);
                    }}
                    className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-green-50 text-[11px] font-medium cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد Yes:</span><span dir="ltr" className="font-mono font-bold text-green-700">{yesCount}</span></div>
                <input type="range" min={0} max={20} step={1} value={yesCount} onChange={(e) => setYesCount(parseInt(e.target.value, 10))} className="w-full accent-green-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد No:</span><span dir="ltr" className="font-mono font-bold text-rose-700">{noCount}</span></div>
                <input type="range" min={0} max={20} step={1} value={noCount} onChange={(e) => setNoCount(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="flex justify-between"><span>احتمال تجربی <InlineMath math="p_{\text{Yes}}" />:</span><span dir="ltr" className="font-mono font-bold">{pYes.toFixed(3)}</span></div>
                <div className="flex justify-between"><span>Entropy <InlineMath math="H(S)" />:</span><span dir="ltr" className="font-mono font-bold text-green-700">{jarH.toFixed(4)} bit</span></div>
                <div className="flex justify-between"><span>Gini Impurity:</span><span dir="ltr" className="font-mono font-bold text-sky-700">{jarGini.toFixed(4)}</span></div>
              </div>
            </div>
          </div>
        )}

        {tab === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setB1Pos(21); setB1Neg(5); setB2Pos(8); setB2Neg(30);
                  }}
                  className="px-2.5 py-1 rounded border border-green-500 bg-green-50 text-green-900 font-bold text-[11px] cursor-pointer"
                >
                  تقسیم A1: (21,5) و (8,30)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setB1Pos(18); setB1Neg(33); setB2Pos(11); setB2Neg(2);
                  }}
                  className="px-2.5 py-1 rounded border border-amber-500 bg-amber-50 text-amber-900 font-bold text-[11px] cursor-pointer"
                >
                  تقسیم A2: (18,33) و (11,2)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setB1Pos(1); setB1Neg(0); setB2Pos(49); setB2Neg(50);
                  }}
                  className="px-2.5 py-1 rounded border border-slate-300 bg-white text-slate-800 font-medium text-[11px] cursor-pointer"
                >
                  مثال ۱ در برابر ۹۹ نمونه
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3">
                <div>
                  <div className="flex justify-between"><span>شاخه ۱ (+)</span><span dir="ltr" className="font-mono">{b1Pos}</span></div>
                  <input type="range" min={0} max={50} value={b1Pos} onChange={(e) => setB1Pos(parseInt(e.target.value, 10))} className="w-full accent-green-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span>شاخه ۱ (−)</span><span dir="ltr" className="font-mono">{b1Neg}</span></div>
                  <input type="range" min={0} max={50} value={b1Neg} onChange={(e) => setB1Neg(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span>شاخه ۲ (+)</span><span dir="ltr" className="font-mono">{b2Pos}</span></div>
                  <input type="range" min={0} max={50} value={b2Pos} onChange={(e) => setB2Pos(parseInt(e.target.value, 10))} className="w-full accent-green-600 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between"><span>شاخه ۲ (−)</span><span dir="ltr" className="font-mono">{b2Neg}</span></div>
                  <input type="range" min={0} max={50} value={b2Neg} onChange={(e) => setB2Neg(parseInt(e.target.value, 10))} className="w-full accent-rose-600 cursor-pointer" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-green-200 bg-green-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>آنتروپی والد (<InlineMath math={`${parentPos}+,${parentNeg}-`} />):</span><span dir="ltr" className="font-mono font-bold">{parentH.toFixed(4)}</span></div>
              <div className="flex justify-between"><span>آنتروپی شاخه ۱ (<InlineMath math={`n_1=${n1}`} />) / شاخه ۲ (<InlineMath math={`n_2=${n2}`} />):</span><span dir="ltr" className="font-mono">{h1.toFixed(4)} / {h2.toFixed(4)}</span></div>
              <div className="flex justify-between"><span>آنتروپی شرطی وزنی <InlineMath math="H(Y|A)" />:</span><span dir="ltr" className="font-mono font-bold text-blue-700">{condH.toFixed(4)}</span></div>
              <div className="flex justify-between text-slate-500"><span>میانگین ساده غلط (بدون وزن):</span><span dir="ltr" className="font-mono line-through">{simpleAvg.toFixed(4)}</span></div>
              <div className="flex justify-between border-t border-green-200 pt-2">
                <span className="font-bold text-green-950">Information Gain (<InlineMath math="IG(S,A)" />):</span>
                <span dir="ltr" className="font-mono font-bold text-green-700 text-sm">{ig.toFixed(4)} bit</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Play Tennis Tree Explorer, Gini Comparison & Axis-Parallel Boundary (Lesson 43)
   ============================================================================ */
export const PlayTennisAndDecisionBoundaryLab: React.FC = () => {
  const [tab, setTab] = useState<'tennis' | 'gini' | 'boundary'>('tennis');
  const [outlook, setOutlook] = useState<'Sunny' | 'Overcast' | 'Rain'>('Sunny');
  const [temp, setTemp] = useState<'Hot' | 'Mild' | 'Cool'>('Cool');
  const [humidity, setHumidity] = useState<'High' | 'Normal'>('Normal');
  const [wind, setWind] = useState<'Weak' | 'Strong'>('Strong');
  // Boundary tab test point (x1, x2) in [0, 5] x [0, 5]
  const [px1, setPx1] = useState<number>(3.0);
  const [px2, setPx2] = useState<number>(2.0);

  const prediction =
    outlook === 'Overcast'
      ? 'Yes'
      : outlook === 'Sunny'
      ? humidity === 'Normal'
        ? 'Yes'
        : 'No'
      : wind === 'Weak'
      ? 'Yes'
      : 'No';

  const rulePath =
    outlook === 'Overcast'
      ? 'Outlook = Overcast → برگ Yes (خالص: ۴ مثبت، ۰ منفی)'
      : outlook === 'Sunny'
      ? `Outlook = Sunny → Humidity = ${humidity} → برگ ${prediction} (Temp=${temp} و Wind=${wind} بررسی نشدند!)`
      : `Outlook = Rain → Wind = ${wind} → برگ ${prediction} (Humidity=${humidity} و Temp=${temp} بررسی نشدند!)`;

  // Axis-parallel rule from Section 12: if x1 <= 2 => A; else if x2 <= 3 => B; else A
  const regionClass = px1 <= 2 ? 'A' : px2 <= 3 ? 'B' : 'A';

  const W = 460;
  const H = 215;
  const pad = { l: 42, r: 22, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  return (
    <FigureFrame
      title="شبیه‌ساز درخت کامل Play Tennis، مقایسه Gini و Entropy، و هندسه مرز تصمیم موازی با محورها"
      caption="در تب اول پیش‌بینی مسیر به مسیر درخت Play Tennis را ببینید (بدون وابستگی به ویژگی‌های غیرلازم مسیر). در تب سوم، ناحیه‌بندی مستطیلی Axis-parallel را آزمایش کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('tennis')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'tennis' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. پیش‌بینی زنده روی درخت Play Tennis
          </button>
          <button
            type="button"
            onClick={() => setTab('gini')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'gini' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. مقایسه Gini در برابر Entropy
          </button>
          <button
            type="button"
            onClick={() => setTab('boundary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'boundary' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. مرز تصمیم مستطیلی (Axis-parallel)
          </button>
        </div>

        {tab === 'tennis' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="font-bold text-slate-700 mb-1.5">Outlook (ریشه):</div>
                  <div className="flex flex-wrap gap-1">
                    {(['Sunny', 'Overcast', 'Rain'] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setOutlook(v)} className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${outlook === v ? 'bg-green-600 text-white border-green-600 font-bold' : 'bg-slate-50 border-slate-200'}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="font-bold text-slate-700 mb-1.5">Humidity:</div>
                  <div className="flex flex-wrap gap-1">
                    {(['High', 'Normal'] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setHumidity(v)} className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${humidity === v ? 'bg-green-600 text-white border-green-600 font-bold' : 'bg-slate-50 border-slate-200'}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="font-bold text-slate-700 mb-1.5">Wind:</div>
                  <div className="flex flex-wrap gap-1">
                    {(['Weak', 'Strong'] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setWind(v)} className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${wind === v ? 'bg-green-600 text-white border-green-600 font-bold' : 'bg-slate-50 border-slate-200'}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="font-bold text-slate-700 mb-1.5">Temperature (درخت انتخاب نکرد):</div>
                  <div className="flex flex-wrap gap-1">
                    {(['Hot', 'Mild', 'Cool'] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setTemp(v)} className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${temp === v ? 'bg-slate-700 text-white border-slate-700 font-bold' : 'bg-slate-50 border-slate-200'}`}>{v}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${prediction === 'Yes' ? 'bg-green-50 border-green-300 text-green-950' : 'bg-rose-50 border-rose-300 text-rose-950'}`}>
                <div className="font-bold text-sm">پیش‌بینی نهایی (Predict): PlayTennis = {prediction}</div>
                <div className="mt-1 text-[11.5px]">{rulePath}</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <svg viewBox="0 0 380 210" className="w-full h-auto bg-white rounded-xl border border-slate-200 select-none">
                {/* Edges */}
                <line x1="190" y1="32" x2="75" y2="95" stroke={outlook === 'Sunny' ? '#16a34a' : '#cbd5e1'} strokeWidth={outlook === 'Sunny' ? 2.6 : 1.4} />
                <line x1="190" y1="32" x2="190" y2="95" stroke={outlook === 'Overcast' ? '#16a34a' : '#cbd5e1'} strokeWidth={outlook === 'Overcast' ? 2.6 : 1.4} />
                <line x1="190" y1="32" x2="305" y2="95" stroke={outlook === 'Rain' ? '#16a34a' : '#cbd5e1'} strokeWidth={outlook === 'Rain' ? 2.6 : 1.4} />
                <line x1="75" y1="108" x2="38" y2="170" stroke={outlook === 'Sunny' && humidity === 'High' ? '#e11d48' : '#cbd5e1'} strokeWidth={outlook === 'Sunny' && humidity === 'High' ? 2.6 : 1.4} />
                <line x1="75" y1="108" x2="112" y2="170" stroke={outlook === 'Sunny' && humidity === 'Normal' ? '#16a34a' : '#cbd5e1'} strokeWidth={outlook === 'Sunny' && humidity === 'Normal' ? 2.6 : 1.4} />
                <line x1="305" y1="108" x2="268" y2="170" stroke={outlook === 'Rain' && wind === 'Strong' ? '#e11d48' : '#cbd5e1'} strokeWidth={outlook === 'Rain' && wind === 'Strong' ? 2.6 : 1.4} />
                <line x1="305" y1="108" x2="342" y2="170" stroke={outlook === 'Rain' && wind === 'Weak' ? '#16a34a' : '#cbd5e1'} strokeWidth={outlook === 'Rain' && wind === 'Weak' ? 2.6 : 1.4} />
                {/* Nodes */}
                <rect x="145" y="14" width="90" height="26" rx="6" fill="#ecfdf5" stroke="#16a34a" strokeWidth="1.6" />
                <text x="190" y="31" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#14532d">Outlook</text>
                <rect x="36" y="88" width="78" height="25" rx="6" fill={outlook === 'Sunny' ? '#dcfce7' : '#f8fafc'} stroke="#64748b" />
                <text x="75" y="104" textAnchor="middle" fontSize="10.5" fontWeight="bold">Humidity</text>
                <rect x="158" y="88" width="64" height="25" rx="12" fill={outlook === 'Overcast' ? '#16a34a' : '#dcfce7'} stroke="#16a34a" />
                <text x="190" y="104" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={outlook === 'Overcast' ? '#fff' : '#14532d'}>Yes (4)</text>
                <rect x="268" y="88" width="74" height="25" rx="6" fill={outlook === 'Rain' ? '#dcfce7' : '#f8fafc'} stroke="#64748b" />
                <text x="305" y="104" textAnchor="middle" fontSize="10.5" fontWeight="bold">Wind</text>
                {/* Leaves */}
                <rect x="16" y="164" width="44" height="24" rx="10" fill={outlook === 'Sunny' && humidity === 'High' ? '#e11d48' : '#ffe4e6'} stroke="#e11d48" />
                <text x="38" y="180" textAnchor="middle" fontSize="10" fontWeight="bold" fill={outlook === 'Sunny' && humidity === 'High' ? '#fff' : '#9f1239'}>No</text>
                <rect x="90" y="164" width="44" height="24" rx="10" fill={outlook === 'Sunny' && humidity === 'Normal' ? '#16a34a' : '#dcfce7'} stroke="#16a34a" />
                <text x="112" y="180" textAnchor="middle" fontSize="10" fontWeight="bold" fill={outlook === 'Sunny' && humidity === 'Normal' ? '#fff' : '#14532d'}>Yes</text>
                <rect x="246" y="164" width="44" height="24" rx="10" fill={outlook === 'Rain' && wind === 'Strong' ? '#e11d48' : '#ffe4e6'} stroke="#e11d48" />
                <text x="268" y="180" textAnchor="middle" fontSize="10" fontWeight="bold" fill={outlook === 'Rain' && wind === 'Strong' ? '#fff' : '#9f1239'}>No</text>
                <rect x="320" y="164" width="44" height="24" rx="10" fill={outlook === 'Rain' && wind === 'Weak' ? '#16a34a' : '#dcfce7'} stroke="#16a34a" />
                <text x="342" y="180" textAnchor="middle" fontSize="10" fontWeight="bold" fill={outlook === 'Rain' && wind === 'Weak' ? '#fff' : '#14532d'}>Yes</text>
                {/* Edge labels */}
                <text x="118" y="64" fontSize="9.5" fill="#475569">Sunny</text>
                <text x="195" y="68" fontSize="9.5" fill="#475569">Overcast</text>
                <text x="260" y="64" fontSize="9.5" fill="#475569">Rain</text>
                <text x="42" y="142" fontSize="9" fill="#475569">High</text>
                <text x="104" y="142" fontSize="9" fill="#475569">Normal</text>
                <text x="272" y="142" fontSize="9" fill="#475569">Strong</text>
                <text x="334" y="142" fontSize="9" fill="#475569">Weak</text>
              </svg>
            </div>
          </div>
        )}

        {tab === 'gini' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />
                {/* Entropy */}
                <path
                  d={Array.from({ length: 101 }, (_, i) => {
                    const p = i * 0.01;
                    return `${i === 0 ? 'M' : 'L'}${(pad.l + p * plotW).toFixed(1)},${(H - pad.b - (binEnt(p, 1 - p) / 1.1) * plotH).toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                />
                {/* Gini: 2p(1-p) */}
                <path
                  d={Array.from({ length: 101 }, (_, i) => {
                    const p = i * 0.01;
                    const g = 2 * p * (1 - p);
                    return `${i === 0 ? 'M' : 'L'}${(pad.l + p * plotW).toFixed(1)},${(H - pad.b - (g / 1.1) * plotH).toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  strokeDasharray="5 3"
                />
                <text x={pad.l + 8} y={pad.t + 14} fontSize="10.5" fontWeight="bold" fill="#15803d">
                  سبز: Entropy (حداکثر ۱.۰) | خط‌چین آبی: Gini = 1−Σpₖ² (حداکثر ۰.۵)
                </text>
                {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                  <text key={v} x={pad.l + v * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">
                    p={v}
                  </text>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 leading-6">
              <div className="font-bold text-slate-800">جدول مقایسه در مقادیر کتاب:</div>
              <div>۱۰۰٪ / ۰٪ ← Entropy = <span className="font-mono font-bold">0</span> | Gini = <span className="font-mono font-bold">0</span></div>
              <div>۹۰٪ / ۱۰٪ ← Entropy ≈ <span className="font-mono font-bold">0.469</span> | Gini = <span className="font-mono font-bold">0.18</span></div>
              <div>۵۰٪ / ۵۰٪ ← Entropy = <span className="font-mono font-bold">1.000</span> | Gini = <span className="font-mono font-bold">0.50</span></div>
              <div className="text-[11px] text-slate-600 pt-1">
                در Play Tennis، Gini ریشه برابر <span className="font-mono">0.4592</span> و کاهش Gini برای Outlook برابر <span className="font-mono">0.1163</span> است. Gini لگاریتم ندارد و بیشتر در CART استفاده می‌شود.
              </div>
            </div>
          </div>
        )}

        {tab === 'boundary' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-7">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {/* x1 in [0, 5], x2 in [0, 5] */}
                {/* Region x1 <= 2 -> A (green) */}
                <rect x={pad.l} y={pad.t} width={(2 / 5) * plotW} height={plotH} fill="#dcfce7" fillOpacity={0.75} />
                {/* Region x1 > 2 and x2 > 3 -> A (green) */}
                <rect x={pad.l + (2 / 5) * plotW} y={pad.t} width={(3 / 5) * plotW} height={(2 / 5) * plotH} fill="#dcfce7" fillOpacity={0.75} />
                {/* Region x1 > 2 and x2 <= 3 -> B (amber) */}
                <rect x={pad.l + (2 / 5) * plotW} y={pad.t + (2 / 5) * plotH} width={(3 / 5) * plotW} height={(3 / 5) * plotH} fill="#fef3c7" fillOpacity={0.85} />
                {/* Splits x1=2 and x2=3 */}
                <line x1={pad.l + (2 / 5) * plotW} y1={pad.t} x2={pad.l + (2 / 5) * plotW} y2={H - pad.b} stroke="#15803d" strokeWidth={2.2} />
                <line x1={pad.l + (2 / 5) * plotW} y1={pad.t + (2 / 5) * plotH} x2={W - pad.r} y2={pad.t + (2 / 5) * plotH} stroke="#b45309" strokeWidth={2.2} />
                <text x={pad.l + (1 / 5) * plotW} y={pad.t + plotH / 2} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#14532d">ناحیه A</text>
                <text x={pad.l + (3.5 / 5) * plotW} y={pad.t + (1 / 5) * plotH} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#14532d">ناحیه A</text>
                <text x={pad.l + (3.5 / 5) * plotW} y={pad.t + (3.5 / 5) * plotH} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#92400e">ناحیه B</text>
                <circle
                  cx={pad.l + (px1 / 5) * plotW}
                  cy={H - pad.b - (px2 / 5) * plotH}
                  r={6}
                  fill="#0f172a"
                  stroke="#fff"
                  strokeWidth={1.8}
                />
                <text x={pad.l + (2 / 5) * plotW} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#15803d">x₁=2</text>
                <text x={pad.l - 6} y={pad.t + (2 / 5) * plotH + 4} textAnchor="end" fontSize="10" fontWeight="bold" fill="#b45309">x₂=3</text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>مختصات <InlineMath math="x_1" />:</span><span dir="ltr" className="font-mono font-bold">{px1.toFixed(1)}</span></div>
                <input type="range" min={0} max={5} step={0.2} value={px1} onChange={(e) => setPx1(parseFloat(e.target.value))} className="w-full accent-green-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>مختصات <InlineMath math="x_2" />:</span><span dir="ltr" className="font-mono font-bold">{px2.toFixed(1)}</span></div>
                <input type="range" min={0} max={5} step={0.2} value={px2} onChange={(e) => setPx2(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="font-bold text-slate-900">کلاس پیش‌بینی‌شده: ناحیه {regionClass}</div>
                <div className="text-[11px] text-slate-600 leading-5">
                  تقسیم‌های تک‌ویژگی خطوطی موازی محورهای <InlineMath math="x_1, x_2" /> می‌سازند (مستطیل‌ها یا Hyperrectangle)؛ برای تقریب مرزهای مورب مثل خط SVM، درخت به پله‌های متعدد نیاز دارد.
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
   3. Overfitting, Reduced-Error Pruning, MDL & Gain Ratio Lab (Lesson 44)
   ============================================================================ */
export const PruningMdlAndGainRatioLab: React.FC = () => {
  const [tab, setTab] = useState<'pruning' | 'gainratio'>('pruning');
  const [pruneChoice, setPruneChoice] = useState<'none' | 'A' | 'B' | 'C'>('none');
  // Gain ratio comparison: Outlook vs Day ID vs custom K distinct branches
  const [kBranches, setKBranches] = useState<number>(14);

  const pruneData = {
    none: { err: 6, acc: 80.0, note: 'درخت کامل ۶ اشتباه از ۳۰ نمونه Validation دارد (۸۰٪).' },
    A: { err: 4, acc: 86.7, note: 'حذف زیردرخت A خطا را به ۴ کاهش داد (۸۶٫۷٪) ← بهترین انتخاب حریصانه!' },
    B: { err: 8, acc: 73.3, note: 'حذف زیردرخت B دقت را بدتر کرد (۷۳٫۳٪) ← رد می‌شود.' },
    C: { err: 6, acc: 80.0, note: 'حذف C دقت را ثابت نگه داشت (۸۰٪) ← با سیاست پذیرش تساوی ممکن است هرس شود.' },
  }[pruneChoice];

  // Uniform split of 14 samples across K branches (with kBranches=14 -> Day ID)
  const splitInfoUniform = Math.log2(kBranches);
  const igParent = 0.9403;
  // Assume child entropy drops as branches get smaller (at K=14 each branch has 1 pure sample -> H_child=0)
  const childH = kBranches >= 14 ? 0 : Math.max(0, 0.9403 * (1 - kBranches / 14));
  const igCalc = igParent - childH;
  const gainRatioCalc = splitInfoUniform > 0 ? igCalc / splitInfoUniform : 0;

  return (
    <FigureFrame
      title="شبیه‌ساز تعاملی Reduced-error Pruning (مثال ۳۰ نمونه Validation) و دام Gain Ratio"
      caption="در تب اول، گام‌های هرس پس از ساخت درخت و اثر آن بر دقت Validation را مقایسه کنید. در تب دوم، علت فریب خوردن Information Gain از ویژگی‌هایی مثل شناسه یکتا (Day) را ببینید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('pruning')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'pruning' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. شبیه‌ساز Reduced-error Pruning
          </button>
          <button
            type="button"
            onClick={() => setTab('gainratio')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'gainratio' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. دام ویژگی‌های پُرمقدار (Day ID) و Gain Ratio
          </button>
        </div>

        {tab === 'pruning' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 flex flex-wrap gap-2">
              {[
                { id: 'none', label: 'بدون هرس (۶ از ۳۰)' },
                { id: 'A', label: 'حذف زیردرخت A (۴ از ۳۰)' },
                { id: 'B', label: 'حذف زیردرخت B (۸ از ۳۰)' },
                { id: 'C', label: 'حذف زیردرخت C (۶ از ۳۰)' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setPruneChoice(btn.id as 'none' | 'A' | 'B' | 'C')}
                  className={`px-3 py-2 rounded-lg border font-medium cursor-pointer ${
                    pruneChoice === btn.id
                      ? 'bg-green-600 border-green-600 text-white font-bold'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>خطای Validation (از ۳۰ نمونه):</span><span dir="ltr" className="font-mono font-bold text-rose-700">{pruneData.err} / 30</span></div>
              <div className="flex justify-between"><span>دقت (Validation Accuracy):</span><span dir="ltr" className="font-mono font-bold text-green-700 text-sm">{pruneData.acc.toFixed(1)}%</span></div>
              <div className="text-[11.5px] text-slate-700 pt-1 leading-5">{pruneData.note}</div>
            </div>
          </div>
        )}

        {tab === 'gainratio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>تعداد مقادیر یکتای ویژگی کاندید (<InlineMath math="K" /> شاخه برای ۱۴ نمونه):</span>
                  <span dir="ltr" className="font-mono font-bold text-green-700">K = {kBranches}</span>
                </div>
                <input type="range" min={2} max={14} step={1} value={kBranches} onChange={(e) => setKBranches(parseInt(e.target.value, 10))} className="w-full accent-green-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-[11.5px] text-amber-950 leading-5">
                مقایسه با مثال کتاب: برای <strong>Outlook</strong> (۳ شاخه ۵،۴،۵) داریم <InlineMath math="IG=0.2467" />، <InlineMath math="SplitInfo=1.577" /> و <InlineMath math="GainRatio \approx 0.156" />؛ اما برای شناسه یکتای <strong>Day</strong> (۱۴ شاخه)، <InlineMath math="IG=0.9403" /> و <InlineMath math="GainRatio \approx 0.247" />! پس حذف شناسه‌ها همچنان ضروری است.
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>Information Gain (<InlineMath math="IG" />):</span><span dir="ltr" className="font-mono font-bold text-green-700">{igCalc.toFixed(4)}</span></div>
              <div className="flex justify-between"><span>SplitInfo (<InlineMath math="\log_2 K" />):</span><span dir="ltr" className="font-mono font-bold text-blue-700">{splitInfoUniform.toFixed(4)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span>Gain Ratio (<InlineMath math="IG / SplitInfo" />):</span>
                <span dir="ltr" className="font-mono font-bold text-slate-900 text-sm">{gainRatioCalc.toFixed(4)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Continuous Attribute Threshold Sweep & Boolean/XOR Split Lab (Lesson 45)
   ============================================================================ */
export const ContinuousThresholdAndId3TraceLab: React.FC = () => {
  const [tab, setTab] = useState<'threshold' | 'xor'>('threshold');
  // Continuous dataset from Sec 19: (10,No), (15,No), (20,Yes), (25,Yes), (30,Yes)
  const candidates = [12.5, 17.5, 22.5, 27.5];
  const [selectedT, setSelectedT] = useState<number>(17.5);
  // XOR step toggle
  const [xorStep, setXorStep] = useState<1 | 2>(1);

  const pts = [
    { x: 10, y: 'No' },
    { x: 15, y: 'No' },
    { x: 20, y: 'Yes' },
    { x: 25, y: 'Yes' },
    { x: 30, y: 'Yes' },
  ];

  const { leftYes, leftNo, rightYes, rightNo, weightedH, igVal } = useMemo(() => {
    const left = pts.filter((p) => p.x <= selectedT);
    const right = pts.filter((p) => p.x > selectedT);
    const ly = left.filter((p) => p.y === 'Yes').length;
    const ln = left.length - ly;
    const ry = right.filter((p) => p.y === 'Yes').length;
    const rn = right.length - ry;
    const parentH = binEnt(3, 2);
    const wH = (left.length / 5) * binEnt(ly, ln) + (right.length / 5) * binEnt(ry, rn);
    return { leftYes: ly, leftNo: ln, rightYes: ry, rightNo: rn, weightedH: wH, igVal: parentH - wH };
  }, [selectedT]);

  return (
    <FigureFrame
      title="شبیه‌ساز آستانه‌یابی ویژگی‌های عددی (Threshold Sweep) و چرایی حل XOR در دو گام"
      caption="در تب اول روی داده‌های دمای [۱۰، ۱۵، ۲۰، ۲۵، ۳۰] هر ۴ نقطه میانی کاندید را امتحان کنید تا اوج Information Gain در t=17.5 را ببینید. در تب دوم حل دو‌مرحله‌ای XOR را مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('threshold')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'threshold' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. پیدا کردن بهترین Threshold پیوسته
          </button>
          <button
            type="button"
            onClick={() => setTab('xor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'xor' ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. مسئله XOR: چرا IG صفر گام اول فریبنده است؟
          </button>
        </div>

        {tab === 'threshold' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex flex-wrap gap-2">
                {candidates.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedT(t)}
                    className={`px-3 py-1.5 rounded-lg border font-mono cursor-pointer ${
                      selectedT === t ? 'bg-green-600 border-green-600 text-white font-bold' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    t = {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                {pts.map((p) => (
                  <div
                    key={p.x}
                    className={`flex-1 text-center py-2 rounded-lg border font-mono ${
                      p.x <= selectedT
                        ? 'bg-amber-50 border-amber-300 text-amber-950'
                        : 'bg-green-50 border-green-300 text-green-950'
                    }`}
                  >
                    <div className="font-bold">{p.x}°C</div>
                    <div className={`text-[11px] font-bold ${p.y === 'Yes' ? 'text-green-700' : 'text-rose-700'}`}>{p.y}</div>
                    <div className="text-[10px] text-slate-500">{p.x <= selectedT ? 'چپ (≤t)' : 'راست (>t)'}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span>شاخه چپ (<InlineMath math={`T \\le ${selectedT}`} />):</span><span dir="ltr" className="font-mono font-bold">{leftYes} Yes, {leftNo} No</span></div>
              <div className="flex justify-between"><span>شاخه راست (<InlineMath math={`T > ${selectedT}`} />):</span><span dir="ltr" className="font-mono font-bold">{rightYes} Yes, {rightNo} No</span></div>
              <div className="flex justify-between"><span>Entropy وزنی:</span><span dir="ltr" className="font-mono font-bold text-blue-700">{weightedH.toFixed(4)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="font-bold">Information Gain:</span>
                <span dir="ltr" className={`font-mono font-bold text-sm ${selectedT === 17.5 ? 'text-green-700' : 'text-slate-800'}`}>
                  {igVal.toFixed(4)} {selectedT === 17.5 ? '(بیشینه ✓)' : ''}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === 'xor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setXorStep(1)}
                className={`px-3 py-2 rounded-lg border text-right font-medium cursor-pointer ${
                  xorStep === 1 ? 'bg-green-600 border-green-600 text-white font-bold' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                گام ۱ (ریشه): تقسیم بر <InlineMath math="x_1" /> ← هر دو شاخه یک ۰ و یک ۱ دارند (IG = 0!)
              </button>
              <button
                type="button"
                onClick={() => setXorStep(2)}
                className={`px-3 py-2 rounded-lg border text-right font-medium cursor-pointer ${
                  xorStep === 2 ? 'bg-green-600 border-green-600 text-white font-bold' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                گام ۲ (ادامه با <InlineMath math="x_2" />): هر ۴ برگ کاملاً خالص می‌شوند (IG = 1 در سطح دوم!)
              </button>
            </div>
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 leading-6">
              {xorStep === 1 ? (
                <>
                  <div className="font-bold text-amber-900">چرا Search حریصانه ۱-مرحله‌ای فریب می‌خورد؟</div>
                  <p className="text-slate-700">
                    در جدول XOR، <InlineMath math="H(\text{Root})=1" />. اگر روی <InlineMath math="x_1=0" /> بیاییم داریم <InlineMath math="\{(0,0)\to 0,\; (0,1)\to 1\}" /> (Entropy=1) و برای <InlineMath math="x_1=1" /> داریم <InlineMath math="\{(1,0)\to 1,\; (1,1)\to 0\}" /> (Entropy=1)؛ پس <InlineMath math="IG(S, x_1)=0" /> است و اگر Early Stopping سخت‌گیرانه بگذاریم، درخت متوقف می‌شود!
                  </p>
                </>
              ) : (
                <>
                  <div className="font-bold text-green-900">ادامه ID3 تا عمق ۲ همه برگ‌ها را خالص می‌کند:</div>
                  <p className="text-slate-700">
                    در شاخه <InlineMath math="x_1=0" />، ویژگی باقی‌مانده <InlineMath math="x_2" /> دقیقاً <InlineMath math="y=x_2" /> را جدا می‌کند (<InlineMath math="IG=1" />) و در شاخه <InlineMath math="x_1=1" /> دقیقاً <InlineMath math="y=\neg x_2" /> را می‌سازد؛ بنابراین ID3 کلاسیک (برخلاف مدل ۱-مرحله‌ای) با داشتن ویژگی‌های کافی XOR را کامل یاد می‌گیرد!
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};
