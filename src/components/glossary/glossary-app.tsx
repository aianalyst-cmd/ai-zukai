"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { CategoryUrlSync } from "@/components/glossary/category-url-sync";
import { FavoritesSection } from "@/components/glossary/favorites-section";
import { GlossaryFilters } from "@/components/glossary/glossary-filters";
import { HomeInsightBar } from "@/components/glossary/home-insight-bar";
import { RequestForm } from "@/components/glossary/request-form";
import { SiteHeader } from "@/components/glossary/site-header";
import { TermList } from "@/components/glossary/term-list";
import { RecipeHomeSection } from "@/components/site/recipe-home-section";
import { useGlossary } from "@/hooks/use-glossary";
import type { Recipe } from "@/lib/recipes";
import { DICTIONARY_NAME } from "@/lib/site-brand";
import type { CategoryFilter, GlossaryTerm } from "@/types/glossary";

const AdminPanel = dynamic(
  () => import("@/components/glossary/admin-panel").then((mod) => mod.AdminPanel),
  { ssr: false },
);

type GlossaryAppProps = {
  initialTerms: GlossaryTerm[];
  initialCategory?: CategoryFilter;
  recipes?: readonly Recipe[];
};

export function GlossaryApp({
  initialTerms,
  initialCategory = "all",
  recipes = [],
}: GlossaryAppProps) {
  const glossary = useGlossary(initialTerms, initialCategory);

  return (
    <div className="min-h-full flex-1 bg-slate-50 pb-8 text-slate-800 transition-colors dark:bg-slate-900 dark:text-slate-50">
      <Suspense fallback={null}>
        <CategoryUrlSync onSync={glossary.syncCategoryFromUrl} />
      </Suspense>

      <SiteHeader
        theme={glossary.theme}
        user={glossary.user}
        isAdmin={glossary.isAdmin}
        onToggleTheme={glossary.toggleTheme}
        onSignInWithGoogle={() => {
          void glossary.signInWithGoogle();
        }}
        onSignOut={() => {
          void glossary.signOut();
        }}
        onOpenAdmin={glossary.openAdminPanel}
      />

      <main className="mx-auto max-w-3xl px-4">
        {glossary.loadError && (
          <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
            用語データの取得に失敗しました: {glossary.loadError}
          </p>
        )}

        {/* 主役：実践AI活用レシピ */}
        {recipes.length > 0 ? <RecipeHomeSection recipes={recipes} /> : null}

        {/* サブ資産：AI基礎用語辞典 */}
        <section id="dictionary" className="scroll-mt-20 border-t border-slate-200 pt-8 dark:border-slate-700">
          <div className="mb-4">
            <p className="mb-1 text-xs font-bold tracking-wide text-blue-600 uppercase dark:text-blue-400">
              サブコンテンツ
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">{DICTIONARY_NAME}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              レシピやガイドで出てきた言葉を、短時間で確認できます。
            </p>
          </div>

          <HomeInsightBar
            percent={glossary.percent}
            total={glossary.total}
            readCount={glossary.readCount}
            message={glossary.message}
            dailyTerm={glossary.dailyTerm}
            onShareProgress={glossary.shareProgress}
            onShareTerm={glossary.shareTerm}
          />

          <GlossaryFilters
            terms={glossary.terms}
            query={glossary.query}
            category={glossary.category}
            resultCount={glossary.filtered.length}
            onQueryChange={glossary.setQuery}
            onCategoryChange={glossary.setCategory}
          />

          <FavoritesSection
            items={glossary.favorites}
            favoriteIds={glossary.favoriteIds}
            readIds={glossary.readIds}
            isAdmin={glossary.isAdmin}
            isLoggedIn={glossary.user != null}
            onToggleFavorite={glossary.toggleFavorite}
            onToggleRead={glossary.toggleRead}
            onMarkRead={glossary.markRead}
            onEdit={glossary.startEdit}
            onDelete={glossary.deleteTerm}
          />

          <TermList
            items={glossary.filtered}
            favoriteIds={glossary.favoriteIds}
            readIds={glossary.readIds}
            isAdmin={glossary.isAdmin}
            isLoggedIn={glossary.user != null}
            onToggleFavorite={glossary.toggleFavorite}
            onToggleRead={glossary.toggleRead}
            onMarkRead={glossary.markRead}
            onEdit={glossary.startEdit}
            onDelete={glossary.deleteTerm}
            empty={<p className="px-4 py-12 text-center text-slate-400">該当する用語が見つかりませんでした。</p>}
          />
        </section>

        <div className="mt-8">
          <RequestForm
            value={glossary.requestInput}
            onChange={glossary.setRequestInput}
            onSubmit={glossary.submitRequest}
          />
        </div>

        {glossary.isAdmin && (
          <AdminPanel
            panelRef={glossary.adminRef}
            draft={glossary.draft}
            editing={glossary.editingId != null}
            saving={glossary.saving}
            requests={glossary.requests}
            onChange={glossary.setDraft}
            onSubmit={() => {
              void glossary.saveTerm();
            }}
            onCancel={glossary.resetDraft}
            onDeleteRequest={glossary.deleteRequest}
            onExport={glossary.exportData}
            onImport={glossary.importData}
          />
        )}
      </main>
    </div>
  );
}
