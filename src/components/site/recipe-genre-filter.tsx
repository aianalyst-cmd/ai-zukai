"use client";

import {
  RECIPE_GENRE_META,
  RECIPE_GENRE_ORDER,
  type RecipeGenreFilter,
} from "@/lib/recipes";

type RecipeGenreFilterProps = {
  value: RecipeGenreFilter;
  counts: Record<RecipeGenreFilter, number>;
  onChange: (value: RecipeGenreFilter) => void;
};

// 「応用・まとめ」のダークスレートと区別するため、選択中も淡いグレーにする
const ALL_PILL_CLASS =
  "border-slate-300 data-[active=true]:border-slate-500 data-[active=true]:bg-slate-200 data-[active=true]:text-slate-900 dark:border-slate-600 dark:data-[active=true]:border-slate-400 dark:data-[active=true]:bg-slate-600 dark:data-[active=true]:text-white";

/** 「すべて」＋各ジャンルのピル型フィルタ（件数付き） */
export function RecipeGenreFilterPills({ value, counts, onChange }: RecipeGenreFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="レシピジャンルで絞り込み"
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible"
    >
      <button
        type="button"
        role="tab"
        aria-selected={value === "all"}
        data-active={value === "all"}
        onClick={() => onChange("all")}
        className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border bg-white px-3.5 text-sm font-bold text-slate-700 transition-colors hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-slate-800 dark:text-slate-100 ${ALL_PILL_CLASS}`}
      >
        すべて
        <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[0.7rem] tabular-nums dark:bg-white/15">
          {counts.all}
        </span>
      </button>

      {RECIPE_GENRE_ORDER.map((genre) => {
        const meta = RECIPE_GENRE_META[genre];
        const active = value === genre;
        return (
          <button
            key={genre}
            type="button"
            role="tab"
            aria-selected={active}
            data-active={active}
            onClick={() => onChange(genre)}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border bg-white px-3.5 text-sm font-bold text-slate-700 transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-slate-800 dark:text-slate-100 ${meta.filterClass}`}
          >
            {!active ? (
              <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dotClass}`} aria-hidden="true" />
            ) : null}
            <span className="sm:hidden">{meta.shortLabel}</span>
            <span className="hidden sm:inline">{meta.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[0.7rem] tabular-nums ${
                active ? "bg-white/25" : "bg-black/10 dark:bg-white/15"
              }`}
            >
              {counts[genre]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
