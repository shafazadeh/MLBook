import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import { InlineMath } from '../MathText';

/* ============================================================================
   1. Essence of ML, Real-World Examples & Binary Matrix VC Feasibility
   ============================================================================ */
export const EssenceAndExamplesExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'spam' | 'housing' | 'loan' | 'vc'>('housing');
  const [hoverHouseIdx, setHoverHouseIdx] = useState<number | null>(null);
  const [vcGuess, setVcGuess] = useState<1 | -1>(1);

  // Housing scatter points modeled after Andrew Ng's slide (size in feet^2, price in $1000s)
  const houses = [
    { size: 520, price: 110 },
    { size: 650, price: 145 },
    { size: 680, price: 215 },
    { size: 880, price: 230 },
    { size: 990, price: 285 },
    { size: 1220, price: 270 },
    { size: 1450, price: 305 },
    { size: 1650, price: 290 },
    { size: 1820, price: 335 },
    { size: 1980, price: 305 },
    { size: 2220, price: 292 },
  ];

  const W = 480;
  const H = 230;
  const pad = { l: 50, r: 20, t: 18, b: 36 };
  const mapX = (s: number) => pad.l + (s / 2500) * (W - pad.l - pad.r);
  const mapY = (p: number) => H - pad.b - (p / 400) * (H - pad.t - pad.b);

  // Observed 3x3 binary matrices for VC feasibility illustration (page 13)
  const observedGrids = [
    { label: 'f = +1', val: 1, cells: [1, 1, 1, 1, 0, 1, 1, 1, 1] },
    { label: 'f = -1', val: -1, cells: [0, 1, 0, 1, 0, 1, 0, 1, 0] },
    { label: 'f = +1', val: 1, cells: [1, 1, 1, 0, 0, 0, 1, 1, 1] },
    { label: 'f = -1', val: -1, cells: [1, 0, 1, 0, 1, 0, 1, 0, 1] },
  ];
  const mysteryGrid = [1, 1, 1, 1, 0, 0, 1, 1, 1];

  return (
    <FigureFrame
      title="کاوشگر تعاملی مثال‌های دنیای واقعی و امکان‌پذیری یادگیری"
      caption="سه کاربرد کلاسیک جزوه (فیلتر هرزنامه، پیش‌بینی قیمت مسکن، اعتبارسنجی وام) به همراه شهود ماتریس باینری برای اینکه چرا یادگیری قطعی ناممکن ولی یادگیری احتمالی ممکن است."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'housing' as const, label: 'پیش‌بینی قیمت مسکن (اندرو انگ)' },
            { id: 'spam' as const, label: 'فیلتر هرزنامه (T, E, P)' },
            { id: 'loan' as const, label: 'اعتبارسنجی وام بانکی' },
            { id: 'vc' as const, label: 'امکان‌پذیری یادگیری (ماتریس باینری)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                activeTab === t.id
                  ? 'bg-cyan-600 border-cyan-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'housing' && (
          <div className="space-y-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto h-auto bg-slate-50/50 rounded-xl border border-slate-200">
              <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
              {[0, 500, 1000, 1500, 2000, 2500].map((v) => (
                <text key={v} x={mapX(v)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#64748b">
                  {v}
                </text>
              ))}
              {[0, 100, 200, 300, 400].map((p) => (
                <text key={p} x={pad.l - 8} y={mapY(p) + 3} textAnchor="end" fontSize="10" fill="#64748b">
                  {p}
                </text>
              ))}
              <text x={W / 2 + 12} y={H - 5} textAnchor="middle" fontSize="10.5" fill="#475569">
                مساحت خانه (فوت مربع · Size in feet²)
              </text>
              <text
                x={14}
                y={H / 2}
                textAnchor="middle"
                fontSize="10.5"
                fill="#475569"
                transform={`rotate(-90 14 ${H / 2})`}
              >
                قیمت (هزار دلار · $1000s)
              </text>

              {/* Soft trend line */}
              <line x1={mapX(400)} y1={mapY(125)} x2={mapX(2300)} y2={mapY(345)} stroke="#0891b2" strokeWidth={2} strokeDasharray="5 3" />

              {houses.map((pt, i) => {
                const cx = mapX(pt.size);
                const cy = mapY(pt.price);
                const active = hoverHouseIdx === i;
                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHoverHouseIdx(i)}
                    onMouseLeave={() => setHoverHouseIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle cx={cx} cy={cy} r={active ? 10 : 7} fill="transparent" />
                    <g stroke={active ? '#0e7490' : '#dc2626'} strokeWidth={active ? 2.8 : 2.1}>
                      <line x1={cx - 4} y1={cy - 4} x2={cx + 4} y2={cy + 4} />
                      <line x1={cx + 4} y1={cy - 4} x2={cx - 4} y2={cy + 4} />
                    </g>
                  </g>
                );
              })}
            </svg>
            <div className="text-center text-xs text-slate-600">
              {hoverHouseIdx !== null ? (
                <span>
                  خانه انتخابی: مساحت{' '}
                  <strong dir="ltr">{houses[hoverHouseIdx].size} ft²</strong> و قیمت{' '}
                  <strong dir="ltr">${houses[hoverHouseIdx].price}k</strong>
                </span>
              ) : (
                'ماوس را روی ضربدرهای قرمز ببرید تا مختصات هر خانه فروخته‌شده را ببینید.'
              )}
            </div>
          </div>
        )}

        {activeTab === 'spam' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-1.5">
              <div className="font-bold text-blue-800">۱. وظیفه (T)</div>
              <p className="text-slate-700 leading-7 text-[13.5px]">
                دسته‌بندی ایمیل‌ها به دو دسته <strong>هرز (Spam)</strong> یا <strong>غیرهرز (Not Spam)</strong>.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-1.5">
              <div className="font-bold text-amber-800">۲. تجربه (E)</div>
              <p className="text-slate-700 leading-7 text-[13.5px]">
                تماشای برچسب‌هایی که کاربر به ایمیل‌ها می‌زند (مشخص کردن اینکه کدام ایمیل هرز است و کدام نیست).
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1.5">
              <div className="font-bold text-emerald-800">۳. معیار کارایی (P)</div>
              <p className="text-slate-700 leading-7 text-[13.5px]">
                نسبت (یا تعداد) ایمیل‌هایی که به درستی و بدون خطا دسته‌بندی شده‌اند.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'loan' && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3 text-sm">
            <div className="font-bold text-slate-800">
              ورودی‌های فرم متقاضی وام (ویژگی‌های <InlineMath math="x" />) ← تصمیم سیستم (<InlineMath math="y" />):
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {['سن متقاضی', 'جنسیت', 'حقوق سالانه', 'سابقه سکونت در محل', 'سابقه شغلی', 'بدهی فعلی'].map(
                (feat) => (
                  <div
                    key={feat}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium text-slate-700 text-center"
                  >
                    {feat}
                  </div>
                )
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                خروجی ۱: تایید درخواست وام (+۱)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-800">
                خروجی ۲: رد درخواست وام (-۱)
              </span>
            </div>
          </div>
        )}

        {activeTab === 'vc' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-center">
              {observedGrids.map((g, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center space-y-2">
                  <div className="grid grid-cols-3 gap-1 w-14 mx-auto">
                    {g.cells.map((c, ci) => (
                      <div
                        key={ci}
                        className={`w-4 h-4 rounded-xs border ${
                          c ? 'bg-slate-800 border-slate-900' : 'bg-white border-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <div
                    dir="ltr"
                    className={`text-xs font-mono font-bold ${
                      g.val === 1 ? 'text-blue-700' : 'text-rose-700'
                    }`}
                  >
                    {g.label}
                  </div>
                </div>
              ))}

              <div className="col-span-2 sm:col-span-1 rounded-xl border-2 border-dashed border-cyan-400 bg-cyan-50/50 p-2.5 text-center space-y-2">
                <div className="grid grid-cols-3 gap-1 w-14 mx-auto">
                  {mysteryGrid.map((c, ci) => (
                    <div
                      key={ci}
                      className={`w-4 h-4 rounded-xs border ${
                        c ? 'bg-cyan-800 border-cyan-900' : 'bg-white border-cyan-300'
                      }`}
                    />
                  ))}
                </div>
                <div dir="ltr" className="text-xs font-mono font-bold text-cyan-800">
                  f = ? ({vcGuess === 1 ? '+1' : '-1'})
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
              <div className="text-slate-700 leading-6 max-w-lg">
                الگوی جدید (سمت چپ) در مجموعه آموزش دیده نشده است! حدس بزنید مقدار واقعی تابع ناشناخته{' '}
                <InlineMath math="f" /> روی آن چیست:
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setVcGuess(1)}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    vcGuess === 1 ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  f = +1 (تقارن بالا-پایین)
                </button>
                <button
                  type="button"
                  onClick={() => setVcGuess(-1)}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    vcGuess === -1 ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  f = -1 (عدم تقارن)
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-6">
              هر دو قاعده با ۴ مثال مشاهده‌شده سازگارند! به همین دلیل یادگیری <strong>قطعی و مطلق</strong> خارج از نقاط مشاهده‌شده غیرممکن است، اما در معنای <strong>احتمالی</strong> (با نظریه‌های آماری مانند VC) می‌توانیم با احتمال بالا به تابع واقعی نزدیک شویم.
            </p>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   2. Paradigms, Feedback Types & Cat-vs-Dog / Clustering Visuals
   ============================================================================ */
export const ParadigmAndFeedbackComparator: React.FC = () => {
  const [view, setView] = useState<'catdog' | 'clusters' | 'feedback'>('catdog');
  const [weightThreshold, setWeightThreshold] = useState<number>(6.2);

  // 1D Cat (0) vs Dog (1) data modeled after PDF page 11
  const cats = [2.0, 2.5, 2.8, 3.1, 3.5, 3.9, 4.3, 4.7, 5.1, 5.8];
  const dogs = [3.6, 4.9, 6.0, 6.4, 7.1, 7.8, 8.5, 9.2, 9.8, 10.6];

  const catErrors = cats.filter((w) => w >= weightThreshold).length;
  const dogErrors = dogs.filter((w) => w < weightThreshold).length;

  const W = 480;
  const H = 190;
  const mapW = (w: number) => 55 + ((w - 1) / 10.5) * (W - 80);

  return (
    <FigureFrame
      title="مقایسه تصویری پارادایم‌های یادگیری: دسته‌بندی، خوشه‌بندی و بازخورد تقویتی"
      caption="مثال تشخیص گربه و سگ بر اساس وزن (صفحه ۱۱ جزوه)، خوشه‌بندی سه‌گروهی بدون برچسب (صفحه ۱۲) و مقایسه ساختار بازخورد در پارادایم‌ها."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setView('catdog')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              view === 'catdog'
                ? 'bg-cyan-600 border-cyan-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
            }`}
          >
            مثال گربه و سگ (دسته‌بندی گسسته)
          </button>
          <button
            type="button"
            onClick={() => setView('clusters')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              view === 'clusters'
                ? 'bg-cyan-600 border-cyan-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
            }`}
          >
            خوشه‌بندی Type I, II, III (بدون نظارت)
          </button>
          <button
            type="button"
            onClick={() => setView('feedback')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
              view === 'feedback'
                ? 'bg-cyan-600 border-cyan-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
            }`}
          >
            مقایسه داده و بازخورد
          </button>
        </div>

        {view === 'catdog' && (
          <div className="space-y-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto h-auto bg-slate-50/50 rounded-xl border border-slate-200">
              {/* Top 2D-style axis: y=0 (Cat) and y=1 (Dog) */}
              <line x1={55} y1={115} x2={W - 25} y2={115} stroke="#94a3b8" strokeWidth={1.3} />
              <line x1={55} y1={52} x2={W - 25} y2={52} stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth={1} />
              <line x1={55} y1={130} x2={55} y2={24} stroke="#94a3b8" strokeWidth={1.3} />

              <text x={48} y={56} textAnchor="end" fontSize="11" fontWeight="bold" fill="#1d4ed8">
                1 (Dog)
              </text>
              <text x={48} y={119} textAnchor="end" fontSize="11" fontWeight="bold" fill="#b91c1c">
                0 (Cat)
              </text>

              {/* Threshold line */}
              <line
                x1={mapW(weightThreshold)}
                y1={24}
                x2={mapW(weightThreshold)}
                y2={170}
                stroke="#0f172a"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
              <text x={mapW(weightThreshold)} y={18} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">
                آستانه وزن: {weightThreshold.toFixed(1)}
              </text>

              {cats.map((w, i) => (
                <g key={`c-${i}`}>
                  <circle cx={mapW(w)} cy={115} r={5} fill="#b91c1c" />
                  <circle cx={mapW(w)} cy={155} r={4.5} fill="#b91c1c" opacity={0.85} />
                </g>
              ))}
              {dogs.map((w, i) => (
                <g key={`d-${i}`}>
                  <circle cx={mapW(w)} cy={52} r={5} fill="#1d4ed8" />
                  <circle cx={mapW(w)} cy={155} r={4.5} fill="#1d4ed8" opacity={0.85} />
                </g>
              ))}

              {/* 1D projection axis */}
              <line x1={55} y1={155} x2={W - 25} y2={155} stroke="#64748b" strokeWidth={1.3} />
              <text x={W - 22} y={178} textAnchor="end" fontSize="10.5" fill="#475569">
                ویژگی وزن (weight)
              </text>
            </svg>

            <div className="max-w-md mx-auto space-y-2 text-xs">
              <div className="flex justify-between font-medium">
                <span>جابه‌جایی مرز آستانه وزن برای تفکیک گربه (۰) و سگ (۱):</span>
                <span dir="ltr" className="font-mono font-bold text-slate-900">
                  {weightThreshold.toFixed(1)} kg
                </span>
              </div>
              <input
                type="range"
                min={2.5}
                max={9.5}
                step={0.1}
                value={weightThreshold}
                onChange={(e) => setWeightThreshold(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 cursor-pointer"
              />
              <div className="text-center text-slate-600 tabular-nums">
                تعداد خطای گربه‌ها: <strong className="text-rose-700">{catErrors}</strong> · تعداد خطای سگ‌ها:{' '}
                <strong className="text-blue-700">{dogErrors}</strong> (جمع کل خطا: {catErrors + dogErrors} از ۲۰)
              </div>
            </div>
          </div>
        )}

        {view === 'clusters' && (
          <svg viewBox="0 0 460 220" className="w-full max-w-lg mx-auto h-auto bg-slate-50/50 rounded-xl border border-slate-200">
            <line x1={45} y1={190} x2={430} y2={190} stroke="#64748b" strokeWidth={1.3} />
            <line x1={45} y1={190} x2={45} y2={20} stroke="#64748b" strokeWidth={1.3} />
            <text x={240} y={210} textAnchor="middle" fontSize="11" fill="#475569">ویژگی x₁</text>
            <text x={22} y={105} textAnchor="middle" fontSize="11" fill="#475569" transform="rotate(-90 22 105)">ویژگی x₂</text>

            {/* Partition lines */}
            <line x1={215} y1={35} x2={215} y2={115} stroke="#475569" strokeWidth={1.6} />
            <line x1={215} y1={115} x2={135} y2={180} stroke="#475569" strokeWidth={1.6} />
            <line x1={215} y1={115} x2={345} y2={145} stroke="#475569" strokeWidth={1.6} />

            {/* Type I */}
            {[[115, 115], [135, 102], [150, 128], [125, 140], [160, 108]].map(([x, y], i) => (
              <circle key={`t1-${i}`} cx={x} cy={y} r={5} fill="#475569" />
            ))}
            <text x={115} y={85} fontSize="11.5" fontWeight="bold" fill="#1e293b">Type I</text>

            {/* Type II */}
            {[[265, 65], [290, 52], [310, 75], [278, 86], [295, 95]].map(([x, y], i) => (
              <circle key={`t2-${i}`} cx={x} cy={y} r={5} fill="#0f766e" />
            ))}
            <text x={325} y={56} fontSize="11.5" fontWeight="bold" fill="#0f766e">Type II</text>

            {/* Type III */}
            {[[245, 152], [270, 165], [295, 148], [260, 178], [285, 174]].map(([x, y], i) => (
              <circle key={`t3-${i}`} cx={x} cy={y} r={5} fill="#1d4ed8" />
            ))}
            <text x={315} y={175} fontSize="11.5" fontWeight="bold" fill="#1d4ed8">Type III</text>
          </svg>
        )}

        {view === 'feedback' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">
              <div className="font-bold text-blue-800">۱. یادگیری نظارت‌شده</div>
              <div dir="ltr" className="font-mono text-xs bg-white border border-blue-100 rounded-md px-2.5 py-1.5 text-center">
                (input, correct output)
              </div>
              <p className="text-slate-700 leading-6 text-xs">
                هر نمونه برچسب صحیح دارد: <InlineMath math="\mathcal{D} = \{(x^{(1)}, y^{(1)}), \dots, (x^{(m)}, y^{(m)})\}" />
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-2">
              <div className="font-bold text-teal-800">۲. یادگیری بدون نظارت</div>
              <div dir="ltr" className="font-mono text-xs bg-white border border-teal-100 rounded-md px-2.5 py-1.5 text-center">
                (input only, no label)
              </div>
              <p className="text-slate-700 leading-6 text-xs">
                فقط بردارهای ورودی داریم: <InlineMath math="\mathcal{D} = \{x^{(1)}, \dots, x^{(m)}\}" /> و ساختارها را کشف می‌کنیم.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
              <div className="font-bold text-amber-800">۳. یادگیری تقویتی</div>
              <div dir="ltr" className="font-mono text-xs bg-white border border-amber-100 rounded-md px-2.5 py-1.5 text-center">
                (input, some output, reward)
              </div>
              <p className="text-slate-700 leading-6 text-xs">
                بازخورد جزئی و غیرمستقیم به صورت پاداش (Reward) برای یادگیری خط‌مشی (Policy) در توالی حرکات.
              </p>
            </div>
          </div>
        )}
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   3. Supervised Learning Mathematical Framework Interactive Architecture
   ============================================================================ */
export const TargetToHypothesisFlowDiagram: React.FC = () => {
  const [selected, setSelected] = useState<'f' | 'D' | 'H' | 'A' | 'g'>('f');

  const details: Record<'f' | 'D' | 'H' | 'A' | 'g', { title: string; math: string; desc: string }> = {
    f: {
      title: 'تابع هدف ناشناخته (Unknown Target Function)',
      math: 'f : \\mathcal{X} \\to \\mathcal{Y}',
      desc: 'رابطه پنهان و ایده‌آل دنیای واقعی که ورودی‌ها را به پاسخ درست وصل می‌کند؛ اما نامرئی است و ما آن را نداریم.',
    },
    D: {
      title: 'مجموعه داده‌های آموزشی (Training Examples)',
      math: '\\mathcal{D} = \\{(x^{(1)}, y^{(1)}), \\dots, (x^{(m)}, y^{(m)})\\}',
      desc: 'زوج‌داده‌های واقعی جمع‌آوری‌شده (تولیدشده از طریق تابع پنهان f) که تنها منبع مشاهده ما هستند.',
    },
    H: {
      title: 'مجموعه فرضیه‌ها (Hypothesis Set)',
      math: '\\mathcal{H} \\quad (\\text{مثلاً کل خطوط راست})',
      desc: 'خانواده‌ای از فرمول‌ها یا مدل‌های نامزد که الگوریتم یادگیری مجاز است از میان آن‌ها جستجو کند.',
    },
    A: {
      title: 'الگوریتم یادگیری (Learning Algorithm)',
      math: '\\mathcal{A} \\quad (\\text{مانند PLA یا Gradient Descent})',
      desc: 'روش یا موتور بهینه‌سازی که با بررسی داده‌های D، بهترین فرمول را از داخل مجموعه H انتخاب می‌کند.',
    },
    g: {
      title: 'فرضیه نهایی (Final Hypothesis)',
      math: 'g \\in \\mathcal{H}, \\qquad g \\approx f',
      desc: 'خروجی نهایی مدل ما که تلاش می‌کند بهترین تقریب ممکن از تابع واقعی ناشناخته f روی داده‌های جدید باشد.',
    },
  };

  const active = details[selected];

  return (
    <FigureFrame
      title="نمودار تعاملی اجزای چارچوب یادگیری نظارت‌شده (بر اساس نمودار صفحه ۴ جزوه)"
      isSchematic
      caption="روی هر کدام از ۵ بخش نمودار کلیک کنید تا نقش دقیق و نماد ریاضی آن را ببینید. توجه کنید مجموعه H و الگوریتم A با هم «مدل یادگیری (Learning Model)» را می‌سازند."
    >
      <div className="space-y-4">
        <svg viewBox="0 0 600 230" className="w-full h-auto">
          {/* Unknown Target Function */}
          <g onClick={() => setSelected('f')} className="cursor-pointer">
            <rect
              x="190"
              y="10"
              width="220"
              height="44"
              rx="8"
              fill={selected === 'f' ? '#dbeafe' : '#f8fafc'}
              stroke={selected === 'f' ? '#2563eb' : '#94a3b8'}
              strokeWidth={selected === 'f' ? 2.2 : 1.4}
            />
            <text x="300" y="29" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">
              تابع هدف ناشناخته (f : X → Y)
            </text>
            <text x="300" y="45" textAnchor="middle" fontSize="10" fill="#475569">
              Unknown Target Function
            </text>
          </g>

          <line x1="300" y1="54" x2="300" y2="78" stroke="#64748b" strokeWidth={1.6} />
          <polygon points="296,76 304,76 300,83" fill="#64748b" />

          {/* Training Examples */}
          <g onClick={() => setSelected('D')} className="cursor-pointer">
            <rect
              x="190"
              y="84"
              width="220"
              height="44"
              rx="8"
              fill={selected === 'D' ? '#dcfce7' : '#f8fafc'}
              stroke={selected === 'D' ? '#16a34a' : '#94a3b8'}
              strokeWidth={selected === 'D' ? 2.2 : 1.4}
            />
            <text x="300" y="103" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">
              داده‌های آموزشی (D)
            </text>
            <text x="300" y="119" textAnchor="middle" fontSize="10" fill="#475569">
              (x⁽¹⁾, y⁽¹⁾), ..., (x⁽ᵐ⁾, y⁽ᵐ⁾)
            </text>
          </g>

          {/* Dashed box around Learning Model (A + H) */}
          <rect
            x="160"
            y="142"
            width="280"
            height="80"
            rx="12"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeDasharray="5 4"
            strokeWidth={1.4}
          />
          <text x="432" y="158" textAnchor="end" fontSize="10" fontWeight="bold" fill="#64748b">
            مدل یادگیری (Learning Model)
          </text>

          <line x1="255" y1="128" x2="255" y2="152" stroke="#64748b" strokeWidth={1.6} />
          <polygon points="251,150 259,150 255,157" fill="#64748b" />

          {/* Learning Algorithm A */}
          <g onClick={() => setSelected('A')} className="cursor-pointer">
            <rect
              x="175"
              y="158"
              width="130"
              height="52"
              rx="24"
              fill={selected === 'A' ? '#e0e7ff' : '#ffffff'}
              stroke={selected === 'A' ? '#4f46e5' : '#64748b'}
              strokeWidth={selected === 'A' ? 2.2 : 1.4}
            />
            <text x="240" y="180" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e1b4b">
              الگوریتم یادگیری (A)
            </text>
            <text x="240" y="196" textAnchor="middle" fontSize="9.5" fill="#475569">
              Learning Algorithm
            </text>
          </g>

          {/* Hypothesis Set H */}
          <g onClick={() => setSelected('H')} className="cursor-pointer">
            <rect
              x="325"
              y="162"
              width="102"
              height="44"
              rx="8"
              fill={selected === 'H' ? '#fef3c7' : '#ffffff'}
              stroke={selected === 'H' ? '#d97706' : '#64748b'}
              strokeWidth={selected === 'H' ? 2.2 : 1.4}
            />
            <text x="376" y="182" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#78350f">
              مجموعه فرضیه‌ها (H)
            </text>
            <text x="376" y="197" textAnchor="middle" fontSize="9.5" fill="#78350f">
              Hypothesis Set
            </text>
          </g>

          <line x1="325" y1="184" x2="312" y2="184" stroke="#64748b" strokeWidth={1.6} />
          <polygon points="313,180 313,188 306,184" fill="#64748b" />

          {/* Arrow to Final Hypothesis g */}
          <line x1="175" y1="184" x2="132" y2="184" stroke="#2563eb" strokeWidth={1.8} />
          <polygon points="133,180 133,188 125,184" fill="#2563eb" />

          <g onClick={() => setSelected('g')} className="cursor-pointer">
            <rect
              x="16"
              y="158"
              width="108"
              height="52"
              rx="8"
              fill={selected === 'g' ? '#ede9fe' : '#f8fafc'}
              stroke={selected === 'g' ? '#7c3aed' : '#94a3b8'}
              strokeWidth={selected === 'g' ? 2.2 : 1.4}
            />
            <text x="70" y="180" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#4c1d95">
              فرضیه نهایی (g)
            </text>
            <text x="70" y="197" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#6d28d9">
              g ≈ f
            </text>
          </g>
        </svg>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-900">{active.title}</span>
            <span dir="ltr" className="bg-white border border-slate-200 px-3 py-1 rounded-lg">
              <InlineMath math={active.math} />
            </span>
          </div>
          <p className="text-slate-700 leading-7 text-[13.5px]">{active.desc}</p>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   4. Interactive Perceptron Classifier & Threshold-to-Bias Simulator
   ============================================================================ */
export const PerceptronHyperplaneSimulator: React.FC = () => {
  const [threshold, setThreshold] = useState<number>(3);
  const [w1, setW1] = useState<number>(1);
  const [w2, setW2] = useState<number>(1);
  const [x1, setX1] = useState<number>(2);
  const [x2, setX2] = useState<number>(2);

  const w0 = -threshold;
  const weightedSum = w1 * x1 + w2 * x2;
  const wTx = w0 * 1 + weightedSum;
  const out = wTx >= 0 ? '+1' : '-1';

  const W = 460;
  const H = 250;
  const pad = { l: 40, r: 20, t: 18, b: 34 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const minC = -4;
  const maxC = 5;
  const mapX = (x: number) => pad.l + ((x - minC) / (maxC - minC)) * plotW;
  const mapY = (y: number) => pad.t + ((maxC - y) / (maxC - minC)) * plotH;

  let linePts: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (Math.abs(w2) > 0.05) {
    linePts = {
      x1: minC,
      y1: -(w0 + w1 * minC) / w2,
      x2: maxC,
      y2: -(w0 + w1 * maxC) / w2,
    };
  } else if (Math.abs(w1) > 0.05) {
    const xv = -w0 / w1;
    linePts = { x1: xv, y1: minC, x2: xv, y2: maxC };
  }

  return (
    <FigureFrame
      title="شبیه‌ساز پرسپترون: تبدیل آستانه به بایاس (w₀ = -Threshold) و ابرصفحه wᵀx = 0"
      caption="مقدار آستانه (Threshold)، وزن‌ها و مختصات نقطه تست را تغییر دهید تا ببینید قانون کلاسیک مجموع وزن‌دار با فرم برداری sign(wᵀx) کاملاً یکسان است."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
            <defs>
              <clipPath id="perc-clip">
                <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            {[-3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
              <g key={v}>
                <line x1={mapX(v)} y1={pad.t} x2={mapX(v)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={0.8} />
                <line x1={pad.l} y1={mapY(v)} x2={W - pad.r} y2={mapY(v)} stroke="#e2e8f0" strokeWidth={0.8} />
                <text x={mapX(v)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                <text x={pad.l - 6} y={mapY(v) + 3} textAnchor="end" fontSize="10" fill="#64748b">{v}</text>
              </g>
            ))}
            <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#475569" strokeWidth={1.3} />
            <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#475569" strokeWidth={1.3} />

            <g clipPath="url(#perc-clip)">
              {linePts && (
                <line
                  x1={mapX(linePts.x1)}
                  y1={mapY(linePts.y1)}
                  x2={mapX(linePts.x2)}
                  y2={mapY(linePts.y2)}
                  stroke="#0f172a"
                  strokeWidth={2.6}
                />
              )}
              <circle
                cx={mapX(x1)}
                cy={mapY(x2)}
                r={7}
                fill={wTx >= 0 ? '#2563eb' : '#e11d48'}
                stroke="#fff"
                strokeWidth={2}
              />
            </g>

            <text x={mapX(x1) + 10} y={mapY(x2) - 6} fontSize="10.5" fontWeight="bold" fill={wTx >= 0 ? '#1d4ed8' : '#be123c'}>
              ({x1}, {x2}) → {out}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
              <span>آستانه (Threshold) ← بایاس <InlineMath math="w_0 = -\text{Threshold}" /></span>
              <span dir="ltr" className="font-mono font-bold text-amber-700">
                Threshold={threshold.toFixed(1)} (w₀={w0.toFixed(1)})
              </span>
            </div>
            <input type="range" min={-3} max={5} step={0.5} value={threshold} onChange={(e) => setThreshold(parseFloat(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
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
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span>ورودی <InlineMath math="x_1" /></span>
                <span dir="ltr" className="font-mono font-bold text-emerald-700">{x1.toFixed(1)}</span>
              </div>
              <input type="range" min={-3} max={4.5} step={0.5} value={x1} onChange={(e) => setX1(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span>ورودی <InlineMath math="x_2" /></span>
                <span dir="ltr" className="font-mono font-bold text-emerald-700">{x2.toFixed(1)}</span>
              </div>
              <input type="range" min={-3} max={4.5} step={0.5} value={x2} onChange={(e) => setX2(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs space-y-1.5 tabular-nums">
            <div className="flex justify-between">
              <span>۱) مقایسه کلاسیک با آستانه:</span>
              <span dir="ltr" className="font-mono">
                {weightedSum.toFixed(1)} {weightedSum > threshold ? '>' : '≤'} {threshold.toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>۲) ضرب داخلی برداری (با <InlineMath math="x_0=1" />):</span>
              <span dir="ltr" className="font-mono">
                wᵀx = {w0.toFixed(1)}(1) + {w1.toFixed(1)}({x1.toFixed(1)}) + {w2.toFixed(1)}({x2.toFixed(1)}) = <strong>{wTx.toFixed(1)}</strong>
              </span>
            </div>
            <div className="text-center pt-1.5 border-t border-slate-200 font-bold text-sm">
              خروجی پرسپترون: <span dir="ltr" className={wTx >= 0 ? 'text-blue-700' : 'text-rose-700'}>{out}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   5. Step-by-Step PLA & Pocket Algorithm Simulator
   ============================================================================ */
interface PlaPoint {
  x1: number;
  x2: number;
  y: 1 | -1;
}

const SEPARABLE_POINTS: PlaPoint[] = [
  { x1: 1.0, x2: 3.0, y: 1 },
  { x1: 2.5, x2: 2.8, y: 1 },
  { x1: 3.0, x2: 1.5, y: 1 },
  { x1: 0.8, x2: 0.8, y: -1 },
  { x1: 1.8, x2: 0.6, y: -1 },
  { x1: -0.5, x2: 1.2, y: -1 },
];

const NON_SEPARABLE_POINTS: PlaPoint[] = [
  ...SEPARABLE_POINTS,
  { x1: 0.6, x2: 0.9, y: 1 }, // Noisy outlier inside -1 zone
  { x1: 2.7, x2: 2.4, y: -1 }, // Noisy outlier inside +1 zone
];

export const PlaStepByStepSimulator: React.FC = () => {
  const [mode, setMode] = useState<'separable' | 'pocket'>('separable');
  const [stepCount, setStepCount] = useState<number>(0);
  const [w, setW] = useState<[number, number, number]>([0, 1, -1]);
  const [pocketW, setPocketW] = useState<[number, number, number]>([0, 1, -1]);
  const [pocketErr, setPocketErr] = useState<number>(999);
  const [lastUpdateInfo, setLastUpdateInfo] = useState<{
    pt: PlaPoint;
    oldW: [number, number, number];
    newW: [number, number, number];
  } | null>(null);

  const pts = mode === 'separable' ? SEPARABLE_POINTS : NON_SEPARABLE_POINTS;

  const evalErrors = (weights: [number, number, number], dataset: PlaPoint[]) => {
    const mis: PlaPoint[] = [];
    for (const p of dataset) {
      const score = weights[0] * 1 + weights[1] * p.x1 + weights[2] * p.x2;
      const pred = score >= 0 ? 1 : -1;
      if (pred !== p.y) mis.push(p);
    }
    return mis;
  };

  const misclassified = evalErrors(w, pts);
  const currentErr = misclassified.length;

  // Initialize pocket error properly on first render
  const effectivePocketErr = pocketErr === 999 ? currentErr : pocketErr;

  const switchMode = (next: 'separable' | 'pocket') => {
    setMode(next);
    const initW: [number, number, number] = [0, 1, -1];
    setW(initW);
    setPocketW(initW);
    const dataset = next === 'separable' ? SEPARABLE_POINTS : NON_SEPARABLE_POINTS;
    setPocketErr(evalErrors(initW, dataset).length);
    setStepCount(0);
    setLastUpdateInfo(null);
  };

  const handleStep = () => {
    if (misclassified.length === 0) return;
    const picked = misclassified[stepCount % misclassified.length];
    const nextW: [number, number, number] = [
      w[0] + picked.y * 1,
      w[1] + picked.y * picked.x1,
      w[2] + picked.y * picked.x2,
    ];
    const nextErr = evalErrors(nextW, pts).length;
    setLastUpdateInfo({ pt: picked, oldW: w, newW: nextW });
    setW(nextW);
    setStepCount((s) => s + 1);
    if (nextErr < effectivePocketErr) {
      setPocketW(nextW);
      setPocketErr(nextErr);
    }
  };

  const W = 440;
  const H = 260;
  const pad = { l: 38, r: 18, t: 18, b: 32 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const minC = -1.5;
  const maxC = 4.2;
  const mapX = (x: number) => pad.l + ((x - minC) / (maxC - minC)) * plotW;
  const mapY = (y: number) => pad.t + ((maxC - y) / (maxC - minC)) * plotH;

  const computeLine = (weights: [number, number, number]) => {
    const [b, a1, a2] = weights;
    if (Math.abs(a2) > 0.05) {
      return { x1: minC, y1: -(b + a1 * minC) / a2, x2: maxC, y2: -(b + a1 * maxC) / a2 };
    }
    if (Math.abs(a1) > 0.05) {
      const xv = -b / a1;
      return { x1: xv, y1: minC, x2: xv, y2: maxC };
    }
    return null;
  };

  const curLine = computeLine(w);
  const pocketLine = computeLine(pocketW);

  return (
    <FigureFrame
      title="شبیه‌ساز گام‌به‌گام الگوریتم PLA و الگوریتم پاکت (Pocket)"
      caption="روی «گام بعدی PLA» کلیک کنید تا در هر مرحله یک نقطه اشتباه پیدا شود و بردار وزن با فرمول w ← w + y⁽ⁿ⁾x⁽ⁿ⁾ چرخش پیدا کند. در حالت دوم ببینید چرا در داده‌های نویزی الگوریتم پاکت بهترین خط را حفظ می‌کند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => switchMode('separable')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
                mode === 'separable'
                  ? 'bg-cyan-600 border-cyan-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
              }`}
            >
              داده‌های خطی تفکیک‌پذیر (PLA)
            </button>
            <button
              type="button"
              onClick={() => switchMode('pocket')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer ${
                mode === 'pocket'
                  ? 'bg-cyan-600 border-cyan-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
              }`}
            >
              داده‌های غیرتفکیک‌پذیر (PLA در برابر Pocket)
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleStep}
              disabled={misclassified.length === 0}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-45 text-white text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              گام بعدی (اصلاح یک خطا)
            </button>
            <button
              type="button"
              onClick={() => switchMode(mode)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium cursor-pointer"
            >
              شروع مجدد
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
              <defs>
                <clipPath id="pla-clip">
                  <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {[-1, 0, 1, 2, 3, 4].map((v) => (
                <g key={v}>
                  <line x1={mapX(v)} y1={pad.t} x2={mapX(v)} y2={H - pad.b} stroke="#e2e8f0" strokeWidth={0.8} />
                  <line x1={pad.l} y1={mapY(v)} x2={W - pad.r} y2={mapY(v)} stroke="#e2e8f0" strokeWidth={0.8} />
                  <text x={mapX(v)} y={H - pad.b + 14} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                  <text x={pad.l - 6} y={mapY(v) + 3} textAnchor="end" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}
              <line x1={pad.l} y1={mapY(0)} x2={W - pad.r} y2={mapY(0)} stroke="#64748b" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={pad.t} x2={mapX(0)} y2={H - pad.b} stroke="#64748b" strokeWidth={1.2} />

              <g clipPath="url(#pla-clip)">
                {/* Pocket line in non-separable mode */}
                {mode === 'pocket' && pocketLine && (
                  <line
                    x1={mapX(pocketLine.x1)}
                    y1={mapY(pocketLine.y1)}
                    x2={mapX(pocketLine.x2)}
                    y2={mapY(pocketLine.y2)}
                    stroke="#059669"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                  />
                )}

                {/* Current PLA line */}
                {curLine && (
                  <line
                    x1={mapX(curLine.x1)}
                    y1={mapY(curLine.y1)}
                    x2={mapX(curLine.x2)}
                    y2={mapY(curLine.y2)}
                    stroke="#1e293b"
                    strokeWidth={2.4}
                  />
                )}

                {pts.map((p, idx) => {
                  const isMis = misclassified.includes(p);
                  const isLast = lastUpdateInfo?.pt === p;
                  const cx = mapX(p.x1);
                  const cy = mapY(p.x2);
                  return (
                    <g key={idx}>
                      {(isMis || isLast) && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={10}
                          fill="none"
                          stroke={isLast ? '#0891b2' : '#f59e0b'}
                          strokeWidth={2}
                          strokeDasharray={isMis ? '3 2' : undefined}
                        />
                      )}
                      {p.y === 1 ? (
                        <circle cx={cx} cy={cy} r={5.5} fill="#2563eb" />
                      ) : (
                        <g stroke="#dc2626" strokeWidth={2.3}>
                          <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} />
                          <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} />
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 tabular-nums">
              <div className="flex justify-between">
                <span>شماره تکرار (گام):</span>
                <strong className="text-slate-900">{stepCount}</strong>
              </div>
              <div className="flex justify-between">
                <span>بردار وزن فعلی <InlineMath math="w" />:</span>
                <span dir="ltr" className="font-mono font-bold text-slate-900">
                  [{w.map((v) => v.toFixed(1)).join(', ')}]ᵀ
                </span>
              </div>
              <div className="flex justify-between">
                <span>خطای فعلی PLA:</span>
                <strong className={currentErr === 0 ? 'text-emerald-700' : 'text-rose-700'}>
                  {currentErr} از {pts.length} نقطه
                </strong>
              </div>
              {mode === 'pocket' && (
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span>بهترین خطای ذخیره در Pocket (خط سبز):</span>
                  <strong className="text-emerald-700">
                    {effectivePocketErr} از {pts.length} نقطه
                  </strong>
                </div>
              )}
            </div>

            {lastUpdateInfo ? (
              <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-3.5 text-xs space-y-1.5 tabular-nums">
                <div className="font-bold text-cyan-900">آخرین به‌روزرسانی انجام‌شده:</div>
                <div dir="ltr" className="font-mono text-slate-800">
                  x⁽ⁿ⁾ = [1, {lastUpdateInfo.pt.x1}, {lastUpdateInfo.pt.x2}]ᵀ , y⁽ⁿ⁾ = {lastUpdateInfo.pt.y > 0 ? '+1' : '-1'}
                </div>
                <div dir="ltr" className="font-mono text-slate-800">
                  w ← [{lastUpdateInfo.oldW.map((v) => v.toFixed(1)).join(', ')}] + ({lastUpdateInfo.pt.y > 0 ? '+1' : '-1'})·x⁽ⁿ⁾ ={' '}
                  <strong className="text-blue-700">[{lastUpdateInfo.newW.map((v) => v.toFixed(1)).join(', ')}]</strong>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-600 leading-6">
                نقاط با دایره زرد چین‌دار توسط خط فعلی اشتباه دسته‌بندی شده‌اند. دکمه <strong>«گام بعدی»</strong> را بزنید تا چرخش مرز تصمیم را ببینید.
              </div>
            )}

            {currentErr === 0 && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                همگرایی کامل! تمام نقاط به درستی دسته‌بندی شدند و الگوریتم PLA متوقف شد.
              </div>
            )}
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

/* ============================================================================
   6. Handwritten Digit Recognition (16x16 Raw Pixels vs Feature Extraction)
   ============================================================================ */
type DigitPresetKey = 'one_thin' | 'one_thick' | 'five_std' | 'five_curved';

function makeEmptyGrid(): number[][] {
  return Array.from({ length: 16 }, () => Array(16).fill(0));
}

function createPresetGrid(key: DigitPresetKey): number[][] {
  const g = makeEmptyGrid();
  if (key === 'one_thin') {
    for (let r = 2; r <= 13; r++) {
      g[r][7] = 1;
      g[r][8] = 1;
    }
    g[3][6] = 1;
    g[13][6] = 1;
    g[13][9] = 1;
  } else if (key === 'one_thick') {
    for (let r = 2; r <= 13; r++) {
      g[r][6] = 1;
      g[r][7] = 1;
      g[r][8] = 1;
      g[r][9] = 1;
    }
    for (let c = 5; c <= 10; c++) g[13][c] = 1;
  } else if (key === 'five_std') {
    for (let c = 4; c <= 11; c++) g[2][c] = 1;
    for (let r = 2; r <= 7; r++) g[r][4] = 1;
    for (let c = 4; c <= 11; c++) g[7][c] = 1;
    for (let r = 7; r <= 12; r++) g[r][11] = 1;
    for (let c = 4; c <= 11; c++) g[13][c] = 1;
  } else {
    for (let c = 3; c <= 12; c++) {
      g[2][c] = 1;
      g[3][c] = 1;
    }
    for (let r = 3; r <= 8; r++) {
      g[r][3] = 1;
      g[r][4] = 1;
    }
    for (let c = 4; c <= 12; c++) {
      g[8][c] = 1;
      g[9][c] = 1;
    }
    for (let r = 9; r <= 13; r++) {
      g[r][11] = 1;
      g[r][12] = 1;
    }
    for (let c = 3; c <= 11; c++) g[13][c] = 1;
  }
  return g;
}

export const HandwrittenDigitFeatureSimulator: React.FC = () => {
  const [preset, setPreset] = useState<DigitPresetKey>('one_thin');
  const [grid, setGrid] = useState<number[][]>(() => createPresetGrid('one_thin'));
  const [boundaryType, setBoundaryType] = useState<'pla' | 'pocket'>('pocket');

  const selectPreset = (p: DigitPresetKey) => {
    setPreset(p);
    setGrid(createPresetGrid(p));
  };

  const togglePixel = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? (v ? 0 : 1) : v)) : row))
    );
  };

  // Compute intensity (x1) and horizontal/vertical mirror symmetry (x2)
  const { intensity, symmetry } = useMemo(() => {
    let sum = 0;
    let diff = 0;
    const total = 256;
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        sum += grid[r][c];
        // Horizontal mirror difference
        diff += Math.abs(grid[r][c] - grid[r][15 - c]);
      }
    }
    const x1 = sum / total;
    const x2 = 1 - diff / total;
    return { intensity: x1, symmetry: x2 };
  }, [grid]);

  // Background sample cloud for digit 1 (blue circles) vs digit 5 (red crosses)
  const onesCloud = [
    [0.09, 0.93], [0.11, 0.96], [0.13, 0.90], [0.16, 0.94], [0.12, 0.87], [0.18, 0.91],
  ];
  const fivesCloud = [
    [0.18, 0.72], [0.22, 0.78], [0.26, 0.68], [0.29, 0.75], [0.24, 0.82], [0.33, 0.70], [0.20, 0.86],
  ];

  const W = 380;
  const H = 220;
  const pad = { l: 44, r: 18, t: 18, b: 34 };
  const mapX = (x: number) => pad.l + ((x - 0.04) / 0.36) * (W - pad.l - pad.r);
  const mapY = (y: number) => H - pad.b - ((y - 0.6) / 0.4) * (H - pad.t - pad.b);

  // Pocket boundary separates nicely; PLA slightly tilted by noisy outlier
  const lineCoords =
    boundaryType === 'pocket'
      ? { x1: 0.06, y1: 0.80, x2: 0.34, y2: 0.93 }
      : { x1: 0.07, y1: 0.85, x2: 0.31, y2: 0.84 };

  return (
    <FigureFrame
      title="شبیه‌ساز مطالعه موردی ارقام دست‌نویس: ورودی خام (۲۵۶ بعدی) در برابر استخراج ویژگی (دوبعدی)"
      caption="روی پیکسل‌های شبکه ۱۶×۱۶ کلیک کنید یا نمونه رقم ۱ و ۵ را انتخاب کنید تا ببینید چگونه ۲۵۶ پیکسل خام به دو ویژگیِ «شدت روشنایی (x₁)» و «تقارن (x₂)» فشرده می‌شوند و مدل خطی بین آن‌ها خط جداکننده رسم می‌کند."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'one_thin' as const, label: 'رقم ۱ (نازک)' },
              { id: 'one_thick' as const, label: 'رقم ۱ (ضخیم)' },
              { id: 'five_std' as const, label: 'رقم ۵ (استاندارد)' },
              { id: 'five_curved' as const, label: 'رقم ۵ (ضخیم)' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => selectPreset(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  preset === b.id
                    ? 'bg-cyan-600 border-cyan-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="flex gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setBoundaryType('pocket')}
              className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                boundaryType === 'pocket'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              مرز الگوریتم Pocket
            </button>
            <button
              type="button"
              onClick={() => setBoundaryType('pla')}
              className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                boundaryType === 'pla'
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              مرز PLA ساده
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Interactive 16x16 Raw Pixel Matrix */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-2.5">
            <div className="text-xs font-bold text-slate-700">
              ورودی خام: ماتریس ۱۶×۱۶ (= ۲۵۶ پیکسل + <InlineMath math="x_0=1" />)
            </div>
            <div
              dir="ltr"
              className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[1.5px] bg-slate-200 p-1.5 rounded-lg border border-slate-300 select-none"
            >
              {grid.map((row, r) =>
                row.map((val, c) => (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => togglePixel(r, c)}
                    aria-label={`pixel-${r}-${c}`}
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 cursor-pointer transition-colors ${
                      val ? 'bg-slate-900' : 'bg-white hover:bg-cyan-100'
                    }`}
                  />
                ))
              )}
            </div>
            <div className="text-[11.5px] text-slate-500">
              مدل خام نیازمند <strong dir="ltr">257</strong> وزن (<InlineMath math="w_0, \dots, w_{256}" />) است.
            </div>
          </div>

          {/* Extracted 2D Feature Space */}
          <div className="lg:col-span-7 space-y-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-white rounded-xl border border-slate-200">
              <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
              <text x={W / 2 + 10} y={H - 6} textAnchor="middle" fontSize="10.5" fill="#475569">
                شدت روشنایی / ضخامت (x₁ : intensity)
              </text>
              <text
                x={14}
                y={H / 2}
                textAnchor="middle"
                fontSize="10.5"
                fill="#475569"
                transform={`rotate(-90 14 ${H / 2})`}
              >
                تقارن (x₂ : symmetry)
              </text>

              {/* Decision Boundary */}
              <line
                x1={mapX(lineCoords.x1)}
                y1={mapY(lineCoords.y1)}
                x2={mapX(lineCoords.x2)}
                y2={mapY(lineCoords.y2)}
                stroke={boundaryType === 'pocket' ? '#059669' : '#d97706'}
                strokeWidth={2.4}
              />

              {/* Digit 1 cloud */}
              {onesCloud.map(([x, y], i) => (
                <circle key={`one-${i}`} cx={mapX(x)} cy={mapY(y)} r={4.5} fill="#2563eb" opacity={0.8} />
              ))}

              {/* Digit 5 cloud */}
              {fivesCloud.map(([x, y], i) => (
                <g key={`five-${i}`} stroke="#dc2626" strokeWidth={2}>
                  <line x1={mapX(x) - 4} y1={mapY(y) - 4} x2={mapX(x) + 4} y2={mapY(y) + 4} />
                  <line x1={mapX(x) + 4} y1={mapY(y) - 4} x2={mapX(x) - 4} y2={mapY(y) + 4} />
                </g>
              ))}

              {/* Active drawn digit point */}
              <circle
                cx={mapX(Math.min(0.39, Math.max(0.05, intensity)))}
                cy={mapY(Math.min(0.99, Math.max(0.61, symmetry)))}
                r={7}
                fill="#0891b2"
                stroke="#ffffff"
                strokeWidth={2}
              />
              <text
                x={mapX(Math.min(0.39, Math.max(0.05, intensity))) + 9}
                y={mapY(Math.min(0.99, Math.max(0.61, symmetry))) + 3}
                fontSize="10.5"
                fontWeight="bold"
                fill="#0e7490"
              >
                تصویر فعلی شما
              </text>
            </svg>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs flex flex-wrap items-center justify-between gap-2 tabular-nums">
              <span>
                ویژگی‌های استخراج‌شده (<InlineMath math="x = (1, x_1, x_2)" />):
              </span>
              <span dir="ltr" className="font-mono font-bold text-slate-800">
                x₁ (intensity) = {intensity.toFixed(2)} , &nbsp; x₂ (symmetry) = {symmetry.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};
