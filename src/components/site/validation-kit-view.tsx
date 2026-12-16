import Link from "next/link";
import { StaticPageShell } from "@/components/site/static-page-shell";
import { ValidationCtaButton } from "@/components/site/validation-cta-button";
import {
  getValidationFormUrl,
  type ValidationProduct,
} from "@/lib/validation";

type ValidationKitViewProps = {
  product: ValidationProduct;
};

function formatPriceYen(priceYen: number): string {
  return `¥${priceYen.toLocaleString("ja-JP")}`;
}

/** 需要検証ページ共通レイアウト（2商品で構成・情報量を揃える） */
export function ValidationKitView({ product }: ValidationKitViewProps) {
  const formUrl = getValidationFormUrl(product.id);

  return (
    <StaticPageShell title={product.name} description={product.shortDescription}>
      <div className="space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <p className="rounded-[10px] border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-100">
          本ページは需要検証用です。商品は未完成であり、現時点では購入・決済はできません。ご関心の方は無料サンプル希望のみ受け付けています。
        </p>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">概要</h2>
          <p className="mb-2 font-medium text-slate-800 dark:text-slate-100">{product.headline}</p>
          <p>{product.summary}</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">想定内容</h2>
          <ul className="list-disc space-y-2 pl-5">
            {product.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">想定価格</h2>
          <p>
            <span className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {formatPriceYen(product.priceYen)}
            </span>
            <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">（税込想定・販売開始前）</span>
          </p>
        </section>

        <section className="rounded-[10px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/40 sm:p-5">
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">
            無料サンプル希望
          </h2>
          <p className="mb-4">
            興味がある方は、下のボタンから専用フォームへお進みください。回答内容は需要確認のみに利用します。
          </p>
          <ValidationCtaButton productId={product.id} formUrl={formUrl} />
        </section>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          関連：
          <Link href="/guides" className="ml-1 text-blue-600 underline-offset-2 hover:underline dark:text-blue-400">
            学習ガイド一覧へ戻る
          </Link>
        </p>
      </div>
    </StaticPageShell>
  );
}
