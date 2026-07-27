# src/server

バックエンド全体。依存は一方向。

```
controllers / features の Server Fn handler
  → usecases
    → repositories → db.server.ts
    → domains（pure。何も import しない）
```

| ディレクトリ    | 責務                                                  | 禁止事項                       |
| --------------- | ----------------------------------------------------- | ------------------------------ |
| `controllers/`  | 認証 + body 読み + useCase 呼び出し + HTTP レスポンス | 計算・集計・DB 直接アクセス    |
| `usecases/`     | ビジネスロジック・集計・DTO 生成                      | HTTP 知識（req/res）を持つこと |
| `repositories/` | DB アクセス（`db` を引数で受け取る）                  | ビジネスロジック               |
| `domains/`      | pure な計算・型・パース                               | 何も import しないこと         |

- **service 層は作らない**（共有したい pure な計算は `domains/` へ）
- TanStack Start ミドルウェアは `src/middleware/` に置く（ここには置かない）
- クライアントからは直接 import しない（Server Functions 経由）

詳細: [docs/server-backend.md](../../docs/server-backend.md)

## サンプル実装について

各層の書き方を示すための **サンプル**（`Post`）が入っている。
サンプルのファイルは先頭に `// [サンプル]` コメントが付いている。実装を始めるときは削除・差し替えする。

| ファイル                                             | 内容                           |
| ---------------------------------------------------- | ------------------------------ |
| `prisma/schema.prisma` の `Post` モデル              | サンプルのテーブル定義         |
| `migrations/*_init.sql`                              | 上記の migration               |
| `src/server/domains/slug.ts(.test.ts)`               | domains（pure）                |
| `src/server/repositories/post-query.server.ts`       | repositories                   |
| `src/server/usecases/posts/`                         | usecases（テスト付き）         |
| `src/server/controllers/api-app.server.ts(.test.ts)` | controllers（Hono）            |
| `src/routes/api/$.ts`                                | controller への catch-all 委譲 |
| `src/test-helpers/factories/post-factory.ts`         | fishery ファクトリ             |

削除手順:

```bash
rm -rf src/server/domains/slug.ts src/server/domains/slug.test.ts \
       src/server/repositories/post-query.server.ts \
       src/server/usecases/posts src/routes/api \
       src/server/controllers/api-app.server.ts src/server/controllers/api-app.server.test.ts \
       src/test-helpers/factories/post-factory.ts
# prisma/schema.prisma の Post モデルを自分のモデルに差し替え、
# src/test-helpers/factories/index.ts の post factory を差し替えてから
pnpm db:generate && pnpm generate-routes
```

migration は適用済み環境で再実行されるため、**リネーム・削除しない**。
サンプルのテーブルが不要なら `pnpm db:new drop_posts` で削除用 migration を追加する。
