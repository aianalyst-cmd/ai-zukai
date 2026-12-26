import type { DiagramKey } from "@/lib/diagrams";

/**
 * ジャンル（図解メーカーの4色と1対1対応）
 * work=#2563eb(blue-600) / efficiency=#059669(emerald-600)
 * daily=#d97706(amber-600) / mastery=#0f172a(slate-900)
 */
export type RecipeGenre = "work" | "efficiency" | "daily" | "mastery";

export const RECIPE_GENRE_ORDER: readonly RecipeGenre[] = [
  "work",
  "efficiency",
  "daily",
  "mastery",
] as const;

export type RecipeGenreFilter = "all" | RecipeGenre;

export type RecipeGenreMeta = {
  label: string;
  shortLabel: string;
  /** 図解メーカー側と共有するカラーコード */
  hex: string;
  badgeClass: string;
  /** バッジ・ピル内の色ドット */
  dotClass: string;
  barClass: string;
  filterClass: string;
};

export const RECIPE_GENRE_META: Record<RecipeGenre, RecipeGenreMeta> = {
  work: {
    label: "仕事・事務",
    shortLabel: "仕事",
    hex: "#2563eb",
    badgeClass:
      "border-blue-600/40 bg-blue-600/10 text-blue-700 dark:border-blue-500/50 dark:bg-blue-600/20 dark:text-blue-200",
    dotClass: "bg-blue-600",
    barClass: "bg-blue-600",
    filterClass:
      "border-blue-600/40 data-[active=true]:border-blue-600 data-[active=true]:bg-blue-600 data-[active=true]:text-white",
  },
  efficiency: {
    label: "時短・自動化",
    shortLabel: "時短",
    hex: "#059669",
    badgeClass:
      "border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-600/20 dark:text-emerald-200",
    dotClass: "bg-emerald-600",
    barClass: "bg-emerald-600",
    filterClass:
      "border-emerald-600/40 data-[active=true]:border-emerald-600 data-[active=true]:bg-emerald-600 data-[active=true]:text-white",
  },
  daily: {
    label: "日常・学習",
    shortLabel: "日常",
    hex: "#d97706",
    badgeClass:
      "border-amber-600/40 bg-amber-600/10 text-amber-800 dark:border-amber-500/50 dark:bg-amber-600/20 dark:text-amber-200",
    dotClass: "bg-amber-600",
    barClass: "bg-amber-600",
    filterClass:
      "border-amber-600/40 data-[active=true]:border-amber-600 data-[active=true]:bg-amber-600 data-[active=true]:text-white",
  },
  mastery: {
    label: "応用・まとめ",
    shortLabel: "応用",
    hex: "#0f172a",
    // ダークモードは背景と同系色になるため、明るい枠線で輪郭を確保する
    badgeClass:
      "border-slate-900/40 bg-slate-900/10 text-slate-900 dark:border-slate-400/60 dark:bg-slate-950 dark:text-slate-100",
    dotClass: "bg-slate-900 ring-1 ring-slate-400/70",
    barClass: "bg-slate-900 dark:bg-slate-950",
    filterClass:
      "border-slate-900/40 data-[active=true]:border-slate-900 data-[active=true]:bg-slate-900 data-[active=true]:text-white dark:border-slate-400/60 dark:data-[active=true]:border-slate-300 dark:data-[active=true]:bg-slate-950",
  },
};

export type RecipeRelatedTerm = {
  id: number;
  title: string;
};

/**
 * 実践AI活用レシピ（標準5要素）
 * ① intro + heroDiagram  ② prompt  ③ steps / outputExample
 * ④ tips(3)  ⑤ relatedTerms / relatedLinks
 */
export type Recipe = {
  slug: string;
  title: string;
  summary: string;
  genre: RecipeGenre;
  readingMinutes: number;
  heroDiagramKey?: DiagramKey;
  intro: string;
  promptTitle?: string;
  prompt: string;
  steps: readonly string[];
  outputExample?: string;
  tips: readonly [string, string, string];
  relatedTerms: readonly RecipeRelatedTerm[];
  relatedLinks?: readonly { href: string; label: string }[];
};

export const RECIPES: readonly Recipe[] = [
  {
    slug: "meeting-minutes-summary",
    title: "会議メモを3分で整理する議事録プロンプト",
    summary: "決定事項・未決・次アクションに自動整理。コピーしてすぐ使えます。",
    genre: "work",
    readingMinutes: 4,
    heroDiagramKey: "recipes/meeting-minutes-summary",
    intro:
      "会議後にメモが散らばっていませんか。役割・出力形式を固定したプロンプトを使うと、共有しやすい議事録に一気に整えられます。登録不要でコピーして試せます。",
    promptTitle: "議事録整理プロンプト",
    prompt: `あなたは優秀な秘書です。
以下の会議メモを、次の見出しで整理してください。
1. 決定事項（箇条書き）
2. 未決事項（箇条書き）
3. 次アクション（担当者・期限があれば併記）
不明な点は「不明」と書き、事実と推測を混ぜないでください。

【会議メモ】
（ここにメモを貼る）`,
    steps: [
      "会議メモ（箇条書きや音声文字起こし）を用意する",
      "上のプロンプトをコピーし、【会議メモ】の下に貼り付ける",
      "生成結果を人が確認し、担当・期限だけ手直しして共有する",
    ],
    outputExample:
      "決定事項：来月のデモ日程を確定 / 未決：予算上限 / 次アクション：田中さんが金曜までに見積依頼",
    tips: [
      "人名や機密数値は仮名に置き換えてから入力する",
      "「わからない場合は不明と書く」制約でハルシネーションを抑える",
      "うまくいった指示はチーム用テンプレとして残す",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 5, title: "プロンプトエンジニアリング" },
      { id: 84, title: "プロンプトテンプレート" },
    ],
    relatedLinks: [
      { href: "/guides/prompt-basics", label: "仕事で使えるプロンプト基礎" },
      { href: "/guides/productivity-techniques", label: "生成AI実践テクニック5選" },
    ],
  },
  {
    slug: "few-shot-email",
    title: "お手本メールで返信文を量産するフューショット術",
    summary: "良い例を2〜3個見せるだけで、社内トーンに近い文面が安定します。",
    genre: "mastery",
    readingMinutes: 5,
    heroDiagramKey: "recipes/few-shot-email",
    intro:
      "「いい感じに返信して」ではばらつきます。過去の理想メールを数通見せるフューショットなら、文体と構成を短時間で揃えられます。",
    promptTitle: "フューショット返信プロンプト",
    prompt: `あなたは当社のカスタマーサポート担当です。
次のお手本メールのトーン・構成・丁寧さを真似て、新規の問い合わせに返信してください。
お手本以外の事実は捏造しないでください。出力は本文のみ。

【お手本1】
（貼る）

【お手本2】
（貼る）

【今回の問い合わせ】
（貼る）`,
    steps: [
      "社内で「良い」とされる返信を2〜3通集める",
      "プロンプトに貼り、今回の問い合わせを追記して実行する",
      "固有名詞・約束事項だけ人が最終確認する",
    ],
    outputExample: "お礼 → 回答 → 次の案内、の3段構成でトーンが揃った返信文",
    tips: [
      "お手本は「理想の完成形」だけを渡す（悪い例は混ぜない）",
      "文字数や禁止表現があるなら制約に明記する",
      "テンプレ化して定型問い合わせから適用する",
    ],
    relatedTerms: [
      { id: 40, title: "フューショットプロンプティング" },
      { id: 31, title: "プロンプト" },
      { id: 42, title: "ペルソナ" },
    ],
    relatedLinks: [
      { href: "/guides/productivity-techniques", label: "生成AI実践テクニック5選" },
      { href: "/guides/prompt-basics", label: "仕事で使えるプロンプト基礎" },
    ],
  },
  {
    slug: "safe-input-checklist",
    title: "情報漏洩を防ぐ「入れていい？」チェックリスト",
    summary: "シャドーAIを防ぎつつ、安全に使い始めるための実践チェック。",
    genre: "mastery",
    readingMinutes: 4,
    heroDiagramKey: "recipes/safe-input-checklist",
    intro:
      "便利さの裏で、個人アカウントへの機密入力が起きがちです。禁止リストと前処理の型を先に持つと、安心して活用を広げられます。",
    promptTitle: "入力前セルフチェック用プロンプト",
    prompt: `あなたは情報セキュリティの相談役です。
次のテキストを外部の生成AIに貼る前提で、リスクを評価してください。
出力形式：
1. リスク有無（高/中/低）
2. 問題になりそうな箇所（箇条書き）
3. マスキング後の安全な書き換え例

【貼ろうとしている文章】
（ここに文章を貼る）`,
    steps: [
      "貼る前に個人情報・未公開数値がないか自分で眺める",
      "不安なら上のプロンプトでリスク洗い出しを依頼する",
      "会社名・人名を仮名にしてから本番のAI作業に進む",
    ],
    tips: [
      "迷ったら入力せず、上長や情報システム部門に確認する",
      "公式の法人プランがあるなら個人無料枠より優先する",
      "重要な回答ほど一次情報でファクトチェックする",
    ],
    relatedTerms: [
      { id: 17, title: "シャドーAI" },
      { id: 56, title: "データプライバシー" },
      { id: 7, title: "ハルシネーション" },
    ],
    relatedLinks: [
      { href: "/guides/security-rules", label: "AIセキュリティの基本ルール" },
      { href: "/guides/ai-risks", label: "導入前に押さえる5つのリスク" },
    ],
  },
  {
    slug: "business-document-draft",
    title: "依頼メールと社内共有文を一気に整える文書プロンプト",
    summary: "用件・期限・お願いを抜け漏れなく。ビジネス文書のたたき台をすぐ作れます。",
    genre: "work",
    readingMinutes: 4,
    heroDiagramKey: "recipes/business-document-draft",
    intro:
      "「何を書けばいいか分からない」まま下書きに時間がかかっていませんか。役割・目的・制約を先に渡すと、依頼メールや社内共有文の骨子が短時間で揃います。",
    promptTitle: "ビジネス文書ドラフト",
    prompt: `あなたは丁寧で簡潔なビジネス文書の編集者です。
次のメモから、社外向けの依頼メール案を作成してください。
要件：件名＋本文。本文は「挨拶 → 用件 → お願い／期限 → 締め」の順。
専門用語は最小限。事実がない箇所は「（要確認）」と書いてください。

【メモ】
（ここに箇条書きメモを貼る）`,
    steps: [
      "伝えたい用件・期限・相手を箇条書きにする",
      "プロンプトに貼って下書きを生成する",
      "固有名詞と約束内容だけ人が確認して送信する",
    ],
    outputExample:
      "ビフォー：用件が散らかった箇条書き → アフター：件名付き・期限明記の依頼メール案",
    tips: [
      "相手の社名・役職は仮名にしてから入力する",
      "「断定できないことは要確認」と制約に入れる",
      "定型依頼はテンプレ化して再利用する",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 42, title: "ペルソナ" },
      { id: 84, title: "プロンプトテンプレート" },
    ],
    relatedLinks: [
      { href: "/recipes/meeting-minutes-summary", label: "議事録整理レシピ" },
      { href: "/recipes/few-shot-email", label: "フューショット返信レシピ" },
      { href: "/guides/prompt-basics", label: "プロンプト基礎ガイド" },
    ],
  },
  {
    slug: "long-text-summary",
    title: "長文・記事・資料を1分で要点化する要約プロンプト",
    summary: "結論・根拠・次アクションに圧縮。読み込み時間を一気に短縮します。",
    genre: "efficiency",
    readingMinutes: 4,
    heroDiagramKey: "recipes/long-text-summary",
    intro:
      "長い記事や資料を全部読む時間がないときに、要約の型を固定しておくと判断が速くなります。結論と根拠を分けさせるのがポイントです。",
    promptTitle: "長文の時短要約",
    prompt: `あなたは優秀なリサーチアシスタントです。
次の文章を要約してください。出力形式は厳密に守ること。
1. 一文結論
2. 重要ポイント（最大5つ・箇条書き）
3. 次に取るべきアクション（あれば）
本文にない情報は追加しない。わからない場合は「不明」と書く。

【原文】
（ここに長文を貼る）`,
    steps: [
      "要約したい文章を用意する（機密はマスク）",
      "プロンプトを実行し、結論→ポイントを確認する",
      "重要な数字・固有名詞だけ一次情報と照合する",
    ],
    outputExample:
      "ビフォー：2000字の議事・記事 → アフター：一文結論＋要点5つ＋次アクション",
    tips: [
      "要約対象が長いときは章ごとに分割する",
      "「原文にない情報を足さない」制約を必ず入れる",
      "意思決定に使う要約は人が最終確認する",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
      { id: 7, title: "ハルシネーション" },
    ],
    relatedLinks: [
      { href: "/recipes/meeting-minutes-summary", label: "議事録整理レシピ" },
      { href: "/recipes/few-shot-email", label: "フューショット返信レシピ" },
      { href: "/guides/productivity-techniques", label: "実践テクニック5選" },
    ],
  },
  {
    slug: "study-plan-ideas",
    title: "学習計画とアイデア出しを一緒に進めるブレインストーム",
    summary: "目標から逆算して週間プランと発想の種を同時に作れます。",
    genre: "daily",
    readingMinutes: 5,
    heroDiagramKey: "recipes/study-plan-ideas",
    intro:
      "「何から始めればいいか分からない」学習や創作の初期に効くのが、ゴールから逆算して質問とプランを出させるプロンプトです。日常・学習・アイデア出しにそのまま使えます。",
    promptTitle: "学習計画＆アイデア出し",
    prompt: `あなたは伴走型の学習コーチです。
次の目標について、まず不足情報を最大5問だけ質問してください。
その後、仮の前提でよいので「1週間の学習計画（1日30分想定）」と「アイデアの種を8個」を出してください。
無理な詰め込みは避け、実行しやすい粒度にすること。

【目標】
（例：生成AIの基礎を実務で使えるようになりたい）`,
    steps: [
      "自分の目標を一文で書く",
      "プロンプトを実行し、質問に答えて計画を更新する",
      "アイデアの種から今日やる1つだけ選んで着手する",
    ],
    outputExample:
      "ビフォー：漠然とした目標メモ → アフター：週間プラン＋アイデア8個の候補リスト",
    tips: [
      "最初は完璧な計画より「今日の一手」を決める",
      "質問が多いときは上位3問だけ答えて再実行する",
      "関連用語は辞典で確認しながら進める",
    ],
    relatedTerms: [
      { id: 32, title: "ゴールシークプロンプト" },
      { id: 31, title: "プロンプト" },
      { id: 23, title: "AI(人工知能)" },
    ],
    relatedLinks: [
      { href: "/recipes/safe-input-checklist", label: "安全入力チェックレシピ" },
      { href: "/recipes/long-text-summary", label: "長文要約レシピ" },
      { href: "/guides/ai-roadmap", label: "AI学習ロードマップ" },
    ],
  },
  {
    slug: "meeting-action-extractor",
    title: "会議メモからネクストアクションだけ抜き出すプロンプト",
    summary: "要点と担当・期限付きアクションに特化。散らばったメモから実行リストを作れます。",
    genre: "work",
    readingMinutes: 4,
    heroDiagramKey: "recipes/meeting-action-extractor",
    intro:
      "議事録全体の整形より、「誰が・いつまでに・何をするか」を先に固めたいときに使うレシピです。雑多なメモからネクストアクションだけを抽出します。",
    promptTitle: "ネクストアクション抽出",
    prompt: `あなたはプロジェクトマネジメントのアシスタントです。
次の会議メモから、実行に必要な情報だけを抽出してください。
出力形式：
1. 要点（最大5つ）
2. ネクストアクション表（担当 / 期限 / 内容 / 依存関係）
担当や期限が不明な場合は「未定」と書き、推測で埋めないでください。

【会議メモ】
（ここに貼る）`,
    steps: [
      "会議メモやチャットログを用意する（機密はマスク）",
      "プロンプトを実行し、アクション表を確認する",
      "担当・期限の「未定」だけ人が埋めて共有する",
    ],
    outputExample:
      "ビフォー：会話ログの羅列 → アフター：要点5つ＋担当/期限付きアクション表",
    tips: [
      "人名は仮名にしてから入力する",
      "推測で担当を埋めさせない制約を守る",
      "全体整形が必要なら議事録整理レシピと併用する",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 84, title: "プロンプトテンプレート" },
      { id: 5, title: "プロンプトエンジニアリング" },
    ],
    relatedLinks: [
      { href: "/recipes/meeting-minutes-summary", label: "議事録整理レシピ" },
      { href: "/recipes/business-document-draft", label: "ビジネス文書ドラフト" },
      { href: "/guides/prompt-basics", label: "プロンプト基礎ガイド" },
    ],
  },
  {
    slug: "proposal-outline-objections",
    title: "企画書・提案書の骨子と反論想定を同時に作る",
    summary: "目的・構成・想定反論まで一気に。レビュー前のたたき台に最適です。",
    genre: "work",
    readingMinutes: 5,
    heroDiagramKey: "recipes/proposal-outline-objections",
    intro:
      "提案の骨子を書く段階で、反対意見まで先回りしておくと資料の説得力が上がります。構成案と反論想定をセットで出させます。",
    promptTitle: "企画骨子＋反論想定",
    prompt: `あなたは事業企画の壁打ち相手です。
次のテーマで提案書の骨子を作ってください。
出力：
1. 提案の一文目的
2. 構成アウトライン（見出しのみ）
3. 想定される反論3つと、それぞれへの短い回答案
事実がない箇所は「（要調査）」と明記すること。

【テーマ・前提】
（ここに書く）`,
    steps: [
      "提案したいテーマと制約（予算・期限など）を書く",
      "骨子と反論想定を生成し、弱い箇所に印を付ける",
      "要調査の項目だけ調べて肉付けする",
    ],
    outputExample:
      "ビフォー：漠然とした企画メモ → アフター：見出し構成＋反論3つと回答案",
    tips: [
      "最初から長文を書かせず、骨子→肉付けの順にする",
      "数値は一次情報で確認してから確定する",
      "反論は「意地悪な観点」も1つ入れると強い",
    ],
    relatedTerms: [
      { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
      { id: 32, title: "ゴールシークプロンプト" },
      { id: 31, title: "プロンプト" },
    ],
    relatedLinks: [
      { href: "/recipes/business-document-draft", label: "ビジネス文書ドラフト" },
      { href: "/recipes/research-compare-memo", label: "調査・比較メモレシピ" },
      { href: "/guides/productivity-techniques", label: "実践テクニック5選" },
    ],
  },
  {
    slug: "spreadsheet-data-cleanup",
    title: "表計算・データ整形をルール化して指示するプロンプト",
    summary: "列の揃え方・欠損の扱い・出力形式を先に固定。手作業の整形を短縮します。",
    genre: "efficiency",
    readingMinutes: 4,
    heroDiagramKey: "recipes/spreadsheet-data-cleanup",
    intro:
      "CSVや表の整形で毎回迷うなら、ルールを文章化してAIに手順化させるのが近道です。再現できる整形手順を先に作ります。",
    promptTitle: "データ整形ルール指示",
    prompt: `あなたはデータ整備のアシスタントです。
次の表データ（または列説明）を整形する手順を、再現可能なルールとして書いてください。
含めること：
1. 列ごとの整形ルール（全角半角、日付形式、欠損値の扱い）
2. 実施手順（ステップバイステップ）
3. 整形後のサンプル行（架空で可、ただしルールに従うこと）
勝手に列を増やさないでください。

【データまたは列の説明】
（ここに貼る）`,
    steps: [
      "対象列と困っている点を箇条書きにする",
      "整形ルールと手順を生成し、サンプル行を確認する",
      "表計算ソフト／スクリプトに手順を当てはめる",
    ],
    outputExample:
      "ビフォー：バラバラな日付・空白だらけの表 → アフター：列ルール＋手順＋サンプル行",
    tips: [
      "個人情報列はマスクしてから貼る",
      "「列を勝手に増やさない」制約を入れる",
      "一度うまくいったルールはテンプレ保存する",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 84, title: "プロンプトテンプレート" },
      { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
    ],
    relatedLinks: [
      { href: "/recipes/long-text-summary", label: "長文要約レシピ" },
      { href: "/recipes/research-compare-memo", label: "調査・比較メモレシピ" },
      { href: "/guides/productivity-techniques", label: "実践テクニック5選" },
    ],
  },
  {
    slug: "research-compare-memo",
    title: "調査・比較メモの高速たたき台を作る",
    summary: "比較軸・長所短所・未確認点まで。リサーチの初速を上げます。",
    genre: "efficiency",
    readingMinutes: 5,
    heroDiagramKey: "recipes/research-compare-memo",
    intro:
      "候補を並べて比較する前に、軸がブレると時間が溶けます。比較軸と未確認点を先に出させると、調査のたたき台が速くできます。",
    promptTitle: "調査比較メモのたたき台",
    prompt: `あなたはリサーチアシスタントです。
次の候補について、比較メモのたたき台を作ってください。
出力：
1. 比較軸（最大6つ）と、軸を選んだ理由（各1文）
2. 候補ごとの強み・弱み（各3点以内）
3. 今すぐ確認すべき未確認点（箇条書き）
知らない事実は捏造せず「要確認」と書いてください。

【比較したい候補と目的】
（ここに書く）`,
    steps: [
      "比較したい候補と目的を書く",
      "たたき台を生成し、比較軸を必要なら削る",
      "「要確認」だけ公式情報で埋める",
    ],
    outputExample:
      "ビフォー：候補名だけのメモ → アフター：比較軸＋強み弱み＋要確認リスト",
    tips: [
      "最初から結論を書かせず、軸と未確認を優先する",
      "数値や価格は必ず一次情報で確認する",
      "候補が多すぎるときは上位3つに絞って再実行",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 7, title: "ハルシネーション" },
      { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
    ],
    relatedLinks: [
      { href: "/recipes/proposal-outline-objections", label: "企画骨子＋反論レシピ" },
      { href: "/recipes/long-text-summary", label: "長文要約レシピ" },
      { href: "/guides/prompt-basics", label: "プロンプト基礎ガイド" },
    ],
  },
  {
    slug: "beginner-explain-topic",
    title: "難解なテーマを初学者向けに噛み砕いて説明する",
    summary: "たとえ話・用語注釈・確認クイズ付き。学び始めの理解を助けます。",
    genre: "daily",
    readingMinutes: 4,
    heroDiagramKey: "recipes/beginner-explain-topic",
    intro:
      "専門用語が並ぶテーマでも、たとえ話と短い確認問題があると入りやすくなります。学習・日常の「まず理解したい」場面向けです。",
    promptTitle: "初学者向け噛み砕き解説",
    prompt: `あなたは優しい解説者です。
次のテーマを、初めて学ぶ人向けに説明してください。
出力：
1. 30秒で分かるたとえ話
2. 本番の説明（中学生でも追える文体、400字以内）
3. 出てきた重要用語の超短注釈（最大5語）
4. 理解確認の○×クイズ2問と正解
不確かな内容は「諸説あり／要確認」と書いてください。

【テーマ】
（ここに書く）`,
    steps: [
      "噛み砕きたいテーマを一文で書く",
      "たとえ話と注釈を読み、ピンとこない語を辞典で確認する",
      "○×クイズで理解をセルフチェックする",
    ],
    outputExample:
      "ビフォー：専門用語だらけのメモ → アフター：たとえ＋短文解説＋用語注釈＋クイズ",
    tips: [
      "一度に複数テーマを入れない",
      "生成された例えがズレたら「別の日常例えで」と再指示する",
      "重要用語はAI基礎用語辞典で裏取りする",
    ],
    relatedTerms: [
      { id: 23, title: "AI(人工知能)" },
      { id: 8, title: "生成AI（ジェネレーティブAI）" },
      { id: 31, title: "プロンプト" },
    ],
    relatedLinks: [
      { href: "/recipes/study-plan-ideas", label: "学習計画レシピ" },
      { href: "/#dictionary", label: "AI基礎用語辞典" },
      { href: "/guides/ai-roadmap", label: "AI学習ロードマップ" },
    ],
  },
  {
    slug: "weekend-plan-simulator",
    title: "献立・旅行・休日プランを条件別にシミュレーション",
    summary: "予算・時間・人数などの条件を渡して、候補プランを比較できます。",
    genre: "daily",
    readingMinutes: 4,
    heroDiagramKey: "recipes/weekend-plan-simulator",
    intro:
      "休日の献立や小さな旅行案は、条件が変わると毎回やり直しになりがちです。条件を明示して複数案を出させると、選びやすくなります。",
    promptTitle: "条件別プラン・シミュレータ",
    prompt: `あなたは生活プランのアドバイザーです。
次の条件でプランを3案作ってください。
各案に含めること：タイムライン（ざっくり）、必要なもの、概算コスト、向いている人。
実行不可能な提案は避け、条件を満たせない場合は理由を書いてください。

【条件】
目的：
人数：
予算：
使える時間：
避けたいこと：
その他：`,
    steps: [
      "予算・時間・人数・避けたいことを埋める",
      "3案を比較し、今日決める1案だけ選ぶ",
      "買い物リストや予約だけ人が確定する",
    ],
    outputExample:
      "ビフォー：条件が曖昧な希望リスト → アフター：条件付きプラン3案＋向き不向き",
    tips: [
      "条件が空欄のままだと一般論になりやすい",
      "アレルギーや移動制約は「避けたいこと」に必ず書く",
      "実在店名の営業情報は必ず自分で確認する",
    ],
    relatedTerms: [
      { id: 31, title: "プロンプト" },
      { id: 32, title: "ゴールシークプロンプト" },
      { id: 42, title: "ペルソナ" },
    ],
    relatedLinks: [
      { href: "/recipes/study-plan-ideas", label: "学習計画レシピ" },
      { href: "/recipes/beginner-explain-topic", label: "噛み砕き解説レシピ" },
      { href: "/recipes/safe-input-checklist", label: "安全入力チェック" },
    ],
  },
  {
    slug: "cot-step-by-step",
    title: "複雑な判断を段階的に整理するCoT（思考の連鎖）プロンプト",
    summary: "結論の前に検討観点と手順を出させ、根拠と不明点まで見える形にします。",
    genre: "mastery",
    readingMinutes: 5,
    heroDiagramKey: "recipes/cot-step-by-step",
    intro:
      "新規施策の可否や優先順位をAIに聞くと、もっともらしい結論だけが返り、根拠を確かめにくいことがあります。結論の前に検討観点と整理手順を書かせるCoT（思考の連鎖）の型を使うと、判断の筋道と不明点を人が点検しやすくなります。",
    promptTitle: "CoT（思考の連鎖）意思決定プロンプト",
    prompt: `【役割】
あなたは企画・意思決定を支援する業務アナリストです。

【指示】
以下のテーマについて、いきなり結論を出さず、次の順番で整理してください。
1. 判断に必要な検討観点（5つ以内）
2. 観点ごとのステップバイステップの整理
3. 結論・根拠・不明点

【制約条件】
・入力にない数値や事実は推測で補わず「不明」と書く
・根拠は入力内容のどこに基づくかを明記する
・選択肢が複数ある場合は比較してから結論を出す

【出力形式】
## 検討観点
## ステップ整理（観点ごと）
## 結論
## 根拠
## 不明点・追加で確認すべきこと

【入力】
判断したいこと：
背景・現状：
選択肢：
制約（予算・期限・体制など）：`,
    steps: [
      "判断したいことと選択肢を1行ずつ書き出す",
      "検討観点が妥当か確認し、足りない観点を追記して再実行する",
      "「不明点」を関係者に確認してから最終判断する",
    ],
    outputExample:
      "ビフォー：「A案とB案どちらがいい？」→ 根拠の薄い結論だけ → アフター：検討観点・段階整理・結論・根拠・不明点の5ブロック",
    tips: [
      "検討観点が的外れなら、その段階で止めて観点を修正させます。結論から直すより、前提の段階で軌道修正したほうが少ない往復で精度が上がります。",
      "「入力にない数値は不明と書く」を制約に入れておくと、もっともらしい推測値が混ざるのを抑えやすくなります。数値の扱いは必ず指定しましょう。",
      "出力された結論はあくまでたたき台です。最終判断と責任は人が持ち、不明点は関係者や一次情報で確認してから意思決定に使いましょう。",
    ],
    relatedTerms: [
      { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
      { id: 31, title: "プロンプト" },
      { id: 5, title: "プロンプトエンジニアリング" },
    ],
    relatedLinks: [
      { href: "/guides/productivity-techniques", label: "生成AI実践テクニック5選" },
      { href: "/recipes/proposal-outline-objections", label: "企画書骨子・反論想定レシピ" },
      { href: "/recipes/goal-seek-prompt", label: "ゴールシーク逆算質問レシピ" },
    ],
  },
  {
    slug: "goal-seek-prompt",
    title: "ゴールだけ伝えてAIに逆算質問させるゴールシークプロンプト",
    summary: "前提をうまく言葉にできない段階でも、AIの質問に答えるだけで条件がそろいます。",
    genre: "mastery",
    readingMinutes: 5,
    heroDiagramKey: "recipes/goal-seek-prompt",
    intro:
      "やりたいことはあるのに、条件や背景をうまく言葉にできず、プロンプトが書けないことがあります。ゴールシークプロンプトは、達成したいゴールだけを伝えて必要な情報をAI側から質問させる方法です。答えるうちに前提が整理されます。",
    promptTitle: "ゴールシーク（逆算質問）プロンプト",
    prompt: `【役割】
あなたは要件整理が得意な業務コンサルタントです。

【指示】
私が達成したいゴールを下に書きます。すぐに成果物を作らず、ゴール達成に必要な情報を逆算して、私への質問を作ってください。
私が回答したら、その内容をもとに成果物を作成してください。

【制約条件】
・質問は重要度の高い順に最大5つとし、1つずつ答えやすい形にする
・選択肢で答えられる質問には選択肢例を添える
・回答がそろうまで成果物は作らない
・回答が不足している項目は、置いた仮定を明示してから進める

【出力形式】
1回目：質問リスト（番号付き・各質問の意図を1行で）
2回目以降：成果物＋置いた仮定の一覧

【入力】
達成したいゴール：
いつまでに（分かれば）：`,
    steps: [
      "ゴールを1文で書き、分かる範囲で期限だけ添える",
      "AIの質問に番号順で答え、分からない項目は「未定」と返す",
      "成果物と「置いた仮定」を見比べ、違う仮定だけ修正を依頼する",
    ],
    outputExample:
      "ビフォー：「社内勉強会を企画したい」だけで手が止まる → アフター：対象者・目的・時間などの質問5つ → 回答をもとに企画案＋仮定一覧",
    tips: [
      "質問が多すぎると答える負担が増えます。「最大5つ」「重要度順」のように上限を決めておくと、往復回数を抑えつつ必要な情報に集中できます。",
      "分からない質問は無理に埋めず「未定」と返して構いません。仮定を明示させる指示があれば、どこが推測なのかを後から確認しやすくなります。",
      "質問への回答に機密情報や個人情報を書き込まないよう注意します。必要に応じて社名や人名は「A社」「担当者B」などに置き換えて答えましょう。",
    ],
    relatedTerms: [
      { id: 32, title: "ゴールシークプロンプト" },
      { id: 31, title: "プロンプト" },
      { id: 5, title: "プロンプトエンジニアリング" },
    ],
    relatedLinks: [
      { href: "/guides/productivity-techniques", label: "生成AI実践テクニック5選" },
      { href: "/recipes/cot-step-by-step", label: "CoT意思決定レシピ" },
      { href: "/recipes/study-plan-ideas", label: "学習計画レシピ" },
    ],
  },
  {
    slug: "prompt-template-builder",
    title: "毎週の定型業務を使い回せる社内プロンプトテンプレートにする",
    summary: "役割・前提・出力形式・入力欄を固定し、誰が使っても品質がぶれにくくします。",
    genre: "mastery",
    readingMinutes: 5,
    heroDiagramKey: "recipes/prompt-template-builder",
    intro:
      "週報や定例会議のまとめ、問い合わせの一次回答など、毎週同じ依頼文をAIに書き直していないでしょうか。役割・前提・出力形式・入力欄を固定したテンプレートにしておくと、担当者が変わっても出力の品質と形式をそろえやすくなります。",
    promptTitle: "社内テンプレート化プロンプト",
    prompt: `【役割】
あなたは社内の業務標準化を担当するプロンプト設計者です。

【指示】
下記の定型業務を、社内で使い回せるプロンプトテンプレートに変換してください。
テンプレートは「役割・前提・出力形式・入力欄」の4ブロックで構成してください。

【制約条件】
・入力欄は【　】で示し、記入例を1行ずつ添える
・社外秘や個人情報を入力しないよう、注意書きを1行入れる
・専門用語には利用者向けの短い補足を付ける
・テンプレート本文はそのままコピーして使える形にする

【出力形式】
1. テンプレート本文（コピー用）
2. 記入例を埋めた使用例
3. 運用時の注意点（3つ以内）

【入力】
業務名：
頻度・利用者：
毎回出したい成果物：
よくある手直し：`,
    steps: [
      "毎週繰り返す業務を1つ選び、いつもの成果物と手直し箇所を書く",
      "生成されたテンプレートで実際の業務を1回試し、ずれた点を修正する",
      "社内の共有場所に保存し、更新日と管理者を決めて運用する",
    ],
    outputExample:
      "ビフォー：週報の依頼文を毎回ゼロから書く → アフター：役割・前提・出力形式・入力欄が固定された週報テンプレート＋記入例",
    tips: [
      "最初から完璧なテンプレートは作れません。2〜3回実務で使い、毎回手直しした箇所を前提や制約条件に追記していくと、出力が少しずつ安定します。",
      "入力欄には記入例を必ず添えます。空欄だけだと人によって書く粒度がばらつき、出力品質もぶれやすくなるため、例で目安をそろえましょう。",
      "共有テンプレートは更新日と管理者を決めておきます。各自が書き換えると版が分かれやすいため、改善案は管理者に集める運用が安心です。",
    ],
    relatedTerms: [
      { id: 84, title: "プロンプトテンプレート" },
      { id: 31, title: "プロンプト" },
      { id: 5, title: "プロンプトエンジニアリング" },
    ],
    relatedLinks: [
      { href: "/guides/productivity-techniques", label: "生成AI実践テクニック5選" },
      { href: "/guides/prompt-basics", label: "仕事で使えるプロンプト基礎" },
      { href: "/recipes/few-shot-email", label: "フューショット術レシピ" },
    ],
  },
  {
    slug: "hallucination-fact-check",
    title: "AI回答の要検証箇所を洗い出すハルシネーション対策チェック",
    summary: "数値・固有名詞・法規・断言を抜き出し、一次情報で確認すべきリストを作ります。",
    genre: "work",
    readingMinutes: 5,
    heroDiagramKey: "recipes/hallucination-fact-check",
    intro:
      "生成AIの回答には、もっともらしい誤り（ハルシネーション）が混ざることがあります。対外資料やメールに使う前に、数値・固有名詞・法規・断言箇所を洗い出し、一次情報で照合すべきリストを作っておくと、確認漏れを減らせます。",
    promptTitle: "要検証リスト作成プロンプト",
    prompt: `【役割】
あなたは社外公開前の文書をチェックする校閲担当者です。

【指示】
下記の文章から、事実確認が必要な箇所をすべて抜き出し、「要検証リスト」を作成してください。
正誤をあなたが判定するのではなく、人が一次情報で確認するためのリストにしてください。

【制約条件】
・対象：数値・日付、固有名詞（企業・製品・人名）、法令・制度、断定表現、引用・出典
・各項目に「確認すべき一次情報の種類」（公式サイト、法令原文、社内資料など）を添える
・対外的な影響が大きい順に並べる
・「正しい」「確認済み」とは判定しない

【出力形式】
| No | 該当箇所（原文抜粋） | 種類 | 確認すべき一次情報 | 優先度（高・中・低） |

【入力】
用途（例：顧客向け提案書）：
チェックしたい文章：`,
    steps: [
      "対外利用する前のAI回答や下書きを貼り、用途を書く",
      "優先度「高」から一次情報で照合し、確認結果を人が記録する",
      "誤りを修正し、参照した出典を本文または社内メモに残す",
    ],
    outputExample:
      "ビフォー：AIの回答をそのまま提案書に転記 → アフター：数値・制度名・断定表現など要検証箇所を優先度付きの表で把握",
    tips: [
      "このプロンプトは確認箇所の洗い出しを補助するもので、正誤の判定はできません。対外利用前には、必ず人が公式情報や原文と照合してください。",
      "同じAIに自分の回答を点検させると、誤りを見落とすことがあります。リストは見落としを減らす目安と考え、最終確認は一次情報で行いましょう。",
      "法令・料金・統計は改定や更新が多い情報です。確認した日付と参照先を記録しておくと、後日の見直しや社内レビューがスムーズになります。",
    ],
    relatedTerms: [
      { id: 7, title: "ハルシネーション" },
      { id: 8, title: "生成AI（ジェネレーティブAI）" },
      { id: 31, title: "プロンプト" },
    ],
    relatedLinks: [
      { href: "/guides/ai-risks", label: "導入前に押さえる5つのリスク" },
      { href: "/recipes/research-compare-memo", label: "調査・比較メモレシピ" },
      { href: "/recipes/long-text-summary", label: "長文要約レシピ" },
    ],
  },
  {
    slug: "shadow-ai-safe-check",
    title: "機密を貼らずにAI利用可否を整理するシャドーAI防止チェック",
    summary: "業務内容とデータの種類だけで、社内確認項目・利用可否チェック・申請メモを作ります。",
    genre: "work",
    readingMinutes: 5,
    heroDiagramKey: "recipes/shadow-ai-safe-check",
    intro:
      "業務でAIを使いたいとき、許可なく個人の無料アカウントに社内情報を入力すると、情報漏洩や社内ルール違反につながるおそれがあります。機密データは貼らず、業務内容とデータの種類だけを伝えて、利用前の確認項目と申請メモを整えましょう。",
    promptTitle: "AI利用前の確認・申請メモ作成プロンプト",
    prompt: `【役割】
あなたは社内のAI利用ルール整備を支援する情報システム担当者です。

【指示】
下記の「やりたい業務」と「扱うデータの種類」をもとに、AIを利用する前の確認資料を作成してください。
実データは入力しません。データの種類の情報だけで判断材料を整理してください。

【制約条件】
・個人の無料アカウントへ機密情報を入力しない前提で考える
・利用可否は断定せず、「社内ルール・管理者への確認が必要な点」として示す
・データの種類ごとに想定されるリスクを1行で添える
・申請メモは上長・情報システム部門がそのまま読める丁寧な文面にする

【出力形式】
1. 社内ルールで確認すべき項目（チェックボックス形式）
2. データ種類別の利用可否チェック表（データの種類／リスク／確認先）
3. 法人プラン・利用申請メモ（200字程度）

【入力】
やりたい業務（例：問い合わせ回答の下書き）：
扱うデータの種類（例：顧客の氏名、問い合わせ内容）：
使いたいAIツール（分かれば）：
所属部署・利用人数：`,
    steps: [
      "業務内容とデータの「種類」だけを書く（実データは書かない）",
      "確認項目を社内規程や情報システム部門の案内と照らし合わせる",
      "申請メモを上長に送り、承認された環境でのみ利用を始める",
    ],
    outputExample:
      "ビフォー：便利そうなので個人アカウントで試す → アフター：社内確認項目・データ別チェック表・法人プラン申請メモの3点セット",
    tips: [
      "入力欄に書くのは「顧客の氏名」「契約金額」のような種類名だけです。具体的な名前や数値を例として書き込んでいないか、送信前に見直しましょう。",
      "AIが示す利用可否は整理の補助にすぎません。最終判断は社内規程と情報システム部門・上長の承認に従い、自己判断で利用を始めないでください。",
      "法人プランでも、入力データの学習利用や保存期間の扱いは契約や設定によって異なります。申請時に管理画面の設定と利用規約も確認しましょう。",
    ],
    relatedTerms: [
      { id: 17, title: "シャドーAI" },
      { id: 56, title: "データプライバシー" },
      { id: 8, title: "生成AI（ジェネレーティブAI）" },
    ],
    relatedLinks: [
      { href: "/guides/ai-risks", label: "導入前に押さえる5つのリスク" },
      { href: "/recipes/safe-input-checklist", label: "安全入力チェック" },
      { href: "/recipes/data-privacy-masking", label: "伏せ字・仮名化ルール表レシピ" },
    ],
  },
  {
    slug: "data-privacy-masking",
    title: "生データを貼らずに作る伏せ字・仮名化ルール表と入力前確認シート",
    summary: "項目構成だけを伝えて、手元で置換するためのルール表と確認シートを作ります。",
    genre: "work",
    readingMinutes: 5,
    heroDiagramKey: "recipes/data-privacy-masking",
    intro:
      "顧客リストや見積書をAIで整理したいとき、実データをそのまま入力するのは避けたいところです。文書の項目構成だけを伝えて伏せ字・仮名化の置換ルール表と入力前確認シートを作れば、手元でデータを加工してから安全に活用できます。",
    promptTitle: "伏せ字・仮名化ルール設計プロンプト",
    prompt: `【役割】
あなたは個人情報・機密情報の取り扱いに詳しいデータ管理担当者です。

【指示】
下記の「文書の項目構成」をもとに、実データを伏せ字・仮名化するための置換ルール表と、AIへ入力する前の確認シートを作成してください。
実データは入力しません。項目名だけで設計してください。

【制約条件】
・項目ごとに「削除」「伏せ字」「仮名化」「範囲化（例：金額を価格帯に）」のいずれかを提案する
・仮名化は対応表が必要になるため、対応表の保管に関する注意を添える
・組み合わせによって個人や案件が特定されるおそれがある項目を指摘する
・置換作業は利用者が手元、または入力が学習に使われない設定の環境で行う前提で書く

【出力形式】
1. 置換ルール表（項目名／処理方法／置換例／理由）
2. 特定リスクのある項目の組み合わせ（箇条書き）
3. 入力前確認シート（チェックボックス形式・10項目以内）

【入力】
文書の種類（例：顧客管理表）：
項目構成（例：顧客名、案件金額、住所、担当者名、備考）：
AIで行いたい作業（例：傾向の要約）：`,
    steps: [
      "文書の種類と項目名だけを書く（実データは貼らない）",
      "ルール表に沿った実データの置換は、手元のファイルか学習オフ設定の環境で行う",
      "確認シートで固有情報が残っていないか点検し、加工済みデータだけをAIに渡す",
    ],
    outputExample:
      "ビフォー：顧客リストをそのまま貼ろうとする → アフター：項目別の置換ルール表＋特定リスクの指摘＋入力前チェック10項目",
    tips: [
      "実データの置換は、手元の表計算ソフトや、入力が学習に使われない設定を確認した環境で行います。置換前のデータはAIに貼り付けないでください。",
      "氏名を伏せても、住所・役職・金額の組み合わせで個人や案件が特定されることがあります。項目単体だけでなく組み合わせでも見直しましょう。",
      "仮名化の対応表（例：A社＝実在の社名）は元データと同じ扱いで保管します。AIへの入力や共有フォルダへの置きっぱなしは避けましょう。",
    ],
    relatedTerms: [
      { id: 56, title: "データプライバシー" },
      { id: 17, title: "シャドーAI" },
      { id: 31, title: "プロンプト" },
    ],
    relatedLinks: [
      { href: "/guides/ai-risks", label: "導入前に押さえる5つのリスク" },
      { href: "/recipes/shadow-ai-safe-check", label: "シャドーAI防止チェック" },
      { href: "/recipes/spreadsheet-data-cleanup", label: "表計算・データ整形レシピ" },
    ],
  },
  {
    slug: "apology-email-draft",
    title: "クレーム・お詫びメールの一次草案をAIで作る型",
    summary: "事実メモだけを渡して、未確定の補償や推測を省いた一次草案を作ります。",
    genre: "work",
    readingMinutes: 4,
    heroDiagramKey: "recipes/apology-email-draft",
    intro:
      "強い不満やトラブル対応のメールは、文面を考えるだけで手が止まりがちです。事実メモを整理して役割・指示・制約・出力形式を分けたプロンプトを使えば、角を立てずに一次草案を素早く作れます。",
    promptTitle: "クレーム・お詫びメール一次草案プロンプト",
    prompt: `【役割】
あなたは誠実で落ち着いたビジネス対応担当者です。

【指示】
下記の「事実メモ」をもとに、角が立たないお詫びメールの一次草案を作成してください。

【制約条件】
・事実と推測を混ぜず、未確定の補償や勝手な断定は書かない
・クッション言葉、謝罪、再発防止の姿勢を簡潔に含める
・相手を責める表現や過剰な言い訳は避ける

【出力形式】
・件名案（1つ）
・本文（300字前後）

【事実メモ】
・相手／関係性（例：取引先担当者／定例納品）：
・起きた事象と原因（確定分のみ）：
・現在の対応状況・次の連絡予定：`,
    steps: [
      "顧客名や契約番号などの固有名詞は伏せ、確定した事実メモだけを記入する",
      "プロンプトに貼り付けて件名案と300字前後の本文草案を生成する",
      "補償や責任範囲は空欄・社内判断のままにし、送信前に人が事実と温度感を確認する",
    ],
    outputExample:
      "ビフォー：納品資料が抜けてました。システム側の不備だと思います。すみません。 → アフター：件名「資料添付漏れのお詫びと再送のご連絡」＋事実と次の連絡予定を添えた300字前後の草案",
    tips: [
      "顧客名・社外秘・非公開の経緯は入力前に伏せ字へ置き換えてください。トラブル対応の文面でも情報漏洩リスクは同じです。",
      "返金・値引き・法的責任の帰属はAIに決めさせないでください。未確定の約束は空欄で残し、上長や窓口の方針に従いましょう。",
      "AIの敬語は整っていても、日付・数値・謝罪の深さが実態とズレることがあります。送信前に必ず自分の目で最終確認してください。",
    ],
    relatedTerms: [
      { id: 56, title: "データプライバシー" },
      { id: 17, title: "シャドーAI" },
      { id: 31, title: "プロンプト" },
    ],
    relatedLinks: [
      { href: "/recipes/data-privacy-masking", label: "伏せ字・仮名化ルール表と入力前確認シート" },
      { href: "/recipes/few-shot-email", label: "お手本メールで返信文を量産するフューショット術" },
      { href: "/recipes/safe-input-checklist", label: "情報漏洩を防ぐ「入れていい？」チェックリスト" },
    ],
  },
    {
    slug: "multi-pdf-diff-compare",
    title: "複数PDF・資料の横断比較と差分抽出をAIで時短する型",
    summary: "改定版や見積書などの複数資料を突き合わせ、変更点と確認論点を素早く抽出します。",
    genre: "efficiency",
    readingMinutes: 5,
    heroDiagramKey: "recipes/multi-pdf-diff-compare",
    intro:
      "規定の改定版や複数の見積PDFを見比べる作業は、目視だと見落としや疲労が起きがちです。比較軸と出力形式を指定したプロンプトを使えば、差分一覧と確認論点を短時間で整理できます。",
    promptTitle: "複数PDF・資料の横断比較と差分抽出プロンプト",
    prompt: `【役割】
あなたは資料精査とリスク確認に慣れた担当編集者です。

【指示】
提供した複数のPDF・資料を横断比較し、差分（追加・削除・変更・相違）を抽出してください。

【制約条件】
・資料に書かれていない推測は混ぜず、判断できない箇所は「要確認」と明記する
・数値、日付、条件、責任範囲の変化を優先して拾う
・原文の該当箇所（章・節・ページ目安）を添える

【出力形式】
1. 差分一覧表（項目｜資料A｜資料B｜変化種別｜該当箇所）
2. 確認すべき論点（箇条書き3点）

【入力】
比較対象の概要（例：旧規約PDFと改定案PDF）：
特に重視する項目（例：解約条件・支払期限・金額）：`,
    steps: [
      "比較したい資料を揃え、機密情報や個人情報の扱いに問題がないか確認する",
      "プロンプトに比較軸と出力形式を指定し、差分一覧表と論点3点を抽出する",
      "表形式の差分をもとに元PDFの該当ページを開き、数値や条件を最終照合する",
    ],
    outputExample:
      "ビフォー：2つのPDFを交互にスクロールして改定箇所を探す → アフター：変更項目・該当ページ付きの差分表＋確認論点3点",
    tips: [
      "社外秘や顧客情報が含まれるPDFは、入力前にマスキングするか学習オフ設定の環境を使ってください。図表が多いPDFは文字起こし漏れも起きやすくなります。",
      "AIが作った差分表は「当たりをつけるための下書き」として扱い、金額・期限・免責条項は必ず元資料の該当ページで突き合わせてください。",
      "数十ページ超の資料を丸ごと渡すと要点が埋もれることがあります。章立てごとに分割するか、改定履歴がある箇所から段階的に比較しましょう。",
    ],
    relatedTerms: [
      { id: 3, title: "RAG (検索拡張生成)" },
      { id: 7, title: "ハルシネーション" },
      { id: 56, title: "データプライバシー" },
    ],
    relatedLinks: [
      { href: "/recipes/long-text-summary", label: "長文・記事・資料を1分で要点化する要約プロンプト" },
      { href: "/recipes/research-compare-memo", label: "リサーチ結果の比較メモを構造化する型" },
      { href: "/recipes/data-privacy-masking", label: "生データを貼らずに作る伏せ字・仮名化ルール表と入力前確認シート" },
    ],
  },
] as const;

export function recipePath(slug: string): string {
  return `/recipes/${slug}`;
}

export function getRecipe(slug: string): Recipe | undefined {
  return RECIPES.find((item) => item.slug === slug);
}

export function getAllRecipes(): readonly Recipe[] {
  return RECIPES;
}

export function countRecipesByGenre(
  recipes: readonly Recipe[],
): Record<RecipeGenreFilter, number> {
  const counts: Record<RecipeGenreFilter, number> = {
    all: recipes.length,
    work: 0,
    efficiency: 0,
    daily: 0,
    mastery: 0,
  };
  for (const recipe of recipes) {
    counts[recipe.genre] += 1;
  }
  return counts;
}

export function filterRecipesByGenre(
  recipes: readonly Recipe[],
  genre: RecipeGenreFilter,
): readonly Recipe[] {
  if (genre === "all") return recipes;
  return recipes.filter((recipe) => recipe.genre === genre);
}
