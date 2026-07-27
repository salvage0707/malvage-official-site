# Server Functions

`createServerFn` で定義する、クライアントとサーバーをつなぐ関数。
**クライアントから安全に呼べる唯一のサーバー入口** であり、薄いアダプター層に徹する。

## 責務

1. input 検証（`.validator()` に Zod スキーマを直接渡す）
2. 認証・認可（`.middleware()`）
3. useCase（`server/usecases/`）の呼び出し
4. クライアントが期待する形（DTO）に変換して返す

ビジネスロジックそのものは書かない。useCase に委譲する。
DTO の組み立て（0埋め・pivot・合計）も useCase 側の責務。

## 配置

feature 直下にまとめる。

- GET 系 + `queryOptions` → `<feature>.queries.ts`
- 更新系 → `<feature>.mutations.ts`（GET が少なければ queries に同居でも可）
- `useMutation` ラッパー → `<feature>/hooks/`

## レスポンス型

Server Function が返す DTO は useCase の戻り値の型推論に任せる。
repository / Prisma の内部型を import して返り値に使わない。内部表現とクライアント契約を分離するため。

## コード例

### GET（queryOptions 同居）

```tsx
// features/posts/posts.queries.ts
import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "#/middleware/auth";
import { listPosts } from "#/server/usecases/posts/list-posts.server";

const fetchPosts = createServerFn()
  .middleware([authMiddleware])
  .handler(({ context }) => listPosts(context.user.id));

export const postsQueryOptions = () =>
  queryOptions({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
  });
```

### 更新（mutation）

```tsx
// features/posts/posts.mutations.ts
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "#/middleware/auth";
import { createPost } from "#/server/usecases/posts/create-post.server";
import { CreatePostSchema } from "#/features/posts/schema";

export const createPostFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(CreatePostSchema)
  .handler(({ data, context }) => createPost(data, context.user.id));
```

`useMutation` ラッパーは `features/posts/hooks/` に置く。詳細: [query.md](query.md)

## サーバー専用コードとの関係

```
component / hook
   │  （Server Function 経由のみ）
   ▼
*.queries.ts / *.mutations.ts （createServerFn = 入口）
   │
   ▼
server/usecases → server/repositories → db.server.ts
              └→ server/domains（pure）
```

`src/server/` や DB クライアントをクライアントコードから直接 import すると、
TanStack Start の import-protection がビルド時にエラーにする。詳細: [server-backend.md](server-backend.md)
