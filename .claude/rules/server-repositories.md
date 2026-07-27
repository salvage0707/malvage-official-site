---
paths:
  - "src/server/repositories/**"
---

DB アクセス専用。`db: PrismaClient` を第1引数で受け取る（自分で `getDb()` を呼ばない）。
ビジネスロジックは書かない。生 SQL の `number | bigint` は `Number()` で正規化してから返す。
D1 のバインド変数は1文あたり最大100個。`createMany` は `Math.floor(100 / 列数)` 件ずつチャンクする。
詳細: @docs/server-backend.md
