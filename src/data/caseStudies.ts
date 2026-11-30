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
      "AIに調査や開発補助を任せたいが、活用範囲や運用方法が決められない。",
    role: "DevinやClaudeの導入検証、利用範囲の整理、運用上の論点洗い出しを実施。",
    outcome: "導入判断や運用設計に使える知見を公開記事として整理。",
    tags: ["AI導入", "開発プロセス"],
    links: [
      {
        label: "Devinの調査事例",
        url: "https://zenn.dev/smartcamp/articles/77a4b99f032069",
      },
      {
        label: "Claude Teamの整理",
        url: "https://zenn.dev/smartcamp/articles/a6e7078b82f247",
      },
    ],
  },
  {
    id: "team-ownership",
    eyebrow: "チーム運営",
    title: "プロジェクトが迷子にならないオーナー制度",
    problem: "責任者が曖昧だと、意思決定や優先順位づけが滞りやすい。",
    role: "開発リードとして、オーナー制度の運用設計と導入を推進。",
    outcome: "制度の目的や運用方法を、再現できる公開記事として整理。",
    tags: ["開発リード", "プロセス改善"],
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
    problem: "Notionの内容を各サービス向けMarkdownに変換する手間がある。",
    role: "ライブラリ設計、実装、公開、デモサイト作成、継続改善までを担当。",
    outcome: "OSSとして公開し、デモサイトと解説記事で利用方法を提示。",
    tags: ["TypeScript", "0→1開発"],
    links: [
      {
        label: "GitHub",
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
