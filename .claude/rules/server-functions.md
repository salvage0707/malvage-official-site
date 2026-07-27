---
paths:
  - "src/features/**/*.queries.ts"
  - "src/features/**/*.mutations.ts"
---

Server Functions は薄い入口。input検証 → `server/usecases/` 委譲のみ。集計・整形は useCase 側に置く。
GET系は queryOptions を同じファイルに同居。useMutation フックは `features/*/hooks/` に置く。
詳細: @docs/server-functions.md, @docs/query.md
