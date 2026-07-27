# TanStack Query

TanStack Query v5 を使用。`@tanstack/react-router-ssr-query` で SSR の dehydration/hydration を自動処理する。

## セットアップ

`router.tsx` で QueryClient を作成し、`setupRouterSsrQueryIntegration` で統合済み。
`QueryClientProvider` の手動配置は不要。各ルートの `loader` から `context.queryClient` でアクセスできる。

## データフェッチ

### 基本パターン: queryOptions + ensureQueryData

`queryOptions` でクエリキーと queryFn をまとめ、`loader` で `ensureQueryData` を使って SSR でデータを取得する。
queryOptions は GET 用 Server Function と同じファイル（`<feature>.queries.ts`）に同居させる。

```tsx
// features/posts/posts.queries.ts
import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

const fetchPosts = createServerFn().handler(async () => {
  // *.server.ts の関数を呼ぶ等
});

export const postsQueryOptions = () =>
  queryOptions({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
  });
```

```tsx
// routes/posts/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { postsQueryOptions } from "#/features/posts/posts.queries";

export const Route = createFileRoute("/posts/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(postsQueryOptions());
  },
  component: PostsPage,
});

function PostsPage() {
  const { data: posts } = useSuspenseQuery(postsQueryOptions());
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}
```

### パラメータ付きクエリ

```tsx
// features/posts/posts.queries.ts
import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";

const fetchPost = createServerFn()
  .validator(z.object({ postId: z.string() }))
  .handler(async ({ data }) => {
    const post = await getPost(data.postId);
    if (!post) throw notFound();
    return post;
  });

export const postQueryOptions = (postId: string) =>
  queryOptions({
    queryKey: ["post", postId],
    queryFn: () => fetchPost({ data: { postId } }),
  });
```

### ストリーミング SSR（ノンブロッキング）

SSR をブロックせず後からストリーミングする場合は `prefetchQuery` を await しない。

```tsx
export const Route = createFileRoute("/dashboard")({
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(statsQueryOptions()); // await しない
  },
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <StatsContent />
    </Suspense>
  );
}

function StatsContent() {
  const { data } = useSuspenseQuery(statsQueryOptions());
  return <div>{data.totalUsers}</div>;
}
```

### SSR 挙動まとめ

| loader での操作                    | SSR の挙動                                            |
| ---------------------------------- | ----------------------------------------------------- |
| `await ensureQueryData(...)`       | **ブロッキング** — データ取得完了まで待つ             |
| `prefetchQuery(...)`（await なし） | **ストリーミング** — シェルを先に送り、データは後から |
| 何もしない + `useSuspenseQuery`    | サーバーで実行、ストリーミング                        |
| 何もしない + `useQuery`            | **クライアントのみ**で実行                            |

## useSuspenseQuery vs useQuery

|             | `useSuspenseQuery`  | `useQuery`                   |
| ----------- | ------------------- | ---------------------------- |
| SSR         | 実行される          | 実行されない                 |
| `data` の型 | `T`（常に定義済み） | `T \| undefined`             |
| 推奨度      | **第一選択**        | クライアント限定データに使用 |

## ミューテーション

### 基本パターン: useMutation + キャッシュ無効化

`useMutation` ラッパーは `features/<feature>/hooks/` に置く。
`onSettled` では `invalidateQueries` を **return する**（戻り値の Promise を Query に待たせる）。

```tsx
// features/posts/hooks/use-create-post.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPostFn } from "#/features/posts/posts.mutations";

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { title: string; body: string }) => createPostFn({ data: input }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
}
```

複数キーを無効化する場合は `Promise.all` で返す。

```tsx
onSettled: (_data, _error, input) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: ["posts"] }),
    queryClient.invalidateQueries({ queryKey: ["post", input.id] }),
  ]),
```

### Optimistic Updates

```tsx
return useMutation({
  mutationFn: (input: { id: string; title: string }) => updatePostFn({ data: input }),
  onMutate: async (input) => {
    await queryClient.cancelQueries({ queryKey: ["post", input.id] });
    const previous = queryClient.getQueryData(["post", input.id]);
    queryClient.setQueryData(["post", input.id], (old) => ({ ...old, title: input.title }));
    return { previous };
  },
  onError: (_err, input, context) => {
    queryClient.setQueryData(["post", input.id], context?.previous);
  },
  onSettled: (_data, _err, input) =>
    queryClient.invalidateQueries({ queryKey: ["post", input.id] }),
});
```

## Query Key 設計

`queryOptions` でキーと queryFn をまとめる（別途キーファクトリは不要）。
キーを階層的に設計すると `invalidateQueries` の前方一致が効く。

- `["posts"]` — 全投稿
- `["posts", { status: "draft" }]` — フィルタ付き
- `["post", "123"]` — 個別投稿
- `["post", "123", "comments"]` — 投稿のコメント

```tsx
// post 123 に関連するキャッシュを前方一致で全無効化
queryClient.invalidateQueries({ queryKey: ["post", "123"] });
```
