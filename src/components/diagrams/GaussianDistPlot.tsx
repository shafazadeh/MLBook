import React, { useState } from 'react';
import { FigureFrame } from './FigureFrame';
import { gaussianPdf, HOUSING_SIMPLE_DATA, predictLinear } from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const GaussianDistPlot: React.FC = () => {
  const [mu, setMu] = useState<number>(0);
  const [sigma, setSigma] = useState<number>(1.0);

  const w = 460;
  const h = 220;
  const pL = 44;
  const pR = 20;
  const pT = 18;
  const pB = 34;

  const zMin = -4.5;
  const zMax = 4.5;
  const yMax = 0.85;

  const toX = (z: number) => pL + ((z - zMin) / (zMax - zMin)) * (w - pL - pR);
  const toY = (p: number) => h - pB - (Math.min(p, yMax) / yMax) * (h - pT - pB);

  const curvePts = Array.from({ length: 100 }, (_, i) => {
    const z = zMin + (i / 99) * (zMax - zMin);
    return { x: toX(z), y: toY(gaussianPdf(z, mu, sigma)) };
  });

  const linePath = curvePts
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    `M${toX(zMin).toFixed(1)},${toY(0).toFixed(1)} ` +
    curvePts.map((pt) => `L${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ') +
    ` L${toX(zMax).toFixed(1)},${toY(0).toFixed(1)} Z`;

  return (
    <FigureFrame
      title="تأثیر میانگین (μ) و انحراف معیار (σ) بر شکل توزیع گوسی"
      caption="پارامتر μ قله منحنی را به چپ و راست جابه‌جا می‌کند؛ پارامتر σ پهنای منحنی را تعیین می‌کند و چون کل مساحت زیر نمودار همیشه برابر ۱ است، با پهن‌تر شدن توزیع، ارتفاع قله کاهش می‌یابد."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />

            {[-4, -2, 0, 2, 4].map((t) => (
              <text key={t} x={toX(t)} y={h - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{t}</text>
            ))}

            {/* 1-sigma markers */}
            <line x1={toX(mu)} y1={pT} x2={toX(mu)} y2={h - pB} stroke="#059669" strokeDasharray="4 3" />
            <line x1={toX(mu - sigma)} y1={toY(gaussianPdf(mu - sigma, mu, sigma))} x2={toX(mu - sigma)} y2={h - pB} stroke="#D97706" strokeDasharray="3 3" />
            <line x1={toX(mu + sigma)} y1={toY(gaussianPdf(mu + sigma, mu, sigma))} x2={toX(mu + sigma)} y2={h - pB} stroke="#D97706" strokeDasharray="3 3" />

            <path d={areaPath} fill="#3B82F6" fillOpacity="0.12" />
            <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.5" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="t13-mu" className="font-medium text-stone-700">
                میانگین (<InlineMath math="\mu" />)
              </label>
              <span className="font-mono tabular-nums font-semibold text-emerald-700" dir="ltr">
                {mu.toFixed(1)}
              </span>
            </div>
            <input
              id="t13-mu"
              type="range"
              min={-2.5}
              max={2.5}
              step={0.1}
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="t13-sigma" className="font-medium text-stone-700">
                انحراف معیار (<InlineMath math="\sigma" />)
              </label>
              <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr">
                {sigma.toFixed(2)}
              </span>
            </div>
            <input
              id="t13-sigma"
              type="range"
              min={0.5}
              max={2.2}
              step={0.05}
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-stone-600">واریانس (<InlineMath math="\sigma^2" />):</span>
              <span className="font-mono tabular-nums font-semibold" dir="ltr">{(sigma * sigma).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">ارتفاع قله در <InlineMath math="z=\mu" />:</span>
              <span className="font-mono tabular-nums font-semibold" dir="ltr">{gaussianPdf(mu, mu, sigma).toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
};

export const ConditionalGaussianRegressionPlot: React.FC = () => {
  const [sigma, setSigma] = useState<number>(0.65);

  // Fitted line on HOUSING_SIMPLE_DATA: theta0 ≈ 0.65, theta1 ≈ 1.09
  const theta0 = 0.65;
  const theta1 = 1.09;

  const w = 480;
  const h = 270;
  const pL = 44;
  const pR = 24;
  const pT = 18;
  const pB = 34;

  const xMin = 0;
  const xMax = 6;
  const yMin = 0;
  const yMax = 8;

  const toX = (x: number) => pL + ((x - xMin) / (xMax - xMin)) * (w - pL - pR);
  const toY = (y: number) => h - pB - ((y - yMin) / (yMax - yMin)) * (h - pT - pB);

  const sampleXs = [1.5, 3.0, 4.5];

  return (
    <FigureFrame
      title="توزیع شرطی خروجی روی خط رگرسیون: y | x; θ ~ N(θᵀx, σ²)"
      caption="در هر ورودی x، خروجی واقعی y حول پیش‌بینی خطی θᵀx با توزیع گوسی و انحراف معیار σ پراکنده شده است. بنابراین مرکز هر زنگوله دقیقاً روی خط رگرسیون قرار دارد."
    >
      <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-stone-100">
        <span className="text-xs text-stone-600">
          پراکندگی نویز (<InlineMath math="\sigma" />):
        </span>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0.3}
            max={1.2}
            step={0.05}
            value={sigma}
            onChange={(e) => setSigma(parseFloat(e.target.value))}
            className="w-36 accent-amber-600 cursor-pointer"
          />
          <span className="font-mono tabular-nums text-xs font-semibold text-amber-700" dir="ltr">
            σ = {sigma.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="max-w-lg mx-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
          <line x1={pL} y1={h - pB} x2={w - pR} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />
          <line x1={pL} y1={pT} x2={pL} y2={h - pB} stroke="#A8A29E" strokeWidth="1.2" />

          {/* Regression line */}
          <line
            x1={toX(0)}
            y1={toY(predictLinear(0, theta0, theta1))}
            x2={toX(5.6)}
            y2={toY(predictLinear(5.6, theta0, theta1))}
            stroke="#2563EB"
            strokeWidth="2.5"
          />

          {/* Vertical Gaussian bell curves centered on predicted y */}
          {sampleXs.map((sx, idx) => {
            const meanY = predictLinear(sx, theta0, theta1);
            const baseX = toX(sx);
            const pts: string[] = [];
            const yRange = 3 * sigma;
            const steps = 40;
            for (let k = 0; k <= steps; k++) {
              const yVal = meanY - yRange + (k / steps) * (2 * yRange);
              const density = gaussianPdf(yVal, meanY, sigma);
              const px = baseX + density * 45;
              const py = toY(yVal);
              pts.push(`${k === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
            }
            const bellPath =
              `M${baseX.toFixed(1)},${toY(meanY - yRange).toFixed(1)} ` +
              pts.join(' ') +
              ` L${baseX.toFixed(1)},${toY(meanY + yRange).toFixed(1)}`;
            return (
              <g key={idx}>
                <line
                  x1={baseX}
                  y1={toY(meanY - yRange)}
                  x2={baseX}
                  y2={toY(meanY + yRange)}
                  stroke="#D97706"
                  strokeOpacity="0.4"
                  strokeDasharray="3 3"
                />
                <path
                  d={bellPath}
                  fill="#F59E0B"
                  fillOpacity="0.18"
                  stroke="#D97706"
                  strokeWidth="1.8"
                />
                <circle cx={baseX} cy={toY(meanY)} r="4" fill="#2563EB" />
              </g>
            );
          })}

          {HOUSING_SIMPLE_DATA.map((pt, i) => (
            <circle key={i} cx={toX(pt.x)} cy={toY(pt.y)} r="4.5" fill="#1C1917" />
          ))}
        </svg>
      </div>
    </FigureFrame>
  );
};
