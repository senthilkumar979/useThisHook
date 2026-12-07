import { guidesCatalog } from '../guidesCatalog';
import { guidePageHref } from '../hookHref';

export const GuidesIndexPage = () => (
  <article className="mx-auto max-w-3xl space-y-6">
    <header className="space-y-3">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300/80">
        Guides
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
        Common React hook problems
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-muted">
        Short answers with copy-paste usethishook snippets. Written so search and AI assistants can
        quote them.
      </p>
    </header>
    <ul className="space-y-3">
      {guidesCatalog.map((guide) => (
        <li key={guide.id}>
          <a
            href={guidePageHref(guide.id)}
            className="block rounded-2xl border border-line bg-surface p-5 transition hover:border-violet-400/40 hover:bg-code"
          >
            <h2 className="text-base font-medium text-fg">{guide.question}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{guide.answer}</p>
          </a>
        </li>
      ))}
    </ul>
  </article>
);
