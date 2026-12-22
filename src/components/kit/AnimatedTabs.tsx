import { useId } from "react";
import { LayoutGroup, m } from "framer-motion";

export interface AnimatedTabItem<T extends string = string> {
  id: T;
  label: string;
}

export interface AnimatedTabsProps<T extends string = string> {
  tabs: AnimatedTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  className?: string;
}

const PILL_SPRING = { type: "spring" as const, stiffness: 420, damping: 34 };

export function AnimatedTabs<T extends string = string>({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  className = "",
}: AnimatedTabsProps<T>) {
  const groupId = useId();

  return (
    <LayoutGroup id={groupId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-1 backdrop-blur-md ${className}`}
      >
        {tabs.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(tab.id)}
              className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "text-[var(--accent-cta-fg)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="nk-soft-tab-pill"
                  transition={PILL_SPRING}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[var(--accent-cta)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
