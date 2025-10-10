# フロントエンド ディレクトリ構造ガイドライン

このドキュメントでは、フロントエンド（Next.js）のディレクトリ構造とコンポーネント設計のガイドラインを示します。

## 全体構造

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # 認証関連のルートグループ
│   │   ├── login/
│   │   │   ├── page.tsx          # Server Component
│   │   │   └── actions.ts        # Server Actions
│   │   └── register/
│   │       ├── page.tsx
│   │       └── actions.ts
│   ├── (dashboard)/              # 認証後のルートグループ
│   │   ├── layout.tsx            # Server Component
│   │   ├── posts/
│   │   │   ├── page.tsx          # Server Component
│   │   │   ├── actions.ts        # Server Actions
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── actions.ts
│   │   ├── profile/
│   │   │   ├── page.tsx
│   │   │   └── actions.ts
│   │   └── settings/
│   │       ├── page.tsx
│   │       └── actions.ts
│   ├── actions/                  # 共有Server Actions（オプション）
│   │   ├── auth.ts
│   │   └── posts.ts
│   ├── api/                      # API Routes（必要に応じて）
│   │   └── webhooks/
│   │       └── route.ts
│   ├── globals.css               # Tailwind CSS設定
│   ├── layout.tsx                # ルートレイアウト（Server Component）
│   └── page.tsx                  # トップページ（Server Component）
│
├── components/
│   ├── ui/                       # 汎用UIコンポーネント
│   │   ├── Button/
│   │   ├── Card/
│   │   └── Modal/
│   ├── features/                 # 機能別コンポーネント
│   │   ├── auth/
│   │   └── posts/
│   ├── layouts/                  # レイアウトコンポーネント
│   │   ├── Header/
│   │   ├── Footer/
│   │   └── Sidebar/
│   └── providers/                # プロバイダーコンポーネント
│       └── ThemeProvider.tsx
│
├── hooks/                        # カスタムReact Hooks
│   ├── use-user.ts
│   ├── use-debounce.ts
│   └── use-media-query.ts
│
├── lib/                          # ユーティリティ・ヘルパー
│   ├── utils.ts                  # 汎用ユーティリティ関数
│   ├── cn.ts                     # classnames helper
│   ├── constants.ts              # 定数定義
│   └── validations.ts            # Zodなどのバリデーション
│
└── types/                        # TypeScript型定義
    ├── index.ts
    ├── user.ts
    └── api.ts
```

**注:**
- Tailwind CSSの設定は `src/app/globals.css` で管理します

## Next.js の主要機能

### Server Actions

Server Actionsはページと同じディレクトリに`actions.ts`として配置します。

```
app/
└── (dashboard)/
    └── posts/
        ├── page.tsx           # Server Component
        └── actions.ts         # Server Actions
```

共有するServer Actionsは`app/actions/`に配置:

```
app/
├── actions/
│   ├── auth.ts        # 認証関連（複数ページで使用）
│   └── posts.ts       # 投稿関連（複数ページで使用）
```

### Server Components vs Client Components

**判断基準:**

| 機能 | Server Component | Client Component |
|------|------------------|------------------|
| デフォルト | ✅ | ❌ `"use client"` 必須 |
| データフェッチ | ✅ | ✅ |
| 環境変数・シークレット | ✅ | ❌ |
| イベントハンドラ（onClick等） | ❌ | ✅ |
| React Hooks（useState等） | ❌ | ✅ |
| ブラウザAPI | ❌ | ✅ |
| バンドルサイズ | 含まれない | 含まれる |

**基本方針:**
- `app/`配下: デフォルトでServer Component
- `components/`: 必要に応じて`"use client"`を追加
- できるだけServer Componentを使い、必要な箇所だけClient Component化

## コンポーネント構造

### 基本パターン: フラット + colocation

各コンポーネントディレクトリ内で、関連ファイルをフラットに配置します。

```
components/ui/Card/
├── Card.tsx              # メインコンポーネント
├── CardHeader.tsx        # サブコンポーネント（フラット配置）
├── CardBody.tsx
├── CardFooter.tsx
├── Card.context.ts       # Context API（必要な場合）
├── Card.test.tsx         # テストファイル
├── use-card.ts           # カスタムフック（必要な場合）
└── index.ts              # re-export（公開API）
```

**index.tsでのre-export:**

```tsx
// コンポーネントと型定義をexport
export { Card } from './Card';
export { CardHeader } from './CardHeader';
export { CardBody } from './CardBody';

export type { CardProps } from './Card';
export type { CardHeaderProps } from './CardHeader';

// Card.context.ts や内部ヘルパーは非公開
```

## Compound Components パターン

より柔軟なAPIを提供したい場合は、Compound Componentsパターンを採用できます。

```tsx
// components/ui/Modal/Modal.tsx
export const Modal = {
  Root: ModalRoot,
  Overlay: ModalOverlay,
  Content: ModalContent,
  Header: ModalHeader,
  Body: ModalBody,
};

// 使用例
<Modal.Root opened={opened}>
  <Modal.Overlay />
  <Modal.Content>
    <Modal.Header>タイトル</Modal.Header>
    <Modal.Body>内容</Modal.Body>
  </Modal.Content>
</Modal.Root>
```

## 機能別コンポーネント (features)

`components/features/` 配下では、ビジネスロジックを含むコンポーネントを配置します。

```
components/features/posts/
├── PostList/
│   ├── PostList.tsx
│   ├── PostListItem.tsx
│   ├── use-posts.ts          # データフェッチのカスタムフック
│   └── index.ts
│
└── PostCreateDialog/
    ├── PostCreateDialog.tsx
    ├── PostCreateForm.tsx
    ├── use-create-post.ts    # データ作成のカスタムフック
    └── index.ts
```

## re-exportパターンの使い分け

### ✅ index.tsを使うべき場合
- 2つ以上の関連ファイルがある
- 外部から使われる公開コンポーネント
- 内部実装を隠したい

### ❌ index.tsが不要な場合
- `app/`配下のページコンポーネント（Next.jsの規約）
- 1ファイルしかないディレクトリ
- 内部専用コンポーネント（`_`プレフィックス）

## 命名規則

### ファイル・ディレクトリ

| 種類 | 命名規則 | 例 |
|------|----------|-----|
| コンポーネント | `PascalCase.tsx` | `Button.tsx`, `CardHeader.tsx` |
| フック | `use-*.ts` | `use-posts.ts`, `use-modal.ts` |
| ユーティリティ | `kebab-case.ts` | `format-date.ts`, `api-client.ts` |
| 型定義ファイル | `kebab-case.ts` または `types.ts` | `user-types.ts`, `types.ts` |
| テスト | `Component.test.tsx` | `Button.test.tsx` |
| Context | `Component.context.ts` | `Modal.context.ts` |

### コンポーネント・関数

| 種類 | 命名規則 | 例 |
|------|----------|-----|
| コンポーネント | `PascalCase` | `function Button()` |
| フック | `camelCase` | `function usePosts()` |
| ユーティリティ関数 | `camelCase` | `function formatDate()` |
| 型定義 | `PascalCase` | `type ButtonProps`, `interface User` |

## 判断基準とベストプラクティス

### コンポーネントをディレクトリにまとめる条件

✅ **ディレクトリにまとめる:**
- 2つ以上の関連ファイルがある
- テストファイル・Context・カスタムフックなどが付随する
- 複数のサブコンポーネントがある
- 特定機能に紐づくコンポーネント群

❌ **フラットに配置:**
- 単一ファイルで完結
- 依存関係が少ない汎用コンポーネント
- 関連ファイルが増える予定がない

### 内部専用コンポーネントの扱い

内部でのみ使用するコンポーネントやヘルパーは、`_`プレフィックスで明示し、`index.ts`でexportしません。

```
components/ui/Modal/
├── Modal.tsx
├── ModalBody.tsx
├── _InternalHelper.tsx   # 内部専用
└── index.ts              # _InternalHelperはexportしない
```

## データフェッチングとServer Actions

### Server Actions

Server Actionsを使用してフォーム送信やデータ変更を処理します。

```tsx
// app/(dashboard)/posts/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const body = formData.get("body") as string;

  revalidatePath("/posts");
  return { success: true };
}
```

### カスタムフックでのデータフェッチ

`components/features/` 配下のカスタムフックでデータフェッチングロジックを集約します。

```tsx
// components/features/posts/PostList/use-posts.ts
"use client";

export function usePosts() {
  // データフェッチングロジック
  const posts = /* ... */;

  return {
    posts,
    isLoading: posts === undefined,
  };
}
```

## まとめ

このガイドラインに従うことで、次のような利点が得られます：

### アーキテクチャ面
- **スケーラブル:** 大規模プロジェクトでも破綻しない構造
- **保守しやすい:** 関連ファイルがまとまり、変更が容易
- **明確な責任範囲:** 公開/非公開の境界が明確

### Next.js の活用
- **Server Componentsの最大活用:** デフォルトでServer Componentを使い、必要な箇所だけClient Component化
- **Server Actionsで簡潔な実装:** フォーム送信やデータ変更が型安全に実装可能
- **最適なパフォーマンス:** バンドルサイズの削減とサーバーサイドレンダリングの活用

### 開発体験
- **型安全性:** TypeScriptによる型安全な開発
- **Tailwind CSSのみ:** 追加のCSSファイル不要でスタイリングが完結
- **IDE最適化:** ファイル構造が見やすく、インポートがシンプル

新しい機能を追加する際は、このガイドラインを参考にしてください。
