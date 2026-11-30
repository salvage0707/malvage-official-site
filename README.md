# malvage-official-site

まるべいじ（malvageee）の公式サイトです。TanStack Start と Cloudflare Workers で構築しています。

## 開発

Node.js 24系とpnpmを使用します。

```bash
nvm use
pnpm install
pnpm dev
```

http://localhost:3000 で確認できます。

## 主なコマンド

```bash
pnpm lint       # Biome によるチェック
pnpm typecheck  # TypeScript による型チェック
pnpm build      # Cloudflare Workers 向けビルド
pnpm preview    # ビルド済みアプリのローカルプレビュー
pnpm deploy     # Cloudflare Workers へデプロイ
```

`pnpm deploy` には Cloudflare アカウントの認証（`wrangler login` または API トークン）が必要です。Vercelからの切替手順は [docs/cloudflare-cutover-plan.md](docs/cloudflare-cutover-plan.md) を参照してください。

## 構成

- TanStack Start / TanStack Router
- React 19
- Tailwind CSS v4
- Cloudflare Workers（`@cloudflare/vite-plugin`）
- Biome

Zenn の記事は `https://zenn.dev/salvage0707/feed` からサーバーサイドで取得し、Activity に反映します。取得に失敗した場合は `src/data/activities.json` の静的データへフォールバックします。
