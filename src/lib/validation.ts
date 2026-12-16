/** 需要検証ページ（デジタル商品）の設定 */

export type ValidationProductId = "excel_kit" | "sidejob_kit";

/**
 * GoogleフォームURL（仮プレースホルダー）。
 * 実際のURLに差し替えてください。空文字／プレースホルダーのままではCTAは無効化されます。
 */
export const VALIDATION_FORM_URLS: Record<ValidationProductId, string> = {
  excel_kit: "https://docs.google.com/forms/d/e/1FAIpQLSd2Dce266h-SlDevgPTnj9O4NuxeaXl6nud-JfZKP3q9JvcUw/viewform",
  sidejob_kit: "https://docs.google.com/forms/d/e/1FAIpQLScq9vZTwUydxk1Jb8hiOwsbkPCnt5H7n1vK1TZ0794AbSZc9g/viewform",
};

export type ValidationProduct = {
  id: ValidationProductId;
  path: string;
  name: string;
  shortDescription: string;
  metaDescription: string;
  headline: string;
  summary: string;
  features: readonly string[];
  priceYen: number;
};

export const VALIDATION_PRODUCTS: Record<ValidationProductId, ValidationProduct> = {
  excel_kit: {
    id: "excel_kit",
    path: "/validation/excel-kit",
    name: "Excel関数・検証キット",
    shortDescription: "Excel業務の時短に向けた関数・検証キット（需要検証中）",
    metaDescription:
      "Excel関数・検証キットの需要検証ページです。想定価格1,280円。商品は未完成のため、無料サンプル希望のみ受け付けています。",
    headline: "Excelの定型作業を、関数とチェックで速く・正確に",
    summary:
      "よく使う関数の型、入力ミスを減らす検証の考え方、コピペして試せるサンプルをまとめたデジタルキットを検討しています。現時点では商品は未完成で、需要の有無を確認するための検証ページです。",
    features: [
      "定型業務向けの関数パターン例",
      "ミスを減らすための検証・チェックの考え方",
      "そのまま試せるサンプル構成（想定）",
    ],
    priceYen: 1280,
  },
  sidejob_kit: {
    id: "sidejob_kit",
    path: "/validation/sidejob-kit",
    name: "副業案件の採算診断キット",
    shortDescription: "副業案件の採算を診断するキット（需要検証中）",
    metaDescription:
      "副業案件の採算診断キットの需要検証ページです。想定価格1,280円。商品は未完成のため、無料サンプル希望のみ受け付けています。",
    headline: "副業案件を受ける前に、採算を見える化する",
    summary:
      "単価・時間・経費・リスクを整理し、案件を引き受ける前の採算判断を助ける診断キットを検討しています。現時点では商品は未完成で、需要の有無を確認するための検証ページです。",
    features: [
      "案件条件の整理フレーム（想定）",
      "時間単価・粗利のざっくり試算の考え方",
      "引き受ける／見送る判断のチェック観点",
    ],
    priceYen: 1280,
  },
};

/** 実在する https URL のみ有効。プレースホルダーや空は未設定扱い */
export function getValidationFormUrl(productId: ValidationProductId): string | null {
  const raw = VALIDATION_FORM_URLS[productId]?.trim() ?? "";
  if (!raw) return null;
  if (raw.startsWith("PLACEHOLDER_")) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function getValidationProduct(productId: ValidationProductId): ValidationProduct {
  return VALIDATION_PRODUCTS[productId];
}
