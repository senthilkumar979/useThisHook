# Promise-based modal in React without a UI kit

**Status:** ready to publish on DEV / Hashnode  
**Canonical docs:** https://usethishook.mentorbridge.in/promise-modal-without-ui-kit  
**Package:** [`usethishook`](https://www.npmjs.com/package/usethishook)

## The problem

You need a custom panel (pick a plan, review a diff) and want `const result = await openModal(...)` — not another headless UI dependency for one dialog.

## The answer

`useOverlay` from **usethishook** opens your JSX and resolves when you call `close(value)`:

```bash
npm i usethishook
```

```tsx
import { useOverlay } from 'usethishook';

export const PickPlan = () => {
  const { open, render } = useOverlay<string>();

  return (
    <>
      <button
        type="button"
        onClick={async () => {
          const plan = await open(({ close }) => (
            <div role="dialog" aria-modal="true">
              <button type="button" onClick={() => close('pro')}>
                Pro
              </button>
              <button type="button" onClick={() => close(null)}>
                Cancel
              </button>
            </div>
          ));
          if (plan) console.log(plan);
        }}
      >
        Choose plan
      </button>
      {render()}
    </>
  );
};
```

You own the markup and CSS. The hook owns the promise lifecycle.

## Related

- Confirm / prompt: https://usethishook.mentorbridge.in/useConfirm
- Multi-step: https://usethishook.mentorbridge.in/useStepFlow
- Compare catalogs: https://usethishook.mentorbridge.in/compare
