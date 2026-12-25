/** 図解（1200×675 / 16:9 WebP）用の共通定数・マニフェスト */

export const DIAGRAM_WIDTH = 1200;
export const DIAGRAM_HEIGHT = 675;
export const DIAGRAM_PUBLIC_DIR = "/images/diagrams";

export type DiagramMeta = {
  /** `public/images/diagrams/` 配下のファイル名（例: foo.webp） */
  file: string;
  alt: string;
  /** 任意のキャプション（表示コンポーネントが描画） */
  caption?: string;
  /**
   * false の間はコンポーネントが何も描画しない（未配置でもビルド・表示は壊れない）。
   * WebP を配置したら true に切り替える。
   */
  ready: boolean;
};

/**
 * 図解キー → メタデータ。
 * 使い方:
 * 1. `public/images/diagrams/` に 1200×675 の WebP を置く
 * 2. 下にエントリを追加（または既存の `ready` を true）
 * 3. ガイド等で `<DiagramImage diagramKey="..." />` または section.diagramKey で参照
 */
export const DIAGRAMS = {
  // --- 目次直下ヒーロー（ai-roadmap / prompt-basics / security-rules） ---
  "guides/ai-roadmap/roadmap": {
    file: "guides-ai-roadmap-roadmap-1.webp",
    alt: "AI学習ロードマップの図解",
    ready: true,
  },
  "guides/prompt-basics/hero": {
    file: "guides-prompt-basics-hero-1.webp",
    alt: "仕事で使えるプロンプト基礎の図解",
    ready: true,
  },
  "guides/security-rules/hero": {
    file: "guides-security-rules-hero-1.webp",
    alt: "社内で守るべきAIセキュリティの基本ルールの図解",
    ready: true,
  },
  // --- 実践レシピ（WebP 配置後に ready: true） ---
  "recipes/meeting-minutes-summary": {
    file: "meeting-minutes-summary-prompt.webp",
    alt: "会議メモを3分で整理する議事録プロンプトの図解",
    ready: true,
  },
    "recipes/few-shot-email": {
    file: "few-shot-email-reply.webp",
    alt: "フューショット術の図解",
    ready: true,
  },
    "recipes/safe-input-checklist": {
    file: "safe-input-checklist-3steps.webp",
    alt: "情報漏洩を防ぐ「入れていい？」チェックリストの図解",
    ready: true,
  },
  "recipes/business-document-draft": {
    file: "business-document-draft.webp",
    alt: "ビジネス文書ドラフト作成の図解",
    ready: true,
  },
  "recipes/long-text-summary": {
    file: "long-text-summary-prompt.webp",
    alt: "長文・資料の時短要約の図解",
    ready: true,
  },
  "recipes/study-plan-ideas": {
    file: "study-plan-brainstorm.webp",
    alt: "学習計画とアイデア出しの図解",
    ready: true,
  },
  "recipes/meeting-action-extractor": {
    file: "meeting-action-extractor.webp",
    alt: "会議メモからネクストアクション抽出の図解",
    ready: true,
  },
  "recipes/proposal-outline-objections": {
    file: "proposal-outline-objections.webp",
    alt: "企画書骨子と反論想定の図解",
    ready: true,
  },
  "recipes/spreadsheet-data-cleanup": {
    file: "spreadsheet-data-cleanup.webp",
    alt: "表計算・データ整形の指示文の図解",
    ready: true,
  },
  "recipes/research-compare-memo": {
    file: "research-compare-memo.webp",
    alt: "調査・比較メモのたたき台作成の図解",
    ready: true,
  },
  "recipes/beginner-explain-topic": {
    file: "beginner-explain-topic.webp",
    alt: "難解テーマの初学者向け解説の図解",
    ready: true,
  },
  "recipes/weekend-plan-simulator": {
    file: "weekend-plan-simulator.webp",
    alt: "献立・旅行・休日プランの条件別シミュレーション図解",
    ready: true,
  },
  "recipes/cot-step-by-step": {
    file: "guides-productivity-techniques-technique-2.webp",
    alt: "検討観点から結論・根拠・不明点まで段階的に整理するCoTの図解",
    ready: true,
  },
  "recipes/goal-seek-prompt": {
    file: "guides-productivity-techniques-technique-3.webp",
    alt: "ゴールからAIが逆算質問するゴールシークプロンプトの図解",
    ready: true,
  },
  "recipes/prompt-template-builder": {
    file: "guides-productivity-techniques-technique-5.webp",
    alt: "定型業務を役割・前提・出力形式・入力欄で社内テンプレート化する図解",
    ready: true,
  },
  "recipes/hallucination-fact-check": {
    file: "guides-ai-risks-risk-3.webp",
    alt: "AI回答から要検証箇所を洗い出し一次情報で照合する流れの図解",
    ready: true,
  },
  "recipes/shadow-ai-safe-check": {
    file: "guides-ai-risks-risk-1.webp",
    alt: "機密を貼らずにAI利用可否と申請メモを整理するシャドーAI防止の図解",
    ready: true,
  },
  "recipes/data-privacy-masking": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: true,
  },
  "recipes/apology-email-draft": {
    file: "apology-email-draft-prompt.webp",
    alt: "クレーム・お詫びメールの一次草案を作る図解",
    ready: true,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  "recipes/data-privacy-maskin": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "項目構成から伏せ字・仮名化ルール表と入力前確認シートを作る図解",
    ready: false,
  },
  // --- 実践ガイド: 業務効率化テクニック ---
  "guides/productivity-techniques/technique-1": {
    file: "guides-productivity-techniques-technique-1.webp",
    alt: "フューショットプロンプティングの図解",
    ready: false,
  },
  "guides/productivity-techniques/technique-2": {
    file: "guides-productivity-techniques-technique-2.webp",
    alt: "CoT（思考の連鎖）の図解",
    ready: true,
  },
  "guides/productivity-techniques/technique-3": {
    file: "guides-productivity-techniques-technique-3.webp",
    alt: "ゴールシークプロンプトの図解",
    ready: true,
  },
  "guides/productivity-techniques/technique-4": {
    file: "guides-productivity-techniques-technique-4.webp",
    alt: "RAG（検索拡張生成）の図解",
    ready: true,
  },
  "guides/productivity-techniques/technique-5": {
    file: "guides-productivity-techniques-technique-5.webp",
    alt: "プロンプトテンプレートの図解",
    ready: true,
  },
  // --- 実践ガイド: 導入リスク ---
  "guides/ai-risks/risk-1": {
    file: "guides-ai-risks-risk-1.webp",
    alt: "シャドーAIによる情報漏洩リスクの図解",
    ready: true,
  },
  "guides/ai-risks/risk-2": {
    file: "guides-ai-risks-risk-2.webp",
    alt: "入力データの再利用リスクの図解",
    ready: true,
  },
  "guides/ai-risks/risk-3": {
    file: "guides-ai-risks-risk-3.webp",
    alt: "ハルシネーションのリスクの図解",
    ready: true,
  },
  "guides/ai-risks/risk-4": {
    file: "guides-ai-risks-risk-4.webp",
    alt: "著作権侵害リスクの図解",
    ready: true,
  },
  "guides/ai-risks/risk-5": {
    file: "guides-ai-risks-risk-5.webp",
    alt: "プロンプトインジェクションのリスクの図解",
    ready: true,
  },
} as const satisfies Record<string, DiagramMeta>;

export type DiagramKey = keyof typeof DIAGRAMS;

export type ResolvedDiagram = DiagramMeta & {
  key: string;
  src: string;
};

export function isDiagramKey(key: string): key is DiagramKey {
  return Object.prototype.hasOwnProperty.call(DIAGRAMS, key);
}

/** 未登録・未 ready は null（呼び出し側は描画スキップで安全） */
export function resolveDiagram(key: string | null | undefined): ResolvedDiagram | null {
  if (!key || !isDiagramKey(key)) return null;
  const meta = DIAGRAMS[key];
  if (!meta.ready) return null;
  return {
    key,
    ...meta,
    src: `${DIAGRAM_PUBLIC_DIR}/${meta.file}`,
  };
}

export function isDiagramReady(key: string | null | undefined): boolean {
  return resolveDiagram(key) != null;
}
