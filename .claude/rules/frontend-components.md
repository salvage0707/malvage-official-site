---
paths:
  - "src/features/**/components/**"
  - "src/features/**/hooks/**"
  - "src/shared/ui/**"
  - "src/shared/hooks/**"
---

表示専用。集計・pivot・0埋めロジックは書かない（useCase が完成 DTO を返す）。
ファイル名はケバブケース統一。`src/server/` / DB を直接 import しない（Server Functions 経由）。per-component バレルは作らず直 import。
詳細: @docs/frontend-components.md
