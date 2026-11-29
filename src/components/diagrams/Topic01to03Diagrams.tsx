import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';

export const ParadigmComparisonDiagram: React.FC = () => {
  return (
    <FigureFrame
      title="مقایسه برنامه‌نویسی سنتی و یادگیری ماشین"
      isSchematic
      caption="در برنامه‌نویسی سنتی، قوانین را خودِ انسان می‌نویسد؛ اما در یادگیری ماشین، الگوریتم با دیدن داده و پاسخ‌ها، قانون (مدل) را کشف می‌کند."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="text-xs font-semibold text-stone-500">
            روش اول · برنامه‌نویسی سنتی
          </div>
          <svg viewBox="0 0 360 120" className="w-full h-auto" role="img" aria-label="برنامه‌نویسی سنتی">
            <rect x="8" y="16" width="90" height="36" rx="6" fill="#F5F5F4" stroke="#D6D3D1" />
            <text x="53" y="39" textAnchor="middle" fontSize="12" fill="#292524">داده (ورودی)</text>

            <rect x="8" y="68" width="90" height="36" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="53" y="91" textAnchor="middle" fontSize="12" fill="#92400E">قوانین (کد)</text>

            <path d="M98 34 L132 54" stroke="#78716C" strokeWidth="1.5" fill="none" />
            <path d="M98 86 L132 66" stroke="#78716C" strokeWidth="1.5" fill="none" />

            <rect x="134" y="38" width="102" height="44" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="185" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E40AF">برنامه کامپیوتری</text>

            <line x1="236" y1="60" x2="262" y2="60" stroke="#78716C" strokeWidth="1.5" />
            <polygon points="262,56 270,60 262,64" fill="#78716C" />

            <rect x="272" y="40" width="80" height="40" rx="6" fill="#ECFDF5" stroke="#10B981" />
            <text x="312" y="64" textAnchor="middle" fontSize="12" fill="#065F46">پاسخ (خروجی)</text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="text-xs font-semibold text-blue-700">
            روش دوم · یادگیری ماشین
          </div>
          <svg viewBox="0 0 360 120" className="w-full h-auto" role="img" aria-label="یادگیری ماشین">
            <rect x="8" y="16" width="90" height="36" rx="6" fill="#F5F5F4" stroke="#D6D3D1" />
            <text x="53" y="39" textAnchor="middle" fontSize="12" fill="#292524">داده (ورودی)</text>

            <rect x="8" y="68" width="90" height="36" rx="6" fill="#ECFDF5" stroke="#10B981" />
            <text x="53" y="91" textAnchor="middle" fontSize="12" fill="#065F46">پاسخ‌های واقعی</text>

            <path d="M98 34 L132 54" stroke="#78716C" strokeWidth="1.5" fill="none" />
            <path d="M98 86 L132 66" stroke="#78716C" strokeWidth="1.5" fill="none" />

            <rect x="134" y="38" width="102" height="44" rx="8" fill="#EFF6FF" stroke="#2563EB" />
            <text x="185" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8">الگوریتم یادگیری</text>

            <line x1="236" y1="60" x2="262" y2="60" stroke="#78716C" strokeWidth="1.5" />
            <polygon points="262,56 270,60 262,64" fill="#78716C" />

            <rect x="272" y="40" width="80" height="40" rx="6" fill="#FEF3C7" stroke="#D97706" />
            <text x="312" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="#92400E">مدل (قانون)</text>
          </svg>
        </div>
      </div>
    </FigureFrame>
  );
};

export const DatasetAnatomyDiagram: React.FC = () => {
  return (
    <FigureFrame
      title="ساختار یک مجموعه داده (Dataset): نمونه، ویژگی و برچسب"
      isSchematic
      caption="هر سطر جدول یک نمونه (Sample) است؛ ستون‌های ورودی ویژگی‌ها (Features) و ستون هدف برچسب (Label) نام دارند."
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse text-center tabular-nums">
          <thead>
            <tr className="border-b border-stone-200 text-xs text-stone-500">
              <th className="py-2 px-3 font-medium">شماره نمونه</th>
              <th className="py-2 px-3 font-medium text-blue-700">
                متراژ (<span dir="ltr">x₁</span> · ویژگی ۱)
              </th>
              <th className="py-2 px-3 font-medium text-blue-700">
                تعداد اتاق (<span dir="ltr">x₂</span> · ویژگی ۲)
              </th>
              <th className="py-2 px-3 font-medium text-emerald-700">
                قیمت به میلیارد (<span dir="ltr">y</span> · برچسب)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-stone-800">
            <tr className="bg-amber-50/40">
              <td className="py-2.5 px-3 text-xs text-stone-600">نمونه ۱ (سطر اول)</td>
              <td className="py-2.5 px-3" dir="ltr">85</td>
              <td className="py-2.5 px-3" dir="ltr">2</td>
              <td className="py-2.5 px-3 font-semibold text-emerald-700" dir="ltr">4.2</td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 text-xs text-stone-600">نمونه ۲</td>
              <td className="py-2.5 px-3" dir="ltr">120</td>
              <td className="py-2.5 px-3" dir="ltr">3</td>
              <td className="py-2.5 px-3 font-semibold text-emerald-700" dir="ltr">6.1</td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 text-xs text-stone-600">نمونه ۳</td>
              <td className="py-2.5 px-3" dir="ltr">150</td>
              <td className="py-2.5 px-3" dir="ltr">3</td>
              <td className="py-2.5 px-3 font-semibold text-emerald-700" dir="ltr">7.4</td>
            </tr>
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
};

export const LearningTypesDiagram: React.FC = () => {
  const [mode, setMode] = useState<'regression' | 'classification' | 'clustering'>('regression');

  return (
    <FigureFrame
      title="تفاوت رگرسیون، دسته‌بندی (Classification) و خوشه‌بندی (Clustering) در فضای ویژگی"
      isSchematic
      caption="در رگرسیون خروجی پیوسته است (خط پیش‌بینی)، در دسته‌بندی مرز تصمیم‌گیری کلاس‌ها را جدا می‌کند، و در خوشه‌بندی برچسبی وجود ندارد و داده‌های شبیه به هم گروه می‌شوند."
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode('regression')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
            mode === 'regression'
              ? 'bg-blue-50 border-blue-300 text-blue-800'
              : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
          }`}
        >
          رگرسیون (خروجی پیوسته)
        </button>
        <button
          type="button"
          onClick={() => setMode('classification')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
            mode === 'classification'
              ? 'bg-blue-50 border-blue-300 text-blue-800'
              : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
          }`}
        >
          دسته‌بندی (مرز تصمیم گسسته)
        </button>
        <button
          type="button"
          onClick={() => setMode('clustering')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
            mode === 'clustering'
              ? 'bg-blue-50 border-blue-300 text-blue-800'
              : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
          }`}
        >
          خوشه‌بندی (بدون برچسب)
        </button>
      </div>

      <div className="max-w-md mx-auto">
        <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="انواع یادگیری">
          <line x1="40" y1="190" x2="340" y2="190" stroke="#A8A29E" strokeWidth="1.5" />
          <line x1="40" y1="190" x2="40" y2="20" stroke="#A8A29E" strokeWidth="1.5" />

          {mode === 'regression' && (
            <>
              <text x="190" y="212" textAnchor="middle" fontSize="11" fill="#57534E">متراژ خانه (x)</text>
              <text x="20" y="105" textAnchor="middle" fontSize="11" fill="#57534E" transform="rotate(-90 20 105)">قیمت پیوسته (y)</text>
              <line x1="60" y1="168" x2="320" y2="42" stroke="#2563EB" strokeWidth="2.5" />
              {[
                [75, 165], [110, 140], [145, 128], [185, 102], [220, 92], [265, 65], [300, 56],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="5" fill="#1D4ED8" opacity="0.85" />
              ))}
            </>
          )}

          {mode === 'classification' && (
            <>
              <text x="190" y="212" textAnchor="middle" fontSize="11" fill="#57534E">اندازه تومور (x₁)</text>
              <text x="20" y="105" textAnchor="middle" fontSize="11" fill="#57534E" transform="rotate(-90 20 105)">سن بیمار (x₂)</text>
              {/* Decision Boundary */}
              <line x1="65" y1="175" x2="305" y2="35" stroke="#1C1917" strokeWidth="2" strokeDasharray="6 4" />
              <text x="230" y="65" fontSize="11" fill="#44403C">مرز تصمیم (Decision Boundary)</text>
              {/* Class 0: Benign (blue circles) */}
              {[
                [80, 130], [105, 105], [130, 80], [95, 75], [145, 110],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#2563EB" />
              ))}
              {/* Class 1: Malignant (red crosses) */}
              {[
                [210, 145], [245, 120], [270, 155], [295, 100], [235, 165],
              ].map(([cx, cy], idx) => (
                <g key={idx} stroke="#DC2626" strokeWidth="2.2">
                  <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy + 5} />
                  <line x1={cx + 5} y1={cy - 5} x2={cx - 5} y2={cy + 5} />
                </g>
              ))}
            </>
          )}

          {mode === 'clustering' && (
            <>
              <text x="190" y="212" textAnchor="middle" fontSize="11" fill="#57534E">ویژگی ۱ (x₁)</text>
              <text x="20" y="105" textAnchor="middle" fontSize="11" fill="#57534E" transform="rotate(-90 20 105)">ویژگی ۲ (x₂)</text>
              <ellipse cx="115" cy="135" rx="45" ry="34" fill="#EFF6FF" stroke="#93C5FD" strokeDasharray="4 3" />
              <ellipse cx="265" cy="75" rx="48" ry="36" fill="#ECFDF5" stroke="#6EE7B7" strokeDasharray="4 3" />
              {[
                [95, 130], [115, 145], [130, 125], [108, 120], [128, 148],
              ].map(([cx, cy], idx) => (
                <circle key={`a-${idx}`} cx={cx} cy={cy} r="5" fill="#78716C" />
              ))}
              {[
                [245, 70], [265, 85], [285, 65], [255, 58], [278, 92],
              ].map(([cx, cy], idx) => (
                <circle key={`b-${idx}`} cx={cx} cy={cy} r="5" fill="#78716C" />
              ))}
              <text x="115" y="180" textAnchor="middle" fontSize="11" fill="#1D4ED8">خوشه اول</text>
              <text x="265" y="124" textAnchor="middle" fontSize="11" fill="#047857">خوشه دوم</text>
            </>
          )}
        </svg>
      </div>
    </FigureFrame>
  );
};

export const LearningLoopDiagram: React.FC = () => {
  return (
    <FigureFrame
      title="تفاوت بازخورد مستقیم و غیرمستقیم (مسئله تخصیص اعتبار)"
      isSchematic
      caption="در بازخورد مستقیم، پس از هر تصمیم فوراً پاسخ درست را می‌دانیم؛ اما در بازخورد غیرمستقیم (مثل بازی شطرنج یا چکرز)، فقط در پایان بازی نتیجه مشخص می‌شود."
    >
      <svg viewBox="0 0 640 165" className="w-full h-auto" role="img" aria-label="بازخورد مستقیم و غیرمستقیم">
        {/* Direct Feedback */}
        <text x="590" y="24" textAnchor="end" fontSize="12" fontWeight="600" fill="#1D4ED8">
          بازخورد مستقیم (نظارت‌شده)
        </text>
        <rect x="440" y="38" width="130" height="34" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="505" y="59" textAnchor="middle" fontSize="11" fill="#1E3A8A">پیش‌بینی قیمت خانه</text>
        <line x1="440" y1="55" x2="365" y2="55" stroke="#2563EB" strokeWidth="1.5" />
        <polygon points="365,51 357,55 365,59" fill="#2563EB" />
        <rect x="210" y="38" width="145" height="34" rx="6" fill="#ECFDF5" stroke="#6EE7B7" />
        <text x="282" y="59" textAnchor="middle" fontSize="11" fill="#065F46">پاسخ واقعی فوراً معلوم است</text>

        {/* Indirect Feedback */}
        <text x="590" y="102" textAnchor="end" fontSize="12" fontWeight="600" fill="#B45309">
          بازخورد غیرمستقیم (مسئله تخصیص اعتبار در بازی Checkers)
        </text>
        {[
          { x: 495, label: 'حرکت ۱' },
          { x: 390, label: 'حرکت ۲' },
          { x: 285, label: 'حرکت ۳' },
          { x: 180, label: '... حرکت ۳۰' },
        ].map((step, i) => (
          <g key={i}>
            <rect x={step.x} y="116" width="84" height="32" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
            <text x={step.x + 42} y="136" textAnchor="middle" fontSize="11" fill="#78350F">{step.label}</text>
            {i < 3 && (
              <line x1={step.x} y1="132" x2={step.x - 19} y2="132" stroke="#D97706" strokeWidth="1.5" />
            )}
          </g>
        ))}
        <line x1="180" y1="132" x2="145" y2="132" stroke="#D97706" strokeWidth="1.5" />
        <polygon points="145,128 137,132 145,136" fill="#D97706" />
        <rect x="25" y="114" width="110" height="36" rx="6" fill="#FEE2E2" stroke="#EF4444" />
        <text x="80" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#991B1B">برد یا باخت نهایی</text>
      </svg>
    </FigureFrame>
  );
};
