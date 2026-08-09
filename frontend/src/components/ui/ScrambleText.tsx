import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useInView } from 'framer-motion';
import { cn } from './cn';

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Scramble when hovered instead of when scrolled into view */
  triggerOnHover?: boolean;
  /** Total scramble duration in ms */
  duration?: number;
  /** Characters to cycle through while decoding */
  charset?: string;
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3';
}

const DEFAULT_CHARS = '!<>-_\\/[]{}—=+*^?#@%';

/**
 * Text that decodes itself from random glyphs (anime.js scramble concept).
 * Fires once when scrolled into view, or on hover when triggerOnHover.
 * Reveals are direction-based: chars settle left → right like a slot machine.
 */
export function ScrambleText({
  text,
  className,
  triggerOnHover = false,
  duration = 700,
  charset = DEFAULT_CHARS,
  as = 'span',
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(text);
  const started = useRef(false);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (triggerOnHover) return;
    if (!inView || started.current) return;
    scramble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const scramble = () => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // ease-out so the last characters snap into place
      const eased = 1 - Math.pow(1 - progress, 3);
      const revealCount = Math.floor(eased * text.length);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (i < revealCount || text[i] === ' ') {
          out += text[i];
        } else {
          out += charset[Math.floor(Math.random() * charset.length)];
        }
      }
      setDisplay(out);
      if (progress < 1) {
        raf.current = requestAnimationFrame(frame);
      } else {
        setDisplay(text);
      }
    };
    raf.current = requestAnimationFrame(frame);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const handleEnter = (e: MouseEvent<HTMLElement>) => {
    if (!triggerOnHover) return;
    e.currentTarget.focus();
    scramble();
  };

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      onMouseEnter={handleEnter}
      className={cn('inline-block tabular-nums', className)}
      aria-label={text}
    >
      <span aria-hidden>{display}</span>
    </Tag>
  );
}
