import { CodeBlock } from '../components/CodeBlock';
import type { GuideDoc } from '../guidesCatalog';
import { hookPageHref, pageHref } from '../hookHref';

const linkClass =
  'font-medium text-violet-700 underline decoration-violet-400/50 underline-offset-2 hover:decoration-violet-500 dark:text-violet-300';

interface GuidePageProps {
  guide: GuideDoc;
}

export const GuidePage = ({ guide }: GuidePageProps) => (
  <article className="mx-auto max-w-3xl space-y-6">
    <header className="space-y-3">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300/80">
        Guide
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
        {guide.question}
      </h1>
      <p className="text-lg leading-8 text-muted">{guide.answer}</p>
    </header>
    <CodeBlock label="Terminal" code="npm i usethishook" copyLabel="Copy install command" />
    <CodeBlock label="React" code={guide.code} copyLabel="Copy React example" />
    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
        Related hooks
      </h2>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {guide.relatedHookIds.map((id) => (
          <li key={id}>
            <a className={linkClass} href={hookPageHref(id)}>
              {id}
            </a>
          </li>
        ))}
        <li>
          <a className={linkClass} href={pageHref('guides')}>
            All guides
          </a>
        </li>
        <li>
          <a className={linkClass} href={pageHref('compare')}>
            vs usehooks-ts
          </a>
        </li>
      </ul>
    </section>
  </article>
);
