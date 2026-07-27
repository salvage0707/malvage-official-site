---
paths:
  - "src/server/domains/**"
---

pure なロジック・型・パースのみ。**何も import しない**（DB・フレームワーク・他層すべて禁止）。
pure なのでファイル名に `.server` は付けない。どの層からも参照してよい。
詳細: @docs/server-backend.md
