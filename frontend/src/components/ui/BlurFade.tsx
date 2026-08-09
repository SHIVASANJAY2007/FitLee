import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { cn } from './cn';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before the reveal starts */
  delay?: number;
  duration?: number;
  /** Vertical offset in px (positive = from below) */
  offset?: number;
  /** Blur amount while hidden (keep small — blur is expensive) */
  blur?: string;
  inViewMargin?: string;
}

/**
 * Scroll-triggered reveal with a subtle blur-to-sharp fade.
 * Adapted from magicui's blur-fade; eased with a strong ease-out curve.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.4,
  offset = 16,
  blur = '4px',
  inViewMargin = '-40px',
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: inViewMargin });

  const variants: Variants = {
    hidden: { opacity: 0, y: offset, filter: `blur(${blur})` },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration, delay: 0.04 + delay, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
