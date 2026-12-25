import type { Metadata } from "next";
import Link from "next/link";
import { GuideTocAccordion, type GuideTocItem } from "@/components/GuideTocAccordion";
import { AffiliateCard } from "@/components/site/affiliate-card";
import { GuideShell } from "@/components/site/guide-shell";
import { DMM_AI_CAMP_HTML } from "@/lib/affiliates";
import { GUIDES, guideAnchorId, guidePath } from "@/lib/guides";
import { DICTIONARY_NAME, SITE_NAME } from "@/lib/site-brand";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `学習ガイド | ${SITE_NAME}`,
  description:
    "AI活用を始めたい人向けの学習ガイド一覧。学習の順番、プロンプトの基礎、セキュリティ、実践テクニック、導入リスクを図解メディアの視点で解説します。",
};

export default function GuidesIndexPage() {
  const tocItems: GuideTocItem[] = GUIDES.map((guide) => ({
    id: guideAnchorId(guide.slug),
    title: guide.title,
  }));

  return (
    <GuideShell
      title="学習ガイド"
      description="図解レシピとあわせて、「学び方」と「使い方」を深掘りできます"
      showGuidesIndexLink={false}
    >
      <div className="space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <p>
          学習ガイドは、仕事・学習・日常など幅広い場面でAIを使い始めたい人向けに、「どの順番で学ぶか」「どう指示するか」「どこに気をつけるか」を整理した解説です。トップの実践AI活用レシピとあわせて読み、気になる言葉は
          {DICTIONARY_NAME}
          の関連用語リンクから確認してください。
        </p>

        <GuideTocAccordion items={tocItems} />

        <ul className="space-y-4">
          {GUIDES.map((guide) => (
            <li key={guide.slug} id={guideAnchorId(guide.slug)} className="scroll-mt-20">
              <Link
                href={guidePath(guide.slug)}
                className="block rounded-[10px] border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-blue-400">{guide.title}</h2>
                  <span className="rounded bg-slate-200 px-2 py-0.5 text-[0.7rem] font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                    約{guide.readingMinutes}分
                  </span>
                </div>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{guide.description}</p>
                <span className="mt-3 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
                  記事を読む →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <aside className="rounded-[10px] border border-dashed border-slate-300 bg-slate-50/60 p-4 dark:border-slate-600 dark:bg-slate-900/40">
          <p className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            需要検証中のデジタルキット
          </p>
          <p className="mb-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            商品は未完成です。興味がある方は各ページから無料サンプル希望をお送りください。
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/validation/excel-kit"
                className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
              >
                Excel関数・検証キット（需要検証） →
              </Link>
            </li>
            <li>
              <Link
                href="/validation/sidejob-kit"
                className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
              >
                副業案件の採算診断キット（需要検証） →
              </Link>
            </li>
          </ul>
        </aside>

        {/* アフィリエイト広告（1箇所のみ）。未設定時は何も表示されない */}
        <AffiliateCard rawHtml={DMM_AI_CAMP_HTML} />
      </div>
    </GuideShell>
  );
}
