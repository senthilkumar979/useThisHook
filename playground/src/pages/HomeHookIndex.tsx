import { useState } from 'react';
import { HookTagBadge } from '../components/HookTagBadge';
import { inputClass } from '../components/styles';
import type { HookCategory } from '../hookDoc';
import { hookPageHref } from '../hookHref';
import { hooksCatalog } from '../hooksCatalog';

const groups: HookCategory[] = ['State', 'Browser', 'App'];

export const HomeHookIndex = () => {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const hooks = hooksCatalog.filter((hook) => {
    if (!normalized) return true;
    const tags = hook.tags?.join(' ') ?? '';
    return `${hook.name} ${hook.summary} ${hook.category} ${tags}`
      .toLowerCase()
      .includes(normalized);
  });

  return (
    <section>
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Browse hooks</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Pick any hook for a live preview, API reference, and an example you can paste into your app.
      </p>
      <label htmlFor="hook-search" className="sr-only">
        Search hooks by name or idea
      </label>
      <input
        id="hook-search"
        name="hook-search"
        type="search"
        className={`${inputClass} mt-5`}
        placeholder="Search by name or idea — overlay, storage, debounce…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {hooks.length === 0 ? (
        <p className="mt-6 text-sm text-muted" role="status">
          No hooks match “{query.trim()}”. Try another name or idea.
        </p>
      ) : (
        <div className="mt-8 space-y-10">
          {groups.map((group) => {
            const groupHooks = hooks.filter((hook) => hook.category === group);
            if (groupHooks.length === 0) return null;
            return (
              <div key={group}>
                <h3
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted"
                  aria-label={`${group}, ${groupHooks.length} hooks`}
                >
                  {group}
                  <span
                    aria-hidden="true"
                    className="ml-2 font-sans font-medium normal-case tracking-normal text-muted/80"
                  >
                    {groupHooks.length}
                  </span>
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {groupHooks.map((hook) => (
                    <li key={hook.id}>
                      <a
                        href={hookPageHref(hook.id)}
                        className="block h-full rounded-2xl border border-line bg-surface p-5 transition hover:border-violet-400/40 hover:bg-code"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                            {hook.category}
                          </p>
                          <HookTagBadge tags={hook.tags} />
                        </div>
                        <h4 className="mt-2 font-mono text-base text-fg">{hook.name}</h4>
                        <p className="mt-2 text-sm leading-6 text-muted">{hook.summary}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
