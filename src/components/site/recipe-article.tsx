import Link from "next/link";
import { DiagramImage } from "@/components/site/diagram-image";
import { PromptCopyBox } from "@/components/site/prompt-copy-box";
import { GuideShell } from "@/components/site/guide-shell";
import { isDiagramReady } from "@/lib/diagrams";
import { RECIPE_GENRE_META, type Recipe } from "@/lib/recipes";
import { DICTIONARY_NAME } from "@/lib/site-brand";

type RecipeArticleViewProps = {
  recipe: Recipe;
};

/** レシピ詳細：標準5要素構成 */
export function RecipeArticleView({ recipe }: RecipeArticleViewProps) {
  const genre = RECIPE_GENRE_META[recipe.genre];
  const showHero = isDiagramReady(recipe.heroDiagramKey);

  return (
    <GuideShell title={recipe.title} description={recipe.summary}>
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-bold ${genre.badgeClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${genre.dotClass}`} aria-hidden="true" />
            {genre.label}
          </span>
          <span className="text-[0.7rem] text-slate-500 dark:text-slate-400">
            約{recipe.readingMinutes}分
          </span>
        </div>

        {/* ① 導入 + メイン図解 */}
        <section>
          <p className="leading-8">{recipe.intro}</p>
          {showHero && recipe.heroDiagramKey ? (
            <DiagramImage diagramKey={recipe.heroDiagramKey} index={0} />
          ) : null}
        </section>

        {/* ② ワンクリックコピー付きプロンプト */}
        <section aria-labelledby="recipe-prompt-heading">
          <h2 id="recipe-prompt-heading" className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            コピペ用プロンプト
          </h2>
          <PromptCopyBox title={recipe.promptTitle} prompt={recipe.prompt} />
        </section>

        {/* ③ 実践ステップ / 出力例 */}
        <section aria-labelledby="recipe-steps-heading">
          <h2 id="recipe-steps-heading" className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            実践ステップ
          </h2>
          <ol className="list-decimal space-y-2 pl-5">
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {recipe.outputExample ? (
            <div className="mt-4 rounded-[10px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/40">
              <p className="mb-1 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                出力例イメージ
              </p>
              <p className="text-sm leading-7">{recipe.outputExample}</p>
            </div>
          ) : null}
        </section>

        {/* ④ 失敗しないコツ（3つ） */}
        <section aria-labelledby="recipe-tips-heading">
          <h2 id="recipe-tips-heading" className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            失敗しないコツ
          </h2>
          <ul className="space-y-2">
            {recipe.tips.map((tip, i) => (
              <li
                key={tip}
                className="flex gap-3 rounded-[10px] border border-amber-500/25 bg-amber-500/5 px-4 py-3 dark:border-amber-400/30 dark:bg-amber-500/10"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ⑤ 関連用語・活用記事 */}
        <section aria-labelledby="recipe-related-heading">
          <h2 id="recipe-related-heading" className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            関連リンク
          </h2>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {DICTIONARY_NAME}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {recipe.relatedTerms.map((term) => (
                  <li key={term.id}>
                    <Link
                      href={`/terms/${term.id}`}
                      className="block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {term.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {recipe.relatedLinks && recipe.relatedLinks.length > 0 ? (
              <div>
                <p className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  活用記事
                </p>
                <ul className="space-y-2">
                  {recipe.relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                      >
                        {link.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        <div className="pt-2">
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
          >
            ← トップのレシピ一覧へ戻る
          </Link>
        </div>
      </div>
    </GuideShell>
  );
}
