import { cn } from './cn';

interface SkeletonProps {
  className?: string;
  /** Rows of a specific height (for list skeletons) */
  rows?: number;
  rowClassName?: string;
}

/**
 * Shimmer loading placeholder — a solid block with a slow moving sheen
 * (transform-only). Pairs with the BarbellLoader for "working" states.
 */
export function Skeleton({ className, rows, rowClassName }: SkeletonProps) {
  const base = cn('relative overflow-hidden bg-muted/60', className);

  if (rows && rows > 1) {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className={cn(base, 'h-16', rowClassName)}>
            <Sheen />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn(base, 'h-20')}>
      <Sheen />
    </div>
  );
}

function Sheen() {
  return (
    <div
      aria-hidden
      className="absolute inset-y-0 w-1/3 bg-foreground/10"
      style={{
        animation: 'skeleton-sheen 1.4s ease-in-out infinite',
        transform: 'skewX(-16deg)',
      }}
    />
  );
}
