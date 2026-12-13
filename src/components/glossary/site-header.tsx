"use client";

import { useState } from "react";
import Link from "next/link";
import type { AuthProfile } from "@/hooks/use-auth";
import { formatLastUpdatedJa } from "@/lib/site-date";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site-brand";

type SiteHeaderProps = {
  theme: "dark" | "light";
  user: AuthProfile | null;
  isAdmin: boolean;
  onToggleTheme: () => void;
  onSignInWithGoogle: () => void;
  onSignOut: () => void;
  onOpenAdmin?: () => void;
};

export function SiteHeader({
  theme,
  user,
  isAdmin,
  onToggleTheme,
  onSignInWithGoogle,
  onSignOut,
  onOpenAdmin,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = theme === "light";

  return (
    <header className="mb-4 bg-slate-900 text-white shadow-md">
      <div className="mx-auto max-w-4xl px-4 py-3.5 md:py-5">
        {/* ================= スマホ版 ================= */}
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="min-w-0 flex-1 text-left"
              onClick={() => setMenuOpen(false)}
            >
              <span className="block truncate text-base font-bold tracking-tight text-white">
                {SITE_NAME}
              </span>
              <span className="block truncate text-[0.7rem] text-slate-300">{SITE_TAGLINE}</span>
            </Link>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? "ダークモードに切り替え" : "ライトモードに切り替え"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-base hover:bg-white/20"
              >
                {isLight ? "☀️" : "🌙"}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="メニューを開閉"
                className="flex h-9 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20"
              >
                <span>{menuOpen ? "✕" : "☰"}</span>
                <span>{menuOpen ? "閉じる" : "メニュー"}</span>
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="mt-3 space-y-2.5 border-t border-white/15 pt-3 text-left text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[0.7rem] text-slate-300">
                <span className="rounded-full border border-amber-300/35 bg-amber-500/15 px-2.5 py-0.5 font-medium text-amber-100">
                  図解 × コピペで即実践
                </span>
                <span>更新：{formatLastUpdatedJa()}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/#home-recipes-heading"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-amber-300/40 bg-amber-500/20 py-2.5 font-bold text-amber-50 hover:bg-amber-500/30"
                >
                  活用レシピ
                </Link>
                <Link
                  href="/#dictionary"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-white/20 bg-white/10 py-2.5 font-bold text-white hover:bg-white/20"
                >
                  用語辞典
                </Link>
                <Link
                  href="/guides"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-white/20 bg-white/10 py-2.5 font-medium text-slate-100 hover:bg-white/20"
                >
                  学習ガイド
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-white/20 bg-white/10 py-2.5 font-medium text-slate-100 hover:bg-white/20"
                >
                  運営者情報
                </Link>
              </div>

              {/* ログイン・管理者はメニュー内のみ（FVから外す） */}
              <details className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                <summary className="cursor-pointer text-[0.7rem] font-medium text-slate-400 hover:text-slate-200">
                  学習進捗の保存・その他
                </summary>
                <div className="mt-2 space-y-2 border-t border-white/10 pt-2">
                  {isAdmin && onOpenAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenAdmin();
                      }}
                      className="w-full rounded-lg border border-emerald-300/40 bg-emerald-500/20 py-2 text-center font-bold text-emerald-100 hover:bg-emerald-500/30"
                    >
                      管理者モード
                    </button>
                  )}
                  {user ? (
                    <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3 py-2">
                      <span className="truncate text-xs text-slate-200">
                        {user.displayName ?? user.email}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onSignOut();
                        }}
                        className="ml-2 shrink-0 rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-bold hover:bg-white/25"
                      >
                        ログアウト
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignInWithGoogle();
                      }}
                      className="w-full rounded-lg border border-white/20 bg-white/10 py-2 text-center font-medium text-slate-100 hover:bg-white/20"
                    >
                      Googleでログイン（任意）
                    </button>
                  )}
                </div>
              </details>
            </div>
          )}
        </div>

        {/* ================= PC版 ================= */}
        <div className="hidden md:block">
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2.5 text-xs">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="rounded-full border border-amber-300/35 bg-amber-500/15 px-2.5 py-0.5 text-[0.7rem] font-medium text-amber-100">
                図解 × コピペで即実践
              </span>
              <span className="text-white/75">最終更新日：{formatLastUpdatedJa()}</span>
              <span className="text-white/25" aria-hidden="true">
                |
              </span>
              <Link href="/about" className="font-medium underline-offset-2 hover:text-white hover:underline">
                運営者情報
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/#home-recipes-heading"
                className="rounded-full border border-amber-300/40 bg-amber-500/20 px-3 py-1 font-bold text-amber-50 transition-colors hover:bg-amber-500/30"
              >
                活用レシピ
              </Link>
              <Link
                href="/#dictionary"
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-bold text-white transition-colors hover:border-blue-300/50 hover:bg-blue-500/20"
              >
                用語辞典
              </Link>
              <Link
                href="/guides"
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-medium text-white transition-colors hover:bg-white/20"
              >
                学習ガイド
              </Link>

              <details className="relative">
                <summary className="cursor-pointer list-none rounded-full border border-white/20 bg-white/5 px-3 py-1 font-medium text-slate-300 hover:bg-white/10 hover:text-white [&::-webkit-details-marker]:hidden">
                  その他
                </summary>
                <div className="absolute right-0 z-20 mt-1 w-52 space-y-1 rounded-lg border border-slate-700 bg-slate-900 p-2 shadow-lg">
                  {isAdmin && onOpenAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="w-full rounded-md px-2 py-1.5 text-left text-xs font-bold text-emerald-200 hover:bg-white/10"
                    >
                      管理者モード
                    </button>
                  )}
                  {user ? (
                    <>
                      <p className="truncate px-2 py-1 text-[0.7rem] text-slate-400">
                        {user.displayName ?? user.email}
                      </p>
                      <button
                        type="button"
                        onClick={onSignOut}
                        className="w-full rounded-md px-2 py-1.5 text-left text-xs font-bold text-slate-200 hover:bg-white/10"
                      >
                        ログアウト
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={onSignInWithGoogle}
                      className="w-full rounded-md px-2 py-1.5 text-left text-xs font-medium text-slate-200 hover:bg-white/10"
                    >
                      Googleでログイン（任意）
                    </button>
                  )}
                </div>
              </details>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? "ダークモードに切り替え" : "ライトモードに切り替え"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-base hover:bg-white/20"
              >
                {isLight ? "☀️" : "🌙"}
              </button>
            </div>
          </div>

          <div className="text-center">
            <h1 className="mb-1 text-[1.65rem] font-bold tracking-tight">
              <Link href="/" className="hover:opacity-95">
                {SITE_NAME}
              </Link>
            </h1>
            <p className="text-sm text-white/90">{SITE_TAGLINE}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
