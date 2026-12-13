"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RecipeCard } from "@/components/site/recipe-card";
import { RecipeGenreFilterPills } from "@/components/site/recipe-genre-filter";
import {
  countRecipesByGenre,
  filterRecipesByGenre,
  type Recipe,
  type RecipeGenreFilter,
} from "@/lib/recipes";

type RecipeHomeSectionProps = {
  recipes: readonly Recipe[];
};

/** トップ主役：実践AI活用レシピ一覧＋ジャンルフィルタ */
export function RecipeHomeSection({ recipes }: RecipeHomeSectionProps) {
  const [genre, setGenre] = useState<RecipeGenreFilter>("all");
  const counts = useMemo(() => countRecipesByGenre(recipes), [recipes]);
  const filtered = useMemo(
    () => filterRecipesByGenre(recipes, genre),
    [recipes, genre],
  );

  return (
    <section className="mb-8" aria-labelledby="home-recipes-heading">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="mb-1 text-xs font-bold tracking-wide text-amber-600 uppercase dark:text-amber-400">
            登録なしですぐ使える
          </p>
          <h2
            id="home-recipes-heading"
            className="text-lg font-bold text-slate-900 dark:text-slate-50"
          >
            実践AI活用レシピ
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            図解とワンクリックコピー用プロンプトで、今日から試せます。
          </p>
        </div>
        <Link
          href="/guides"
          className="text-sm font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
        >
          学習ガイド一覧 →
        </Link>
      </div>

      <div className="mb-4">
        <RecipeGenreFilterPills value={genre} counts={counts} onChange={setGenre} />
      </div>

      {filtered.length > 0 ? (
        <ul className="space-y-4">
          {filtered.map((recipe, index) => (
            <li key={recipe.slug}>
              <RecipeCard recipe={recipe} index={index} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-[10px] border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          このジャンルのレシピはまだありません。
        </p>
      )}
    </section>
  );
}
