export interface Service {
  id: "development" | "advisory";
  title: string;
  summary: string;
  bestFor: string[];
  items: string[];
  note: string;
}

export const services: Service[] = [
  {
    id: "development",
    title: "開発支援",
    summary:
      "受託に近い形で、機能開発や既存システムの改善を実装面から支援します。",
    bestFor: ["開発メンバーが不足している", "改善を進める実装担当がほしい"],
    items: [
      "React/TypeScript中心の機能開発",
      "フロントエンド改善、移行、テスト整備",
      "Cloudflare Workersなどの構成改善",
      "運用しやすさを意識したドキュメント整備",
    ],
    note: "小さな改善から継続的な開発まで、状況に合わせて関わり方を相談できます。",
  },
  {
    id: "advisory",
    title: "技術顧問",
    summary:
      "開発リードの経験をもとに、技術判断や開発の進め方を現場寄りの視点で支えます。",
    bestFor: ["技術判断を相談したい", "外部レビュアーがほしい"],
    items: [
      "技術選定・アーキテクチャの相談",
      "開発プロセスやタスク運用の改善",
      "AI開発ツールの導入・運用支援",
      "コードレビュー・設計レビュー",
    ],
    note: "CTO代行ではなく、自社開発メンバーやリーダーの経験をもとにした実務寄りのサポートです。",
  },
];
