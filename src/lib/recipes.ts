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
