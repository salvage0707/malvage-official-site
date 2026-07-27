---
paths:
  - "src/server/usecases/**"
---

ビジネスロジック・集計・DTO 生成。`getDb()` で DB を解決し repository に引数で渡す。
「画面にそのまま渡せる完成 DTO」（0埋め・pivot・合計済み）を返す。
HTTP の知識（req/res）を持たない。**ctx（Hono の `c` / Server Function の `context`）を引数に取らない** —
呼び出し側が取り出した素の値（`authorId` 等）を受け取る。service 層は作らず、共有したい pure な計算は `domains/` へ。
詳細: @docs/server-backend.md
