type AffiliateCardProps = {
  /** A8.net 等で発行された広告タグ（信頼できる定数のみ渡すこと） */
  rawHtml: string;
  className?: string;
};

export const AFFILIATE_PR_NOTICE = "※本リンクはアフィリエイト広告（PR）を含みます。";

/**
 * アフィリエイト広告の表示枠。rawHtml が空（未設定）の場合は何も描画しない。
 *
 * 注意:
 * - rawHtml は `src/lib/affiliates.ts` の定数のみを渡す。ユーザー入力・DB値は渡さない。
 * - 広告タグ内のリンクURL・計測用画像は改変せず、そのまま描画する。
 */
export function AffiliateCard({ rawHtml, className }: AffiliateCardProps) {
  const html = rawHtml.trim();
  if (!html) return null;

  return (
    <aside
      aria-label="広告"
      className={`rounded-[10px] border border-slate-200 bg-white p-4 text-center dark:border-slate-700 dark:bg-slate-900/60 ${className ?? ""}`}
    >
      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">{AFFILIATE_PR_NOTICE}</p>
      {/* 300×250 基準で中央配置。計測ピクセル（0.gif）にはサイズ・枠線を一切指定しない */}
      <div
        className={`mx-auto w-full max-w-[300px] [&_a]:block [&_img[src*="svt/bgt"]]:mx-auto [&_img[src*="svt/bgt"]]:h-auto [&_img[src*="svt/bgt"]]:max-w-full [&_img[src*="svt/bgt"]]:rounded-lg`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </aside>
  );
}
