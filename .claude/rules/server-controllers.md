---
paths:
  - "src/server/controllers/**"
---

外部向け API の Hono コントローラー。責務は「認証 + body 読み + useCase 呼び出し + HTTP レスポンス」のみ。
**計算・集計・DB 直接アクセスは禁止**。ドメインエラー → ステータスコードのマッピングは `onError` に集約する。
`routes/api/**/$.ts` の catch-all から `app.fetch(request)` で委譲される。
詳細: @docs/server-backend.md
