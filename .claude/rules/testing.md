---
paths:
  - "src/**/*.test.ts"
  - "src/**/*.test.tsx"
  - "src/test-helpers/**"
  - "vitest.config.ts"
---

vitest 2プロジェクト構成（client=jsdom / server=workerd + 本物の D1）。DB はモックしない。
`src/server/**` のテストは `beforeEach` で `createTestDb()` を呼び全テーブルを空にする。
フィクスチャは fishery ファクトリ（`src/test-helpers/factories/`）を使う。
Server Function 自体はテストせず、中身の useCase をテストする。
詳細: @docs/testing.md
