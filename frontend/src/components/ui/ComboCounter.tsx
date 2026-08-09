import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { cn } from './cn';

interface ComboCounterProps {
  combo: number;
  className?: string;
  /** Combo value at which the flame turns gold (elite) */
  eliteThreshold?: number;
}

function comboColor(combo: number, eliteThreshold: number): string {
  if (combo >= eliteThreshold) return 'text-elite-gold';
  if (combo >= 3) return 'text-primary';
  return 'text-accent';
}

/**
 * Workout combo meter — pops on every increment and the flame grows with the
 * streak. Uses a spring (never scale(0)) and a subtle rotate for life.
 */
export function ComboCounter({ combo, className, eliteThreshold = 5 }: ComboCounterProps) {
  const [prev, setPrev] = useState(combo);

  // Flash on change (including decrement)
  useEffect(() => {
    if (combo !== prev) {
      const t = setTimeout(() => setPrev(combo), 160);
      return () => clearTimeout(t);
    }
  }, [combo, prev]);

  const rising = combo > prev;
  const color = comboColor(combo, eliteThreshold);
  const flameScale = 1 + Math.min(combo, 10) * 0.045;

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <motion.div
        key={`flame-${combo}`}
        initial={{ scale: rising ? 0.6 : 1.25, rotate: rising ? -12 : 8 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 14 }}
        className="relative"
      >
        <motion.div
          animate={{ scale: [1, flameScale, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Flame className={cn('w-7 h-7', color)} fill="currentColor" fillOpacity={0.35} />
        </motion.div>
        {/* Flicker ring on elite combos */}
        {combo >= eliteThreshold && (
          <motion.span
            aria-hidden
            className="absolute -inset-1.5 border-2 border-elite-gold/50"
            animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.div>
      {/* Enter-only pop (keyed) — an exit pass can strand the old value
          when the combo jumps several times in one batched commit. */}
      <motion.span
        key={`text-${combo}`}
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className={cn('font-bold tabular-nums tracking-wider', color)}
        style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.5rem' }}
      >
        COMBO x{combo}
      </motion.span>
    </div>
  );
}
