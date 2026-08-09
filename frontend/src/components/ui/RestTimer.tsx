import { useEffect, useRef, useState } from 'react';
import { createTimer } from 'animejs';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { cn } from './cn';

interface RestTimerProps {
  /** Rest duration in seconds */
  seconds: number;
  /** Fired when the countdown reaches zero */
  onComplete?: () => void;
  /** Start counting immediately on mount */
  autoStart?: boolean;
  size?: number;
  color?: string;
  trackColor?: string;
  className?: string;
}

function formatTime(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Circular rest timer between sets — the countdown ring and digits run on an
 * anime.js v4 `createTimer` (pausable, seekable). Ring + number are the only
 * moving parts; the rest stays still so you can glance at it mid-set.
 */
export function RestTimer({
  seconds,
  onComplete,
  autoStart = false,
  size = 96,
  color = '#22C55E',
  trackColor = '#374151',
  className,
}: RestTimerProps) {
  const [remaining, setRemaining] = useState(seconds * 1000);
  const [running, setRunning] = useState(autoStart);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof createTimer> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    setRemaining(seconds * 1000);
    setDone(false);
    setRunning(autoStart);
  }, [seconds, autoStart]);

  useEffect(() => {
    timerRef.current?.cancel();
    timerRef.current = null;

    if (!running) return;

    const timer = createTimer({
      duration: seconds * 1000,
      onUpdate: (self: { currentTime: number }) => setRemaining(seconds * 1000 - self.currentTime),
      onComplete: () => {
        setRunning(false);
        setDone(true);
        onCompleteRef.current?.();
      },
    });
    timerRef.current = timer;
    return () => timer.cancel();
  }, [running, seconds]);

  const progress = remaining / (seconds * 1000);
  const dashOffset = circumference * (1 - progress);

  const toggle = () => {
    if (done) {
      setDone(false);
      setRemaining(seconds * 1000);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  };

  const reset = () => {
    timerRef.current?.cancel();
    setRunning(false);
    setDone(false);
    setRemaining(seconds * 1000);
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={8} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={done ? '#FBBF24' : color}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 120ms linear, stroke 200ms' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={cn('font-bold tabular-nums', done ? 'text-elite-gold' : 'text-foreground')}
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: size / 4.2 }}
          >
            {formatTime(remaining)}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {done ? 'Go!' : 'rest'}
          </span>
        </div>
      </div>
      <div className="flex gap-1.5">
        <button
          onClick={toggle}
          aria-label={running ? 'Pause rest timer' : done ? 'Restart' : 'Start rest timer'}
          className="w-7 h-7 bg-card border border-border hover:border-primary flex items-center justify-center transition-colors"
        >
          {done ? <RotateCcw className="w-3.5 h-3.5 text-elite-gold" /> : running ? (
            <Pause className="w-3.5 h-3.5 text-foreground" />
          ) : (
            <Play className="w-3.5 h-3.5 text-accent" />
          )}
        </button>
        <button
          onClick={reset}
          aria-label="Reset rest timer"
          className="w-7 h-7 bg-card border border-border hover:border-primary flex items-center justify-center transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
