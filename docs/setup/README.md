# Setup Guide

このテンプレートから新しいアプリケーションを構築する際の手順。

## 1. ツールの準備

[mise](https://mise.jdx.dev/) を使っている場合は自動で揃う（`mise.toml` 参照）。

```bash
mise install   # Node.js / pnpm
```

## 2. 依存インストール

```bash
pnpm install              # prepare で lefthook、postinstall で Prisma Client が生成される
pnpm exec wrangler types  # worker-configuration.d.ts（型チェックに必要）
```

## 3. アプリ名の変更

アプリ名は全ファイルで `tanstack-start-app` に統一してあるため、一括置換するだけでよい。

```bash
grep -rl tanstack-start-app --exclude-dir=node_modules --exclude-dir=dist . \
  | xargs sed -i '' 's/tanstack-start-app/<新しいアプリ名>/g'
```

置換対象: `package.json` / `wrangler.jsonc`（staging は `-staging` サフィックス付き）/ `.cta.json` / `src/routes/__root.tsx` の `title` / ドキュメント類。

`README.md` のタイトル・説明文は別途書き換える。

## 4. 動作確認

この時点でサンプル実装（`Post`）が入った状態で全部通る。
D1・Prisma・workerd の配線が壊れていないことをここで確認する。

```bash
pnpm db:migrate  # ローカル D1 に migration 適用
pnpm dev         # http://localhost:3000（/api/health が 200 を返す）
pnpm test        # テスト
pnpm typecheck   # 型チェック
```

## 5. サンプル実装の削除

各層の書き方を示すサンプル（`Post`）が入っている。
自分のモデルを作る前に削除・差し替えする。対象ファイルの一覧と手順:

→ [src/server/README.md](../../src/server/README.md#サンプル実装について)

サンプルのコードは先頭に `// [サンプル]` コメントが付いているので `grep -rn "\[サンプル\]" src prisma` で洗い出せる。
書き方のリファレンスは [server-backend.md](../server-backend.md) / [testing.md](../testing.md) にコード例として残る。

## 6. D1 データベースの作成

Cloudflare 上に D1 を作り、`wrangler.jsonc` の `database_id`（`REPLACE_WITH_*`）を差し替える。

```bash
wrangler d1 create <アプリ名>-staging-db
wrangler d1 create <アプリ名>-prod-db
```

スキーマ変更フローは [server-backend.md](../server-backend.md#prisma-運用) 参照。

## 7. デプロイ設定

Cloudflare Workers の認証・環境構成・デプロイ手順は個別ドキュメント参照。

→ [cloudflare-workers.md](cloudflare-workers.md)
