import Link from "next/link";
import { DiagramImage } from "@/components/site/diagram-image";
import { isDiagramReady } from "@/lib/diagrams";
import {
  RECIPE_GENRE_META,
  recipePath,
  type Recipe,
} from "@/lib/recipes";

type RecipeCardProps = {
  recipe: Recipe;
  /** 同一リスト内の通し番号（0始まり）。図解の eager/lazy に使用 */
  index?: number;
};

export function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  const genre = RECIPE_GENRE_META[recipe.genre];
  const showDiagram = isDiagramReady(recipe.heroDiagramKey);

  return (
    <article className="overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className={`h-1 w-full ${genre.barClass}`} aria-hidden="true" />

      <div className="p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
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

        <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-slate-50">
          <Link
            href={recipePath(recipe.slug)}
            className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="mb-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          {recipe.summary}
        </p>

        {showDiagram && recipe.heroDiagramKey ? (
          <DiagramImage diagramKey={recipe.heroDiagramKey} index={index} className="my-0 mb-3" />
        ) : null}

        <Link
          href={recipePath(recipe.slug)}
          className="inline-flex min-h-11 items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          レシピを見る・プロンプトをコピー →
        </Link>
      </div>
    </article>
  );
}
