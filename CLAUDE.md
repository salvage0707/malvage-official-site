# CLAUDE.md

このファイルは、Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイダンスを提供します。

## 技術スタック

* Next.js 15.5.4 (App Router)
* React 19.1.0
* TypeScript 5
* Tailwind CSS v4 with tw-animate-css
* Biome 2.2.0 (linting and formatting)
* pnpm 9.13.2 (package manager)
* class-variance-authority and tailwind-merge (styling utilities)
* lucide-react (icons)

## よく使うコマンド

### 開発サーバーの起動
```bash
pnpm dev
```
Turbopackを使用した開発サーバーを http://localhost:3000 で起動します

### ビルド
```bash
pnpm build
```
Turbopackを使用して本番用ビルドを作成します

### 本番サーバーの起動
```bash
pnpm start
```
ビルド後に本番サーバーを起動します

### Lintチェック
```bash
pnpm lint
```
Biomeによるコードチェックを実行します

### フォーマット
```bash
pnpm format
```
Biomeを使用してコードを自動フォーマットします

## アーキテクチャ概要

### プロジェクト構造
* `src/app/` - Next.js App Routerのページとレイアウト
  * `layout.tsx` - Geistフォント設定を含むルートレイアウト
  * `page.tsx` - トップページ
  * `globals.css` - Tailwind設定とテーマ定義を含むグローバルスタイル
* `src/lib/` - 共通ユーティリティ
  * `utils.ts` - クラス名マージ用の`cn()`関数などのヘルパー関数

### パスエイリアス
* `@/*` は `./src/*` にマップされ、クリーンなインポートを実現

### スタイリングアプローチ
* スタイリングにはTailwind CSSのユーティリティクラスを使用
* 条件付きクラス名とTailwindクラスのマージには`@/lib/utils`の`cn()`ユーティリティを使用
* カスタムスタイルは`globals.css`で`@layer`ディレクティブを使用して定義
* カラーシステムはOKLCHカラー空間とセマンティックトークンを使用（shadcn/ui互換）
* カスタムバリアントでライト/ダークモードをサポート

### コンポーネントパターン
* App RouterではServer Componentがデフォルト
* クライアントサイドのインタラクティビティが必要な場合は`"use client"`ディレクティブを使用
* フォント読み込みはnext/fontを使用してGeist SansとGeist Monoで処理

## コードスタイル

* **インデント**: スペース2個（Biomeで強制）
* **インポート整理**: Biomeによる自動整理
* **TypeScript**: Strict mode有効
* コミット前に必ず`pnpm format`と`pnpm lint`を実行
