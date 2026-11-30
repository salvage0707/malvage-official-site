# ディレクトリ構造

このドキュメントでは、TanStack Start 版のディレクトリ構造とコンポーネント設計を示します。

## 全体構造

```
src/
├── routes/                         # TanStack Router のファイルベースルート
│   ├── __root.tsx                  # ルートレイアウト・共通head・エラー/404
│   └── index.tsx                   # トップページ
├── components/
│   ├── feedback/                   # エラーページ・404ページ
│   ├── home/                       # トップページ固有のコンポーネント
│   │   ├── AboutSection.tsx
│   │   ├── ActivityTimeline/
│   │   └── ProfileHeader/
│   ├── layouts/                    # レイアウト系コンポーネント
│   │   └── PageFooter/
│   └── ui/                         # 汎用UIコンポーネント
│       ├── button.tsx
│       └── card.tsx
├── data/
│   ├── activities.json             # 静的なActivityデータ・フォールバック
│   └── site.ts                     # サイト名・URL・説明文
├── lib/
│   ├── activities.ts               # Zenn RSS取得とActivity合成（サーバー関数）
│   └── utils.ts                    # cn() などの汎用関数
├── router.tsx                      # TanStack Router 初期化
├── routeTree.gen.ts                # 自動生成ルートツリー（直接編集しない）
└── styles.css                      # Tailwind CSS v4 のテーマ・共通スタイル
```

## ルーティング

`src/routes/` 配下のファイルがページまたはサーバールートになります。

- `__root.tsx` に共通の `<html>` / `<head>` / `<body>` を定義する
- `index.tsx` にトップページのloader、SEOメタデータ、画面を定義する
- `routeTree.gen.ts` は自動生成されるため直接編集しない

## コンポーネント配置

### `components/home/`

トップページでのみ使うコンポーネントを配置します。ページ固有の実装を `routes/index.tsx` から分離し、見通しを保ちます。

### `components/ui/`

複数ページで再利用できる汎用コンポーネントを配置します。shadcn/ui 由来のコンポーネントもここに置きます。

### `components/layouts/`

フッターなど、ページ横断で使うレイアウト部品を配置します。

### `components/feedback/`

エラーページや404ページなど、状態表示用の画面コンポーネントを配置します。

## データ取得

外部データの取得は `src/lib/` に集約します。

- Zenn RSS: `src/lib/activities.ts`
- フォールバック用静的データ: `src/data/activities.json`

サーバー関数で取得するデータはシリアライズ可能な形に保ちます。

## スタイル

Tailwind CSS v4 の設定は `src/styles.css` に記述します。CSS変数でデザイントークンを管理し、コンポーネント側ではユーティリティクラスを使います。
