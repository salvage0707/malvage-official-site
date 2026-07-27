# Routes

TanStack Router のファイルベースルーティング。ルートは薄く保つ。

## 責務

- `loader` で `context.queryClient.ensureQueryData()` を使い、feature の queryOptions 経由でデータを取得する
- `component` は feature のコンポーネントを組み合わせるだけ。複雑な UI・ロジックは feature 側に置く
- ビジネスロジックは書かない（Server Functions 経由で `server/usecases/` に委譲）

routes は `features` と `shared` を直接 import してよい（`routes → features → shared`）。

## ファイル規則

| ファイル名          | 用途                                     |
| ------------------- | ---------------------------------------- |
| `__root.tsx`        | ルートレイアウト                         |
| `route.tsx`         | ディレクトリルート（レイアウトラッパー） |
| `index.tsx`         | インデックスルート                       |
| `$param.tsx`        | 動的ルート                               |
| `_layout/route.tsx` | パスレスレイアウト                       |

`routeTree.gen.ts` は自動生成（`pnpm generate-routes`）。手動編集禁止。

## コード例

```tsx
// routes/posts/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { postsQueryOptions } from "#/features/posts/posts.queries";
import { PostList } from "#/features/posts/components/post-list";

export const Route = createFileRoute("/posts/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(postsQueryOptions());
  },
  component: PostsPage,
});

function PostsPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions());
  return <PostList posts={posts} />;
}
```

## 検索パラメータ（validateSearch）

`validateSearch` に Zod スキーマを直接渡す。検索条件でデータを取り直す場合は `loaderDeps` で連動させる。

```tsx
// routes/posts/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { PostSearchSchema, postsQueryOptions } from "#/features/posts/posts.queries";

export const Route = createFileRoute("/posts/")({
  validateSearch: PostSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(postsQueryOptions(deps));
  },
  component: PostsPage,
});
```

データフェッチの詳細（ストリーミング SSR 等）: [query.md](query.md)

## routes/api — 外部 API の入口

webhook 受信や外部サービス連携など、外部向け API を置く。
ルート側は **catch-all で Hono アプリに委譲するだけ** にし、
ルーティング・認証・エラーハンドリングは `server/controllers/` の Hono アプリ側に集約する。

```tsx
// routes/api/webhooks/$.ts
// /api/webhooks/* への全リクエストを Hono アプリ（server/controllers）に委譲する catch-all。
import { createFileRoute } from "@tanstack/react-router";
import { webhookApp } from "#/server/controllers/webhook-app.server";

const serve = ({ request }: { request: Request }) => webhookApp.fetch(request);

export const Route = createFileRoute("/api/webhooks/$")({
  server: {
    handlers: {
      ANY: serve,
    },
  },
});
```

Hono アプリ側の書き方と controller の責務: [server-backend.md](server-backend.md)

エンドポイントが1つだけで当面増える見込みがないなら、`createFileRoute` の `server.handlers` に
直接書いてもよい。その場合も業務ロジックは useCase に委譲する（controller は計算しない）。
