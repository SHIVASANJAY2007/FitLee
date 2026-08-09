import { useEffect, useRef } from 'react';
import { svg, animate, stagger } from 'animejs';
import { cn } from './cn';

interface TrophyDrawProps {
  className?: string;
  size?: number;
  color?: string;
  /** Fired when the line drawing finishes */
  onDrawn?: () => void;
  /** Restart the draw when this key changes */
  drawKey?: number | string;
}

const TROPHY_PATHS = [
  'M34 16 h32 v14 a16 16 0 0 1 -32 0 z', // cup
  'M34 20 a12 12 0 0 0 0 24', // left handle
  'M66 20 a12 12 0 0 1 0 24', // right handle
  'M50 44 v10', // stem
  'M38 56 h24', // base
  'M42 62 h16', // base feet
  'M50 26 l1.8 4.6 4.9 .5 -3.6 3.4 1.1 4.8 -4.2 -2.5 -4.2 2.5 1.1 -4.8 -3.6 -3.4 4.9 -.5 z', // star
];

/**
 * A trophy that draws itself stroke-by-stroke with anime.js v4's
 * `svg.createDrawable` + `draw` progress — the celebration payoff for
 * completing a workout or earning a reward. Decorative (aria-hidden).
 */
export function TrophyDraw({ className, size = 160, color = '#FBBF24', onDrawn, drawKey = 0 }: TrophyDrawProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onDrawnRef = useRef(onDrawn);
  onDrawnRef.current = onDrawn;

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;

    const targets = el.querySelectorAll('[data-draw]');
    if (targets.length === 0) return;

    let anim: ReturnType<typeof animate> | null = null;
    try {
      const drawable = svg.createDrawable(targets as unknown as SVGPathElement[]);
      anim = animate(drawable, {
        draw: ['0 0', '1 1'],
        duration: 800,
        ease: 'outExpo',
        delay: stagger(140),
        onComplete: () => onDrawnRef.current?.(),
      });
    } catch {
      // Fallback: if anime can't wrap the paths, just reveal them.
      targets.forEach((t) => t.setAttribute('opacity', '1'));
    }

    return () => {
      anim?.pause();
    };
  }, [drawKey]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 76"
      width={size}
      height={(size * 76) / 100}
      className={cn('block', className)}
      aria-hidden
    >
      <g fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        {TROPHY_PATHS.map((d, i) => (
          <path key={i} data-draw d={d} />
        ))}
      </g>
    </svg>
  );
}
