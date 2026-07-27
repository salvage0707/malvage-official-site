# Architecture

## 設計思想

フロントエンドは **フィーチャーベース**、バックエンドは **レイヤード** の構成を採る。
UI 側は「機能（ドメイン）」でまとめて最初はルートの近くに書き、再利用が生じたら昇格する。
サーバー側は `src/server/` に集約し、controllers / usecases / repositories / domains の4層に分ける。

守るべき原則は3つだけ。これさえ守れば残りの配置は自由でよい。

1. **ビジネスロジック・データアクセスは `src/server/` に置き、UI からは Server Functions 越しにしか触らない。**
   `features/` は表示専用。集計・pivot・0埋めのようなロジックを features に書かない。
2. **依存は一方向。** `routes → features → shared`。`shared` は上位を import しない。feature 間も import しない。
   `server/` 内も `controllers → usecases → repositories / domains` の一方向。
3. **まずコロケーション、2箇所以上で使うようになったら昇格する。** features や shared は最初から作らない。

> サーバー / クライアントの境界は TanStack Start（Server Functions + import-protection）が自動で守る。
> そのため eslint-plugin-boundaries のような境界強制ツールは使わない（規約とフレームワークで担保する）。

## Directory Structure

```
src/
├── routes/                       # ルーティング定義。loader でデータ取得、component は薄く
│   └── api/                      # 外部向け API（webhook 等）。catch-all で controllers に委譲
├── features/                     # 機能（ドメイン）単位。フロントエンド専用
│   └── <feature>/
│       ├── components/           # この機能専用のコンポーネント
│       ├── hooks/                # この機能専用のフック（useMutation ラッパー等）
│       ├── <feature>.queries.ts  # GET 用 Server Function + queryOptions（handler は useCase 呼び出しのみ）
│       ├── <feature>.mutations.ts# 更新系 Server Function（任意。queries に同居でも可）
│       └── schema.ts             # Zod スキーマ（使う場所に同居、複数で使うならここ）
├── shared/                       # 横断的な共通基盤
│   ├── ui/                       # 共有 UI コンポーネント
│   ├── hooks/                    # 共有フック
│   └── lib/                      # 純粋ユーティリティ・クライアント設定（queryClient 等）
├── middleware/                   # TanStack Start ミドルウェア（createMiddleware。.server なしの例外）
├── server/                       # バックエンド全体
│   ├── db.server.ts              # getDb() lazy singleton（Prisma + D1 アダプター）
│   ├── controllers/              # Hono controller（認証 + body 読み + useCase 呼び出し + HTTP レスポンス）
│   ├── usecases/                 # ビジネスロジック・集計・DTO 生成（getDb() で DB を解決）
│   ├── repositories/             # DB アクセス（Prisma / 生 SQL。型変換をここに閉じ込める）
│   └── domains/                  # pure なロジック（何も import しない）
├── test-helpers/                 # テスト用 DB ヘルパー・ファクトリ
├── router.tsx
├── styles.css
└── routeTree.gen.ts              # 自動生成（編集禁止）
```

- `routes/` は TanStack Router のファイルベースルーティング。詳細: [routes.md](routes.md)
- `features/<feature>/` は機能でまとめる。1〜2画面でしか使わないうちは `routes/` 直下に直接書いてよく、
  複数箇所で使うようになったら feature に切り出す。
- `shared/{ui,hooks,lib}` は複数 feature から使う汎用部品。詳細: [frontend-components.md](frontend-components.md)
- `server/` に **バックエンド全体** を置く。features は Server Function の handler から useCase を呼ぶ薄い層に徹する。
  詳細: [server-backend.md](server-backend.md)

## Layer Dependencies

```
routes → features → shared
              └────→ server/（Server Functions 経由のサーバー専用コード）

server/ 内の依存方向:
  controllers / features の Server Fn handler
    → usecases
      → repositories → db.server.ts
      → domains（pure。何も import しない）
```

- `routes` → `features`・`shared`
- `features` の Server Fn handler → `server/usecases`（ビジネスロジックは useCase に委譲）
- `shared` → `shared` のみ（features・routes を import しない）
- **feature 間の import は禁止。** 共有したくなったら `shared/` に降ろすか、`routes/` 側で合成する
- **controller は計算禁止**（認証 + body 読み + useCase 呼び出し + HTTP レスポンスのみ）
- **features は表示専用**（集計・pivot・0埋めロジックを features に書かない）
- **service 層は作らない**（複数 useCase で共有する手続きが実際に出るまで不要。pure な共有計算は domains へ）
- **`src/middleware/` の `.server` なし例外**: `createMiddleware` は TanStack Start の仕組みなので、
  フレームワーク非依存を保つ `server/` には置かず `src/middleware/` に置く。
  クライアントバンドルに参照が残るため `.server` を付けない（サーバーコードは動的 import で分離する）

### サーバー / クライアント境界

- クライアント（component / hook）は `*.server.ts` や DB クライアントを **直接 import しない**。
  データの読み書きは必ず Server Functions（`createServerFn`）経由で行う。
- これに違反すると TanStack Start の import-protection がビルド時に検出する（= 壁はフレームワークが守る）。

## Colocation Rules

「まずローカルに置き、再利用が必要になったら昇格する」を徹底する。

- **1画面でしか使わない** → `routes/` のルートファイル内、または `features/<feature>/` 内に置く
- **複数箇所で再利用するドメイン単位** → `features/<feature>/` に切り出す
- **汎用・ドメイン非依存で再利用** → `shared/ui`・`shared/hooks`・`shared/lib` に昇格
- **ビジネスロジック・データアクセス** → `server/usecases/`・`server/repositories/` に置く（features に書かない）
- **Zod スキーマ** → 使う場所に同居。2箇所以上で使う場合のみ `schema.ts` に切り出す。詳細: [validation.md](validation.md)

## File Naming

- ケバブケース統一（`post-card.tsx`, `use-post-form.ts`）
- サーバー専用ファイルは `.server.ts` を付ける（`posts.server.ts`, `db.server.ts`）。
  `src/middleware/` と `server/domains/` は例外で付けない（前者はクライアントバンドルに参照が残るため、後者は pure なため）
- Server Function / queryOptions ファイル: `<feature>.queries.ts`, `<feature>.mutations.ts`
- テスト: コンポーネント（JSX を含む）は `*.test.tsx`、それ以外は `*.test.ts`
- バリデーション（Zod）ファイルはクライアント共用するため `.server` を付けない

## バレル（index.ts）について

per-component の `index.ts` バレルは **作らない**。`./post-card` のようにファイルを直接 import する。
feature の公開 API をまとめたいときだけ `features/<feature>/index.ts` を任意で置いてよい（強制しない）。
