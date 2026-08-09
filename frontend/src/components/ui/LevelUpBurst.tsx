import { AnimatePresence, motion } from 'framer-motion';
import { cn } from './cn';

interface LevelUpBurstProps {
  /** Increment to fire the burst */
  trigger: number;
  className?: string;
  color?: string;
}

const RINGS = 3;
const SHARDS = 10;

/**
 * Level-up burst — a ring shockwave plus particle shards, fired from the
 * center whenever `trigger` increments. Pure decoration for celebration
 * moments (workout complete, rank up). Transforms only; no layout impact.
 */
export function LevelUpBurst({ trigger, className, color = '#FBBF24' }: LevelUpBurstProps) {
  return (
    <AnimatePresence>
      {trigger > 0 && (
        <motion.div
          key={trigger}
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 flex items-center justify-center', className)}
        >
          {Array.from({ length: RINGS }).map((_, i) => (
            <motion.span
              key={`ring-${i}`}
              className="absolute rounded-full border-2"
              style={{ borderColor: color, width: 24, height: 24 }}
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 5.5 + i * 2.5, opacity: 0 }}
              transition={{ duration: 0.75, delay: i * 0.1, ease: 'easeOut' }}
            />
          ))}
          {Array.from({ length: SHARDS }).map((_, i) => {
            const angle = (i / SHARDS) * Math.PI * 2;
            return (
              <motion.span
                key={`s-${i}`}
                className="absolute w-1.5 h-1.5"
                style={{ backgroundColor: color }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * 70,
                  y: Math.sin(angle) * 70,
                  opacity: 0,
                  scale: 0.4,
                }}
                transition={{ duration: 0.6, delay: i * 0.02, ease: 'easeOut' }}
              />
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
