import { useEffect, useRef, type ReactNode } from 'react';

interface SidebarScrollProps {
  activeId?: string;
  children: ReactNode;
}

/** Native overflow scroll — more reliable than Radix ScrollArea in a sticky flex column. */
export const SidebarScroll = ({ activeId, children }: SidebarScrollProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const active = root.querySelector<HTMLElement>('[aria-current="page"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  return (
    <div ref={ref} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
      {children}
    </div>
  );
};
