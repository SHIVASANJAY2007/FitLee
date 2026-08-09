import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { cn } from './cn';

interface StreakFlameProps {
  value: number;
  className?: string;
  size?: number;
}

function flameColor(value: number): string {
  if (value >= 30) return 'text-elite-gold';
  if (value >= 14) return 'text-primary';
  if (value >= 7) return 'text-secondary';
  return 'text-accent';
}

/**
 * Living flame for streak displays — constant flicker (transform only),
 * flame size scales with the streak. The flicker is subtle enough to keep
 * reading the number beside it easy (react-bits audit rule).
 */
export function StreakFlame({ value, className, size = 20 }: StreakFlameProps) {
  const color = flameColor(value);
  const scale = 1 + Math.min(value, 30) * 0.012;

  return (
    <motion.div
      className={cn('relative inline-flex', className)}
      animate={{ scale: [1, scale, 1] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '50% 85%' }}
    >
      <motion.span
        className="inline-block"
        animate={{ rotate: [-2, 2.5, -1.5, 2, -2] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '50% 85%' }}
      >
        <Flame
          className={cn('w-auto h-auto', color)}
          style={{ width: size, height: size }}
          fill="currentColor"
          fillOpacity={0.35}
        />
      </motion.span>
    </motion.div>
  );
}
