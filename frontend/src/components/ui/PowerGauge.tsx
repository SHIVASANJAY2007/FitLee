import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { cn } from './cn';

interface PowerGaugeProps {
  /** 0–100 power level */
  value: number;
  size?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
  className?: string;
}

const TICKS = 11;

/**
 * Speedometer-style power gauge. The needle sweeps from rest to the value
 * with a strong ease-out, the arc fills, and the number counts up — all
 * driven by one framer-motion animate() call when scrolled into view.
 */
export function PowerGauge({
  value,
  size = 200,
  color = '#F97316',
  trackColor = '#374151',
  label,
  sublabel,
  className,
}: PowerGaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Fire as soon as any part is visible — a gauge should start sweeping the
  // moment it enters the viewport, not wait for full clearance.
  const inView = useInView(ref, { once: true, margin: '0px' });
  const [progress, setProgress] = useState(0);

  const clamped = Math.min(100, Math.max(0, value));
  const cx = size / 2;
  const cy = size / 2 + 6;
  const radius = size / 2 - 20;
  const startAngle = 180; // degrees, left
  const sweep = 180; // to the right

  const polar = (angleDeg: number, r: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  };

  const arcPath = (fromAngle: number, toAngle: number, r: number) => {
    const start = polar(fromAngle, r);
    const end = polar(toAngle, r);
    const large = toAngle - fromAngle > 180 ? 1 : 0;
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  };

  const angleAt = (p: number) => startAngle - sweep * p;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, clamped, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setProgress(v),
    });
    return () => controls.stop();
  }, [inView, clamped]);

  return (
    <div ref={ref} className={cn('flex flex-col items-center', className)}>
      <div className="relative" style={{ width: size, height: size / 2 + 14 }}>
        <svg width={size} height={size / 2 + 14} viewBox={`0 0 ${size} ${size / 2 + 14}`}>
          {/* track arc */}
          <path d={arcPath(startAngle, startAngle - sweep, radius)} fill="none" stroke={trackColor} strokeWidth={14} strokeLinecap="round" />
          {/* value arc */}
          <path
            d={arcPath(startAngle, angleAt(progress / 100), radius)}
            fill="none"
            stroke={color}
            strokeWidth={14}
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 6px rgba(249,115,22,0.35))' }}
          />
          {/* ticks */}
          {Array.from({ length: TICKS }).map((_, i) => {
            const t = i / (TICKS - 1);
            const a = startAngle - sweep * t;
            const outer = polar(a, radius + 9);
            const inner = polar(a, radius + 1);
            const active = t <= progress / 100;
            return (
              <line
                key={i}
                x1={outer.x}
                y1={outer.y}
                x2={inner.x}
                y2={inner.y}
                stroke={active ? color : trackColor}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            );
          })}
          {/* needle — base line points up; rotate -90°→+90° sweeps left→right */}
          <g
            style={{
              transform: `rotate(${-90 + (progress / 100) * 180}deg)`,
              transformOrigin: `${cx}px ${cy}px`,
              transition: 'transform 40ms linear',
            }}
          >
            <line x1={cx} y1={cy} x2={cx} y2={cy - radius + 18} stroke={color} strokeWidth={4} strokeLinecap="round" />
          </g>
          <circle cx={cx} cy={cy} r={7} fill={color} />
        </svg>
        {/* number */}
        <div className="absolute inset-x-0 bottom-0 text-center">
          <span
            className="font-bold tabular-nums text-primary"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: size / 6 }}
          >
            {Math.round(progress)}
          </span>
        </div>
      </div>
      {label && (
        <div className="mt-2 text-center">
          <div className="font-semibold text-foreground uppercase tracking-wide text-sm">{label}</div>
          {sublabel && <div className="text-sm text-muted-foreground">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}
