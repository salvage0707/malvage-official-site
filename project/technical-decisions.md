# 技術的な決定事項

## 技術スタック

### フレームワーク

- **TanStack Start**: SSR・サーバー関数
- **TanStack Router**: ファイルベースルーティング
- **React**: 19系
- **TypeScript**: 6系

### 実行環境

- **Cloudflare Workers**: 本番実行環境
- **@cloudflare/vite-plugin**: ViteアプリのWorkers実行
- **Wrangler**: デプロイ CLI

### スタイリング

- **Tailwind CSS**: v4
- **shadcn/ui系コンポーネント**: 必要なものだけを `src/components/ui/` に配置
- **lucide-react**: アイコン

### 開発ツール

- **Biome**: lint / format
- **pnpm**: パッケージマネージャー

## アーキテクチャ

### レンダリング戦略

**SSRを基本とする**

- トップページをCloudflare Workers上でSSRする
- Zenn RSSをサーバーサイドで取得し、最新記事をActivityへ反映する
- データベースやCMSは使わない

### 理由

- Zenn記事を再デプロイなしで更新できる
- 今後GitHub APIなど外部データを追加しやすい
- 静的配信のみの構成より運用の幅が広い
- 小さなサイトなのでWorkersのコスト・運用負荷を抑えられる

## コンテンツ管理

### Activity

`src/data/activities.json` に静的なActivityを保持する。プロジェクトとニュースはこのファイルで管理する。

Zenn記事は `https://zenn.dev/salvage0707/feed` から取得する。RSS取得に成功した場合はRSS側を優先し、静的データ内の重複記事は除外する。取得失敗時は静的データだけで表示する。

### サイト情報

`src/data/site.ts` にサイトURL、サイト名、説明文を集約する。SEOメタデータとJSON-LDはこの値を使う。

## SEO

- `src/routes/index.tsx` の `head` で title / description / canonical / OGP / Twitter Card / JSON-LD を設定する
- OGP画像は静的な `public/opengraph-image.png` を使う
- robots.txt と sitemap.xml は `public/` 配下の静的ファイルで配信する

## フォント

Google Fontsを `display=swap` で読み込む。フォントファイル自体はpreloadせず、preconnectとstylesheetだけを使う。これは日本語フォントの不要なpreloadを避けた既存方針を引き継ぐため。

## デプロイ

### プラットフォーム

**Cloudflare Workers**

- `pnpm deploy` で `vite build` 後に `wrangler deploy` を実行する
- デプロイにはCloudflare認証が必要
- カスタムドメイン `malvageee.com` の切り替えは別途実施する

### 環境変数

現時点で必須の環境変数はない。外部APIトークンが必要な機能を追加する場合はWrangler secretまたは環境変数で管理する。
