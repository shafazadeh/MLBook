import React from 'react';
import { FigureFrame } from './FigureFrame';
import { gaussianPdf } from '../../math/mlMath';

// Diagram 1: Cost function & hypothesis lines for (0,1), (1,3), (2,5)
export const SampleQ1Diagram: React.FC = () => {
  const pts = [
    { x: 0, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 5 },
  ];
  const w = 420;
  const h = 230;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const toX = (x: number) => pL + ((x + 0.4) / 3.0) * (w - pL - pR);
  const toY = (y: number) => h - pB - (y / 6) * (h - pT - pB);

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۱: مقایسه خط فرضیه اولیه و خط بهینه"
      caption="خط نقطه‌چین نارنجی (h(x) = 2x) در هر نقطه ۱ واحد با واقعیت فاصله دارد؛ اما خط آبی (h(x) = 1 + 2x) دقیقاً از هر سه نقطه می‌گذرد و خطای آن صفر است."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={toX(0)} y1={pT} x2={toX(0)} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[0, 1, 2].map((vx) => (
          <text key={vx} x={toX(vx)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{vx}</text>
        ))}
        {[1, 2, 3, 4, 5].map((vy) => (
          <text key={vy} x={pL - 8} y={toY(vy) + 3} textAnchor="end" fontSize="10" fill="#78716C">{vy}</text>
        ))}

        {/* Error bars for h(x) = 2x */}
        {pts.map((pt, i) => (
          <line
            key={`err-${i}`}
            x1={toX(pt.x)}
            y1={toY(pt.y)}
            x2={toX(pt.x)}
            y2={toY(2 * pt.x)}
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeDasharray="3 2"
          />
        ))}

        {/* Suboptimal line: h(x) = 2x */}
        <line
          x1={toX(-0.2)}
          y1={toY(-0.4)}
          x2={toX(2.4)}
          y2={toY(4.8)}
          stroke="#D97706"
          strokeWidth="2"
          strokeDasharray="5 3"
        />

        {/* Optimal line: h(x) = 1 + 2x */}
        <line
          x1={toX(-0.2)}
          y1={toY(0.6)}
          x2={toX(2.4)}
          y2={toY(5.8)}
          stroke="#2563EB"
          strokeWidth="2.5"
        />

        {pts.map((pt, i) => (
          <circle key={i} cx={toX(pt.x)} cy={toY(pt.y)} r="5" fill="#1C1917" />
        ))}

        <text x={toX(1.35)} y={toY(4.5)} fontSize="10.5" fill="#1D4ED8" fontWeight="600">h(x) = 1 + 2x</text>
        <text x={toX(1.55)} y={toY(2.4)} fontSize="10.5" fill="#B45309">h(x) = 2x</text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 2: Gradient Descent step from theta1 = 0 to theta1 = 0.6 on J(theta1) = 3*(theta1 - 1)^2
export const SampleQ2Diagram: React.FC = () => {
  const w = 420;
  const h = 220;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const tMin = -0.3;
  const tMax = 2.3;
  const jMax = 5.5;

  const toX = (t: number) => pL + ((t - tMin) / (tMax - tMin)) * (w - pL - pR);
  const toY = (j: number) => h - pB - (j / jMax) * (h - pT - pB);

  const curve = Array.from({ length: 65 }, (_, i) => {
    const t = tMin + (i / 64) * (tMax - tMin);
    const j = 3 * Math.pow(t - 1, 2);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(j).toFixed(1)}`;
  }).join(' ');

  // Step 0: t=0, J=3, slope=-6; Step 1 (alpha=0.1): t=0.6, J=0.48
  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۲: حرکت یک گام Gradient Descent روی منحنی هزینه"
      caption="در نقطه شروع θ₁ = 0 شیب خط مماس برابر 6- (منفی) است؛ بنابراین پارامتر به سمت راست حرکت می‌کند و در گام اول به θ₁ = 0.6 و هزینه J = 0.48 می‌رسد."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <defs>
          <clipPath id="clip-sq2">
            <rect x={pL} y={pT} width={w - pL - pR} height={h - pT - pB} />
          </clipPath>
        </defs>
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[0, 0.6, 1, 1.5, 2].map((t) => (
          <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{t}</text>
        ))}
        <path d={curve} fill="none" stroke="#2563EB" strokeWidth="2.4" clipPath="url(#clip-sq2)" />

        {/* Tangent at theta1 = 0 */}
        <line
          x1={toX(-0.25)}
          y1={toY(3 + -6 * -0.25)}
          x2={toX(0.35)}
          y2={toY(3 + -6 * 0.35)}
          stroke="#D97706"
          strokeWidth="2"
          clipPath="url(#clip-sq2)"
        />

        {/* Jump arrow */}
        <line
          x1={toX(0)}
          y1={toY(3)}
          x2={toX(0.6)}
          y2={toY(0.48)}
          stroke="#DC2626"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />

        <circle cx={toX(0)} cy={toY(3)} r="5" fill="#D97706" />
        <circle cx={toX(0.6)} cy={toY(0.48)} r="5.5" fill="#DC2626" />
        <circle cx={toX(1)} cy={toY(0)} r="4.5" fill="#059669" />

        <text x={toX(0) + 8} y={toY(3) - 6} fontSize="10" fill="#92400E">گام ۰ (θ₁=0, J=3)</text>
        <text x={toX(0.6) + 8} y={toY(0.48) - 4} fontSize="10" fill="#991B1B">گام ۱ (θ₁=0.6, J=0.48)</text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 3: Normal Equation line through (1,3), (2,5), (3,7)
export const SampleQ3Diagram: React.FC = () => {
  const pts = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
  ];
  const w = 420;
  const h = 220;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const toX = (x: number) => pL + (x / 4) * (w - pL - pR);
  const toY = (y: number) => h - pB - (y / 8) * (h - pT - pB);

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۳: خط به‌دست‌آمده از معادله نرمال (θ₀ = 1, θ₁ = 2)"
      caption="معادله نرمال در یک گام تحلیلی بردار θ = [1, 2]ᵀ را پیدا می‌کند که خط h(x) = 1 + 2x دقیقاً از نقاط (1,3)، (2,5) و (3,7) عبور می‌کند."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[1, 2, 3].map((vx) => (
          <text key={vx} x={toX(vx)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{vx}</text>
        ))}
        {[2, 4, 6, 8].map((vy) => (
          <text key={vy} x={pL - 8} y={toY(vy) + 3} textAnchor="end" fontSize="10" fill="#78716C">{vy}</text>
        ))}
        <line x1={toX(0)} y1={toY(1)} x2={toX(3.5)} y2={toY(8)} stroke="#2563EB" strokeWidth="2.5" />
        <circle cx={toX(0)} cy={toY(1)} r="4" fill="#D97706" />
        {pts.map((pt, i) => (
          <circle key={i} cx={toX(pt.x)} cy={toY(pt.y)} r="5" fill="#1C1917" />
        ))}
      </svg>
    </FigureFrame>
  );
};

// Diagram 4: Polynomial vs Linear fit visual for Sample Q4
export const SampleQ4Diagram: React.FC = () => {
  const pts = [
    { x: 0, y: 1 },
    { x: 1, y: 2 },
    { x: 2, y: 5 },
    { x: 3, y: 10 },
  ];
  const w = 420;
  const h = 220;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const toX = (x: number) => pL + ((x + 0.2) / 3.5) * (w - pL - pR);
  const toY = (y: number) => h - pB - (y / 11) * (h - pT - pB);

  const polyCurve = Array.from({ length: 50 }, (_, i) => {
    const x = (i / 49) * 3.1;
    const y = 1 + x * x;
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۴: مقایسه مدل خطی ساده با رگرسیون چندجمله‌ای درجه ۲"
      caption="مدل چندجمله‌ای h(x) = 1 + x² با اضافه کردن ویژگی x² دقیقاً انحنای داده‌ها را دنبال می‌کند."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={toX(0)} y1={pT} x2={toX(0)} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[0, 1, 2, 3].map((vx) => (
          <text key={vx} x={toX(vx)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{vx}</text>
        ))}
        <line x1={toX(0)} y1={toY(0)} x2={toX(3.1)} y2={toY(9.3)} stroke="#D97706" strokeWidth="1.8" strokeDasharray="5 3" />
        <path d={polyCurve} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {pts.map((pt, i) => (
          <circle key={i} cx={toX(pt.x)} cy={toY(pt.y)} r="5" fill="#1C1917" />
        ))}
      </svg>
    </FigureFrame>
  );
};

// Diagram 5: Coin MLE for 4 heads, 1 tail -> theta_hat = 0.8
export const SampleQ5Diagram: React.FC = () => {
  const w = 420;
  const h = 210;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const toX = (t: number) => pL + t * (w - pL - pR);
  const maxL = Math.pow(0.8, 4) * 0.2; // 0.08192
  const toY = (l: number) => h - pB - (l / 0.1) * (h - pT - pB);

  const curve = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    const l = Math.pow(t, 4) * (1 - t);
    return `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(l).toFixed(1)}`;
  }).join(' ');

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۵: منحنی درستنمایی L(θ) = θ⁴(1 - θ) و قله MLE در θ̂ = 0.8"
      caption="بیشترین مقدار تابع درستنمایی دقیقاً در نقطه θ̂ = 4/5 = 0.8 رخ می‌دهد که در آن مشتق تابع صفر است."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => (
          <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{t}</text>
        ))}
        <line x1={toX(0.8)} y1={pT} x2={toX(0.8)} y2={h - pB} stroke="#059669" strokeDasharray="4 3" />
        <path d={curve} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx={toX(0.8)} cy={toY(maxL)} r="5.5" fill="#059669" />
        <text x={toX(0.8) - 10} y={toY(maxL) - 8} textAnchor="end" fontSize="10.5" fill="#065F46" fontWeight="600">
          θ̂ = 0.80
        </text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 6: Gaussian density centered at prediction mu = 5, sigma = 1, observed y = 6
export const SampleQ6Diagram: React.FC = () => {
  const w = 420;
  const h = 210;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const zMin = 1.5;
  const zMax = 8.5;
  const yMax = 0.45;

  const toX = (z: number) => pL + ((z - zMin) / (zMax - zMin)) * (w - pL - pR);
  const toY = (p: number) => h - pB - (p / yMax) * (h - pT - pB);

  const curve = Array.from({ length: 80 }, (_, i) => {
    const z = zMin + (i / 79) * (zMax - zMin);
    const p = gaussianPdf(z, 5, 1);
    return `${i === 0 ? 'M' : 'L'}${toX(z).toFixed(1)},${toY(p).toFixed(1)}`;
  }).join(' ');

  const pAt5 = gaussianPdf(5, 5, 1);
  const pAt6 = gaussianPdf(6, 5, 1);

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۶: توزیع شرطی گوسی با میانگین پیش‌بینی مدل (μ = 5) و σ = 1"
      caption="با افزایش فاصله مشاهده واقعی (y = 6) از پیش‌بینی مدل (μ = 5)، مقدار چگالی احتمال از 0.399 به 0.242 کاهش می‌یابد و Log-Likelihood افت می‌کند."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
        {[2, 3, 4, 5, 6, 7, 8].map((z) => (
          <text key={z} x={toX(z)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{z}</text>
        ))}
        <path d={curve} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <line x1={toX(5)} y1={toY(pAt5)} x2={toX(5)} y2={h - pB} stroke="#059669" strokeDasharray="4 3" />
        <line x1={toX(6)} y1={toY(pAt6)} x2={toX(6)} y2={h - pB} stroke="#DC2626" strokeDasharray="4 3" />
        <circle cx={toX(5)} cy={toY(pAt5)} r="4.5" fill="#059669" />
        <circle cx={toX(6)} cy={toY(pAt6)} r="5" fill="#DC2626" />
        <text x={toX(5)} y={toY(pAt5) - 8} textAnchor="middle" fontSize="10" fill="#065F46">μ = 5 (0.399)</text>
        <text x={toX(6) + 8} y={toY(pAt6) - 4} fontSize="10" fill="#991B1B">y = 6 (0.242)</text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 7: PLA vector rotation from w=[0,1,-1] to w_new=[1,3,2] with x=[1,2,3], y=+1
export const SampleQ7PlaUpdateDiagram: React.FC = () => {
  const w = 440;
  const h = 225;
  const ox = 72;
  const oy = 165;
  const sc = 42; // 1 unit = 42px for (w1, w2) projection
  const toX = (u: number) => ox + u * sc;
  const toY = (v: number) => oy - v * sc;

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال محاسباتی ۱: چرخش بردار وزن در گام به‌روزرسانی PLA"
      caption="بردار ویژگی (x₁=2, x₂=3) با برچسب y=+1 در سمت اشتباه بود؛ پس از جمع شدن با w=(1, -1) بردار جدید w_new=(3, 2) به سمت x می‌چرخد (و بایاس از 0 به 1 تغییر می‌کند)."
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-md mx-auto h-auto">
        <defs>
          <marker id="arr-q7-w" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0 0, 7 3.5, 0 7" fill="#dc2626" />
          </marker>
          <marker id="arr-q7-x" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0 0, 7 3.5, 0 7" fill="#0f766e" />
          </marker>
          <marker id="arr-q7-new" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0 0, 7 3.5, 0 7" fill="#2563eb" />
          </marker>
        </defs>

        <line x1={25} y1={oy} x2={w - 20} y2={oy} stroke="#94a3b8" strokeWidth="1.2" />
        <line x1={ox} y1={18} x2={ox} y2={h - 14} stroke="#94a3b8" strokeWidth="1.2" />

        {/* Dashed sum arrow from tip of w to w_new */}
        <line
          x1={toX(1)}
          y1={toY(-1)}
          x2={toX(3)}
          y2={toY(2)}
          stroke="#0f766e"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />

        {/* Old w=(1,-1) */}
        <line x1={ox} y1={oy} x2={toX(1)} y2={toY(-1)} stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#arr-q7-w)" />
        <text x={toX(1) + 8} y={toY(-1) + 4} fontSize="10.5" fontWeight="bold" fill="#b91c1c">
          w_old = [0, 1, -1]ᵀ
        </text>

        {/* Input x=(2,3) */}
        <line x1={ox} y1={oy} x2={toX(2)} y2={toY(3)} stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#arr-q7-x)" />
        <text x={toX(2) + 8} y={toY(3) + 2} fontSize="10.5" fontWeight="bold" fill="#0f766e">
          x⁽ⁿ⁾ = [1, 2, 3]ᵀ (y=+1)
        </text>

        {/* New w=(3,2) */}
        <line x1={ox} y1={oy} x2={toX(3)} y2={toY(2)} stroke="#2563eb" strokeWidth="2.8" markerEnd="url(#arr-q7-new)" />
        <text x={toX(3) + 8} y={toY(2) + 4} fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
          w_new = [1, 3, 2]ᵀ
        </text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 8: Matrix X (1000 x 50), output y (1000 x 1), and parameter count d+1 = 51
export const SampleQ8MatrixShapeDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار پاسخ سؤال محاسباتی ۲: ابعاد ماتریس ویژگی‌ها X، بردار هدف y و طول بردار وزن w"
    isSchematic
    caption="هر سطر ماتریس X یک نمونه (از ۱ تا N=1000) و هر ستون یک ویژگی (از ۱ تا d=50) است؛ اما برای بردار وزن w به همراه بایاس w₀ به d + 1 = 51 پارامتر نیاز داریم."
  >
    <svg viewBox="0 0 540 165" className="w-full max-w-lg mx-auto h-auto">
      {/* Matrix X */}
      <rect x="30" y="34" width="165" height="104" rx="6" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
      <text x="112" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1d4ed8">
        X ∈ ℝ¹⁰⁰⁰ × ⁵⁰
      </text>
      <text x="112" y="82" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">
        N = 1000 نمونه (سطر)
      </text>
      <text x="112" y="102" textAnchor="middle" fontSize="10.5" fill="#475569">
        d = 50 ویژگی (ستون)
      </text>

      {/* Plus/arrow to y */}
      <rect x="235" y="34" width="52" height="104" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
      <text x="261" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">
        y ∈ ℝ¹⁰⁰⁰×¹
      </text>
      <text x="261" y="88" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#065f46">
        ۱۰۰۰×۱
      </text>

      {/* Model w vector */}
      <rect x="335" y="34" width="175" height="104" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
      <text x="422" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">
        پارامترهای مدل w ∈ ℝ⁵¹
      </text>
      <text x="422" y="72" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#78350f">
        [ w₀ , w₁ , w₂ , ... , w₅₀ ]ᵀ
      </text>
      <text x="422" y="94" textAnchor="middle" fontSize="10" fill="#92400e">
        ۱ بایاس (w₀) + ۵۰ وزن ویژگی
      </text>
      <text x="422" y="114" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">
        جمع پارامترهای مجهول = ۵۱
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 9: Hyperplane 2x1 - 3x2 + 4x3 - 5 = 0 and test point [2, 1, 3] -> +8 -> +1
export const SampleQ9HyperplaneTestDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار پاسخ سؤال محاسباتی ۳: موقعیت نقطه تست نسبت به ابرصفحه 2x₁ - 3x₂ + 4x₃ - 5 = 0"
    caption="چون ضرب داخلی wᵀx برای نقطه x=[1, 2, 1, 3]ᵀ برابر 8+ (مثبت) می‌شود، نقطه در نیم‌فضای مثبت ابرصفحه قرار دارد و خروجی کلاس 1+ است."
  >
    <svg viewBox="0 0 460 185" className="w-full max-w-md mx-auto h-auto">
      {/* Negative half-space */}
      <polygon points="20,20 215,20 155,165 20,165" fill="#fff1f2" />
      {/* Positive half-space */}
      <polygon points="215,20 440,20 440,165 155,165" fill="#eff6ff" />

      {/* Hyperplane line */}
      <line x1="215" y1="16" x2="155" y2="170" stroke="#0f172a" strokeWidth="2.6" />
      <text x="200" y="156" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a" transform="rotate(-70 200 156)">
        wᵀx = 2x₁ - 3x₂ + 4x₃ - 5 = 0
      </text>

      <text x="85" y="45" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#be123c">
        ناحیه منفی (wᵀx &lt; 0)
      </text>
      <text x="85" y="63" textAnchor="middle" fontSize="10.5" fill="#be123c">
        کلاس -1
      </text>

      <text x="345" y="45" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#1d4ed8">
        ناحیه مثبت (wᵀx &gt; 0)
      </text>
      <text x="345" y="63" textAnchor="middle" fontSize="10.5" fill="#1d4ed8">
        کلاس +1
      </text>

      {/* Test point */}
      <circle cx="330" cy="112" r="7" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
      <text x="330" y="96" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e3a8a">
        x_test = [2, 1, 3]ᵀ
      </text>
      <text x="330" y="136" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        wᵀx = +8 ⇒ sign(+8) = +1
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 10: Multinomial simplex θ₁+θ₂+θ₃=1 & Lagrange optimum
export const SampleQ10MultinomialSimplexDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار پاسخ سؤال ۱: قید سیمپلکس احتمالی و بهینه‌سازی لاگرانژ برای توزیع چندجمله‌ای"
    isSchematic
    caption="ضریب لاگرانژ λ = N تضمین می‌کند که نقطه بیشینه درستنمایی دقیقاً روی صفحه قید ∑θₖ = 1 قرار بگیرد و نسبت فراوانی Nₖ/N حاصل شود."
  >
    <svg viewBox="0 0 500 185" className="w-full max-w-lg mx-auto h-auto">
      {/* Simplex triangle */}
      <polygon points="90,150 220,30 350,150" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
      <text x="220" y="20" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#92400e">
        θ₃ = 1 (رأس ۳)
      </text>
      <text x="64" y="164" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#92400e">
        θ₁ = 1 (رأس ۱)
      </text>
      <text x="372" y="164" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#92400e">
        θ₂ = 1 (رأس ۲)
      </text>

      {/* Contour rings around optimum */}
      <ellipse cx="215" cy="112" rx="52" ry="30" fill="none" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.2" />
      <ellipse cx="215" cy="112" rx="30" ry="17" fill="none" stroke="#64748b" strokeDasharray="4 3" strokeWidth="1.2" />
      <circle cx="215" cy="112" r="6.5" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
      <text x="215" y="96" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#78350f">
        θ̂_k = N_k / N
      </text>

      {/* Summary box on the right */}
      <rect x="358" y="32" width="132" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
      <text x="424" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">
        قید سیمپلکس:
      </text>
      <text x="424" y="73" textAnchor="middle" fontSize="10.5" fill="#b45309" fontWeight="bold">
        ∑ θ_k = 1 , θ_k ≥ 0
      </text>
      <text x="424" y="95" textAnchor="middle" fontSize="10" fill="#475569">
        ضریب لاگرانژ: λ = N
      </text>
      <text x="424" y="113" textAnchor="middle" fontSize="10" fill="#047857" fontWeight="bold">
        ⇒ θ̂_ML = [N₁/N, ...]ᵀ
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 11: Precision-weighted MAP interpolation for Gaussian mean
export const SampleQ11GaussianMapPrecisionDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار پاسخ سؤال ۲: میانگین وزن‌دار MAP بر حسب دقت‌ها (λ₀ و λ_D) و رفتار حدی"
    caption="تخمین MAP همواره بین میانگین پیشین (μ₀) و میانگین داده‌ها (μ̂_ML) قرار دارد؛ وقتی N=0 است روی μ₀ می‌ایستد و با N → ∞ به μ̂_ML همگرا می‌شود."
  >
    <svg viewBox="0 0 500 185" className="w-full max-w-lg mx-auto h-auto">
      {/* Baseline */}
      <line x1="40" y1="138" x2="460" y2="138" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Prior curve centered at 140 */}
      <path
        d={Array.from({ length: 85 }, (_, i) => {
          const x = 45 + i * 5;
          const val = gaussianPdf((x - 140) / 38, 0, 1);
          const y = 138 - val * 185;
          return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ')}
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />
      <line x1="140" y1="55" x2="140" y2="138" stroke="#0284c7" strokeDasharray="3 3" strokeWidth="1.2" />
      <text x="140" y="156" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0369a1">
        μ₀ (N = 0)
      </text>
      <text x="115" y="46" textAnchor="middle" fontSize="10" fill="#0369a1">
        پیشین (دقت λ₀)
      </text>

      {/* Likelihood curve centered at 360 */}
      <path
        d={Array.from({ length: 85 }, (_, i) => {
          const x = 45 + i * 5;
          const val = gaussianPdf((x - 360) / 28, 0, 1);
          const y = 138 - val * 225;
          return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ')}
        fill="none"
        stroke="#10b981"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />
      <line x1="360" y1="40" x2="360" y2="138" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.2" />
      <text x="360" y="156" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        μ̂_ML (N → ∞)
      </text>
      <text x="380" y="34" textAnchor="middle" fontSize="10" fill="#047857">
        داده‌ها (دقت λ_D = N/σ²)
      </text>

      {/* Posterior / MAP centered at 292 */}
      <path
        d={Array.from({ length: 85 }, (_, i) => {
          const x = 45 + i * 5;
          const val = gaussianPdf((x - 292) / 22, 0, 1);
          const y = 138 - val * 255;
          return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ')}
        fill="rgba(217,119,6,0.12)"
        stroke="#d97706"
        strokeWidth="2.8"
      />
      <circle cx="292" cy="36" r="5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
      <text x="275" y="23" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
        μ̂_MAP = (λ_D μ̂_ML + λ₀ μ₀)/(λ_D + λ₀)
      </text>
      <text x="292" y="156" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
        μ̂_MAP
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 12: Posterior Beta(3,1) comparing MAP=1.0 vs Bayesian Predictive=0.75
export const SampleQ12BetaPredictiveDiagram: React.FC = () => {
  // Beta(3,1) = 3 * theta^2
  const pts = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    const x = 60 + t * 360;
    const y = 148 - 3 * t * t * 34;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const xPred = 60 + 0.75 * 360; // 330
  const xMap = 60 + 1.0 * 360; // 420

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال ۳: مقایسه مد پسین (MAP = 1.0) با امید ریاضی پیش‌بین بیزی (0.75) در Beta(3,1)"
      caption="با وجود دو شیر پیاپی (m=2, N=2) و پیشین یکنواخت Beta(1,1)، قله نمودار Beta(3,1) روی مرز θ=1 است؛ اما انتگرال امید ریاضی (مرکز جرم نمودار) مقدار متعادل 0.75 را می‌سازد."
    >
      <svg viewBox="0 0 490 190" className="w-full max-w-lg mx-auto h-auto">
        <line x1="60" y1="148" x2="430" y2="148" stroke="#64748b" strokeWidth="1.5" />
        <line x1="60" y1="30" x2="60" y2="148" stroke="#64748b" strokeWidth="1.5" />

        {/* Uniform Beta(1,1) dashed prior */}
        <line x1="60" y1="114" x2="420" y2="114" stroke="#94a3b8" strokeDasharray="5 3" strokeWidth="1.8" />
        <text x="128" y="106" textAnchor="middle" fontSize="10" fill="#64748b">
          پیشین Beta(1,1) = 1
        </text>

        {/* Beta(3,1) posterior area and curve */}
        <path d={`${pts} L 420 148 L 60 148 Z`} fill="rgba(217,119,6,0.14)" />
        <path d={pts} fill="none" stroke="#d97706" strokeWidth="2.8" />
        <text x="275" y="72" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
          پسین Beta(3,1) = 3θ²
        </text>

        {/* Bayesian Predictive E[θ]=0.75 */}
        <line x1={xPred} y1="38" x2={xPred} y2="148" stroke="#0284c7" strokeWidth="2.2" />
        <circle cx={xPred} cy="148" r="4.5" fill="#0284c7" />
        <text x={xPred - 10} y="31" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0369a1">
          پیش‌بین بیزی = E[θ] = 0.75
        </text>

        {/* MAP / MLE at 1.0 */}
        <circle cx={xMap} cy="46" r="5.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
        <line x1={xMap} y1="46" x2={xMap} y2="148" stroke="#e11d48" strokeDasharray="3 3" strokeWidth="1.8" />
        <text x={xMap - 16} y="168" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#be123c">
          θ̂_MAP = θ̂_ML = 1.0
        </text>
        <text x={xPred} y="168" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0369a1">
          0.75
        </text>
        <text x="60" y="168" textAnchor="middle" fontSize="10.5" fill="#475569">
          0
        </text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 13: Beta(3,3) prior vs narrower Beta(11,5) posterior (variance shrinks)
export const SampleQ13VarianceBiasBetaDiagram: React.FC = () => {
  const betaPath = (a: number, b: number, coeff: number, scaleY: number) =>
    Array.from({ length: 81 }, (_, i) => {
      const t = i / 80;
      const x = 55 + t * 370;
      const val = coeff * Math.pow(t, a - 1) * Math.pow(1 - t, b - 1);
      const y = 148 - val * scaleY;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

  // Beta(3,3) coeff = 5!/(2!2!) = 30; Beta(11,5) coeff = 15!/(10!4!) = 15015
  const priorD = betaPath(3, 3, 30, 34);
  const postD = betaPath(11, 5, 15015, 34);

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال تستی ۴: کاهش واریانس (عدم قطعیت) از پیشین Beta(3,3) به پسین Beta(11,5)"
      caption="با مشاهده ۸ شیر و ۲ خط، مجموع پارامترها از ۶ به ۱۶ افزایش می‌یابد؛ قله توزیع پسین بلندتر و بسیار باریک‌تر شده و واریانس آن کاهش می‌یابد."
    >
      <svg viewBox="0 0 490 190" className="w-full max-w-lg mx-auto h-auto">
        <line x1="55" y1="148" x2="430" y2="148" stroke="#64748b" strokeWidth="1.5" />
        <path d={priorD} fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />
        <path d={postD} fill="rgba(217,119,6,0.16)" stroke="#d97706" strokeWidth="2.8" />

        <text x="155" y="72" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0369a1">
          پیشین Beta(3, 3) · پهن‌تر (واریانس بیشتر)
        </text>
        <text x="342" y="25" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
          پسین Beta(11, 5) · تیزتر (واریانس کمتر)
        </text>
        <text x="55" y="166" textAnchor="middle" fontSize="10" fill="#475569">
          0.0
        </text>
        <text x="240" y="166" textAnchor="middle" fontSize="10" fill="#475569">
          0.5
        </text>
        <text x="425" y="166" textAnchor="middle" fontSize="10" fill="#475569">
          1.0
        </text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 14: Convex Paraboloid & Degree-2 Term Combinatorics (Part 7 Q1 & Q2)
export const SampleQ14ParaboloidAndTermsDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار تحدب سهمی‌گون بیضوی J(w₀, w₁) و دسته‌بندی پارامترهای چندجمله‌ای درجه ۲"
    isSchematic
    caption="چون ماتریس هسیان H = 2XᵀX مثبت معین است، سطح هزینه به شکل کاسه بیضوی محدب بوده و تنها یک کمینه مطلق سراسری دارد."
  >
    <svg viewBox="0 0 500 185" className="w-full max-w-lg mx-auto h-auto">
      {/* Left: Convex contour bowl */}
      <ellipse cx="120" cy="95" rx="88" ry="52" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
      <ellipse cx="120" cy="95" rx="60" ry="34" fill="#ffe4e6" stroke="#fb7185" strokeWidth="1.5" />
      <ellipse cx="120" cy="95" rx="32" ry="18" fill="#fecdd3" stroke="#e11d48" strokeWidth="1.6" />
      <circle cx="120" cy="95" r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
      <text x="120" y="24" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#9f1239">
        سهمی‌گون بیضوی محدب (H = 2XᵀX &gt; 0)
      </text>
      <text x="120" y="83" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065f46">
        کمینه مطلق سراسری
      </text>
      <text x="120" y="168" textAnchor="middle" fontSize="10" fill="#475569">
        بدون هیچ کمینه محلی کاذب
      </text>

      {/* Right: Degree-2 parameter counting box */}
      <rect x="235" y="22" width="250" height="145" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
      <text x="360" y="42" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">
        ترکیب پارامترهای چندجمله‌ای درجه ۲ (d متغیر):
      </text>
      <text x="360" y="64" textAnchor="middle" fontSize="10" fill="#334155">
        ۱) بایاس (w₀): ۱ پارامتر
      </text>
      <text x="360" y="82" textAnchor="middle" fontSize="10" fill="#334155">
        ۲) خطی (x₁ … x_d): d پارامتر
      </text>
      <text x="360" y="100" textAnchor="middle" fontSize="10" fill="#334155">
        ۳) توان دوم خالص (x₁² … x_d²): d پارامتر
      </text>
      <text x="360" y="118" textAnchor="middle" fontSize="10" fill="#334155">
        ۴) تعاملی دوتایی (x_j x_k): d(d-1)/2 پارامتر
      </text>
      <line x1="255" y1="130" x2="465" y2="130" stroke="#cbd5e1" strokeWidth="1" />
      <text x="360" y="150" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#be123c">
        مجموع = (d+1)(d+2) / 2 = C(d+2, 2)
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 15: Outlier Sensitivity L2 (SSE) vs L1 (SAE)
export const SampleQ15OutlierL1vsL2Diagram: React.FC = () => (
  <FigureFrame
    title="مقایسه اثر خطای نمونه پرت (e⁽ᵏ⁾ = 10) در دو معیار مربعی (SSE) و قدرمطلق (SAE)"
    isSchematic
    caption="در معیار مربعی (L₂)، سهم یک نمونه پرت با خطای ۱۰ برابرِ نمونه عادی برابر ۱۰۰ واحد است؛ اما با تغییر به معیار قدرمطلق (L₁)، این سهم از ۱۰۰ برابر به ۱۰ برابر کاهش می‌یابد."
  >
    <svg viewBox="0 0 490 170" className="w-full max-w-lg mx-auto h-auto">
      <line x1="50" y1="136" x2="450" y2="136" stroke="#64748b" strokeWidth="1.4" />
      {/* Normal sample L2 = 1 */}
      <rect x="85" y="131" width="44" height="5" fill="#0284c7" rx="2" />
      <text x="107" y="124" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">
        1² = 1
      </text>
      <text x="107" y="154" textAnchor="middle" fontSize="10" fill="#334155">
        نمونه عادی (L₂)
      </text>

      {/* Outlier L2 = 100 */}
      <rect x="175" y="26" width="44" height="110" fill="#e11d48" rx="3" />
      <text x="197" y="19" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#be123c">
        10² = 100 (۱۰۰ برابر!)
      </text>
      <text x="197" y="154" textAnchor="middle" fontSize="10" fill="#be123c" fontWeight="bold">
        نمونه پرت (SSE)
      </text>

      {/* Normal sample L1 = 1 */}
      <rect x="285" y="131" width="44" height="5" fill="#059669" rx="2" />
      <text x="307" y="124" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
        |1| = 1
      </text>
      <text x="307" y="154" textAnchor="middle" fontSize="10" fill="#334155">
        نمونه عادی (L₁)
      </text>

      {/* Outlier L1 = 10 */}
      <rect x="375" y="102" width="44" height="34" fill="#f59e0b" rx="3" />
      <text x="397" y="94" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
        |10| = 10 (۱۰ برابر)
      </text>
      <text x="397" y="154" textAnchor="middle" fontSize="10" fill="#b45309" fontWeight="bold">
        نمونه پرت (SAE)
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 16: OLS Fit f(x) = 1 + 1.5x on {(1,2),(2,5),(3,5)} & Test Point (4,7)
export const SampleQ16OlsDeviationsTableDiagram: React.FC = () => {
  const W = 470;
  const H = 190;
  const pad = { l: 42, r: 22, t: 18, b: 30 };
  const toX = (x: number) => pad.l + (x / 5) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - (y / 8.5) * (H - pad.t - pad.b);

  const pts = [
    { x: 1, y: 2, yHat: 2.5 },
    { x: 2, y: 5, yHat: 4.0 },
    { x: 3, y: 5, yHat: 5.5 },
  ];

  return (
    <FigureFrame
      title="نمودار پاسخ سؤال تشریحی ۲: خط برازش OLS روی ۳ نمونه و پیش‌بینی بدون خطا در x = 4"
      caption="میانگین داده‌ها (x̄=2, ȳ=4) دقیقاً روی خط f(x) = 1 + 1.5x قرار می‌گیرد و برای نقطه آزمون جدید (x=4, y=7) پیش‌بینی مدل دقیقاً برابر 7 با باقی‌مانده صفر است."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto h-auto">
        <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#64748b" strokeWidth={1.3} />
        {[1, 2, 3, 4].map((x) => (
          <text key={x} x={toX(x)} y={H - pad.b + 15} textAnchor="middle" fontSize="10" fill="#475569">
            {x}
          </text>
        ))}

        {/* Fitted line f(x)=1+1.5x */}
        <line x1={toX(0)} y1={toY(1)} x2={toX(4.5)} y2={toY(1 + 1.5 * 4.5)} stroke="#0284c7" strokeWidth={2.4} />
        <text x={toX(1.1)} y={toY(6.8)} fontSize="10.5" fontWeight="bold" fill="#0369a1">
          f(x) = 1 + 1.5x
        </text>

        {/* Residuals */}
        {pts.map((p, i) => (
          <g key={i}>
            <line x1={toX(p.x)} y1={toY(p.y)} x2={toX(p.x)} y2={toY(p.yHat)} stroke="#e11d48" strokeDasharray="3 2" strokeWidth={1.8} />
            <circle cx={toX(p.x)} cy={toY(p.y)} r={4.8} fill="#0f172a" stroke="#fff" strokeWidth={1.3} />
          </g>
        ))}

        {/* Mean center (2, 4) */}
        <circle cx={toX(2)} cy={toY(4)} r={4.5} fill="#f59e0b" stroke="#fff" strokeWidth={1.3} />
        <text x={toX(2) + 26} y={toY(4) + 12} fontSize="9.5" fontWeight="bold" fill="#b45309">
          (x̄=2, ȳ=4)
        </text>

        {/* New test point (4, 7) */}
        <circle cx={toX(4)} cy={toY(7)} r={6} fill="#059669" stroke="#fff" strokeWidth={1.6} />
        <text x={toX(4) - 48} y={toY(7) - 10} fontSize="10" fontWeight="bold" fill="#047857">
          نقطه جدید (4, 7) ← e = 0
        </text>
      </svg>
    </FigureFrame>
  );
};

// Diagram 17: E_train & E_test convergence to Structural Error Plateau (Part 7 Q4 & Desc Q3)
export const SampleQ17ErrorDecompCurveDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار همگرایی خطای آموزش و خطای آزمون به خطای ساختاری با افزایش n → ∞"
    isSchematic
    caption="با افزایش داده‌های آموزشی، برازش کامل همه نقاط سخت‌تر شده و E_train بالا می‌آید؛ هم‌زمان تعمیم بهتر شده و E_test کاهش می‌یابد و هر دو روی کف خطای ساختاری h* تثبیت می‌شوند."
  >
    <svg viewBox="0 0 470 185" className="w-full max-w-lg mx-auto h-auto">
      <line x1="48" y1="150" x2="435" y2="150" stroke="#64748b" strokeWidth="1.4" />
      <line x1="48" y1="22" x2="48" y2="150" stroke="#64748b" strokeWidth="1.4" />

      {/* Structural error plateau */}
      <line x1="48" y1="88" x2="430" y2="88" stroke="#d97706" strokeDasharray="5 3" strokeWidth="2" />
      <text x="428" y="81" textAnchor="end" fontSize="10" fontWeight="bold" fill="#b45309">
        خطای ساختاری Loss(h*, f) — غیرقابل حذف با افزایش داده
      </text>

      {/* E_test descending */}
      <path d="M 62 32 Q 165 76 425 85" fill="none" stroke="#e11d48" strokeWidth="2.6" />
      <text x="135" y="42" fontSize="10.5" fontWeight="bold" fill="#be123c">
        E_test (کاهش خطای تقریب)
      </text>

      {/* E_train ascending */}
      <path d="M 62 142 Q 170 100 425 91" fill="none" stroke="#0284c7" strokeWidth="2.6" />
      <text x="155" y="136" fontSize="10.5" fontWeight="bold" fill="#0369a1">
        E_train (افزایش تا سقف ساختاری)
      </text>

      <text x="245" y="170" textAnchor="middle" fontSize="10" fill="#475569">
        تعداد نمونه‌های آموزشی (n → ∞)
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 18: Ridge Eigenvalue Shift making ΦᵀΦ + λI Positive Definite (Part 8 Q2)
export const SampleQ18RidgeEigenShiftDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار پاسخ سؤال ۲: جابجایی مقادیر ویژه با افزودن λI و وارون‌پذیر شدن ماتریس تکین"
    isSchematic
    caption="ماتریس ΦᵀΦ ممکن است مقدار ویژه صفر داشته باشد (Singular)؛ اما افزودن λI تمام مقادیر ویژه را به اندازه λ > 0 به راست منتقل کرده و ماتریس را اکیداً مثبت معین (Invertible) می‌کند."
  >
    <svg viewBox="0 0 490 155" className="w-full max-w-lg mx-auto h-auto">
      <line x1="40" y1="100" x2="450" y2="100" stroke="#64748b" strokeWidth="1.5" />
      <line x1="95" y1="25" x2="95" y2="112" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.4" />
      <text x="95" y="128" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#475569">
        0 (مرز تکینگی)
      </text>

      {/* μ_min = 0 -> μ_min + λ */}
      <circle cx="95" cy="100" r="5.5" fill="#e11d48" />
      <text x="95" y="84" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#be123c">
        μ_min = 0
      </text>
      <path d="M 103 95 Q 150 65 190 94" fill="none" stroke="#059669" strokeWidth="2.2" />
      <circle cx="195" cy="100" r="6" fill="#059669" stroke="#fff" strokeWidth="1.5" />
      <text x="195" y="128" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        0 + λ &gt; 0 ✓
      </text>
      <text x="150" y="62" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
        انتقال +λ
      </text>

      {/* μ_2 -> μ_2 + λ */}
      <circle cx="290" cy="100" r="5" fill="#0284c7" />
      <path d="M 297 95 Q 340 65 380 94" fill="none" stroke="#059669" strokeWidth="2" />
      <circle cx="385" cy="100" r="5.5" fill="#059669" />
      <text x="385" y="128" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
        μₖ + λ &gt; 0
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 19: Bias² + Variance + Noise Decomposition Diagram (Part 8 Q3 & Desc Q2)
export const SampleQ19BiasVarianceNoiseDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار تفکیک خطای مورد انتظار (Bias² + Variance + σ²) بر حسب پارامتر منظم‌سازی ln λ"
    isSchematic
    caption="با افزایش λ (حرکت به سمت راست)، واریانس به‌سرعت کاهش و بایاس افزایش می‌یابد (کم‌برازش)؛ در نقطه میانی مجموع این دو به حداقل می‌رسد."
  >
    <svg viewBox="0 0 470 185" className="w-full max-w-lg mx-auto h-auto">
      <line x1="45" y1="150" x2="435" y2="150" stroke="#64748b" strokeWidth="1.4" />
      <line x1="45" y1="22" x2="45" y2="150" stroke="#64748b" strokeWidth="1.4" />

      {/* Variance descending */}
      <path d="M 60 36 Q 150 130 420 142" fill="none" stroke="#e11d48" strokeWidth="2.3" />
      <text x="95" y="34" fontSize="10" fontWeight="bold" fill="#be123c">
        Variance (در λ کوچک بسیار بالا)
      </text>

      {/* Bias^2 ascending */}
      <path d="M 60 140 Q 290 132 420 42" fill="none" stroke="#0284c7" strokeWidth="2.3" />
      <text x="370" y="38" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">
        Bias² (در λ → ∞ بالا)
      </text>

      {/* Total U-curve */}
      <path d="M 60 28 Q 225 142 420 32" fill="none" stroke="#0f172a" strokeWidth="2.8" />
      <circle cx="235" cy="86" r="5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
      <text x="235" y="106" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
        منطقه بهینه λ
      </text>

      <text x="240" y="170" textAnchor="middle" fontSize="10" fill="#475569">
        مقدار منظم‌سازی (ln λ) ← از بیش‌برازش در چپ به کم‌برازش در راست
      </text>
    </svg>
  </FigureFrame>
);

// Diagram 20: Abu-Mostafa Sine Case Study (H0 vs H1 vs H1+Ridge) Bar Comparison (Part 8 Desc Q3)
export const SampleQ20SineCaseStudyComparisonDiagram: React.FC = () => (
  <FigureFrame
    title="مقایسه عددی خطای کل (Bias² + Variance) در مثال y = sin(πx) با N = 2"
    isSchematic
    caption="بدون منظم‌سازی مدل ساده H₀ (خطای 0.75) بر H₁ (خطای 1.90) پیروز می‌شود؛ اما با افزودن منظم‌سازی روی H₁، واریانس از 1.69 به 0.33 سقوط کرده و خطای کل به 0.56 (برنده نهایی) می‌رسد."
  >
    <svg viewBox="0 0 490 175" className="w-full max-w-lg mx-auto h-auto">
      <line x1="50" y1="140" x2="450" y2="140" stroke="#64748b" strokeWidth="1.4" />

      {/* H0: Bias 0.50 + Var 0.25 = 0.75 */}
      <rect x="85" y="112" width="60" height="28" fill="#0284c7" />
      <rect x="85" y="98" width="60" height="14" fill="#fb7185" />
      <text x="115" y="90" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e3a8a">
        0.50 + 0.25 = 0.75
      </text>
      <text x="115" y="158" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#334155">
        H₀ (خط افقی)
      </text>

      {/* H1: Bias 0.21 + Var 1.69 = 1.90 */}
      <rect x="215" y="128" width="60" height="12" fill="#0284c7" />
      <rect x="215" y="34" width="60" height="94" fill="#e11d48" />
      <text x="245" y="25" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#be123c">
        0.21 + 1.69 = 1.90
      </text>
      <text x="245" y="158" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#be123c">
        H₁ (بدون جریمه)
      </text>

      {/* H1 + Ridge: Bias 0.23 + Var 0.33 = 0.56 */}
      <rect x="345" y="127" width="60" height="13" fill="#0284c7" />
      <rect x="345" y="109" width="60" height="18" fill="#10b981" />
      <text x="375" y="100" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        0.23 + 0.33 = 0.56 ★
      </text>
      <text x="375" y="158" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        H₁ + Ridge (برنده!)
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ21GaussianMleMapShiftDiagram: React.FC = () => (
  <FigureFrame
    title="نقش λ = σ²/α² در کشش برآورد MAP بین Prior و MLE"
    caption="وقتی σ²=4 و α²=2 باشد، وزن نسبی جریمه L₂ روی SSE برابر λ = 4/2 = 2 است؛ یعنی با نویز بیشتر یا Prior تنگ‌تر، w_MAP بیشتر از w_ML به سمت صفر کشیده می‌شود."
  >
    <svg viewBox="0 0 460 175" className="w-full h-auto max-w-[500px] mx-auto select-none">
      <line x1="35" y1="138" x2="425" y2="138" stroke="#64748b" strokeWidth="1.5" />
      {/* Prior N(0, alpha^2) centered at w = 0 */}
      <path
        d="M 65 138 Q 105 135 125 65 Q 135 32 145 65 Q 165 135 205 138"
        fill="#fef3c7"
        fillOpacity="0.65"
        stroke="#d97706"
        strokeWidth="2"
      />
      <text x="135" y="24" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
        Prior p(w) ~ N(0, α²)
      </text>

      {/* Likelihood centered at w_ML = 5 */}
      <path
        d="M 250 138 Q 290 135 315 58 Q 330 22 345 58 Q 370 135 410 138"
        fill="#dbeafe"
        fillOpacity="0.55"
        stroke="#2563eb"
        strokeWidth="2"
      />
      <text x="330" y="18" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
        Likelihood (قله: w_ML)
      </text>

      {/* Posterior / MAP shifted between 0 and w_ML */}
      <path
        d="M 165 138 Q 200 134 225 48 Q 238 18 251 48 Q 276 134 311 138"
        fill="#e0e7ff"
        fillOpacity="0.7"
        stroke="#4f46e5"
        strokeWidth="2.4"
      />
      <line x1="135" y1="32" x2="135" y2="138" stroke="#d97706" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="238" y1="22" x2="238" y2="138" stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="330" y1="24" x2="330" y2="138" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 3" />

      <text x="135" y="155" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">
        0
      </text>
      <text x="238" y="155" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#4338ca">
        w_MAP (با λ = σ²/α²)
      </text>
      <text x="330" y="155" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1d4ed8">
        w_ML
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ22BayesianPredictiveUncertaintyDiagram: React.FC = () => (
  <FigureFrame
    title="تفکیک عدم قطعیت در رگرسیون بیزی: Epistemic در برابر Aleatoric"
    caption="با افزایش داده‌های مفید، عدم قطعیت پارامترها (Epistemic) کوچک می‌شود؛ اما نویز ذاتی مشاهدات جدید (Aleatoric = σ²) حتی با بی‌نهایت داده از بین نمی‌رود."
  >
    <svg viewBox="0 0 460 175" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Axes */}
      <line x1="45" y1="138" x2="425" y2="138" stroke="#64748b" strokeWidth="1.5" />
      <line x1="45" y1="20" x2="45" y2="138" stroke="#64748b" strokeWidth="1.5" />
      <text x="425" y="156" textAnchor="end" fontSize="10.5" fill="#475569">
        تعداد داده‌های مفید (N) →
      </text>
      <text x="52" y="28" textAnchor="start" fontSize="10.5" fill="#475569">
        واریانس پیش‌بینی
      </text>

      {/* Aleatoric baseline sigma^2 */}
      <rect x="45" y="102" width="375" height="36" fill="#fef3c7" fillOpacity="0.65" />
      <line x1="45" y1="102" x2="420" y2="102" stroke="#d97706" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x="330" y="124" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#b45309">
        عدم قطعیت ذاتی (Aleatoric = σ²) ← ثابت
      </text>

      {/* Total predictive variance curve = sigma^2 + epistemic */}
      <path
        d="M 55 26 C 125 32, 180 76, 260 90 C 325 97, 375 99, 418 100 L 418 102 L 55 102 Z"
        fill="#e0e7ff"
        fillOpacity="0.7"
      />
      <path
        d="M 55 26 C 125 32, 180 76, 260 90 C 325 97, 375 99, 418 100"
        fill="none"
        stroke="#4f46e5"
        strokeWidth="2.5"
      />
      <text x="195" y="56" textAnchor="start" fontSize="10.5" fontWeight="bold" fill="#4338ca">
        عدم قطعیت پارامترها (Epistemic) ↓ با داده بیشتر کم می‌شود
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ23PerceptronBoundaryDistanceDiagram: React.FC = () => (
  <FigureFrame
    title="مرز تصمیم 3x₁ − 2x₂ + 1 = 0 و فاصله علامت‌دار نقطه (1, 3)"
    caption="امتیاز نقطه (1,3) برابر 3(1)−2(3)+1 = −2 است؛ بنابراین در سمت منفی خط و با فاصله هندسی 2/√13 ≈ 0.555 قرار می‌گیرد."
  >
    <svg viewBox="0 0 460 175" className="w-full h-auto max-w-[500px] mx-auto select-none">
      <line x1="45" y1="138" x2="420" y2="138" stroke="#64748b" strokeWidth="1.4" />
      <line x1="90" y1="15" x2="90" y2="155" stroke="#64748b" strokeWidth="1.4" />
      {/* Boundary line 3x1 - 2x2 + 1 = 0 -> x2 = (3x1 + 1)/2 */}
      {/* Scale: x1 in [-0.5, 4], x2 in [-0.5, 4] -> px = 90 + x1*65, py = 138 - x2*28 */}
      <line x1="70" y1="131" x2="320" y2="23" stroke="#1e293b" strokeWidth="2.4" />
      <text x="322" y="25" textAnchor="start" fontSize="10.5" fontWeight="bold" fill="#1e293b">
        3x₁ − 2x₂ + 1 = 0
      </text>
      {/* Point (1, 3) -> px = 155, py = 138 - 84 = 54 */}
      {/* Foot on line: r = -2/13*(3, -2) => (1 + 6/13, 3 - 4/13) = (1.46, 2.69) -> px=185, py=63 */}
      <line x1="155" y1="54" x2="185" y2="63" stroke="#c026d3" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="155" cy="54" r="5.5" fill="#e11d48" stroke="#fff" strokeWidth="1.6" />
      <text x="148" y="46" textAnchor="end" fontSize="10.5" fontWeight="bold" fill="#be123c">
        (1, 3) ← f = −2, |r| = 2/√13 ≈ 0.555
      </text>
      <text x="275" y="112" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
        ناحیه مثبت (+1)
      </text>
      <text x="145" y="28" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#be123c">
        ناحیه منفی (−1)
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ24FisherLdaScatterCriterionDiagram: React.FC = () => (
  <FigureFrame
    title="مقایسه معیار فیشر J(w) بین جهت با پراکندگی بالا (A) و جهت متراکم (B)"
    caption="جهت A با اختلاف میانگین ۸ ولی Scatter برابر ۳۲ امتیاز J_A = 64/32 = 2 می‌گیرد؛ جهت B با اختلاف میانگین ۴ ولی Scatter کمِ ۲ امتیاز J_B = 16/2 = 8 می‌گیرد و برنده است."
  >
    <svg viewBox="0 0 460 170" className="w-full h-auto max-w-[500px] mx-auto select-none">
      <line x1="40" y1="132" x2="425" y2="132" stroke="#64748b" strokeWidth="1.4" />
      {/* Direction A bar: J = 2 */}
      <rect x="115" y="96" width="66" height="36" fill="#f59e0b" rx="3" />
      <text x="148" y="88" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">
        J_A = 8² / 32 = 2.0
      </text>
      <text x="148" y="150" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#475569">
        جهت A (پراکندگی زیاد)
      </text>

      {/* Direction B bar: J = 8 */}
      <rect x="275" y="28" width="66" height="104" fill="#c026d3" rx="3" />
      <text x="308" y="20" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#a21caf">
        J_B = 4² / 2 = 8.0 ★
      </text>
      <text x="308" y="150" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#a21caf">
        جهت B (برنده معیار فیشر)
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ25SvmMarginAndHingeDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار نواحی KKT در Soft-Margin SVM و منحنی Hinge Loss"
    caption="نقاط با α=0 بیرون حاشیه، 0<α<C دقیقاً روی حاشیه (yf=1)، و α=C ممکن است روی حاشیه، درست داخل حاشیه (0<ξ<1) یا سمت اشتباه (ξ>1) باشند."
  >
    <svg viewBox="0 0 460 175" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left axes for Hinge Loss vs m=y*f(x) */}
      <line x1="40" y1="138" x2="255" y2="138" stroke="#64748b" strokeWidth="1.4" />
      <line x1="125" y1="20" x2="125" y2="145" stroke="#cbd5e1" strokeWidth="1.2" />
      <line x1="170" y1="20" x2="170" y2="145" stroke="#fb923c" strokeDasharray="3 3" strokeWidth="1.2" />
      {/* Hinge curve: (-1.5, 2.5) -> (1, 0) -> (2.5, 0) */}
      <path d="M 57 32 L 170 138 L 245 138" fill="none" stroke="#ea580c" strokeWidth="2.8" />
      <circle cx="170" cy="138" r="4.5" fill="#ea580c" />
      <text x="125" y="154" textAnchor="middle" fontSize="10" fill="#475569">m=0</text>
      <text x="170" y="154" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">m=1</text>
      <text x="148" y="30" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#c2410c">Hinge: max(0, 1−m)</text>
      {/* Mark m=0.3 -> xi=0.7 */}
      <circle cx="138.5" cy="108" r="4.5" fill="#2563eb" stroke="#fff" strokeWidth="1.4" />
      <text x="144" y="102" textAnchor="start" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">
        m=0.3 ⇒ ξ=0.7 (درست، داخل Margin)
      </text>

      {/* Right summary badges for alpha values */}
      <rect x="275" y="24" width="165" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="357" y="44" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#334155">
        α = 0 ⇒ ξ = 0 , yf ≥ 1 (بیرون)
      </text>
      <rect x="275" y="66" width="165" height="32" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
      <text x="357" y="86" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">
        0 &lt; α &lt; C ⇒ ξ = 0 , yf = 1 (روی مرز حاشیه)
      </text>
      <rect x="275" y="108" width="165" height="32" rx="6" fill="#fff7ed" stroke="#fdba74" />
      <text x="357" y="128" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">
        α = C ⇒ yf ≤ 1 (اشباع‌شده، الزاماً خطا نیست!)
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ26KernelGramAndRidgeDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار فاصله RBF در فضای ویژگی و اثر منظم‌سازی در Kernel Ridge"
    caption="در RBF، درایه قطری K(x,x)=1 است پس فاصله مربعی می‌شود 2−2K(x,z). در Kernel Ridge با λ>0 حتی اگر K تکین باشد (K+λI) همیشه وارون‌پذیر است."
  >
    <svg viewBox="0 0 460 168" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left box: RBF feature space triangle / distance */}
      <rect x="20" y="18" width="200" height="128" rx="8" fill="#fff7ed" stroke="#fdba74" />
      <text x="120" y="38" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#9a3412">
        فاصله در فضای ویژگی RBF
      </text>
      <circle cx="70" cy="98" r="5" fill="#ea580c" />
      <circle cx="170" cy="98" r="5" fill="#2563eb" />
      <line x1="70" y1="98" x2="170" y2="98" stroke="#334155" strokeWidth="2" strokeDasharray="4 2" />
      <text x="70" y="116" textAnchor="middle" fontSize="10" fill="#475569">φ(x)</text>
      <text x="170" y="116" textAnchor="middle" fontSize="10" fill="#475569">φ(z)</text>
      <text x="120" y="84" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">
        d² = 2 − 2K(x,z)
      </text>
      <text x="120" y="136" textAnchor="middle" fontSize="9.5" fill="#c2410c">
        K=0.5 ⇒ d² = 1 ⇒ d = 1
      </text>

      {/* Right box: Kernel Ridge single-sample solve */}
      <rect x="240" y="18" width="200" height="128" rx="8" fill="#eff6ff" stroke="#93c5fd" />
      <text x="340" y="38" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e3a8a">
        Kernel Ridge (x=2, y=6, λ=2)
      </text>
      <text x="340" y="64" textAnchor="middle" fontSize="10" fill="#334155">
        K = 2×2 = 4  |  K + λI = 4 + 2 = 6
      </text>
      <text x="340" y="88" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1d4ed8">
        α = y / (K + λ) = 6 / 6 = 1
      </text>
      <text x="340" y="114" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#047857">
        f(3) = α · K(2, 3) = 1 × 6 = 6
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ27EntropyGainAndThresholdDiagram: React.FC = () => (
  <FigureFrame
    title="نمودار میانگین وزنی Conditional Entropy و آستانه‌یابی پیوسته (t = 3.5)"
    caption="در وزن‌دهی شاخه‌ها سهم هر شاخه متناسب با |Sᵥ|/|S| است (۲/۱۰×۰ + ۸/۱۰×۱ = ۰.۸)؛ و در ویژگی عددی [۱، ۲، ۵، ۶] نقطه میانی بین ۲ و ۵ یعنی t=3.5 هر دو کلاس را کامل جدا می‌کند."
  >
    <svg viewBox="0 0 460 170" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left box: Weighted Conditional Entropy */}
      <rect x="18" y="18" width="202" height="132" rx="8" fill="#f0fdf4" stroke="#86efac" />
      <text x="119" y="38" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#14532d">
        میانگین وزنی شاخه‌ها (۱۰ نمونه)
      </text>
      <rect x="34" y="54" width="40" height="24" rx="4" fill="#16a34a" />
      <text x="54" y="70" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">2 (H=0)</text>
      <rect x="86" y="54" width="118" height="24" rx="4" fill="#e11d48" />
      <text x="145" y="70" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">8 نمونه (H=1.0)</text>
      <text x="119" y="102" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">
        H(Y|A) = (2/10)·0 + (8/10)·1 = 0.80
      </text>
      <text x="119" y="126" textAnchor="middle" fontSize="9.5" fill="#9f1239">
        میانگین ساده ۰.۵ اشتباه است!
      </text>

      {/* Right box: Continuous threshold */}
      <rect x="240" y="18" width="202" height="132" rx="8" fill="#eff6ff" stroke="#93c5fd" />
      <text x="341" y="38" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e3a8a">
        انتخاب Threshold پیوسته
      </text>
      <line x1="258" y1="95" x2="424" y2="95" stroke="#64748b" strokeWidth="1.5" />
      <line x1="341" y1="54" x2="341" y2="122" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x="341" y="50" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#15803d">t = (2+5)/2 = 3.5</text>
      <circle cx="275" cy="95" r="5" fill="#e11d48" />
      <text x="275" y="114" textAnchor="middle" fontSize="9.5" fill="#9f1239">1 (No)</text>
      <circle cx="305" cy="95" r="5" fill="#e11d48" />
      <text x="305" y="114" textAnchor="middle" fontSize="9.5" fill="#9f1239">2 (No)</text>
      <circle cx="377" cy="95" r="5" fill="#16a34a" />
      <text x="377" y="114" textAnchor="middle" fontSize="9.5" fill="#15803d">5 (Yes)</text>
      <circle cx="407" cy="95" r="5" fill="#16a34a" />
      <text x="407" y="114" textAnchor="middle" fontSize="9.5" fill="#15803d">6 (Yes)</text>
    </svg>
  </FigureFrame>
);

export const SampleQ28PruningAndAxisBoundaryDiagram: React.FC = () => (
  <FigureFrame
    title="مقایسه خطای آموزش در برابر تعمیم، و شکستن XOR در دو سطح درخت"
    caption="چپ: درخت ۱ روی آموزش دقیق‌تر اما روی داده واقعی بدتر از درخت ۲ است (Overfitting). راست: در XOR تقسیم ریشه IG=0 می‌دهد ولی ادامه درخت تا عمق ۲ هر ۴ برگ را خالص می‌کند."
  >
    <svg viewBox="0 0 460 170" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left: Overfitting bar comparison */}
      <rect x="20" y="18" width="200" height="132" rx="8" fill="#fff7ed" stroke="#fdba74" />
      <text x="120" y="36" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9a3412">
        خطای آموزش در برابر خطای واقعی
      </text>
      {/* Tree 1 */}
      <text x="68" y="138" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#334155">درخت ۱ (Overfit)</text>
      <rect x="44" y="122" width="20" height="3" fill="#2563eb" />
      <text x="54" y="117" textAnchor="middle" fontSize="9" fill="#1d4ed8">0%</text>
      <rect x="70" y="65" width="20" height="60" fill="#e11d48" />
      <text x="80" y="60" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#be123c">30%</text>
      {/* Tree 2 */}
      <text x="168" y="138" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#15803d">درخت ۲ (بهتر ★)</text>
      <rect x="144" y="105" width="20" height="20" fill="#2563eb" />
      <text x="154" y="100" textAnchor="middle" fontSize="9" fill="#1d4ed8">10%</text>
      <rect x="170" y="95" width="20" height="30" fill="#16a34a" />
      <text x="180" y="90" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#15803d">15%</text>

      {/* Right: XOR 2x2 grid */}
      <rect x="240" y="18" width="200" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="340" y="36" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">
        XOR: دو سؤال متوالی x₁ سپس x₂
      </text>
      <line x1="340" y1="48" x2="340" y2="132" stroke="#16a34a" strokeWidth="1.8" />
      <line x1="275" y1="90" x2="405" y2="90" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="305" cy="112" r="8" fill="#e11d48" />
      <text x="305" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">0</text>
      <circle cx="305" cy="68" r="8" fill="#16a34a" />
      <text x="305" y="72" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">1</text>
      <circle cx="375" cy="112" r="8" fill="#16a34a" />
      <text x="375" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">1</text>
      <circle cx="375" cy="68" r="8" fill="#e11d48" />
      <text x="375" y="72" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">0</text>
    </svg>
  </FigureFrame>
);

export const SampleQ29DensityAndParzenKnnDiagram: React.FC = () => (
  <FigureFrame
    title="مقایسه پنجره ثابت Parzen (x=2, h=2) با همسایگی متغیر kNN Density (x=4, k=2)"
    caption="چپ: در پنجره Parzen عرض h=2 ثابت است و از [۱، ۲، ۳، ۵] سه نقطه درون بازه [۱، ۳] می‌افتند (چگالی ۰٫۳۷۵). راست: در kNN Density فاصله تا دومین همسایه روی [۰، ۲، ۳، ۸] برابر r=2 و طول بازه 2r=4 است (چگالی ۰٫۱۲۵)."
  >
    <svg viewBox="0 0 460 160" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left: Parzen */}
      <rect x="16" y="16" width="206" height="128" rx="8" fill="#faf5ff" stroke="#d8b4fe" />
      <text x="119" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6b21a8">
        Parzen: [1, 2, 3, 5] | x=2, h=2
      </text>
      <rect x="44" y="54" width="66" height="44" fill="rgba(147,51,234,0.16)" stroke="#9333ea" strokeDasharray="4 2" />
      <line x1="28" y1="98" x2="208" y2="98" stroke="#64748b" strokeWidth="1.4" />
      <line x1="77" y1="44" x2="77" y2="106" stroke="#7e22ce" strokeWidth="2" />
      {[1, 2, 3, 5].map((v) => {
        const cx = 28 + (v / 6) * 165;
        return (
          <g key={v}>
            <circle cx={cx} cy="98" r="4.5" fill={v <= 3 ? '#9333ea' : '#94a3b8'} />
            <text x={cx} y="114" textAnchor="middle" fontSize="9.5" fill="#334155">{v}</text>
          </g>
        );
      })}
      <text x="119" y="134" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#6b21a8">
        p̂(2) = 3 / (4×2) = 0.375
      </text>

      {/* Right: kNN Density */}
      <rect x="238" y="16" width="206" height="128" rx="8" fill="#eff6ff" stroke="#93c5fd" />
      <text x="341" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e3a8a">
        kNN Density: [0, 2, 3, 8] | x=4, k=2
      </text>
      <rect x="294" y="54" width="76" height="44" fill="rgba(2,132,199,0.15)" stroke="#0284c7" strokeDasharray="4 2" />
      <line x1="252" y1="98" x2="428" y2="98" stroke="#64748b" strokeWidth="1.4" />
      <line x1="332" y1="44" x2="332" y2="106" stroke="#0369a1" strokeWidth="2" />
      {[0, 2, 3, 8].map((v) => {
        const cx = 256 + (v / 9) * 162;
        return (
          <g key={v}>
            <circle cx={cx} cy="98" r="4.5" fill={v === 2 || v === 3 ? '#0284c7' : '#94a3b8'} />
            <text x={cx} y="114" textAnchor="middle" fontSize="9.5" fill="#334155">{v}</text>
          </g>
        );
      })}
      <text x="341" y="134" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0369a1">
        r₂=2, V=4 ⇒ p̂(4) = 2/(4×4) = 0.125
      </text>
    </svg>
  </FigureFrame>
);

export const SampleQ30LocalLinearVsKernelExtrapolationDiagram: React.FC = () => (
  <FigureFrame
    title="محدودیت Kernel Regression در برون‌یابی (محدود به [min y, max y]) در برابر خط محلی"
    caption="هر میانگین وزن‌دار با وزن‌های مثبت مثل Kernel Regression همواره درون بازه مقادیر آموزشی (اینجا [۱۰، ۲۰]) می‌ماند و نمی‌تواند ۳۰ را پیش‌بینی کند؛ اما Locally Weighted Linear Regression با تخمین شیب محلی می‌تواند روند را بیرون بازه ادامه دهد."
  >
    <svg viewBox="0 0 460 165" className="w-full h-auto max-w-[500px] mx-auto select-none">
      <rect x="24" y="14" width="412" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      {/* Shaded [10, 20] range */}
      <rect x="54" y="68" width="360" height="58" fill="rgba(245,158,11,0.12)" />
      <line x1="54" y1="68" x2="414" y2="68" stroke="#d97706" strokeDasharray="4 3" strokeWidth="1.2" />
      <line x1="54" y1="126" x2="414" y2="126" stroke="#d97706" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="48" y="72" textAnchor="end" fontSize="9.5" fill="#b45309">20</text>
      <text x="48" y="130" textAnchor="end" fontSize="9.5" fill="#b45309">10</text>
      <text x="48" y="34" textAnchor="end" fontSize="9.5" fill="#7e22ce">30</text>

      {/* Local linear extrapolation line */}
      <line x1="78" y1="126" x2="365" y2="32" stroke="#9333ea" strokeWidth="2.4" />
      {/* Kernel regression curve saturating inside [10, 20] */}
      <path d="M 78,124 Q 190,94 250,72 T 365,70" fill="none" stroke="#d97706" strokeWidth="2.4" strokeDasharray="5 3" />

      {/* Training samples */}
      <circle cx="95" cy="120" r="5" fill="#0f172a" />
      <circle cx="165" cy="96" r="5" fill="#0f172a" />
      <circle cx="235" cy="74" r="5" fill="#0f172a" />
      {/* Extrapolation query */}
      <circle cx="365" cy="32" r="5.5" fill="#9333ea" />
      <text x="365" y="24" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#7e22ce">خط محلی ≈ ۳۰</text>
      <circle cx="365" cy="70" r="5.5" fill="#d97706" />
      <text x="348" y="86" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#b45309">کرنل ≤ ۲۰ (گیر افتاده!)</text>
    </svg>
  </FigureFrame>
);

export const SampleQ31PearsonNonlinearAndXorDiagram: React.FC = () => (
  <FigureFrame
    title="چرا r = 0 به‌معنای استقلال نیست (Y = X²) و شکست فیلتر تک‌متغیره در XOR"
    caption="چپ: در Y=X² تقارن حول صفر باعث می‌شود حاصل‌ضرب‌های انحراف همدیگر را خنثی کنند (r=0) ولی MI=1 bit است. راست: در XOR تصویر هر دو کلاس روی تک‌محورها هم‌پوشان است (I(X₁;Y)=0) اما ترکیب هر دو کلاس‌ها را کامل جدا می‌کند."
  >
    <svg viewBox="0 0 460 165" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left: Y = X^2 */}
      <rect x="16" y="16" width="206" height="132" rx="8" fill="#fdf2f8" stroke="#f9a8d4" />
      <text x="119" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9d174d">
        Y = X²: همبستگی r = 0 ولی MI = 1 bit
      </text>
      <line x1="30" y1="126" x2="208" y2="126" stroke="#64748b" strokeWidth="1.2" />
      <line x1="119" y1="45" x2="119" y2="126" stroke="#64748b" strokeWidth="1.2" />
      {/* (-2,4), (-1,1), (1,1), (2,4) */}
      <circle cx="52" cy="58" r="5" fill="#db2777" />
      <circle cx="86" cy="110" r="5" fill="#db2777" />
      <circle cx="152" cy="110" r="5" fill="#db2777" />
      <circle cx="186" cy="58" r="5" fill="#db2777" />
      <line x1="35" y1="84" x2="202" y2="84" stroke="#0284c7" strokeDasharray="4 2" strokeWidth="1.5" />
      <text x="119" y="140" textAnchor="middle" fontSize="9.5" fill="#831843">شیب خط برازش = ۰ (متقارن!)</text>

      {/* Right: XOR */}
      <rect x="238" y="16" width="206" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="341" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">
        XOR: I(X₁;Y)=0 ولی I((X₁,X₂);Y)=1
      </text>
      <line x1="275" y1="122" x2="405" y2="122" stroke="#64748b" strokeWidth="1.2" />
      <line x1="275" y1="48" x2="275" y2="122" stroke="#64748b" strokeWidth="1.2" />
      <circle cx="305" cy="108" r="7" fill="#e11d48" />
      <text x="305" y="112" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">0</text>
      <circle cx="375" cy="108" r="7" fill="#16a34a" />
      <text x="375" y="112" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">1</text>
      <circle cx="305" cy="62" r="7" fill="#16a34a" />
      <text x="305" y="66" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">1</text>
      <circle cx="375" cy="62" r="7" fill="#e11d48" />
      <text x="375" y="66" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">0</text>
      <text x="341" y="140" textAnchor="middle" fontSize="9.5" fill="#475569">تک‌ستون کافی نیست؛ ترکیب ستون‌ها لازم است</text>
    </svg>
  </FigureFrame>
);

export const SampleQ32SfsTraceAndLeakagePipelineDiagram: React.FC = () => (
  <FigureFrame
    title="شمارش ارزیابی‌های SFS (d=5, k=2 → 9 ارزیابی) و خط لوله بدون Data Leakage در CV"
    caption="چپ: در SFS با ۵ ویژگی ابتدا ۵ زیرمجموعه تک‌عضوی و سپس ۴ زیرمجموعه دوعضوی بررسی می‌شوند (۹ ارزیابی؛ با ۳-Fold CV مساوی ۲۷ fit). راست: انتخاب ویژگی حتماً باید داخل هر Training Fold انجام شود تا برچسب‌های Validation نشت نکنند."
  >
    <svg viewBox="0 0 460 165" className="w-full h-auto max-w-[500px] mx-auto select-none">
      {/* Left: SFS count */}
      <rect x="16" y="16" width="198" height="132" rx="8" fill="#fdf2f8" stroke="#f9a8d4" />
      <text x="115" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9d174d">
        SFS (d=5، انتخاب k=2)
      </text>
      <rect x="32" y="48" width="166" height="26" rx="5" fill="#fff" stroke="#f472b6" />
      <text x="115" y="65" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#831843">گام ۱: ۵ کاندید (d)</text>
      <rect x="48" y="82" width="134" height="26" rx="5" fill="#fff" stroke="#f472b6" />
      <text x="115" y="99" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#831843">گام ۲: ۴ کاندید (d−1)</text>
      <text x="115" y="134" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#be185d">جمع = ۹ ارزیابی (۳-Fold → ۲۷ fit)</text>

      {/* Right: Clean CV vs Leakage */}
      <rect x="228" y="16" width="216" height="132" rx="8" fill="#f0fdf4" stroke="#86efac" />
      <text x="336" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#14532d">
        جلوگیری از Data Leakage در CV
      </text>
      <rect x="242" y="46" width="188" height="28" rx="5" fill="#ffe4e6" stroke="#fda4af" />
      <text x="336" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9f1239">غلط ✗: fit(MI) روی کل داده ← بعد Split/CV</text>
      <rect x="242" y="84" width="188" height="48" rx="5" fill="#dcfce7" stroke="#4ade80" />
      <text x="336" y="102" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#14532d">درست ✓: داخل هر Fold، اول Split</text>
      <text x="336" y="120" textAnchor="middle" fontSize="9" fill="#166534">سپس Selector.fit روی Train Fold + ارزیابی Val</text>
    </svg>
  </FigureFrame>
);







