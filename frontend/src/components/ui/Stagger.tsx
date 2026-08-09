import { motion, type Variants } from 'framer-motion';
import { cn } from './cn';

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before the whole group starts (seconds) */
  delay?: number;
  /** Stagger between children (seconds) */
  stagger?: number;
  once?: boolean;
}

/**
 * Parent container for staggered reveals — pair with <StaggerItem />.
 * Uses 30–80ms stagger per the react-bits animation audit.
 */
export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.06,
  once = true,
}: StaggerProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical offset while hidden (px) */
  y?: number;
}

export function StaggerItem({ children, className, y = 14 }: StaggerItemProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <motion.div className={cn(className)} variants={variants}>
      {children}
    </motion.div>
  );
}
