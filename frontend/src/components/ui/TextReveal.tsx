import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from './cn';

interface TextRevealProps {
  text: string;
  className?: string;
  /** Delay in seconds before the reveal starts */
  delay?: number;
  /** Stagger between words in seconds */
  stagger?: number;
  /** Element to render (default h2) */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  once?: boolean;
}

/**
 * Word-by-word heading reveal (blur + rise), triggered on scroll.
 * Concept from magicui's text-animate blurInUp variant, using a strong
 * ease-out curve and a tight 30–80ms stagger (react-bits audit rule).
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  as = 'h2',
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once, margin: '-40px' });

  const words = text.split(' ');
  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref as never}
      className={cn(className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block will-change-transform"
          variants={{
            hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
            },
          }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </MotionTag>
  );
}
