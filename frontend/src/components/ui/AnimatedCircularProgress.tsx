import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { cn } from './cn';

interface AnimatedCircularProgressProps {
  /** Current value (0–max) */
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  trackColor: string;
  label?: string;
  sublabel?: string;
  className?: string;
}

/**
 * Circular progress ring that fills when scrolled into view.
 * Concept from magicui's animated-circular-progress-bar, redrawn as a simple
 * SVG stroke animation with a strong ease-out curve (react-bits audit rule).
 */
export function AnimatedCircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 10,
  color,
  trackColor,
  label,
  sublabel,
  className,
}: AnimatedCircularProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [progress, setProgress] = useState(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const target = Math.min(100, Math.max(0, (value / max) * 100));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1,
      ease: [0.23, 1, 0.32, 1], // strong ease-out
      onUpdate: (v) => setProgress(v),
    });
    return () => controls.stop();
  }, [isInView, target]);

  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      ref={ref}
      className={cn('flex flex-col items-center justify-center', className)}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-bold tabular-nums"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: size / 4.5 }}
          >
            {Math.round(progress)}%
          </span>
        </div>
      </div>
      {label && (
        <div className="mt-3 text-center">
          <div className="font-semibold text-foreground uppercase tracking-wide text-sm">{label}</div>
          {sublabel && <div className="text-sm text-muted-foreground">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}
