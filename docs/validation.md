# Validation

Zod v4 を使用。TanStack の各レイヤー（Server Functions / Router / Form）は Standard Schema 対応のため、
Zod スキーマを直接渡せる（アダプター不要）。

## 配置ルール

**デフォルト: 使う場所に同居させる。** 2箇所以上で使う場合のみ切り出す。

| 使用箇所                       | 配置                           |
| ------------------------------ | ------------------------------ |
| 1ファイルでしか使わない        | そのファイル内に定義           |
| feature 内の複数ファイルで共有 | `features/<feature>/schema.ts` |
| 複数 feature で共有            | `shared/lib/` に切り出す       |

スキーマはクライアントでも使うため `.server.ts` にはしない。

## Server Functions

`.validator()` に Zod スキーマを直接渡す。バリデーションエラーは自動でクライアントに返る。

```tsx
// features/posts/posts.mutations.ts
import { createServerFn } from "@tanstack/react-start";
import { CreatePostSchema } from "#/features/posts/schema";

export const createPostFn = createServerFn({ method: "POST" })
  .validator(CreatePostSchema)
  .handler(async ({ data }) => {
    /* ... */
  });
```

## Router（検索パラメータ）

`validateSearch` に Zod スキーマを直接渡す。`.default()` でフォールバック値を指定できる。

```tsx
const PostSearchSchema = z.object({
  page: z.number().int().positive().default(1),
  sortBy: z.enum(["newest", "popular"]).default("newest"),
  q: z.string().optional(),
});

export const Route = createFileRoute("/posts/")({ validateSearch: PostSearchSchema });
```

## TanStack Form

> `@tanstack/react-form` を使う。テンプレートの依存に含める（`pnpm add @tanstack/react-form`）。

フォームレベルまたはフィールドレベルで Zod スキーマを渡す。

```tsx
import { useForm } from "@tanstack/react-form";
import { CreatePostSchema } from "#/features/posts/schema";

const form = useForm({
  defaultValues: { title: "", body: "" },
  validators: { onChange: CreatePostSchema },
  onSubmit: async ({ value }) => {
    await createPostFn({ data: value });
  },
});
```

### 注意: フォーム共有スキーマに `.default()` を付けない

フォームと Server Function で同じスキーマを共有する場合、フィールドに `.default()` を付けると
`useForm` の `validators` 型と非互換になる（`ZodDefault` が input を optional にするため）。
**初期値は `defaultValues` で持たせ、共有スキーマ側には `.default()` を付けない。**

```tsx
// features/posts/schema.ts
import { z } from "zod";

// フォームと Server Function で共用するスキーマ（.default() は付けない）
export const CreatePostSchema = z.object({
  title: z.string().min(1, "タイトルは必須です").max(200),
  body: z.string().min(1, "本文は必須です"),
});

export type CreatePostInput = z.infer<typeof CreatePostSchema>;
```

（`validateSearch` 用スキーマは Form と共有しないので `.default()` を使ってよい。）

## Middleware

ミドルウェアでも `.validator()` に Zod スキーマを直接渡せる。

```tsx
import { createMiddleware } from "@tanstack/react-start";
import { z } from "zod";

export const workspaceMiddleware = createMiddleware({ type: "function" })
  .validator(z.object({ workspaceId: z.string().uuid() }))
  .server(({ next, data }) => next({ context: { workspaceId: data.workspaceId } }));
```
