---
paths:
  - "src/features/**/schema.ts"
  - "src/features/**/*.queries.ts"
  - "src/features/**/*.mutations.ts"
  - "src/routes/**"
---

Zod v4 使用。スキーマは使う場所に同居がデフォルト。feature 内共有は `schema.ts`、複数 feature で使うなら `shared/lib/`。
TanStack の .validator() / validateSearch / Form には Zod を直接渡す。Form 共有スキーマには `.default()` を付けない（初期値は defaultValues）。
詳細: @docs/validation.md
