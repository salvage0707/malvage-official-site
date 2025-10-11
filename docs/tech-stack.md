# 技術スタック

このドキュメントでは、プロジェクトで使用している技術スタックとそのバージョン情報を記載します。

## バージョン情報

### コアフレームワーク
- **Next.js**: 15.5.4 (App Router)
- **React**: 19.1.0
- **TypeScript**: 5

### スタイリング
- **Tailwind CSS**: v4
- **tw-animate-css**: 1.4.0
- **class-variance-authority**: 0.7.1
- **tailwind-merge**: 3.3.1

### 開発ツール
- **Biome**: 2.2.0 (linting and formatting)
- **pnpm**: 9.13.2 (package manager)

### UIライブラリ
- **lucide-react**: 0.545.0 (icons)

## 技術選定の理由

### Next.js 15 + React 19
- App Routerによる最新のReactアーキテクチャ
- Server ComponentsとServer Actionsによるパフォーマンス最適化
- Turbopackによる高速な開発体験

### Tailwind CSS v4
- ユーティリティファーストによる高速な開発
- PostCSSプラグインによる統合
- OKLCHカラー空間によるモダンなカラー管理

### Biome
- ESLintとPrettierの代替として高速
- 設定ファイルが1つで管理が容易
- Next.jsとReactのrecommendedルールをサポート

### pnpm
- npm/yarnより高速なインストール
- ディスク容量の節約
- より厳密な依存関係管理

## 設定ファイル

### TypeScript (tsconfig.json)
- `@/*`パスエイリアス設定
- Strict mode有効
- Next.jsプラグイン統合

### Biome (biome.json)
- インデント: スペース2個
- Git統合有効
- インポート自動整理有効
- Next.js/Reactのrecommendedルール適用

### Tailwind (globals.css)
- インラインテーマ設定
- ライト/ダークモード対応
- shadcn/ui互換のデザイントークン
