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
      "Webサイト・Webアプリの新規開発や改修を行います。受託に近い形で、実装の手が足りないチームを支えます。",
    bestFor: ["開発メンバー不足", "改善を進める実装担当がほしい"],
    items: [
      "Web開発・改修",
      "既存システムの改善・移行",
      "運用しやすい構成への改善",
      "引き継ぎしやすいドキュメント整備",
    ],
    note: "小さな改善から継続的な開発まで、状況に合わせて関わり方を相談できます。",
  },
  {
    id: "advisory",
    title: "技術顧問",
    summary:
      "開発リードの経験をもとに、技術選定、レビュー、運用改善を支援します。",
    bestFor: ["技術判断を相談したい", "外部レビュアーがほしい"],
    items: [
      "技術選定・アーキテクチャの相談",
      "開発プロセスやタスク運用の改善",
      "AI開発ツールの導入・運用支援",
      "コードレビュー・設計レビュー",
    ],
    note: "社内に専任の開発組織がない会社や、小規模な開発チームを主な対象にしています。",
  },
];
