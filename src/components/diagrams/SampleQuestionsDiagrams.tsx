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
