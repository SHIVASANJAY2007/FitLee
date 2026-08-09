import { useEffect, useRef, type ReactNode } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import { cn } from './cn';

interface ErrorShakeProps {
  children: ReactNode;
  className?: string;
  /** Increment to trigger a shake (e.g. an error counter) */
  trigger: number;
  /** Strength of the shake in px */
  distance?: number;
}

/**
 * Wraps a surface and shakes it horizontally when `trigger` increments —
 * the classic "no / invalid action" feedback (wrong code, insufficient
 * funds, failed validation). transform-only, fast (220ms), and skipped for
 * reduced-motion users.
 */
export function ErrorShake({ children, className, trigger, distance = 6 }: ErrorShakeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const prev = useRef(trigger);

  useEffect(() => {
    if (trigger === prev.current) return;
    prev.current = trigger;
    const el = ref.current;
    if (!el || reduced) return;

    const controls = animate(el, {
      x: [0, -distance, distance, -distance * 0.6, distance * 0.4, 0],
      transition: { duration: 0.22, ease: 'easeOut' },
    });
    return () => controls.stop();
  }, [trigger, distance, reduced]);

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  );
}
