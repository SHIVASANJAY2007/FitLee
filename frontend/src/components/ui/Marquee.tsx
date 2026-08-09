import { cn } from './cn';

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  /** Reverse the animation direction */
  reverse?: boolean;
  /** Pause on hover */
  pauseOnHover?: boolean;
  /** Number of times to repeat the content for a seamless loop */
  repeat?: number;
  /** Animation duration in seconds */
  duration?: number;
}

/**
 * Seamless scrolling marquee (constant linear motion — react-bits audit rule).
 * Adapted from magicui's marquee. Uses the `animate-marquee` keyframe from
 * the Tailwind config.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = false,
  repeat = 3,
  duration = 28,
}: MarqueeProps) {
  return (
    <div
      className={cn('group flex overflow-hidden', className)}
      style={{ '--duration': `${duration}s`, '--gap': '1rem' } as React.CSSProperties}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            // gap between items + trailing pr = one uniform gap, so the
            // -100% translate loops seamlessly
            'flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)]',
            'animate-marquee',
            reverse && '[animation-direction:reverse]',
            pauseOnHover && 'group-hover:[animation-play-state:paused]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
