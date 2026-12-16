"use client";

import { sendGAEvent } from "@next/third-parties/google";
import type { ValidationProductId } from "@/lib/validation";

type ValidationCtaButtonProps = {
  productId: ValidationProductId;
  formUrl: string | null;
  label?: string;
};

/**
 * 無料サンプル希望CTA。
 * フォームURL未設定時は無効化。設定時はGAイベント後に外部フォームへ遷移。
 */
export function ValidationCtaButton({
  productId,
  formUrl,
  label = "無料サンプルを希望する",
}: ValidationCtaButtonProps) {
  const enabled = formUrl != null;

  function handleClick() {
    if (!formUrl) return;

    sendGAEvent("event", "validation_cta_click", {
      product_id: productId,
      page_type: "validation",
    });

    window.open(formUrl, "_blank", "noopener,noreferrer");
  }

  if (!enabled) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          disabled
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-400 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500"
        >
          {label}（準備中）
        </button>
        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          GoogleフォームのURLが未設定のため、現在は申し込みできません。準備が整い次第、こちらから移動できるようになります。
        </p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-500"
    >
      {label}
    </button>
  );
}
