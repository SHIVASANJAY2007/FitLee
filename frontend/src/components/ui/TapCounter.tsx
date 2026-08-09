import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { fireConfetti } from './confetti';
import { cn } from './cn';

interface TapCounterProps {
  /** Target reps for this set */
  target?: number;
  /** Fired every time the count increases */
  onRep?: (count: number) => void;
  /** Fired when the target is reached */
  onComplete?: () => void;
  className?: string;
  label?: string;
}

/**
 * Big tap-to-count-reps button — each tap pops with a spring, the ring
 * fills toward the target, and reaching the target fires confetti. Built
 * for mid-workout use: thumb-sized, no precision needed, instant feedback.
 */
export function TapCounter({ target = 10, onRep, onComplete, className, label = 'TAP TO COUNT REPS' }: TapCounterProps) {
  const [count, setCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const completedRef = useRef(false);

  const tap = useCallback(() => {
    if (completedRef.current) return;
    setCount((prev) => {
      const next = prev + 1;
      onRep?.(next);
      setBurstKey((k) => k + 1);
      if (next >= target) {
        completedRef.current = true;
        fireConfetti({ particleCount: 70, spread: 70, origin: { x: 0.5, y: 0.6 } });
        onComplete?.();
      }
      return next;
    });
  }, [target, onRep, onComplete]);

  useEffect(() => {
    // keyboard accessibility: space/enter on the button
    const handler = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        // only when button focused
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const progress = Math.min(1, count / target);

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <motion.button
        type="button"
        onClick={tap}
        whileTap={{ scale: 0.93 }}
        className="relative select-none touch-manipulation w-40 h-40 rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-wider shadow-primary flex items-center justify-center"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.05rem' }}
        aria-label={`${label}. ${count} of ${target} reps counted`}
      >
        {/* progress ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 160 160" aria-hidden>
          <circle cx="80" cy="80" r="74" fill="none" stroke="rgba(15,23,42,0.35)" strokeWidth="6" />
          <motion.circle
            cx="80"
            cy="80"
            r="74"
            fill="none"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 74}
            initial={{ strokeDashoffset: 2 * Math.PI * 74 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 74 * (1 - progress) }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          />
        </svg>
        <div className="relative flex flex-col items-center gap-1">
          <Hand className="w-6 h-6" />
          <span className="block text-sm leading-tight">{label}</span>
        </div>
        {/* per-tap pop burst */}
        <motion.span
          key={burstKey}
          aria-hidden
          className="absolute inset-0 rounded-full border-4 border-primary-foreground"
          initial={{ scale: 0.6, opacity: 0.8 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </motion.button>

      <div className="flex items-baseline gap-2">
        <motion.span
          key={count}
          initial={{ scale: 1.35, y: -6, opacity: 0.4 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
          className={cn(
            'font-bold tabular-nums',
            count >= target ? 'text-elite-gold' : 'text-primary'
          )}
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '2.6rem' }}
        >
          {count}
        </motion.span>
        <span className="text-muted-foreground font-semibold">/ {target} reps</span>
      </div>
      {count >= target && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-accent font-semibold uppercase tracking-wider text-sm"
        >
          Set complete — nice work!
        </motion.p>
      )}
      {count > 0 && count < target && (
        <button
          onClick={() => {
            setCount(0);
            completedRef.current = false;
          }}
          className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
        >
          reset set
        </button>
      )}
    </div>
  );
}
