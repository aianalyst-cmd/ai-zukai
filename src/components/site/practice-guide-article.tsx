import Link from "next/link";
import { DiagramImage } from "@/components/site/diagram-image";
import { GuideShell, RelatedTermsBox } from "@/components/site/guide-shell";
import { PromptCopyBox } from "@/components/site/prompt-copy-box";
import { isDiagramReady } from "@/lib/diagrams";
import type { PracticeGuideArticle } from "@/lib/guides";
import { linkifyTermTitles } from "@/lib/term-linkify";
import type { TermSummary } from "@/lib/terms-server";

type PracticeGuideArticleViewProps = {
  article: PracticeGuideArticle;
  terms: TermSummary[];
};

export function PracticeGuideArticleView({ article, terms }: PracticeGuideArticleViewProps) {
  const heroReady = isDiagramReady(article.heroDiagramKey);
  // ready な図解だけ通し番号を付け、1枚目 eager / 以降 lazy にする（ヒーローを0番扱い）
  const readyDiagramOrder = [
    ...(heroReady && article.heroDiagramKey ? [article.heroDiagramKey] : []),
    ...article.sections
      .map((section) => section.diagramKey)
      .filter((key): key is NonNullable<typeof key> => isDiagramReady(key)),
  ];

  return (
    <GuideShell title={article.title} description={article.description}>
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <nav
          aria-label="この記事の目次"
          className="rounded-[10px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/50"
        >
          <p className="mb-2 text-xs font-bold tracking-wide text-blue-500 uppercase">目次</p>
          <ol className="space-y-2">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-500 dark:text-slate-200 dark:hover:text-blue-400"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {heroReady && article.heroDiagramKey ? (
          <DiagramImage diagramKey={article.heroDiagramKey} index={0} />
        ) : null}

        <section>
          <p className="leading-8">{linkifyTermTitles(article.intro, terms)}</p>
        </section>

        <div className="space-y-4">
          {article.sections.map((section) => {
            const diagramIndex =
              section.diagramKey != null
                ? readyDiagramOrder.indexOf(section.diagramKey)
                : -1;
            const hasBody = section.body.trim().length > 0;
            const hasBullets = (section.bullets?.length ?? 0) > 0;
            const hasBodyAfter = (section.bodyAfter?.trim().length ?? 0) > 0;
            const promptBody = section.prompt?.body?.trim() ?? "";
            const hasPrompt = promptBody.length > 0;
            const contentFollows = hasBullets || hasBodyAfter || hasPrompt;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-[10px] border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-900/40"
              >
                <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
                  {linkifyTermTitles(section.heading, terms)}
                </h2>
                {section.diagramKey && diagramIndex >= 0 ? (
                  <DiagramImage diagramKey={section.diagramKey} index={diagramIndex} />
                ) : null}
                {hasBody ? (
                  <p className={`leading-8 text-slate-700 dark:text-slate-200 ${contentFollows ? "mb-3" : ""}`}>
                    {linkifyTermTitles(section.body, terms)}
                  </p>
                ) : null}
                {hasBullets ? (
                  <ul
                    className={`list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-200 ${hasBodyAfter || hasPrompt ? "mb-3" : ""}`}
                  >
                    {section.bullets!.map((item) => (
                      <li key={item}>{linkifyTermTitles(item, terms)}</li>
                    ))}
                  </ul>
                ) : null}
                {hasBodyAfter ? (
                  <p
                    className={`leading-8 text-slate-700 dark:text-slate-200 ${hasPrompt ? "mb-3" : ""}`}
                  >
                    {linkifyTermTitles(section.bodyAfter!, terms)}
                  </p>
                ) : null}
                {hasPrompt ? (
                  <PromptCopyBox
                    title={section.prompt!.title}
                    note={section.prompt!.note}
                    prompt={promptBody}
                  />
                ) : null}
              </section>
            );
          })}
        </div>

        {article.relatedTerms && article.relatedTerms.length > 0 ? (
          <RelatedTermsBox terms={[...article.relatedTerms]} />
        ) : null}

        <div className="pt-2">
          <Link
            href="/guides"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
          >
            ← 学習ガイド一覧の目次へ戻る
          </Link>
        </div>
      </div>
    </GuideShell>
  );
}
