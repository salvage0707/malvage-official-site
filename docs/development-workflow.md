# 開発ワークフロー

このドキュメントでは、日常的な開発作業で使用するコマンドとワークフローを説明します。

## 基本コマンド

### 開発サーバーの起動

```bash
pnpm dev
```

- Vite の開発サーバーが起動します
- http://localhost:3000 でアクセスできます
- Cloudflare Workers に近い実行環境でSSRを確認できます

### ビルド

```bash
pnpm build
```

- Cloudflare Workers 向けにクライアント・サーバーをビルドします
- 出力先は `dist/` です

### プレビュー

```bash
pnpm build
pnpm preview
```

- 本番ビルド後の動作をローカルで確認します

### コード品質チェック

```bash
pnpm lint       # Biome
pnpm typecheck  # TypeScript
pnpm check      # 両方実行
```

### フォーマット

```bash
pnpm format
```

### Cloudflare Workers へのデプロイ

```bash
pnpm deploy:staging  # staging Worker
pnpm deploy:prod     # production Worker + malvageee.com
```

- `wrangler login`、または `CLOUDFLARE_ACCOUNT_ID` と `CLOUDFLARE_API_TOKEN` の設定が必要です
- Vercelからの切替手順は `docs/cloudflare-cutover-plan.md` を参照してください

## 開発フロー

1. `pnpm dev` で開発サーバーを起動する
2. コードを編集する
3. ブラウザで動作確認する
4. コミット前に `pnpm format` と `pnpm check` を実行する

## ルーティング

`src/routes/` 配下がファイルベースルーティングの対象です。

- `src/routes/__root.tsx`: ルートレイアウト、共通head、エラー/404
- `src/routes/index.tsx`: トップページ
- `src/routeTree.gen.ts`: 自動生成ファイル（直接編集しない）

## データ取得

Zenn記事は `src/lib/activities.ts` のサーバー関数でRSSから取得します。クライアントから直接Zennへfetchしないため、CORSの影響を受けません。

## スタイリング

- Tailwind CSSのユーティリティクラスを使用します
- 条件付きクラスには `cn()` を使用します
- テーマと共通スタイルは `src/styles.css` に定義します

```tsx
import { cn } from "@/lib/utils";

<div className={cn("base-class", condition && "conditional-class")} />;
```

## パスエイリアス

`@/*` と `#/*` はどちらも `src/*` を指します。

## トラブルシューティング

### 依存関係の問題

```bash
rm -rf node_modules
pnpm install
```

### 生成ファイルの不整合

`src/routeTree.gen.ts` はViteの開発サーバーまたはビルド時に再生成されます。直接編集せず、ルートファイル側を修正してください。
