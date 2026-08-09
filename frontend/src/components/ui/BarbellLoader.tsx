import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { cn } from './cn';

interface BarbellLoaderProps {
  className?: string;
  /** Text shown under the barbell */
  label?: string;
  /** Bar length in px */
  width?: number;
  compact?: boolean;
}

/**
 * Barbell loading indicator — the plates load onto the bar with a staggered
 * anime.js spring (react-bits audit: transform-only, 30–80ms stagger), the
 * bar gives a subtle "clank" wobble, and the whole rig breathes while it
 * works. Used for plan generation and video analysis.
 */
export function BarbellLoader({ className, label = 'Loading', width = 240, compact = false }: BarbellLoaderProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const plates = el.querySelectorAll('[data-plate]');
    const bar = el.querySelector('[data-bar]');
    const bell = el.querySelector('[data-bell]');

    const anim = animate(plates, {
      scale: [0, 1],
      translateY: [14, 0],
      duration: 420,
      ease: 'outBack',
      delay: stagger(55, { start: 120 }),
    });

    const wobble = animate(bar, {
      rotate: [0, 0.8, -0.8, 0],
      duration: 380,
      ease: 'inOutQuad',
      delay: 120 + plates.length * 55,
    });

    const breathe = animate(bell, {
      scale: [1, 1.04, 1],
      duration: 1500,
      ease: 'inOutSine',
      loop: true,
    });

    return () => {
      anim.pause();
      wobble.pause();
      breathe.pause();
    };
  }, []);

  const plateCount = compact ? 3 : 5;
  const plateWidth = compact ? 12 : 16;
  const plateHeight = compact ? 26 : 34;
  const barHeight = compact ? 8 : 10;

  return (
    <div ref={ref} className={cn('flex flex-col items-center gap-4', className)} role="status" aria-label={label}>
      <div
        data-bell
        className="relative flex items-center"
        style={{ width, height: plateHeight + 12 }}
      >
        {/* left plates (largest inside) */}
        <div className="flex flex-row-reverse items-center h-full">
          {Array.from({ length: plateCount }).map((_, i) => (
            <div
              key={`l-${i}`}
              data-plate
              className="bg-secondary border-2 border-secondary-glow"
              style={{
                width: plateWidth,
                height: plateHeight - i * 3,
                transformOrigin: 'center',
                borderRadius: 3,
                marginRight: -2,
              }}
            />
          ))}
        </div>
        {/* bar */}
        <div
          data-bar
          className="h-full flex-1 bg-foreground"
          style={{ height: barHeight, margin: '0 2px', transformOrigin: 'center' }}
        />
        {/* right plates */}
        <div className="flex items-center h-full">
          {Array.from({ length: plateCount }).map((_, i) => (
            <div
              key={`r-${i}`}
              data-plate
              className="bg-secondary border-2 border-secondary-glow"
              style={{
                width: plateWidth,
                height: plateHeight - i * 3,
                transformOrigin: 'center',
                borderRadius: 3,
                marginLeft: -2,
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground font-semibold uppercase tracking-widest text-sm">
        <span>{label}</span>
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-primary"
              style={{ animation: `barbell-dot 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
