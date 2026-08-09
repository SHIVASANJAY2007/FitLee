import { motion, useScroll, useSpring } from 'framer-motion';
import { cn } from './cn';

interface ScrollProgressProps {
  className?: string;
}

/**
 * Thin reading-progress bar fixed to the top of the viewport.
 * Adapted from magicui's scroll-progress, recolored to the brand orange
 * (solid block, no gradient — design-system rule).
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { damping: 40, stiffness: 120, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className={cn('fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary', className)}
      style={{ scaleX }}
    />
  );
}
