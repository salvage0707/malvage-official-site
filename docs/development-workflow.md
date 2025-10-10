# 開発ワークフロー

このドキュメントでは、日常的な開発作業で使用するコマンドとワークフローを説明します。

## 基本コマンド

### 開発サーバーの起動
```bash
pnpm dev
```
- Turbopackを使用した高速な開発サーバー
- http://localhost:3000 でアクセス
- ファイル変更時に自動リロード

### ビルド
```bash
pnpm build
```
- Turbopackを使用した本番用ビルド
- 最適化されたバンドルを生成
- ビルドエラーがないか確認

### 本番サーバーの起動
```bash
pnpm start
```
- ビルド後のアプリケーションを起動
- 本番環境と同じ動作を確認

### コード品質チェック

#### Lintチェック
```bash
pnpm lint
```
- Biomeによるコードチェック
- コーディング規約違反を検出

#### フォーマット
```bash
pnpm format
```
- Biomeによる自動フォーマット
- インデントやスタイルを統一

## 開発フロー

### 1. 機能開発
1. 開発サーバーを起動: `pnpm dev`
2. コードを編集
3. ブラウザで動作確認
4. 必要に応じてコンポーネント追加

### 2. コード品質の確認
コミット前に必ず実行:
```bash
pnpm format  # コードフォーマット
pnpm lint    # Lintチェック
pnpm build   # ビルドエラー確認
```

### 3. コミット
- わかりやすいコミットメッセージを書く
- 関連する変更をまとめてコミット

## スタイリング

### Tailwind CSSの使用
- ユーティリティクラスで直接スタイリング
- 条件付きクラスには`cn()`ユーティリティを使用
- カスタムスタイルは`globals.css`で定義

### cn()ユーティリティの使用
```typescript
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  condition && "conditional-class",
  variant === "primary" && "primary-class"
)} />
```

## コンポーネント開発

### Server Component (デフォルト)
```tsx
// src/app/page.tsx
export default function Page() {
  // サーバーサイドで実行
  return <div>...</div>
}
```

### Client Component
```tsx
// src/components/Button.tsx
"use client"

export function Button() {
  // クライアントサイドで実行
  // useState, useEffectなどが使用可能
  return <button>...</button>
}
```

## パスエイリアス

`@/*`を使用してクリーンなインポート:
```typescript
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"
```

## トラブルシューティング

### ビルドエラー
1. `pnpm build`でエラー内容を確認
2. TypeScriptの型エラーを修正
3. 再度ビルド

### Lintエラー
1. `pnpm lint`でエラー確認
2. `pnpm format`で自動修正可能なものは修正
3. 手動で残りを修正

### 依存関係の問題
```bash
# node_modulesを削除して再インストール
rm -rf node_modules
pnpm install
```
