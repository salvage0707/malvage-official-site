---
paths:
  - "src/server/**"
---

バックエンド全体。依存は `controllers → usecases → repositories / domains` の一方向。
フレームワーク非依存で書き、クライアントから直接 import しない（Server Functions 経由）。
service 層は作らない。DI コンテナは使わず、repository は `db` を引数で受け取り useCase が `getDb()` で渡す。
詳細: @docs/server-backend.md
