# フロントエンドコンポーネント・フック

## 配置レイヤー

| レイヤー             | 置き場所                                   | 用途                                   |
| -------------------- | ------------------------------------------ | -------------------------------------- |
| 機能専用             | `features/<feature>/components/`・`hooks/` | その機能で使う UI / フック             |
| 汎用・ドメイン非依存 | `shared/ui/`・`shared/hooks/`              | ボタン等の共通部品、`useMediaQuery` 等 |
| 純粋ユーティリティ   | `shared/lib/`                              | 関数・定数・クライアント設定           |

「1画面でしか使わない」段階では `routes/` のルートファイル内に直接書いてもよい。
複数箇所で使うようになったら feature か shared に切り出す。

## ファイル構成（バレルは作らない）

per-component の `index.ts` バレルは作らず、ファイルを直接 import する。

```
shared/ui/
├── button.tsx
├── button.test.tsx
└── text-input.tsx
```

```tsx
import { Button } from "#/shared/ui/button";
```

（ディレクトリに分けたい大きめのコンポーネントは `shared/ui/<name>/<name>.tsx` としてもよいが、
バレル `index.ts` 経由を強制はしない。）

## ファイル命名

ケバブケース統一: `post-card.tsx`, `use-post-form.ts`, `use-media-query.ts`
テストはコンポーネント（JSX を含む）が `*.test.tsx`、フック等は `*.test.ts`。

## スタイリング

Tailwind CSS を基本とするため `*.module.css` は原則不要。必要なときだけ同ディレクトリに置く。

## データ取得

`*.server.ts` や DB クライアントを **直接 import しない**。Server Functions（queryOptions / useMutation ラッパー）経由で取得する。

## 依存ルール（要点）

- `features/<a>` の component/hook → 同一 feature 内 + `shared`。**他 feature の import は禁止**
- `shared/ui`・`shared/hooks` → `shared/ui`・`shared/hooks`・`shared/lib` のみ
- 詳細: [architecture.md](architecture.md)
