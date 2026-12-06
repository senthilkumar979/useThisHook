import { hooksCatalog } from '../hooksCatalog';
import { homeHref, hookPageHref, pageHref } from '../hookHref';
import { HookTagBadge } from './HookTagBadge';
import { NavGroupHeader } from './NavGroupHeader';

interface HookNavProps {
  activeId?: string;
}

const topLinkClass = (isActive: boolean) =>
  `rounded-lg px-2.5 py-1.5 text-sm font-medium ${
    isActive
      ? 'bg-violet-500/15 text-fg shadow-[inset_0_0_0_1px_rgba(139,92,246,0.35)]'
      : 'text-muted hover:bg-code hover:text-fg'
  }`;

export const HookNav = ({ activeId }: HookNavProps) => {
  const groups = ['State', 'Browser', 'App'] as const;
  const isHome = !activeId;

  return (
    <nav className="flex flex-col gap-5 pb-2">
      <div className="flex flex-col gap-0.5">
        <a
          href={homeHref()}
          aria-current={isHome ? 'page' : undefined}
          className={topLinkClass(isHome)}
        >
          Home
        </a>
        {(
          [
            { id: 'compare', label: 'Compare' },
            { id: 'guides', label: 'Guides' },
            { id: 'mcp', label: 'MCP' },
          ] as const
        ).map((item) => (
          <a
            key={item.id}
            href={pageHref(item.id)}
            aria-current={activeId === item.id ? 'page' : undefined}
            className={topLinkClass(activeId === item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
      {groups.map((group) => {
        const hooks = hooksCatalog.filter((hook) => hook.category === group);
        return (
          <div key={group}>
            <NavGroupHeader category={group} count={hooks.length} />
            <div className="flex flex-col gap-0.5">
              {hooks.map((hook) => {
                const isActive = hook.id === activeId;
                return (
                  <a
                    key={hook.id}
                    href={hookPageHref(hook.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 font-mono text-[0.8rem] ${
                      isActive
                        ? 'bg-violet-500/15 text-fg shadow-[inset_0_0_0_1px_rgba(139,92,246,0.35)]'
                        : 'text-muted hover:bg-code hover:text-fg'
                    }`}
                  >
                    <span>{hook.name}</span>
                    <HookTagBadge tags={hook.tags} />
                  </a>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
};
