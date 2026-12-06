# How to await a confirm dialog in React (without a modal kit)

**Status:** ready to publish on DEV / Hashnode  
**Canonical docs:** https://usethishook.mentorbridge.in/await-confirm-dialog  
**Package:** [`usethishook`](https://www.npmjs.com/package/usethishook)

## The problem

You click Delete and want `if (await confirm(...)) { ... }` in the handler. `window.confirm` works but looks wrong. Most modal libraries force callbacks or global stores.

## The answer

Install **usethishook** and use `useConfirm`:

```bash
npm i usethishook
```

```tsx
import { useConfirm } from 'usethishook';

export const DeleteButton = () => {
  const { confirm, render } = useConfirm();

  return (
    <>
      <button
        type="button"
        onClick={async () => {
          if (await confirm({ title: 'Delete this row?', danger: true })) {
            // user said yes
          }
        }}
      >
        Delete
      </button>
      {render()}
    </>
  );
};
```

Mount `{render()}` once. Style stays yours — the hook only manages the promise.

## Why not usehooks-ts / react-use?

Those are excellent catalogs of generic hooks. They do not ship promise dialogs. useThisHook does, with zero runtime deps and a live playground: https://usethishook.mentorbridge.in/compare

## More

- Live demo: https://usethishook.mentorbridge.in/useConfirm
- Prompt / overlay / wizards: `usePrompt`, `useOverlay`, `useStepFlow`
- MCP for Cursor: https://usethishook.mentorbridge.in/mcp
