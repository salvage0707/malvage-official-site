# malvage-official-site

malvageee の公式サイト（プロフィール・活動タイムライン）。
[tanstack-start-template](https://github.com/salvage0707/tanstack-start-template) をベースにした TanStack Start + React 19 構成。
Cloudflare Workers へのデプロイを前提とし、機能（ドメイン）単位でコードをまとめる **フィーチャーベース** の構成を採用している。

## Tech Stack

- **Language**: TypeScript 6
- **Framework**: TanStack Start / TanStack Router / TanStack Query v5
- **UI**: React 19（React Compiler 有効）
- **Styling**: Tailwind CSS v4
- **Validation**: Zod v4（Standard Schema）
- **Deploy**: Cloudflare Workers（Wrangler / Cloudflare Vite plugin）
- **Linter / Formatter**: oxlint / oxfmt
- **Test**: Vitest / Testing Library
- **Git Hooks**: lefthook
- **Package Manager**: pnpm 11
- **DB**: Prisma Next（Prisma 8）を採用予定

## Getting Started

Node / pnpm のバージョンは `mise.toml` で管理している（Node 26.3.0 / pnpm 11.6.0）。

```bash
pnpm install
pnpm dev      # 開発サーバー起動（http://localhost:3000）
```

## Commands

| Command                | 説明                                 |
| ---------------------- | ------------------------------------ |
| `pnpm dev`             | 開発サーバー起動（port 3000）        |
| `pnpm build:staging`   | staging ビルド                       |
| `pnpm build:prod`      | production ビルド                    |
| `pnpm preview`         | ビルド結果のプレビュー               |
| `pnpm test`            | テスト実行（Vitest）                 |
| `pnpm typecheck`       | 型チェック（oxlint --type-check）    |
| `pnpm lint`            | lint（oxlint）                       |
| `pnpm format`          | フォーマット（oxfmt）                |
| `pnpm check`           | lint + format チェック               |
| `pnpm check:fix`       | lint + format 自動修正               |
| `pnpm generate-routes` | ルートツリーの生成（`tsr generate`） |
| `pnpm deploy:staging`  | ビルド + staging 環境へデプロイ      |
| `pnpm deploy:prod`     | ビルド + production 環境へデプロイ   |

コミット時に lefthook が format / lint / typecheck を自動実行する。

## Path Alias

`#/*` → `./src/*`

## Architecture

機能（ドメイン）単位でコードをまとめる。守る原則は3つだけ。

1. ビジネスロジック・データアクセスはサーバー専用コード（`*.server.ts` / `server/`）に置き、UI からは Server Functions 経由でのみ触る
2. 依存は一方向: `routes → features → shared`（`shared` は上位を import しない、feature 間 import も禁止）
3. まずコロケーション、2箇所以上で使うようになったら昇格（features / shared は最初から作らない）

server/client の境界は TanStack Start（Server Functions + import-protection）が自動で守るため、境界強制 lint は使わない。

### Directory Structure

```
src/
├── routes/                       # ルーティング定義。loaderで取得、componentは薄く
│   └── api/                      # 外部向け API（任意）
├── features/                     # 機能（ドメイン）単位
│   └── <feature>/
│       ├── components/           # 機能専用コンポーネント
│       ├── hooks/                # 機能専用フック（useMutation ラッパー等）
│       ├── <feature>.queries.ts  # GET用 Server Function + queryOptions
│       ├── <feature>.mutations.ts# 更新系 Server Function（任意）
│       ├── <feature>.server.ts   # サーバー専用ロジック（業務・データアクセス）
│       └── schema.ts             # Zod スキーマ（同居、複数利用ならここ）
├── shared/                       # 横断的な共通基盤
│   ├── ui/                       # 共有UIコンポーネント
│   ├── hooks/                    # 共有フック
│   └── lib/                      # 純粋ユーティリティ・クライアント設定
├── server/                       # 横断的サーバー基盤（必要時）: db / auth / middleware
├── router.tsx
├── styles.css
└── routeTree.gen.ts              # 自動生成（編集禁止）
```

### Layer Dependencies

```
routes → features → shared
              └────→ server（Server Functions 経由のサーバー専用コード）
```

- **feature 間の import は禁止**（共有は `shared/` へ降ろすか `routes/` 側で合成）
- クライアントは `*.server.ts` / DB を直接 import しない。Server Functions 経由で取得する
- 横断的に利用可能: `shared/lib/`、`server/`（サーバー専用）

### Colocation Rules

- 1画面でしか使わない → `routes/` 内 or `features/<feature>/` に置く
- 複数箇所で再利用するドメイン単位 → `features/<feature>/` に切り出す
- 汎用・ドメイン非依存 → `shared/ui/`・`shared/hooks/`・`shared/lib/` に昇格
- ビジネスロジック・データアクセスはサーバー専用コードに置く
- per-component の `index.ts` バレルは作らない（直 import）
- Zod スキーマは使う場所に同居。2箇所以上で使う場合のみ切り出す

## File Naming

- ケバブケース統一（`post-card.tsx`, `use-post-form.ts`）
- サーバー専用ファイルは `.server.ts`（`posts.server.ts`, `db.server.ts`）
- Server Function / queryOptions: `<feature>.queries.ts` / `<feature>.mutations.ts`
- テスト: コンポーネントは `*.test.tsx`、それ以外は `*.test.ts`
- Zod スキーマはクライアント共用するため `.server` 不要

## Documentation

| ドキュメント                                                         | 内容                                               |
| -------------------------------------------------------------------- | -------------------------------------------------- |
| [docs/architecture.md](docs/architecture.md)                         | 設計思想・ディレクトリ構成・レイヤー依存           |
| [docs/routes.md](docs/routes.md)                                     | ルーティング規約・API ルート                       |
| [docs/server-functions.md](docs/server-functions.md)                 | Server Functions（クライアントとサーバーの入口）   |
| [docs/server-backend.md](docs/server-backend.md)                     | サーバー専用コード（業務ロジック・データアクセス） |
| [docs/query.md](docs/query.md)                                       | TanStack Query / データフェッチ / SSR              |
| [docs/validation.md](docs/validation.md)                             | Zod バリデーション配置ルール                       |
| [docs/frontend-components.md](docs/frontend-components.md)           | コンポーネント・フックの配置                       |
| [docs/setup/README.md](docs/setup/README.md)                         | テンプレートからのセットアップ手順                 |
| [docs/setup/cloudflare-workers.md](docs/setup/cloudflare-workers.md) | Cloudflare Workers のセットアップ・デプロイ        |

## Deploy to Cloudflare Workers

Cloudflare Vite plugin（`vite.config.ts`）と `wrangler.jsonc` を使用する。

`wrangler.jsonc` の named environment で staging / production を分けている（named environment はトップレベルの binding を継承しないため、binding を追加する場合は各 env に再定義する）。

```bash
pnpm deploy:staging   # build:staging + wrangler deploy --env staging
pnpm deploy:prod      # build:prod + wrangler deploy --env production
```

初回はデプロイ前に認証する。

```bash
pnpm dlx wrangler login
```

シークレットは `wrangler secret put <NAME>`、公開（非シークレット）変数は `wrangler.jsonc` の `vars` に設定する。KV / D1 / R2 / Durable Object などのバインディングも `wrangler.jsonc` で設定する（参考: [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)）。
