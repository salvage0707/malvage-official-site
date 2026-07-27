# サーバー専用コード（バックエンド）

ビジネスロジックとデータアクセスは **`src/server/` のレイヤードアーキテクチャ** に置く。
`features/` はフロントエンド専用。集計・整形・DB アクセスは `server/` に閉じる。

`server/` は TanStack Start 固有の API（`createServerFn` 等）に依存させず、純粋な TypeScript として書く。
こうしておくとロジック単体のテストや将来の API 分離が容易になる。

## 構成と各層の責務

```
src/server/
├── db.server.ts              # getDb() lazy singleton（Prisma + D1 アダプター）
├── controllers/              # Hono controller（外部 API。routes/api の catch-all から委譲される）
│   └── webhook-app.server.ts
├── usecases/                 # ビジネスロジック・集計・DTO 生成
│   └── <feature>/list-posts.server.ts
├── repositories/             # DB アクセス（db を引数で受け取る）
│   └── post-query.server.ts
└── domains/                  # pure なロジック（import なし。どこからでも参照可）
    └── slug.ts
```

### 各層のルール

| 層               | 責務                                                   | 禁止事項                                     |
| ---------------- | ------------------------------------------------------ | -------------------------------------------- |
| **controllers**  | 認証 + body 読み + useCase 呼び出し + HTTP レスポンス  | 計算・集計・DB 直接アクセス                  |
| **usecases**     | ビジネスロジック・集計・DTO 生成。`getDb()` で DB 解決 | HTTP 知識（req/res）を持つこと               |
| **repositories** | Prisma / 生 SQL による DB アクセス。型変換の吸収       | ビジネスロジック                             |
| **domains**      | pure な計算・型・パース                                | 何も import しない（DB・フレームワーク禁止） |

- **useCase 以下に ctx を渡さない。** controller / Server Fn handler が Hono の `c` や
  Server Function の `context` から必要な値を取り出し、素の値（`authorId` など）として渡す。
  controller 自身はフレームワークに依存してよい（`c.get()` などを使ってよい）が、
  その依存を `usecases/` より下へ持ち込まない
- useCase は「画面にそのまま渡せる完成 DTO」（0埋め・pivot・合計済み）を返す
- **service 層は作らない**。複数 useCase で共有する手続きが生じたら `domains/` に pure 関数として置く
- **TanStack Start ミドルウェアは `src/middleware/` に置く**（`server/` には置かない）。
  `createMiddleware` はフレームワークの仕組みであり、`server/` はフレームワーク非依存を保つ。
  クライアントバンドルに参照が残るため `.server` を付けない例外。ただしサーバーコードは動的 import してバンドルから分離する

### DI

DI コンテナは使わない。**引数注入**で揃える。

- repository は `db: PrismaClient` を第1引数で受け取る
- useCase が `getDb()` で解決して repository に渡す
- controller は `env` や DB を直接触らない

こうするとテストで `createTestDb()` の client をそのまま差し込める。

## features に残るもの

- `<feature>.queries.ts` / `<feature>.mutations.ts` — Server Fn handler（薄い controller: middleware + Zod validator + useCase 呼び出しのみ）
- `components/` — 表示専用のコンポーネント
- フォーマッタ（`Intl` ラッパー）やチャート色などの表示都合のロジック
- 集計・pivot・0埋めロジックは書かない
- DTO 契約の定数はクライアント側にローカル定数で持つ（`#/server/` を client から import しない）

## コード例

```ts
// src/server/db.server.ts
// PrismaClient（@prisma/adapter-d1 経由で D1 に接続）の lazy singleton。
// repository は db: PrismaClient を引数に取り、useCase が getDb() で解決して渡す。
import { env } from "cloudflare:workers";
import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "#/generated/prisma/client";

let client: PrismaClient | undefined;

export function getDb(): PrismaClient {
  client ??= new PrismaClient({ adapter: new PrismaD1(env.DB) });
  return client;
}
```

```ts
// src/server/repositories/post-query.server.ts
import type { PrismaClient } from "#/generated/prisma/client";

export function findPostsByAuthor(db: PrismaClient, authorId: string) {
  return db.post.findMany({ where: { authorId }, orderBy: { createdAt: "desc" } });
}
```

```ts
// src/server/usecases/posts/list-posts.server.ts
import { getDb } from "#/server/db.server";
import { findPostsByAuthor } from "#/server/repositories/post-query.server";
import { toSlug } from "#/server/domains/slug";

export async function listPosts(authorId: string) {
  const posts = await findPostsByAuthor(getDb(), authorId);
  return posts.map((p) => ({ id: p.id, title: p.title, slug: toSlug(p.title) }));
}
```

## 外部 API（controllers）

webhook 受信のような外部向け API は **Hono アプリ**として `server/controllers/` に書き、
`routes/` 側の catch-all から `app.fetch(request)` で委譲する。
ルーティング・ミドルウェア・エラーハンドリングを Hono に集約でき、controller のテストも `app.request()` で書ける。

```ts
// src/server/controllers/webhook-app.server.ts
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { InvalidPayloadError } from "#/server/domains/errors";
import { handleStripeWebhook } from "#/server/usecases/billing/handle-webhook.server";

export const webhookApp = new Hono().basePath("/api/webhooks");

// エラーの HTTP へのマッピングは controller の責務。useCase はドメインエラーを throw するだけ
webhookApp.onError((err, c) => {
  if (err instanceof InvalidPayloadError) return c.json({ error: "invalid_payload" }, 400);
  if (err instanceof HTTPException) return err.getResponse();
  throw err; // 想定外は 500
});

webhookApp.post("/stripe", async (c) => {
  await handleStripeWebhook(await c.req.text(), c.req.header("Stripe-Signature"));
  return c.json({ ok: true });
});
```

委譲する catch-all ルートは [routes.md](routes.md) を参照。

## Prisma 運用

- **生成物**: `src/generated/prisma`（gitignore。`pnpm db:generate` または postinstall で生成）
- **DB 接続**: `getDb()` lazy singleton（`@prisma/adapter-d1`。`env.DB` から D1 バインディングを渡す）。
  `cloudflare:workers` の `env` は module scope では読めないため、必ず遅延初期化する
- **runtime**: `prisma-client` generator + `runtime = "workerd"`

### スキーマ変更フロー

```
prisma/schema.prisma 編集
  → pnpm db:new <name>（db:diff の出力を migrations/YYYYMMDDHHMMSS_<name>.sql に生成）
  → SQL を目視レビュー（不要な RedefineTables ブロックは削除）
  → pnpm db:migrate（wrangler d1 migrations apply）
```

`prisma migrate dev` は使わない。`prisma/schema.prisma` がスキーマの正とする。

migration のファイル名は UTC タイムスタンプ形式（`YYYYMMDDHHMMSS_<name>.sql`）。
連番（`0001_` など）は複数ブランチの並行開発で番号が衝突するため使わない。
wrangler と vitest の `readD1Migrations` はどちらも「先頭 `_` より前の数値」の昇順で適用するため、
タイムスタンプ形式でも時系列で正しく並ぶ。命名規則は `src/migrations-naming.test.ts` が CI で検証する。

### repository 内の型変換規約

- 生 SQL（`$queryRaw`）で返る数値は `number | bigint` で届く場合がある
- `Number()` で正規化してから DTO に詰める（repository 内で変換を完結させる）
- D1 のバインド変数は **1文あたり最大 100 個**。`createMany` は `Math.floor(100 / 列数)` 件ずつチャンクする

## ルール

- クライアント（component / hook）から `*.server.ts` や `src/server/` を **直接 import しない**。
  必ず Server Functions 経由で呼ぶ（違反すると import-protection がビルド時に検出する）
- 1関数 = 1つの操作。アクション名で命名する（`createPost`, `publishPost`）
- D1 はトランザクション非対応（`$transaction` は逐次実行されるが原子性はない）

テストの書き方は [testing.md](testing.md) を参照。
