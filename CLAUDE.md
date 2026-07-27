# CLAUDE.md

## Project Overview

malvageee の公式サイト（プロフィール・活動タイムライン）。
TanStack Start + React 19 で構築（tanstack-start-template ベース）。
Cloudflare Workers にデプロイし、DB は D1（Prisma + `@prisma/adapter-d1`）。
外部向け API は Hono コントローラーで受ける。
サイトの企画・要件ドキュメントは `project/` に置いている。

## Tech Stack

- **Language**: TypeScript 6
- **Deploy**: Cloudflare Workers
- **Linter/Formatter**: oxlint / oxfmt
- **Package Manager**: pnpm 11

## Commands

- `pnpm dev` — 開発サーバー起動（port 3000）
- `pnpm test` — テスト実行
- `pnpm check` — lint + format チェック
- `pnpm check:fix` — lint + format 自動修正
- `pnpm typecheck` — 型チェック
- `pnpm deploy:staging` — ビルド + Cloudflare Workers（staging）デプロイ
- `pnpm deploy:prod` — ビルド + Cloudflare Workers（production）デプロイ
- `pnpm db:generate` — Prisma Client 生成（`src/generated/prisma`。postinstall でも実行）
- `pnpm db:new <name>` — migration SQL 生成（スキーマ差分から。目視レビュー必須）
- `pnpm db:migrate` — ローカル D1 に migration 適用
- `pnpm db:console "<SQL>"` — ローカル D1 に SQL を実行

型チェックには生成物が要る。クローン直後は `pnpm install`（postinstall で Prisma Client 生成）と
`pnpm exec wrangler types`（`worker-configuration.d.ts`）を実行する。

## Path Alias

`#/*` → `./src/*`

## Architecture Summary

フロントはフィーチャーベース、バックエンド（`src/server/`）はレイヤード。守る原則は3つだけ:

1. ビジネスロジック・データアクセスは `src/server/` に置き、UI からは Server Functions 経由でのみ触る（`features/` は表示専用）
2. 依存は一方向: `routes → features → shared`（`shared` は上位を import しない、feature 間 import も禁止）。
   `server/` 内も `controllers → usecases → repositories / domains`
3. まずコロケーション、2箇所以上で使うなら昇格（features / shared は最初から作らない）

server/client の境界は TanStack Start（Server Functions + import-protection）が担保するため、境界強制 lint は使わない。

詳細: [docs/architecture.md](docs/architecture.md) / [docs/server-backend.md](docs/server-backend.md)

## File Naming

- ケバブケース統一（`post-card.tsx`, `use-post-form.ts`）
- サーバー専用ファイルは `.server.ts`（`list-posts.server.ts`, `db.server.ts`）。
  `src/middleware/` と `server/domains/` は例外で付けない
- Server Function / queryOptions: `<feature>.queries.ts` / `<feature>.mutations.ts`
- テスト: コンポーネントは `*.test.tsx`、それ以外は `*.test.ts`
- Zod スキーマはクライアント共用するため `.server` 不要
- migration: `migrations/YYYYMMDDHHMMSS_<name>.sql`（連番は使わない）

## Key Rules

- 依存方向は `routes → features → shared`（逆方向・横方向は禁止、feature 間 import も禁止）
- ビジネスロジック・集計は `server/usecases/`、DB アクセスは `server/repositories/`、pure は `server/domains/`
- controller は計算禁止（認証 + body 読み + useCase 呼び出し + HTTP レスポンスのみ）。**service 層は作らない**
- features に集計・pivot・0埋めを書かない（useCase が完成 DTO を返す）
- repository は `db` を引数で受け取る（DI コンテナは使わない）。useCase が `getDb()` で解決して渡す
- TanStack Start ミドルウェアは `src/middleware/`（`.server` なし・サーバーコードは動的 import）
- クライアントから `src/server/` / DB を直接 import しない（Server Functions 経由）
- per-component の `index.ts` バレルは作らない（直 import）。feature の公開 `index.ts` は任意
- コロケーション基軸: 1画面専用 → `routes` 内 or `features/<feature>/` ／ 汎用 → `shared/ui`・`shared/hooks`・`shared/lib`
- `routeTree.gen.ts` は自動生成。手動編集禁止
- Zod スキーマは使う場所に同居。2箇所以上で使う場合のみ切り出す（詳細: [docs/validation.md](docs/validation.md)）
- データフェッチは `useSuspenseQuery` を第一選択。`invalidateQueries` は return する（詳細: [docs/query.md](docs/query.md)）
- テストは DB をモックせず本物の D1 に対して書く（詳細: [docs/testing.md](docs/testing.md)）

## Verification

- 実装後は `pnpm test` と `pnpm typecheck` を実行し、全テスト通過+型エラーゼロを確認する
- 単一ファイルテスト: `pnpm test src/path/to/file.test.ts`
- コミット時に lefthook が format / lint / typecheck を自動実行する
