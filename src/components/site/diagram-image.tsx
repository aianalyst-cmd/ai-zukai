import Image from "next/image";
import {
  DIAGRAM_HEIGHT,
  DIAGRAM_WIDTH,
  resolveDiagram,
  type DiagramKey,
} from "@/lib/diagrams";

type DiagramImageProps = {
  diagramKey: DiagramKey | string;
  /**
   * 同一ページ内で実際に表示する図解の通し番号（0始まり）。
   * 0 → loading="eager"、1以降 → loading="lazy"
   */
  index?: number;
  className?: string;
  /** true のときキャプションを出さない */
  hideCaption?: boolean;
};

/**
 * 図解マニフェスト参照の安全な表示コンポーネント。
 * 未登録キー・ready:false の場合は null（ビルド／レイアウトは壊れない）。
 */
export function DiagramImage({
  diagramKey,
  index = 0,
  className = "",
  hideCaption = false,
}: DiagramImageProps) {
  const diagram = resolveDiagram(diagramKey);
  if (!diagram) return null;

  const isFirst = index === 0;
  const loading = isFirst ? "eager" : "lazy";

  return (
    <figure className={`my-4 ${className}`.trim()}>
      <Image
        src={diagram.src}
        alt={diagram.alt}
        width={DIAGRAM_WIDTH}
        height={DIAGRAM_HEIGHT}
        loading={loading}
        fetchPriority={isFirst ? "high" : "low"}
        sizes="(max-width: 768px) 100vw, 720px"
        className="h-auto w-full rounded-lg border border-slate-200 bg-slate-100 object-cover dark:border-slate-700 dark:bg-slate-900"
      />
      {!hideCaption && diagram.caption ? (
        <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          {diagram.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
