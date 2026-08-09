import { useRef, type ReactNode, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from './cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees */
  maxTilt?: number;
  /** Hover scale (1 = none) */
  scale?: number;
  innerClassName?: string;
}

/**
 * Card that tilts in 3D toward the pointer (react-bits tilt pattern).
 * Springs give it weight; transforms only — nothing reflows. The inner
 * content is given its own translateZ so it floats above the card plane.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 7,
  scale = 1.015,
  innerClassName,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const springCfg = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), springCfg);
  const cardScale = useSpring(useTransform(px, [0, 1], [scale, scale]), {
    stiffness: 180,
    damping: 18,
  });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div ref={ref} className={cn('[perspective:900px]', className)}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, scale: cardScale, transformStyle: 'preserve-3d' }}
        className="h-full will-change-transform"
      >
        <div style={{ transform: 'translateZ(28px)' }} className={cn('h-full', innerClassName)}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
