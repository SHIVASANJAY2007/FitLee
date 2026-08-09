import { useEffect, useRef, useState } from 'react';
import { cn } from './cn';

interface TypewriterProps {
  /** Phrases to cycle through */
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  /** Pause (ms) after a phrase is fully typed */
  pauseTime?: number;
  /** Start typing only after this delay (ms) */
  startDelay?: number;
  loop?: boolean;
  showCaret?: boolean;
}

/**
 * Character-by-character typewriter with a blinking caret (anime.js
 * typewriter concept). A tick counter drives the loop so every step
 * re-renders — no phase no-op stalls.
 */
export function Typewriter({
  phrases,
  className,
  typingSpeed = 55,
  deletingSpeed = 26,
  pauseTime = 1900,
  startDelay = 0,
  loop = true,
  showCaret = true,
}: TypewriterProps) {
  const [text, setText] = useState('');
  const [started, setStarted] = useState(false);
  const [tick, setTick] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');
  const phraseIndex = useRef(0);
  const charIndex = useRef(0);

  // Kick off the first character after startDelay
  useEffect(() => {
    const t = setTimeout(() => {
      setStarted(true);
      setTick((k) => k + 1);
    }, startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  // One typing step per tick
  useEffect(() => {
    if (!started || tick === 0) return;
    const current = phrases[phraseIndex.current] ?? '';

    let delay: number;
    if (phase === 'typing') {
      if (charIndex.current < current.length) {
        setText(current.slice(0, charIndex.current + 1));
        charIndex.current += 1;
        delay = typingSpeed;
      } else {
        setPhase('pausing');
        delay = pauseTime;
      }
    } else if (phase === 'pausing') {
      setPhase('deleting');
      delay = pauseTime;
    } else {
      if (charIndex.current > 0) {
        charIndex.current -= 1;
        setText(current.slice(0, charIndex.current));
        delay = deletingSpeed;
      } else {
        if (loop) {
          phraseIndex.current = (phraseIndex.current + 1) % phrases.length;
        }
        setPhase('typing');
        delay = 350;
      }
    }

    const t = setTimeout(() => setTick((k) => k + 1), delay);
    return () => clearTimeout(t);
  }, [tick, started, phase, phrases, typingSpeed, deletingSpeed, pauseTime, loop]);

  return (
    <span className={cn('inline-flex items-baseline', className)}>
      <span>{text}</span>
      {showCaret && (
        <span
          aria-hidden
          className="ml-0.5 inline-block w-[0.55em] bg-primary"
          style={{ height: '0.9em', animation: 'caret-blink 1s step-end infinite' }}
        />
      )}
    </span>
  );
}
