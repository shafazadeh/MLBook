import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Feature Selection vs Extraction, Univariate Filter & SVM Noise Lab (Lesson 50)
   ============================================================================ */
export const SelectionVsExtractionAndTypesLab: React.FC = () => {
  const [tab, setTab] = useState<'sel_ext' | 'filter' | 'noise'>('sel_ext');

  // Tab 1: Selection vs Extraction preview on [age, income, city, debt]
  const [mode, setMode] = useState<'selection' | 'extraction'>('selection');

  // Tab 2: Univariate Filter top-k selector on 5 Spam features
  const [topK, setTopK] = useState<number>(2);
  const spamFeatures = [
    { name: 'تعداد لینک', score: 0.85, tag: 'Relevant' },
    { name: 'تعداد کلمات تبلیغاتی', score: 0.72, tag: 'Relevant' },
    { name: 'تعداد علائم نگارشی', score: 0.30, tag: 'ضعیف‌تر' },
    { name: 'طول متن', score: 0.25, tag: 'ضعیف‌تر' },
    { name: 'شماره ردیف', score: 0.03, tag: 'Irrelevant' },
  ];

  // Tab 3: SVM noise feature x2 effect (Slide 7)
  const [keepNoiseX2, setKeepNoiseX2] = useState<boolean>(true);

  return (
    <FigureFrame
      title="شبیه‌ساز مقایسه Feature Selection با Extraction، رتبه‌بندی Filter و اثر ویژگی نویز"
      caption="در تب اول تفاوت نگه داشتن ستون‌های اصلی و ساخت ویژگی جدید را ببینید؛ در تب دوم اثر انتخاب k ویژگی برتر اسپم را بررسی کنید؛ و در تب سوم انحراف مرز SVM بر اثر ویژگی نویزی x₂ (اسلاید ۷) را مشاهده کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('sel_ext')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'sel_ext' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۱. Selection در برابر Extraction
          </button>
          <button
            type="button"
            onClick={() => setTab('filter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'filter' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۲. رتبه‌بندی Univariate Filter (مسئله Spam)
          </button>
          <button
            type="button"
            onClick={() => setTab('noise')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              tab === 'noise' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ۳. اثر ویژگی نویزی x₂ در مرز SVM (اسلاید ۷)
          </button>
        </div>

        {tab === 'sel_ext' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setMode('selection')}
                className={`px-3 py-2.5 rounded-lg border text-right font-medium cursor-pointer ${
                  mode === 'selection' ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'
                }`}
              >
                Feature Selection: <span dir="ltr" className="font-mono">[x₁, x₂, x₃, x₄] → [x₁, x₃]</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('extraction')}
                className={`px-3 py-2.5 rounded-lg border text-right font-medium cursor-pointer ${
                  mode === 'extraction' ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'
                }`}
              >
                Feature Extraction: <span dir="ltr" className="font-mono">[x₁, x₂, x₃, x₄] → [z₁, z₂]</span>
              </button>
            </div>
            <div className="lg:col-span-7 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2 leading-6">
              {mode === 'selection' ? (
                <>
                  <div className="font-bold text-pink-900">حفظ ستون‌های اصلی (مثال: فقط income و debt)</div>
                  <div>شکل ماتریس داده از <InlineMath math="1000 \times 4" /> به <InlineMath math="1000 \times 2" /> تغییر می‌کند (تعداد نمونه‌ها N ثابت می‌ماند). معنای ستون‌ها کاملاً حفظ شده و تفسیر مدل ساده‌تر است.</div>
                </>
              ) : (
                <>
                  <div className="font-bold text-pink-900">ساخت ستون‌های ترکیبی جدید (مثل <InlineMath math="z_1=0.5x_1+0.5x_2,\; z_2=x_3-x_4" />)</div>
                  <div>مقادیر ویژگی‌ها تبدیل می‌شوند (مانند <strong>PCA</strong> و <strong>Fisher LDA</strong> با <InlineMath math="w^T x" /> در درس قبل). اطلاعات چند ستون فشرده می‌شود ولی تفسیر مستقیم تک‌ستون‌ها دشوارتر است.</div>
                </>
              )}
            </div>
          </div>
        )}

        {tab === 'filter' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-5 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>تعداد ستون‌های انتخابی (<InlineMath math="k" />):</span><span dir="ltr" className="font-mono font-bold text-pink-700">k = {topK}</span></div>
                <input type="range" min={1} max={5} step={1} value={topK} onChange={(e) => setTopK(parseInt(e.target.value, 10))} className="w-full accent-pink-600 cursor-pointer" />
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-[11.5px] leading-5">
                انتخاب امتیازها و تعیین تعداد بهینه <InlineMath math="k" /> (مثلاً مقایسه k=1,2,3) حتماً باید با <strong>Cross-validation</strong> و تنها روی داده آموزشی هر Fold انجام شود.
              </div>
            </div>
            <div className="lg:col-span-7 space-y-1.5">
              {spamFeatures.map((f, i) => {
                const kept = i < topK;
                return (
                  <div key={f.name} className={`flex items-center justify-between px-3 py-2 rounded-lg border ${kept ? 'bg-pink-50 border-pink-300 font-bold text-pink-950' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span>{kept ? '✓ ' : '✗ '}{f.name} <span className="text-[10.5px] font-normal">({f.tag})</span></span>
                    <span dir="ltr" className="font-mono">{f.score.toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'noise' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 420 180" className="w-full h-auto bg-white rounded-xl border border-slate-200">
                <line x1="35" y1="150" x2="395" y2="150" stroke="#64748b" strokeWidth="1.3" />
                <line x1="35" y1="20" x2="35" y2="150" stroke="#64748b" strokeWidth="1.3" />
                <text x="390" y="168" textAnchor="end" fontSize="10" fill="#334155">ویژگی مفید x₁</text>
                <text x="26" y="25" textAnchor="end" fontSize="10" fill="#be123c">نویز x₂</text>
                {/* Class - points (left) */}
                {[
                  [75, 45], [95, 110], [125, 65], [140, 125], [160, 40],
                ].map(([cx, cy], idx) => (
                  <circle key={`m${idx}`} cx={cx} cy={cy} r="5.5" fill="#e11d48" />
                ))}
                {/* Class + points (right) */}
                {[
                  [240, 50], [260, 120], [290, 42], [315, 98], [345, 70],
                ].map(([cx, cy], idx) => (
                  <circle key={`p${idx}`} cx={cx} cy={cy} r="5.5" fill="#16a34a" />
                ))}
                {keepNoiseX2 ? (
                  <>
                    {/* Tilted/noisy boundary fitting random x2 fluctuations */}
                    <line x1="168" y1="22" x2="232" y2="148" stroke="#be123c" strokeWidth="2.4" strokeDasharray="5 3" />
                    <text x="210" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#be123c">مرز کج شده روی نویز x₂</text>
                  </>
                ) : (
                  <>
                    {/* Clean vertical boundary using only x1 */}
                    <line x1="200" y1="22" x2="200" y2="148" stroke="#15803d" strokeWidth="2.6" />
                    <text x="200" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#15803d">مرز ساده فقط بر اساس x₁</text>
                  </>
                )}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex gap-2">
                <button type="button" onClick={() => setKeepNoiseX2(true)} className={`flex-1 py-2 px-2 rounded-lg border font-medium cursor-pointer ${keepNoiseX2 ? 'bg-rose-600 border-rose-600 text-white font-bold' : 'bg-white border-slate-300'}`}>با نویز x₂</button>
                <button type="button" onClick={() => setKeepNoiseX2(false)} className={`flex-1 py-2 px-2 rounded-lg border font-medium cursor-pointer ${!keepNoiseX2 ? 'bg-green-600 border-green-600 text-white font-bold' : 'bg-white border-slate-300'}`}>حذف x₂ (فقط x₁)</button>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 leading-6 text-[11.5px]">
                {keepNoiseX2
                  ? 'وقتی تعداد ویژگی نسبت به نمونه زیاد یا پرنویز باشد، SVM ممکن است برای استفاده از نوسان تصادفی x₂ مرز را بچرخاند و روی داده آزمون خطا بدهد.'
                  : 'با حذف ویژگی نویزی x₂، مرز ساده و پایدارتر می‌شود (تعمیم‌پذیری بهتر، هرچند در همه داده‌ها تضمینی نیست).'}
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Pearson Correlation, Mutual Information, Two-sided KL & XOR Lab (Lesson 51)
   ============================================================================ */
export const PearsonMiKlAndXorLab: React.FC = () => {
  const [tab, setTab] = useState<'pearson' | 'kl' | 'xor'>('pearson');
  const [col, setCol] = useState<'X1' | 'X2' | 'X3' | 'Xsq'>('X1');
  const [pPlus0, setPPlus0] = useState<number>(0.8);
  const [qMinus0, setQMinus0] = useState<number>(0.2);

  const table = useMemo(() => {
    if (col === 'X1') return { vals: [1, 2, 3, 4], ys: [0, 0, 1, 1], r: 0.8944, mi: 1.0, note: 'X₁ با Y رابطه خطی مثبت دارد (هر دو معیار بالا).' };
    if (col === 'X2') return { vals: [1, 2, 2, 1], ys: [0, 0, 1, 1], r: 0.0, mi: 0.0, note: 'X₂ متقارن است: هم r=0 و هم MI=0.' };
    if (col === 'X3') return { vals: [4, 3, 2, 1], ys: [0, 0, 1, 1], r: -0.8944, mi: 1.0, note: 'X₃ = 5 - X₁: قدر مطلق |r|=0.8944 مساوی X₁ ولی کاملاً تکراری با آن!' };
    return { vals: [-2, -1, 1, 2], ys: [4, 1, 1, 4], r: 0.0, mi: 1.0, note: 'Y = X²: رابطه کاملاً قطعی و غیرخطی! پیرسون صفر می‌شود ولی MI = 1 bit آن را کشف می‌کند.' };
  }, [col]);

  const klPQ = pPlus0 * Math.log2(pPlus0 / qMinus0) + (1 - pPlus0) * Math.log2((1 - pPlus0) / (1 - qMinus0));
  const klQP = qMinus0 * Math.log2(qMinus0 / pPlus0) + (1 - qMinus0) * Math.log2((1 - qMinus0) / (1 - pPlus0));

  return (
    <FigureFrame
      title="شبیه‌ساز همبستگی پیرسون، اطلاعات متقابل (MI)، واگرایی KL دوطرفه و شکست تک‌متغیره در XOR"
      caption="مثال عددی بخش ۷ (X₁, X₂, X₃ و رابطه غیرخطی Y=X²)، معیار KL صفحه ۱۳ و ناتوانی فیلتر تک‌ویژگی در XOR (بخش ۱۰) را مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setTab('pearson')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${tab === 'pearson' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>۱. Pearson در برابر MI (خطی و غیرخطی)</button>
          <button type="button" onClick={() => setTab('kl')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${tab === 'kl' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>۲. تفکیک کلاس با KL دوطرفه</button>
          <button type="button" onClick={() => setTab('xor')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${tab === 'xor' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>۳. تعامل XOR و تصویر روی محور</button>
        </div>

        {tab === 'pearson' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(['X1', 'X2', 'X3', 'Xsq'] as const).map((c) => (
                  <button key={c} type="button" onClick={() => setCol(c)} className={`px-2.5 py-1 rounded border font-mono cursor-pointer ${col === c ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'}`}>
                    {c === 'Xsq' ? 'Y = X²' : c}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1.5 bg-white p-2.5 rounded-xl border border-slate-200 text-center font-mono">
                {table.vals.map((v, i) => (
                  <div key={i} className="rounded bg-slate-50 p-1.5">
                    <div className="text-slate-500">x={v}</div>
                    <div className="font-bold text-pink-700">y={table.ys[i]}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2">
              <div className="flex justify-between"><span>Pearson <InlineMath math="r" /> (و امتیاز <InlineMath math="|r|" />):</span><span dir="ltr" className="font-mono font-bold text-pink-700">{table.r.toFixed(4)} (|{Math.abs(table.r).toFixed(4)}|)</span></div>
              <div className="flex justify-between"><span>Mutual Information <InlineMath math="I(X;Y)" />:</span><span dir="ltr" className="font-mono font-bold text-sky-700">{table.mi.toFixed(2)} bit</span></div>
              <div className="text-[11.5px] text-slate-700 border-t border-pink-200 pt-2 leading-5">{table.note}</div>
            </div>
          </div>
        )}

        {tab === 'kl' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span><InlineMath math="P(X_k=0\mid Y=+1)" />:</span><span dir="ltr" className="font-mono font-bold text-pink-700">{pPlus0.toFixed(2)}</span></div>
                <input type="range" min={0.1} max={0.9} step={0.1} value={pPlus0} onChange={(e) => setPPlus0(parseFloat(e.target.value))} className="w-full accent-pink-600 cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span><InlineMath math="Q(X_k=0\mid Y=-1)" />:</span><span dir="ltr" className="font-mono font-bold text-sky-700">{qMinus0.toFixed(2)}</span></div>
                <input type="range" min={0.1} max={0.9} step={0.1} value={qMinus0} onChange={(e) => setQMinus0(parseFloat(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setPPlus0(0.8); setQMinus0(0.2); }} className="px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] cursor-pointer">مثال جزوه (0.8 و 0.2 → 2.4)</button>
                <button type="button" onClick={() => { setPPlus0(0.5); setQMinus0(0.5); }} className="px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] cursor-pointer">یکسان (0.5 و 0.5 → 0)</button>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex justify-between"><span><InlineMath math="D_{KL}(P\|Q)" /> / <InlineMath math="D_{KL}(Q\|P)" />:</span><span dir="ltr" className="font-mono font-bold">{klPQ.toFixed(3)} / {klQP.toFixed(3)}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="font-bold">معیار دوطرفه <InlineMath math="d(k)" />:</span>
                <span dir="ltr" className="font-mono font-bold text-pink-700 text-sm">{(klPQ + klQP).toFixed(3)} bits</span>
              </div>
              <div className="text-[11px] text-slate-600">وقتی توزیع دو کلاس کاملاً هم‌پوشانی دارند (P=Q)، معیار صفر و ویژگی به‌تنهایی بی‌استفاده است.</div>
            </div>
          </div>
        )}

        {tab === 'xor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6">
              <svg viewBox="0 0 260 175" className="w-full h-auto max-w-[290px] mx-auto bg-white rounded-xl border border-slate-200">
                <line x1="50" y1="135" x2="220" y2="135" stroke="#64748b" strokeWidth="1.3" />
                <line x1="50" y1="20" x2="50" y2="135" stroke="#64748b" strokeWidth="1.3" />
                <text x="135" y="162" textAnchor="middle" fontSize="10" fill="#334155">X₁ (تصویر هر دو کلاس ۰ و ۱ هم‌پوشان است!)</text>
                <text x="20" y="78" textAnchor="middle" fontSize="10" fill="#334155" transform="rotate(-90 20 78)">X₂</text>
                {/* (0,0)->0, (1,0)->1, (0,1)->1, (1,1)->0 */}
                <circle cx="85" cy="110" r="12" fill="#e11d48" />
                <text x="85" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">0</text>
                <circle cx="185" cy="110" r="12" fill="#16a34a" />
                <text x="185" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">1</text>
                <circle cx="85" cy="45" r="12" fill="#16a34a" />
                <text x="85" y="49" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">1</text>
                <circle cx="185" cy="45" r="12" fill="#e11d48" />
                <text x="185" y="49" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">0</text>
              </svg>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2 leading-6">
              <div><InlineMath math="I(X_1; Y) = 0" /> و <InlineMath math="I(X_2; Y) = 0" /> (فیلتر تک‌ویژگی هر دو را حذف می‌کند!)</div>
              <div className="font-bold text-pink-900"><InlineMath math="I((X_1, X_2); Y) = H(Y) - H(Y|X_1, X_2) = 1 - 0 = 1\text{ bit}" /></div>
              <div className="text-[11.5px] text-slate-700">
                توجه: حتی Wrapper با طبقه‌بند خطی بدون تبدیل ویژگی، یا Forward Selection با توقف در اولین عدم بهبود، ممکن است این تعامل را پیدا نکند!
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Multivariate Lattice, L1 Embedded Sparsity & Filter Criteria Lab (Lesson 52)
   ============================================================================ */
export const SubsetSearchAndFilterCriteriaLab: React.FC = () => {
  const [tab, setTab] = useState<'l1' | 'criteria'>('l1');
  const [lambdaL1, setLambdaL1] = useState<number>(1.0);
  const [candSet, setCandSet] = useState<'A' | 'B' | 'AB'>('AB');

  // Soft-thresholding intuition on 4 weights [2.5, 0.7, -1.4, 0.3]
  const rawW = [2.5, 0.7, -1.4, 0.3];
  const sparseW = rawW.map((w) => {
    if (Math.abs(w) <= lambdaL1) return 0;
    return w > 0 ? w - lambdaL1 : w + lambdaL1;
  });

  // Consistency table from Sec 15: Row1: (A=a, B=b)->C1, Row2: (A=a, B=c)->C2
  const consistencyInfo = {
    A: { ok: false, msg: 'هر دو نمونه A=a ولی برچسب متفاوت (C1 و C2) دارند ← ناسازگار!' },
    B: { ok: true, msg: 'هر دو نمونه در B متمایزند (b و c) ← کاملاً سازگار و کوچک‌ترین مجموعه (Min-features Bias)!' },
    AB: { ok: true, msg: 'سازگار است اما نسبت به {B} یک ویژگی اضافه دارد.' },
  }[candSet];

  return (
    <FigureFrame
      title="شبیه‌ساز صفر شدن وزن‌ها در L1 (Embedded) و معیارهای Filter (Consistency و Separability)"
      caption="در تب اول افزایش شدت جریمه λ در L1 Regularization و ایجاد بردار Sparse را ببینید. در تب دوم ناسازگاری {A} در برابر سازگاری کمینه {B} را بیازمایید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setTab('l1')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${tab === 'l1' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>۱. روش Embedded و L1 Regularization</button>
          <button type="button" onClick={() => setTab('criteria')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${tab === 'criteria' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>۲. معیار Consistency و Class Separability</button>
        </div>

        {tab === 'l1' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium"><span>شدت جریمه L1 (<InlineMath math="\lambda" />):</span><span dir="ltr" className="font-mono font-bold text-pink-700">{lambdaL1.toFixed(2)}</span></div>
                <input type="range" min={0} max={2.0} step={0.1} value={lambdaL1} onChange={(e) => setLambdaL1(parseFloat(e.target.value))} className="w-full accent-pink-600 cursor-pointer" />
              </div>
              <div className="text-[11.5px] text-slate-600 leading-5">
                برخلاف L2 که ضرایب را کوچک نگه می‌دارد، جریمه <InlineMath math="\lambda\sum|w_j|" /> می‌تواند وزن‌های ضعیف‌تر را دقیقاً صفر کند و به‌طور خودکار ستون را کنار بگذارد (ویژگی‌ها پیش از L1 باید مقیاس‌بندی شوند).
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-4 gap-2 text-center font-mono">
              {sparseW.map((w, i) => (
                <div key={i} className={`p-3 rounded-xl border ${w === 0 ? 'bg-slate-100 border-slate-200 text-slate-400' : 'bg-pink-50 border-pink-300 text-pink-900 font-bold'}`}>
                  <div className="text-[11px]">w_{i + 1}</div>
                  <div className="text-sm mt-1">{w.toFixed(2)}</div>
                  <div className="text-[10px] mt-1">{w === 0 ? 'حذف (۰)' : 'فعال ✓'}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'criteria' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="font-bold text-slate-800">جدول آزمایش Consistency: (A=a,B=b→C1) و (A=a,B=c→C2)</div>
              <div className="flex gap-2">
                {(['A', 'B', 'AB'] as const).map((s) => (
                  <button key={s} type="button" onClick={() => setCandSet(s)} className={`px-3 py-1.5 rounded-lg border font-mono cursor-pointer ${candSet === s ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'}`}>
                    {`{${s.split('').join(',')}}`}
                  </button>
                ))}
              </div>
              <div className={`rounded-xl border p-3 ${consistencyInfo.ok ? 'bg-green-50 border-green-300 text-green-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
                {consistencyInfo.msg}
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 leading-6">
              <div className="font-bold text-slate-800">مثال عددی Separability (بخش ۱۵):</div>
              <div>کلاس A=[1,2] (<InlineMath math="\mu_A=1.5,\; s_A^2=0.5" />) و کلاس B=[8,9] (<InlineMath math="\mu_B=8.5,\; s_B^2=0.5" />):</div>
              <div className="font-mono font-bold text-pink-700" dir="ltr">J = (1.5 - 8.5)² / (0.5 + 0.5) = 49 / 1 = 49</div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. SFS vs SBE Step-by-Step Search & Data Leakage Pipeline Lab (Lesson 53)
   ============================================================================ */
export const SfsSbeAndLeakagePipelineLab: React.FC = () => {
  const [algo, setAlgo] = useState<'sfs' | 'sbe'>('sfs');
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <FigureFrame
      title="ردیابی گام‌به‌گام جست‌وجوی حریصانه SFS (رو به جلو) در برابر SBE (رو به عقب)"
      caption="روی مثال چهار ویژگی {A, B, C, D} با هدف انتخاب ۲ ویژگی، گام‌های SFS (از خالی ← ۷ ارزیابی) و SBE (از کل ویژگی‌ها ← حذف تک‌تک) را مقایسه کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="flex gap-2">
            <button type="button" onClick={() => setAlgo('sfs')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${algo === 'sfs' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>SFS (Sequential Forward)</button>
            <button type="button" onClick={() => setAlgo('sbe')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${algo === 'sbe' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'}`}>SBE (Sequential Backward)</button>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep(1)} className={`px-3 py-1 rounded border text-xs cursor-pointer ${step === 1 ? 'bg-slate-800 border-slate-800 text-white font-bold' : 'bg-white border-slate-300'}`}>گام ۱</button>
            <button type="button" onClick={() => setStep(2)} className={`px-3 py-1 rounded border text-xs cursor-pointer ${step === 2 ? 'bg-slate-800 border-slate-800 text-white font-bold' : 'bg-white border-slate-300'}`}>گام ۲ (انتخاب نهایی)</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs tabular-nums">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
            {algo === 'sfs' && step === 1 && (
              <>
                <div className="font-bold text-pink-900">SFS گام ۱: بررسی ۴ زیرمجموعه تک‌عضوی</div>
                <div className="flex justify-between px-2 py-1 rounded"><span>{`{A}`}</span><span className="font-mono">0.72</span></div>
                <div className="flex justify-between px-2 py-1 rounded bg-pink-50 font-bold text-pink-800"><span>{`{B} ★ برنده`}</span><span className="font-mono">0.79</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>{`{C}`}</span><span className="font-mono">0.74</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>{`{D}`}</span><span className="font-mono">0.62</span></div>
              </>
            )}
            {algo === 'sfs' && step === 2 && (
              <>
                <div className="font-bold text-pink-900">SFS گام ۲: افزودن یک عضو به {`{B}`} (۳ ارزیابی)</div>
                <div className="flex justify-between px-2 py-1 rounded"><span>{`{B, A}`}</span><span className="font-mono">0.83</span></div>
                <div className="flex justify-between px-2 py-1 rounded bg-pink-50 font-bold text-pink-800"><span>{`{B, C} ★ انتخاب نهایی`}</span><span className="font-mono">0.91</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>{`{B, D}`}</span><span className="font-mono">0.80</span></div>
              </>
            )}
            {algo === 'sbe' && step === 1 && (
              <>
                <div className="font-bold text-pink-900">SBE گام ۱: حذف یک عضو از {`{A, B, C, D}`}</div>
                <div className="flex justify-between px-2 py-1 rounded"><span>حذف A ← {`{B, C, D}`}</span><span className="font-mono">0.87</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>حذف B ← {`{A, C, D}`}</span><span className="font-mono">0.82</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>حذف C ← {`{A, B, D}`}</span><span className="font-mono">0.85</span></div>
                <div className="flex justify-between px-2 py-1 rounded bg-pink-50 font-bold text-pink-800"><span>حذف D ← {`{A, B, C}`} ★</span><span className="font-mono">0.90</span></div>
              </>
            )}
            {algo === 'sbe' && step === 2 && (
              <>
                <div className="font-bold text-pink-900">SBE گام ۲: حذف یک عضو از {`{A, B, C}`}</div>
                <div className="flex justify-between px-2 py-1 rounded bg-pink-50 font-bold text-pink-800"><span>حذف A ← {`{B, C}`} ★ انتخاب نهایی</span><span className="font-mono">0.91</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>حذف B ← {`{A, C}`}</span><span className="font-mono">0.84</span></div>
                <div className="flex justify-between px-2 py-1 rounded"><span>حذف C ← {`{A, B}`}</span><span className="font-mono">0.83</span></div>
              </>
            )}
          </div>
          <div className="lg:col-span-6 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2 leading-6">
            <div className="font-bold text-pink-950">
              {algo === 'sfs' ? 'تعداد ارزیابی کل SFS: ۴ + ۳ = ۷ (با CV پنج‌فولد = ۳۵ fit)' : 'SBE تعامل کل مجموعه را از ابتدا می‌بیند ولی هزینه اولیه بیشتری دارد'}
            </div>
            <div className="text-[11.5px] text-slate-700">
              {algo === 'sfs'
                ? 'هشدار حریصانه: ممکن است {A, D} امتیاز ۰٫۹۵ داشته باشد ولی چون B در گام ۱ برنده شد، SFS هرگز آن را امتحان نمی‌کند! (راه‌حل اصلاحی: Plus-l Minus-r یا Floating Selection).'
                : 'در این مثال SFS و SBE هر دو به {B, C} رسیدند، ولی همیشه یکسان نمی‌شوند. همچنین برای جلوگیری از Data Leakage، انتخاب‌گر و Scaler را فقط داخل هر Fold از CV برازش کنید.'}
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   5. Interactive Feature Selection Cheat Sheet & Scenario Selector (Lesson 54)
   ============================================================================ */
export const FeatureSelectionCheatSheetLab: React.FC = () => {
  const [tab, setTab] = useState<'advisor' | 'traps'>('advisor');
  const [scenario, setScenario] = useState<
    'high_dim' | 'nonlinear' | 'interaction' | 'wrapper' | 'l1' | 'interpret'
  >('high_dim');
  const [trap, setTrap] = useState<'redundant' | 'xor' | 'leakage'>('redundant');

  const scenarios = {
    high_dim: {
      title: 'تعداد ویژگی بسیار زیاد نسبت به نمونه‌ها (d/N بزرگ)',
      rec: 'Filter ساده (مثلاً Univariate MI یا Pearson) + Regularization',
      why: 'در داده با ابعاد بالا (مثل متن‌کاوی با d=10000 و N=100)، تخمین مشترک در ابعاد بالا ناپایدار است و جست‌وجوی سنگین به‌سرعت به روابط اتفاقی Overfit می‌شود.',
      formula: 'r = \\operatorname{cov}(X,Y)/(\\sigma_X\\sigma_Y)',
    },
    nonlinear: {
      title: 'رابطه غیرخطی تک‌ویژگی (مثلاً Y=X²)',
      rec: 'Mutual Information (اطلاعات متقابل) به‌جای اتکای صرف به Pearson',
      why: 'ضریب پیرسون فقط وابستگی خطی را می‌بیند و در روابط متقارن غیرخطی صفر می‌شود، اما MI کاهش عدم قطعیت H(Y)-H(Y|X) را حتی برای روابط غیرخطی آشکار می‌کند.',
      formula: 'I(X;Y) = H(Y) - H(Y\\mid X)',
    },
    interaction: {
      title: 'احتمال تعامل میان ویژگی‌ها (Interaction مثل XOR)',
      rec: 'Multivariate Filter یا Wrapper با مدل غیرخطی مناسب',
      why: 'ممکن است دو ویژگی به‌تنهایی امتیاز صفر بگیرند اما در کنار هم هدف را دقیق پیش‌بینی کنند. (هشدار: مدل Wrapper حتماً باید توان یادگیری تعامل را داشته باشد).',
      formula: 'I((X_1,X_2);Y) = 1\\text{ bit}',
    },
    wrapper: {
      title: 'تعداد ویژگی محدود و Classifier مشخص',
      rec: 'Wrapper (مثل SFS/SBE یا Floating) همراه با CV درونی معتبر',
      why: 'وقتی d کوچک تا متوسط است و هدف نهایی عملکرد یک مدل مشخص است، ارزیابی مستقیم زیرمجموعه‌ها روی آن مدل تعامل‌ها و بایاس مدل را لحاظ می‌کند.',
      formula: '\\text{SFS evals} = \\frac{k(2d-k+1)}{2}',
    },
    l1: {
      title: 'مدل خطی و نیاز به انتخاب خودکار حین آموزش',
      rec: 'Embedded Method با جریمه L1 Regularization (پس از Scaling)',
      why: 'گوشه‌های تیز لوزی L1 روی محورهای مختصات باعث می‌شود ضرایب کم‌اثر دقیقاً صفر شوند و انتخاب ویژگی همراه با برازش مدل انجام گردد.',
      formula: '\\min_{w,b}\\,[\\mathcal{L}(w,b) + \\lambda\\sum_j |w_j|]',
    },
    interpret: {
      title: 'نیاز به حفظ معنای دقیق ستون‌های اصلی',
      rec: 'Feature Selection به‌جای Feature Extraction',
      why: 'برخلاف PCA و Fisher LDA که ترکیب‌های خطی جدید می‌سازند، Feature Selection زیرمجموعه‌ای از همان ستون‌های واقعی (مثل income و debt) را نگه می‌دارد.',
      formula: '\\mathbb{R}^{N\\times d} \\to \\mathbb{R}^{N\\times d\'}',
    },
  }[scenario];

  const trapData = {
    redundant: {
      title: 'دام ۱: انتخاب ستون‌های تکراری در Univariate Filter',
      bad: 'انتخاب هم‌زمان X₁ و X₃ = 5 - X₁ چون هر دو |r|=0.8944 دارند!',
      fix: 'چون هر دو دقیقاً یک اطلاعات را حمل می‌کنند، افزودن دومی اطلاعات تازه‌ای نمی‌دهد. معیارهای Multivariate (مثل Dependency) یا روش‌های Embedded/Wrapper را بررسی کنید.',
    },
    xor: {
      title: 'دام ۲: حذف ویژگی‌های مکمل (XOR) با فیلتر تک‌متغیره',
      bad: 'I(X₁;Y)=0 و I(X₂;Y)=0 ← حذف هر دو ستون و از دست رفتن کامل الگوی هدف!',
      fix: 'حتماً تعامل گروهی I((X₁,X₂);Y)=1 bit را با روش Multivariate یا مدل غیرخطی مناسب بسنجید؛ توجه کنید SFS با توقف زودهنگام نیز می‌تواند XOR را از دست بدهد.',
    },
    leakage: {
      title: 'دام ۳: نشت داده (Data Leakage) پیش از Cross-validation',
      bad: 'محاسبه MI یا Pearson با برچسب‌های کل Dataset و سپس اجرای Train/Test Split یا CV!',
      fix: 'انتخاب‌گر ویژگی و هر پیش‌پردازش یادگیرنده (مثل StandardScaler) را در قالب Pipeline فقط روی Training Fold هر مرحله fit کنید و Test نهایی را دست‌نخورده نگه دارید.',
    },
  }[trap];

  return (
    <FigureFrame
      title="آزمایشگاه تعاملی Cheat Sheet: راهنمای انتخاب روش و خطاهای رایج"
      caption="در تب اول وضعیت مسئله خود را انتخاب کنید تا نقطه شروع مناسب و فرمول مرجع نمایش داده شود؛ در تب دوم سه دام کلاسیک انتخاب ویژگی را مرور کنید."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('advisor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
              tab === 'advisor' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'
            }`}
          >
            ۱. راهنمای سریع انتخاب روش (بخش ۲۲)
          </button>
          <button
            type="button"
            onClick={() => setTab('traps')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
              tab === 'traps' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-300'
            }`}
          >
            ۲. مرورگر دام‌های رایج (Redundancy · XOR · Leakage)
          </button>
        </div>

        {tab === 'advisor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start text-xs">
            <div className="lg:col-span-5 grid grid-cols-1 gap-1.5">
              {(
                [
                  ['high_dim', 'نسبت d/N بسیار بزرگ (مثلاً متن‌کاوی)'],
                  ['nonlinear', 'وابستگی غیرخطی تک‌ویژگی'],
                  ['interaction', 'احتمال تعامل بین ویژگی‌ها'],
                  ['wrapper', 'ابعاد محدود + Classifier مشخص'],
                  ['l1', 'مدل خطی + انتخاب خودکار'],
                  ['interpret', 'نیاز به تفسیرپذیری ستون‌ها'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScenario(key)}
                  className={`px-3 py-2 rounded-lg border text-right cursor-pointer transition-colors ${
                    scenario === key
                      ? 'bg-pink-600 border-pink-600 text-white font-bold'
                      : 'bg-white border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="lg:col-span-7 rounded-xl border border-pink-200 bg-pink-50/40 p-4 space-y-2.5 leading-6">
              <div className="font-bold text-pink-950 text-sm">{scenarios.title}</div>
              <div className="rounded-lg bg-white border border-pink-200 px-3 py-2">
                <span className="font-bold text-pink-700">نقطه شروع مناسب: </span>
                <span>{scenarios.rec}</span>
              </div>
              <div className="text-slate-700">{scenarios.why}</div>
              <div className="pt-1 border-t border-pink-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">فرمول کلیدی مرتبط:</span>
                <span dir="ltr" className="bg-white px-2.5 py-1 rounded border border-slate-200">
                  <InlineMath math={scenarios.formula} />
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === 'traps' && (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['redundant', 'تکرار (Redundancy)'],
                  ['xor', 'تعامل (XOR)'],
                  ['leakage', 'نشت داده (Data Leakage)'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTrap(k)}
                  className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                    trap === k ? 'bg-pink-600 border-pink-600 text-white font-bold' : 'bg-white border-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 leading-6">
              <div className="font-bold text-slate-900 text-sm">{trapData.title}</div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-rose-950">
                <strong>خطای رایج: </strong>
                {trapData.bad}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-emerald-950">
                <strong>راه‌حل استاندارد: </strong>
                {trapData.fix}
              </div>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

