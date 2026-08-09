import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from './cn';

export interface PillTab {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface PillTabsProps {
  tabs: PillTab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

/**
 * Tabs with a sliding pill indicator (framer-motion layoutId). The pill
 * glides between options — spatial consistency: the active choice is always
 * where the pill is. Sub-300ms, ease-out.
 */
export function PillTabs({ tabs, value, onChange, className }: PillTabsProps) {
  return (
    <div className={cn('inline-flex bg-card border-2 border-border p-1 gap-1', className)} role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative flex items-center gap-2 px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-150',
              active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {active && (
              <motion.span
                layoutId="pill-tab"
                className="absolute inset-0 bg-primary"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            {tab.icon && <span className="relative z-10">{tab.icon}</span>}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
