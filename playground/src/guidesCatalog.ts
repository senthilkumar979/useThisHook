export interface GuideDoc {
  id: string;
  title: string;
  description: string;
  question: string;
  answer: string;
  code: string;
  relatedHookIds: string[];
}

export const guidesCatalog: GuideDoc[] = [
  {
    id: 'await-confirm-dialog',
    title: 'How to await a confirm dialog in React',
    description:
      'Use usethishook useConfirm to await a yes/no dialog from a click handler without a modal UI kit.',
    question: 'How do I await a confirm dialog in a React click handler?',
    answer:
      'Install usethishook and use useConfirm. Call await confirm({ title }) inside the click handler, then mount render() once in JSX. No modal library required.',
    code: `import { useConfirm } from 'usethishook';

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
};`,
    relatedHookIds: ['useConfirm', 'usePrompt', 'useOverlay'],
  },
  {
    id: 'promise-modal-without-ui-kit',
    title: 'Promise-based modal without a UI kit',
    description:
      'Open a custom React overlay and await the result with usethishook useOverlay — no Radix or headless modal package required.',
    question: 'How do I show a promise-based modal in React without a UI kit?',
    answer:
      'useOverlay from usethishook lets you open custom JSX and await the value it closes with. Mount render() once; style the panel yourself.',
    code: `import { useOverlay } from 'usethishook';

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
};`,
    relatedHookIds: ['useOverlay', 'useConfirm', 'useStepFlow'],
  },
  {
    id: 'ssr-safe-localstorage',
    title: 'SSR-safe localStorage in React',
    description:
      'Persist JSON state with usethishook useLocalStorage. Safe defaults until mount so Next.js and Vite SSR do not throw.',
    question: 'How do I use localStorage in React without breaking SSR?',
    answer:
      'useLocalStorage from usethishook returns the default on the server and during the first client render, then hydrates from localStorage. Pass a JSON-serializable value.',
    code: `import { useLocalStorage } from 'usethishook';

export const ThemePicker = () => {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  return (
    <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Theme: {theme}
    </button>
  );
};`,
    relatedHookIds: ['useLocalStorage', 'useSessionStorage', 'useCrossTabState'],
  },
];

export function getGuideById(id: string) {
  return guidesCatalog.find((guide) => guide.id === id);
}

export const GUIDE_IDS = new Set(guidesCatalog.map((guide) => guide.id));
