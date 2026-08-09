import { useRef, useState, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from './cn';

interface HeartbeatLineProps {
  className?: string;
  color?: string;
  height?: number;
  /** 1 = normal speed; higher = faster trace */
  speed?: number;
}

const TRACE = 'M4,32 L52,32 L60,32 L68,10 L78,54 L86,32 L98,32 L106,32 L112,22 L120,42 L128,32 L196,32';

/**
 * Oscilloscope-style ECG line that continuously traces itself — a live
 * heartbeat for training metrics. Purely decorative (aria-hidden), constant
 * linear motion so the eye reads "alive" without distraction. Hover to
 * speed it up (interactive feedback on the cardio surface).
 */
export function HeartbeatLine({ className, color = '#22C55E', height = 64, speed = 1 }: HeartbeatLineProps) {
  const reduced = useReducedMotion();
  const [boost, setBoost] = useState(1);
  const ref = useRef<SVGSVGElement>(null);

  const handleEnter = () => setBoost(2.6);
  const handleLeave = () => setBoost(1);

  return (
    <svg
      ref={ref}
      viewBox="0 0 200 64"
      preserveAspectRatio="none"
      className={cn('block w-full', className)}
      style={{ height }}
      aria-hidden
      onPointerEnter={handleEnter as unknown as (e: PointerEvent<SVGSVGElement>) => void}
      onPointerLeave={handleLeave as unknown as (e: PointerEvent<SVGSVGElement>) => void}
    >
      {/* faint trail */}
      <path
        d={TRACE}
        fill="none"
        stroke={color}
        strokeOpacity={0.22}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {!reduced && (
        <motion.path
          d={TRACE}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 0] }}
          transition={{
            duration: 2.1 / (speed * boost),
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
      {!reduced && (
        <motion.circle
          r={3}
          fill={color}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2.1 / (speed * boost),
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ filter: 'drop-shadow(0 0 4px rgba(34,197,94,0.6))' }}
        />
      )}
    </svg>
  );
}
