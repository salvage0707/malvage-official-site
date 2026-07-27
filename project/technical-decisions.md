# 技術的な決定事項

## 技術スタック（確定）

### フロントエンド

- **Next.js**: 15.5.4 (App Router)
- **React**: 19.1.0
- **TypeScript**: 5

### スタイリング

- **Tailwind CSS**: v4
- **shadcn/ui**: UIコンポーネント
- **lucide-react**: アイコン

### 開発ツール

- **Biome**: linting & formatting
- **pnpm**: パッケージマネージャー

## アーキテクチャ

### レンダリング戦略

**SSG (Static Site Generation) を基本とする**

- **トップページ**: SSG
- **Aboutページ**: SSG
- **Projectsページ**: SSG (ビルド時にGitHub APIでデータ取得)
- **ブログ一覧**: SSG
- **ブログ記事詳細**: SSG (markdownファイルから生成)

### 理由

- データベース不要
- 高速な表示
- CDNで配信可能
- サーバーコスト最小

### ISR (Incremental Static Regeneration) の検討

**GitHub情報の更新:**

- オプション1: ビルド時のみ取得（シンプル）
- オプション2: ISRで定期更新（24時間ごと等）
- オプション3: Vercel Cron + revalidate

**推奨: オプション1（ビルド時のみ）**

- シンプルで保守しやすい
- Vercelの自動デプロイで十分
- 必要なら手動で再デプロイ

## コンテンツ管理

### ブログ記事

**Markdownファイルで管理**

```
content/
└── blog/
    ├── 2025-01-15-first-post.md
    ├── 2025-02-01-reflection.md
    └── ...
```

**実装方法:**

- `fs`モジュールでファイル読み込み
- `gray-matter`でfrontmatter解析
- `remark`/`rehype`でmarkdown→HTML変換
- ビルド時に静的生成

**必要なライブラリ:**

```bash
pnpm add gray-matter remark remark-html rehype-stringify
```

### プロジェクト情報

**2つのデータソース:**

1. **GitHub API**: ピン留めリポジトリ
2. **手動管理**: その他のプロジェクト（JSONファイル or TypeScript）

**構成例:**

```typescript
// src/data/projects.ts
export const projects = [
  {
    title: "プロジェクト名",
    description: "説明",
    tech: ["Next.js", "TypeScript"],
    link: "https://...",
    image: "/images/project1.png",
  },
  // ...
];
```

### 技術スタック・経歴

**TypeScriptファイルで管理**

```typescript
// src/data/skills.ts
export const skills = {
  frontend: ["React", "Next.js", "TypeScript"],
  backend: ["Node.js", "Python"],
  // ...
};

// src/data/career.ts
export const career = [
  {
    period: "2020-2023",
    title: "料理人",
    description: "...",
  },
  // ...
];
```

## GitHub API連携

### 使用するAPI

**GraphQL API (推奨):**

```graphql
query {
  user(login: "username") {
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name
          description
          url
          stargazerCount
          primaryLanguage {
            name
            color
          }
        }
      }
    }
  }
}
```

### 認証

- Personal Access Token (PAT)
- 環境変数で管理: `GITHUB_TOKEN`
- publicリポジトリのみなら不要だが、レート制限緩和のため推奨

### 実装場所

```typescript
// src/lib/github.ts
export async function getPinnedRepos() {
  // GitHub APIを叩く
}

// ビルド時に実行
// src/app/projects/page.tsx (Server Component)
export default async function ProjectsPage() {
  const repos = await getPinnedRepos()
  return <ProjectsList repos={repos} />
}
```

### エラーハンドリング

- API失敗時のフォールバック
- キャッシュされたデータを使用 or 手動データを表示
- ビルド時エラーでも継続（optional data）

## パフォーマンス最適化

### 画像最適化

- Next.jsの`<Image>`コンポーネント使用
- WebP/AVIF自動変換
- Lazy loading

### コード分割

- App Routerのデフォルト動作に任せる
- 必要に応じて`dynamic`でimport

### フォント

- `next/font`でGoogle Fonts最適化
- フォントのサブセット化

## SEO対策

### Metadata API (Next.js 15)

```typescript
// src/app/layout.tsx
export const metadata: Metadata = {
  title: "名前 | ポートフォリオ",
  description: "料理人からエンジニアへ...",
  openGraph: {
    title: "...",
    description: "...",
    images: ["/og-image.png"],
  },
};
```

### サイトマップ

```typescript
// src/app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://...", lastModified: new Date() },
    // ...
  ];
}
```

### RSS (オプション)

ブログのRSSフィード生成

## デプロイ

### プラットフォーム

**Vercel (推奨)**

- Next.jsとの親和性
- 自動デプロイ
- プレビュー環境
- Analytics & Speed Insights
- 無料枠で十分

### ドメイン

- カスタムドメイン設定
- SSL自動設定

### 環境変数

```
GITHUB_TOKEN=ghp_xxxxx
```

### デプロイフロー

1. GitHubにpush
2. Vercel自動デプロイ
3. プレビューURL確認
4. 本番反映

### ビルドコマンド

```bash
pnpm build
```

### 定期リビルド（オプション）

Vercel Cronで1日1回リビルド（GitHub情報更新のため）

## 開発環境

### 必須ツール

- Node.js (LTS)
- pnpm 9.x
- Git

### VSCode拡張（推奨）

- Biome
- Tailwind CSS IntelliSense
- TypeScript

### 開発フロー

```bash
# 開発サーバー起動
pnpm dev

# コード品質チェック
pnpm format
pnpm lint

# ビルド確認
pnpm build
```

## セキュリティ

### 環境変数

- `.env.local`に記載
- Gitにコミットしない
- Vercelの環境変数に設定

### 依存関係

- 定期的な`pnpm update`
- Dependabotで自動PR

### XSS対策

- ユーザー入力なし（静的サイト）
- markdownの安全なHTML変換

## アクセシビリティ

### 基本対策

- セマンティックHTML
- alt属性
- aria-label
- キーボードナビゲーション
- 十分なコントラスト比

### ツール

- Lighthouse
- axe DevTools

## 分析・モニタリング

### Vercel Analytics

- ページビュー
- パフォーマンス

### Google Analytics (オプション)

- より詳細な分析が必要なら追加

## 今後の拡張性

### 検討中の機能

- コメント機能（giscus等）
- 検索機能（Algolia等）
- ニュースレター（Buttondown等）
- より詳細なGitHub統計

### 判断基準

- 実装・保守コスト
- 訪問者への価値
- データベース不要を維持できるか

## 技術的な制約

### しないこと

- データベース使用
- サーバーサイドの状態管理
- ユーザー認証
- リアルタイム機能

### する範囲

- 静的サイト生成
- ビルド時のデータ取得
- クライアントサイドのインタラクション（最小限）
