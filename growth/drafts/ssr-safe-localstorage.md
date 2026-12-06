# SSR-safe localStorage in React (Next.js and Vite)

**Status:** ready to publish on DEV / Hashnode  
**Canonical docs:** https://usethishook.mentorbridge.in/ssr-safe-localstorage  
**Package:** [`usethishook`](https://www.npmjs.com/package/usethishook)

## The problem

`localStorage` does not exist on the server. Reading it during render throws or mismatches hydration. Hand-rolled `useEffect` sync is easy to get wrong.

## The answer

`useLocalStorage` from **usethishook** returns the default until the client mounts, then reads JSON from storage:

```bash
npm i usethishook
```

```tsx
import { useLocalStorage } from 'usethishook';

export const ThemePicker = () => {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  return (
    <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Theme: {theme}
    </button>
  );
};
```

Works with Vite SSR and Next.js App / Pages routers as long as the value is JSON-serializable.

## Related

- Session-only: https://usethishook.mentorbridge.in/useSessionStorage
- Cross-tab sync: https://usethishook.mentorbridge.in/useCrossTabState
- Full catalog: https://usethishook.mentorbridge.in/llms.txt
