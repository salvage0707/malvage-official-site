export interface CaseStudyLink {
  label: string;
  url: string;
}

export interface CaseStudy {
  id: string;
  eyebrow: string;
  title: string;
  problem: string;
  role: string;
  outcome: string;
  tags: string[];
  links: CaseStudyLink[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "ai-development-tools",
    eyebrow: "AI開発ツール",
    title: "AI開発ツールの導入検証と運用整理",
    problem:
      "エラー調査や開発補助をAIに任せたいが、何をどこまで任せられるか、チームでどう運用するかが分かりにくい。",
    role: "開発リードの立場から、DevinやClaudeなどのAI開発ツールの導入検証、利用範囲の整理、運用上の論点洗い出しを実施。",
    outcome:
      "エラー調査やチーム利用の知見を公開し、AIツール導入の判断材料や運用設計の参考になる情報を発信。",
    tags: ["AI導入", "開発プロセス", "チーム運用"],
    links: [
      {
        label: "Devinを使った調査事例",
        url: "https://zenn.dev/smartcamp/articles/77a4b99f032069",
      },
      {
        label: "Claude Teamの機能整理",
        url: "https://zenn.dev/smartcamp/articles/a6e7078b82f247",
      },
    ],
  },
  {
    id: "team-ownership",
    eyebrow: "チーム運営",
    title: "プロジェクトが迷子にならないオーナー制度",
    problem:
      "プロジェクトの責任者が曖昧だと、意思決定やタスクの優先順位づけが滞りやすい。",
    role: "開発リードとして、オーナー制度の運用設計と導入を進め、チームで再現できる形に整理。",
    outcome:
      "制度の目的や運用方法を公開記事としてまとめ、開発プロセス改善の知見として共有。",
    tags: ["開発リード", "プロセス改善", "ドキュメント"],
    links: [
      {
        label: "オーナー制度の記事",
        url: "https://zenn.dev/smartcamp/articles/059e79639797b1",
      },
    ],
  },
  {
    id: "notion-md-converter",
    eyebrow: "OSS開発",
    title: "notion-md-converterの開発・公開",
    problem:
      "Notionに書いた技術記事やドキュメントを、ZennやQiitaなど各サービス向けMarkdownに直す手間がある。",
    role: "課題設定からライブラリ設計、実装、公開、デモサイト作成、継続改善までを個人で担当。",
    outcome:
      "OSSとして公開し、デモサイトと複数の解説記事で利用方法を提示。実用性と継続保守を両立。",
    tags: ["TypeScript", "OSS", "0→1開発"],
    links: [
      {
        label: "GitHubリポジトリ",
        url: "https://github.com/salvage0707/notion-md-converter",
      },
      {
        label: "デモサイト",
        url: "https://nmc-demo.malvageee.com/",
      },
      {
        label: "公開記事",
        url: "https://zenn.dev/smartcamp/articles/568610b015fc20",
      },
    ],
  },
];
