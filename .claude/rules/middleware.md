---
paths:
  - "src/middleware/**"
---

TanStack Start の `createMiddleware`。`server/` はフレームワーク非依存を保つためここに置く。
クライアントバンドルに参照が残るため `.server` を付けない例外。
サーバー専用コードは動的 import してバンドルから分離する。
詳細: @docs/architecture.md
