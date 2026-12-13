"use client";

import { GlossaryApp } from "@/components/glossary/glossary-app";
import type { Recipe } from "@/lib/recipes";
import type { CategoryFilter, GlossaryTerm } from "@/types/glossary";

type TermsExplorerProps = {
  initialTerms: GlossaryTerm[];
  initialCategory?: CategoryFilter;
  recipes?: readonly Recipe[];
};

/** サーバー取得済みの用語一覧を受け取り、検索・絞り込みUIをクライアントで提供する */
export function TermsExplorer({
  initialTerms,
  initialCategory = "all",
  recipes = [],
}: TermsExplorerProps) {
  return (
    <GlossaryApp
      initialTerms={initialTerms}
      initialCategory={initialCategory}
      recipes={recipes}
    />
  );
}
