---
paths:
  - "src/routes/api/**"
---

外部向け API の入口。`$.ts` の catch-all で `server/controllers/` の Hono アプリに `app.fetch(request)` 委譲するだけにする。
ルーティング・認証・エラーハンドリングは Hono 側に集約し、ここには何も書かない。
詳細: @docs/routes.md, @docs/server-backend.md
