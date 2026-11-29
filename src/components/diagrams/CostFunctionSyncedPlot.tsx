import React, { useState, useMemo } from 'react';
import { FigureFrame } from './FigureFrame';
import {
  PERFECT_LINE_DATA,
  computeCost1D,
  predictLinear,
} from '../../math/mlMath';
import { InlineMath } from '../MathText';

export const CostFunctionSyncedPlot: React.FC = () => {
  const [theta0, setTheta0] = useState<number>(0);
  const [theta1, setTheta1] = useState<number>(0.5);
  const [costView, setCostView] = useState<'contour' | 'surface3d'>('surface3d');
  const [yaw, setYaw] = useState<number>(0.65); // horizontal rotation for 3D surface

  const currentCost = computeCost1D(PERFECT_LINE_DATA, theta0, theta1);

  // Hypothesis SVG coordinates
  const wH = 320;
  const hH = 260;
  const pL = 38;
  const pR = 16;
  const pT = 18;
  const pB = 34;

  const xToH = (x: number) => pL + (x / 4) * (wH - pL - pR);
  const yToH = (y: number) => hH - pB - ((y + 0.5) / 5) * (hH - pT - pB);

  // Contour Plot grid for J(theta0, theta1)
  const contourW = 320;
  const contourH = 260;
  const t0Min = -1.5;
  const t0Max = 1.5;
  const t1Min = -0.5;
  const t1Max = 2.5;
  const t0ToX = (t0: number) => pL + ((t0 - t0Min) / (t0Max - t0Min)) * (contourW - pL - pR);
  const t1ToY = (t1: number) =>
    contourH - pB - ((t1 - t1Min) / (t1Max - t1Min)) * (contourH - pT - pB);

  // Precompute contour ellipses / level curves by sampling a fine grid or marching-like dots/isolines
  // Since J(t0, t1) is quadratic, level curves are exact ellipses centered at (0, 1).
  // We can sample exact contour rings analytically via angle parameterization or grid cells!
  // Let's compute exact level curves numerically via polar ray search from (0, 1) for crisp SVG paths.
  const contourPaths = useMemo(() => {
    const levels = [0.15, 0.5, 1.2, 2.4, 4.2];
    const center0 = 0;
    const center1 = 1;
    return levels.map((targetJ) => {
      const pts: string[] = [];
      const steps = 64;
      for (let k = 0; k <= steps; k++) {
        const ang = (k / steps) * 2 * Math.PI;
        const d0 = Math.cos(ang);
        const d1 = Math.sin(ang);
        // J(c0 + r*d0, c1 + r*d1) = r^2 * J_homog(d0, d1) because minimum at (0,1) is 0!
        // Specifically for (1,1),(2,2),(3,3): J(t0, t1) = (1/6)*sum((t0 + (t1-1)*x)^2)
        let denom = 0;
        for (const pt of PERFECT_LINE_DATA) {
          const v = d0 + d1 * pt.x;
          denom += v * v;
        }
        denom /= 2 * PERFECT_LINE_DATA.length;
        const r = Math.sqrt(targetJ / denom);
        const px = t0ToX(center0 + r * d0);
        const py = t1ToY(center1 + r * d1);
        pts.push(`${k === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
      }
      return { level: targetJ, d: pts.join(' ') + ' Z' };
    });
  }, []);

  // 3D Cost Surface projection
  const surfaceProject = (t0: number, t1: number, jVal: number) => {
    // Normalize centered at (0, 1)
    const u = t0 / 1.5; // -1..1
    const v = (t1 - 1) / 1.5; // -1..1
    const z = Math.min(jVal, 6.5) / 3.5; // height
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const rx = u * cosY - v * sinY;
    const ry = u * sinY + v * cosY;
    const pitch = 0.58;
    const sx = 160 + rx * 92;
    const sy = 175 + ry * 92 * pitch - z * 78;
    return { sx, sy, depth: ry };
  };

  const surfaceQuads = useMemo(() => {
    const N = 14;
    const quads: { points: string; depth: number; fill: string }[] = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const a0 = t0Min + (i / N) * (t0Max - t0Min);
        const b0 = t0Min + ((i + 1) / N) * (t0Max - t0Min);
        const a1 = t1Min + (j / N) * (t1Max - t1Min);
        const b1 = t1Min + ((j + 1) / N) * (t1Max - t1Min);

        const c00 = computeCost1D(PERFECT_LINE_DATA, a0, a1);
        const c10 = computeCost1D(PERFECT_LINE_DATA, b0, a1);
        const c11 = computeCost1D(PERFECT_LINE_DATA, b0, b1);
        const c01 = computeCost1D(PERFECT_LINE_DATA, a0, b1);

        const p00 = surfaceProject(a0, a1, c00);
        const p10 = surfaceProject(b0, a1, c10);
        const p11 = surfaceProject(b0, b1, c11);
        const p01 = surfaceProject(a0, b1, c01);

        const avgCost = (c00 + c10 + c11 + c01) / 4;
        const avgDepth = (p00.depth + p10.depth + p11.depth + p01.depth) / 4;
        // Color scale from deep emerald/blue at bottom (0) to warm amber at rim
        const t = Math.min(1, avgCost / 5.5);
        const r = Math.round(37 + t * 208);
        const g = Math.round(99 + t * 70);
        const b = Math.round(235 - t * 185);
        quads.push({
          points: `${p00.sx.toFixed(1)},${p00.sy.toFixed(1)} ${p10.sx.toFixed(1)},${p10.sy.toFixed(1)} ${p11.sx.toFixed(1)},${p11.sy.toFixed(1)} ${p01.sx.toFixed(1)},${p01.sy.toFixed(1)}`,
          depth: avgDepth,
          fill: `rgba(${r}, ${g}, ${b}, 0.72)`,
        });
      }
    }
    quads.sort((a, b) => a.depth - b.depth);
    return quads;
  }, [yaw]);

  const ball3D = surfaceProject(theta0, theta1, currentCost);
  const opt3D = surfaceProject(0, 1, 0);

  return (
    <FigureFrame
      title="ارتباط هماهنگ تابع فرضیه و تابع هزینه روی داده‌های (1,1)، (2,2) و (3,3)"
      caption="با تغییر θ₀ و θ₁، خط رگرسیون و مساحت مربع خطاها تغییر می‌کند و هم‌زمان نقطه متناظر روی سطح تابع هزینه J(θ₀, θ₁) جابه‌جا می‌شود."
    >
      {/* Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5 pb-4 border-b border-stone-100 items-center">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="t5-theta0" className="font-medium text-stone-700">
              عرض از مبدأ (<InlineMath math="\theta_0" />)
            </label>
            <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr">
              {theta0.toFixed(2)}
            </span>
          </div>
          <input
            id="t5-theta0"
            type="range"
            min={-1.5}
            max={1.5}
            step={0.1}
            value={theta0}
            onChange={(e) => setTheta0(parseFloat(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="t5-theta1" className="font-medium text-stone-700">
              شیب خط (<InlineMath math="\theta_1" />)
            </label>
            <span className="font-mono tabular-nums font-semibold text-blue-700" dir="ltr">
              {theta1.toFixed(2)}
            </span>
          </div>
          <input
            id="t5-theta1"
            type="range"
            min={-0.5}
            max={2.5}
            step={0.1}
            value={theta1}
            onChange={(e) => setTheta1(parseFloat(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          <div className="text-xs text-stone-600">
            هزینه فعلی:{' '}
            <span className="font-mono tabular-nums font-bold text-stone-900" dir="ltr">
              J = {currentCost.toFixed(3)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setTheta0(0);
              setTheta1(1);
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 transition-colors whitespace-nowrap shrink-0"
          >
            نقطه کمینه (0, 1)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Hypothesis + Squared Errors */}
        <div>
          <div className="text-xs font-semibold text-stone-600 mb-2">
            ۱. فضای داده و فرضیه <InlineMath math="h_\theta(x)" />
          </div>
          <svg viewBox={`0 0 ${wH} ${hH}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
            <defs>
              <clipPath id="clip-t5-h">
                <rect x={pL} y={pT} width={wH - pL - pR} height={hH - pT - pB} />
              </clipPath>
            </defs>
            {[1, 2, 3].map((v) => (
              <g key={`axis-${v}`}>
                <line x1={xToH(v)} y1={pT} x2={xToH(v)} y2={hH - pB} stroke="#E7E5E4" strokeWidth="1" />
                <text x={xToH(v)} y={hH - pB + 15} textAnchor="middle" fontSize="10" fill="#78716C">{v}</text>
                <line x1={pL} y1={yToH(v)} x2={wH - pR} y2={yToH(v)} stroke="#E7E5E4" strokeWidth="1" />
                <text x={pL - 8} y={yToH(v) + 3} textAnchor="end" fontSize="10" fill="#78716C">{v}</text>
              </g>
            ))}
            <line x1={pL} y1={yToH(0)} x2={wH - pR} y2={yToH(0)} stroke="#A8A29E" strokeWidth="1.2" />
            <line x1={xToH(0)} y1={pT} x2={xToH(0)} y2={hH - pB} stroke="#A8A29E" strokeWidth="1.2" />

            {/* Error squares + vertical error lines */}
            {PERFECT_LINE_DATA.map((pt, idx) => {
              const pred = predictLinear(pt.x, theta0, theta1);
              const px = xToH(pt.x);
              const pyActual = yToH(pt.y);
              const pyPred = yToH(pred);
              const sidePx = Math.abs(pyPred - pyActual);
              const topY = Math.min(pyActual, pyPred);
              return (
                <g key={`sq-${idx}`} clipPath="url(#clip-t5-h)">
                  {sidePx > 1 && (
                    <rect
                      x={px}
                      y={topY}
                      width={sidePx}
                      height={sidePx}
                      fill="#DC2626"
                      fillOpacity="0.12"
                      stroke="#DC2626"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                  )}
                  <line
                    x1={px}
                    y1={pyActual}
                    x2={px}
                    y2={pyPred}
                    stroke="#DC2626"
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* Hypothesis line */}
            <line
              x1={xToH(0)}
              y1={yToH(predictLinear(0, theta0, theta1))}
              x2={xToH(4)}
              y2={yToH(predictLinear(4, theta0, theta1))}
              stroke="#2563EB"
              strokeWidth="2.5"
              clipPath="url(#clip-t5-h)"
            />

            {PERFECT_LINE_DATA.map((pt, idx) => (
              <circle
                key={`pt-${idx}`}
                cx={xToH(pt.x)}
                cy={yToH(pt.y)}
                r="5"
                fill="#1C1917"
              />
            ))}
          </svg>
        </div>

        {/* Right: 3D Cost Surface OR Contour Plot */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-stone-600">
              ۲. تابع هزینه <InlineMath math="J(\theta_0, \theta_1)" />
            </span>
            <div className="flex items-center gap-1 p-0.5 bg-stone-100 rounded-lg">
              <button
                type="button"
                onClick={() => setCostView('surface3d')}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                  costView === 'surface3d'
                    ? 'bg-white text-stone-900 font-medium shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                سطح سه‌بعدی
              </button>
              <button
                type="button"
                onClick={() => setCostView('contour')}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                  costView === 'contour'
                    ? 'bg-white text-stone-900 font-medium shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                کانتور دوبعدی
              </button>
            </div>
          </div>

          {costView === 'surface3d' ? (
            <div className="space-y-2">
              <svg viewBox="0 0 320 260" className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
                {surfaceQuads.map((q, i) => (
                  <polygon
                    key={i}
                    points={q.points}
                    fill={q.fill}
                    stroke="#FFFFFF"
                    strokeWidth="0.45"
                  />
                ))}
                {/* Global minimum marker */}
                <circle cx={opt3D.sx} cy={opt3D.sy} r="4.5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                {/* Current theta marker */}
                <circle cx={ball3D.sx} cy={ball3D.sy} r="6.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
                <text x="16" y="22" fontSize="10" fill="#57534E">
                  نقطه سبز: کمینه سراسری (0, 1) · نقطه قرمز: موقعیت فعلی
                </text>
              </svg>
              <div className="flex items-center gap-3 text-xs text-stone-500">
                <label htmlFor="t5-yaw" className="whitespace-nowrap">چرخش زاویه دید سه‌بعدی:</label>
                <input
                  id="t5-yaw"
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={yaw}
                  onChange={(e) => setYaw(parseFloat(e.target.value))}
                  className="w-full accent-stone-600 cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <svg viewBox={`0 0 ${contourW} ${contourH}`} className="w-full h-auto bg-stone-50/50 rounded-lg border border-stone-100">
              <defs>
                <clipPath id="clip-t5-c">
                  <rect x={pL} y={pT} width={contourW - pL - pR} height={contourH - pT - pB} />
                </clipPath>
              </defs>
              <line x1={pL} y1={contourH - pB} x2={contourW - pR} y2={contourH - pB} stroke="#A8A29E" strokeWidth="1.2" />
              <line x1={pL} y1={pT} x2={pL} y2={contourH - pB} stroke="#A8A29E" strokeWidth="1.2" />
              <text x={contourW / 2} y={contourH - 8} textAnchor="middle" fontSize="11" fill="#57534E">θ₀</text>
              <text x={14} y={contourH / 2} textAnchor="middle" fontSize="11" fill="#57534E" transform={`rotate(-90 14 ${contourH / 2})`}>θ₁</text>

              {contourPaths.map((c, idx) => (
                <path
                  key={idx}
                  d={c.d}
                  fill="none"
                  stroke="#3B82F6"
                  strokeOpacity={0.3 + idx * 0.14}
                  strokeWidth="1.5"
                  clipPath="url(#clip-t5-c)"
                />
              ))}

              {/* Minimum cross */}
              <g stroke="#059669" strokeWidth="2">
                <line x1={t0ToX(0) - 5} y1={t1ToY(1) - 5} x2={t0ToX(0) + 5} y2={t1ToY(1) + 5} />
                <line x1={t0ToX(0) + 5} y1={t1ToY(1) - 5} x2={t0ToX(0) - 5} y2={t1ToY(1) + 5} />
              </g>

              {/* Current point */}
              <circle
                cx={t0ToX(theta0)}
                cy={t1ToY(theta1)}
                r="6"
                fill="#DC2626"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
          )}
        </div>
      </div>
    </FigureFrame>
  );
};

export const ConvexVsNonConvexDiagram: React.FC = () => {
  return (
    <FigureFrame
      title="تفاوت تابع محدب (Convex) و غیرمحدب: کمینه محلی در برابر کمینه سراسری"
      isSchematic
      caption="تابع هزینه رگرسیون خطی همیشه شکل کاسه‌ای محدب دارد و تنها یک کمینه سراسری دارد؛ بنابراین الگوریتم هیچ‌گاه در یک کمینه محلی گیر نمی‌افتد."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <div className="text-xs font-semibold text-emerald-700 mb-2">
            تابع محدب (رگرسیون خطی) · یک کمینه سراسری
          </div>
          <svg viewBox="0 0 280 150" className="w-full h-auto">
            <line x1="25" y1="130" x2="260" y2="130" stroke="#A8A29E" strokeWidth="1.2" />
            <path d="M 45 25 Q 140 205 235 25" fill="none" stroke="#059669" strokeWidth="2.5" />
            <circle cx="140" cy="115" r="5" fill="#059669" />
            <text x="140" y="144" textAnchor="middle" fontSize="10.5" fill="#065F46">کمینه سراسری (Global Minimum)</text>
          </svg>
        </div>

        <div>
          <div className="text-xs font-semibold text-amber-700 mb-2">
            تابع غیرمحدب · وجود کمینه‌های محلی
          </div>
          <svg viewBox="0 0 280 150" className="w-full h-auto">
            <line x1="25" y1="130" x2="260" y2="130" stroke="#A8A29E" strokeWidth="1.2" />
            <path
              d="M 35 30 C 60 120, 90 120, 115 70 C 130 40, 145 45, 165 95 C 185 140, 215 130, 245 25"
              fill="none"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <circle cx="80" cy="98" r="4.5" fill="#D97706" />
            <text x="80" y="122" textAnchor="middle" fontSize="10" fill="#92400E">کمینه محلی</text>
            <circle cx="202" cy="121" r="5" fill="#DC2626" />
            <text x="202" y="144" textAnchor="middle" fontSize="10" fill="#991B1B">کمینه سراسری</text>
          </svg>
        </div>
      </div>
    </FigureFrame>
  );
};
