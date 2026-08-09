import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from './cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  /** Pull strength in px — how far the button chases the cursor */
  strength?: number;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
  'aria-label'?: string;
}

/**
 * Button that magnetically follows the cursor (react-bits magnetic pattern).
 * Springs back to center on leave. Transform-only, ease-out — GPU friendly.
 * Wrapped in a span so the button's own press styles still work.
 */
export function MagneticButton({
  children,
  className,
  strength = 14,
  onClick,
  disabled,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 14, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 160, damping: 14, mass: 0.3 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || disabled) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-strength, Math.min(strength, relX * 0.35)));
    y.set(Math.max(-strength, Math.min(strength, relY * 0.35)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn('will-change-transform', className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
