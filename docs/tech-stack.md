# 技術スタック

このドキュメントでは、プロジェクトで使用している技術スタックを記載します。

## コアフレームワーク

- **TanStack Start**: 1.170系（SSR・サーバー関数）
- **TanStack Router**: 1.170系（ファイルベースルーティング）
- **React**: 19系
- **TypeScript**: 6系

## ホスティング・ビルド

- **Cloudflare Workers**: 本番実行環境
- **@cloudflare/vite-plugin**: Workers 上での Vite アプリ実行
- **Wrangler**: Workers デプロイ CLI
- **Vite**: 8系

## スタイリング

- **Tailwind CSS**: v4
- **class-variance-authority**: コンポーネントバリアント管理
- **tailwind-merge / clsx**: クラス名合成
- **lucide-react**: アイコン

## 開発ツール

- **Biome**: 2.2.0（lint / format）
- **pnpm**: パッケージマネージャー

## 外部データ

- **Zenn RSS**: `https://zenn.dev/salvage0707/feed`
  - サーバー関数で取得し、Activity の記事情報を自動更新
  - 1時間のメモリキャッシュを使用
  - 取得失敗時は `src/data/activities.json` にフォールバック

## 技術選定の理由

### TanStack Start + Cloudflare Workers

- SSRにより最新のZenn記事をビルドし直さず表示できる
- Workers上で外部RSSをサーバーサイド取得できる
- 静的配信だけでなく、今後の動的機能追加にも対応できる
- Viteベースで開発・ビルドが高速

### Tailwind CSS v4

- ユーティリティファーストによる高速な開発
- OKLCHカラー空間によるモダンなカラー管理
- shadcn/ui互換のデザイントークンを利用できる

### Biome

- ESLintとPrettierの代替として高速
- 設定ファイルが1つで管理しやすい
