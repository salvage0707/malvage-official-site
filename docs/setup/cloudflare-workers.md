# Cloudflare Workers セットアップ

## 構成

- `wrangler.jsonc` — Workers の設定。named environment で staging / production を分ける
  - staging: `tanstack-start-app-staging`
  - production: `tanstack-start-app`
- Cloudflare Vite plugin（`vite.config.ts`）でビルド時に環境別の設定を解決する

> named environment はトップレベルの binding を継承しない。
> D1 / KV / R2 などの binding を追加する場合は、各 env に明示的に再定義すること。

## 初回セットアップ

```bash
pnpm dlx wrangler login   # Cloudflare アカウントで認証
```

## デプロイ

```bash
pnpm deploy:staging   # build:staging + wrangler deploy --env staging
pnpm deploy:prod      # build:prod + wrangler deploy --env production
```

`CLOUDFLARE_ENV` で対象環境を指定してビルドし、対応する env にデプロイする（`package.json` の scripts 参照）。

## 監視・ログ

`wrangler.jsonc` の `observability` で Workers Logs / Traces を有効にしている。

- `enabled: true` — これが false だとログは記録されない（親の設定が必須）
- `logs.invocation_logs: true` — リクエスト単位の呼び出しログを記録
- `head_sampling_rate: 1` — 全リクエストを対象にサンプリング（負荷に応じて下げる）

ログは Cloudflare ダッシュボードの Workers & Pages → 対象 Worker → Logs で確認できる。

## 環境変数・シークレット

- 公開してよい変数 → `wrangler.jsonc` の `vars`（env ごとに定義）
- シークレット → `wrangler secret put <NAME> --env <staging|production>`

## 型定義

binding や vars を変更したら型定義を再生成する。

```bash
pnpm dlx wrangler types
```

生成される `worker-configuration.d.ts` で `Env` 型が更新される。

## ガードレール

`.claude/settings.json` の `permissions.deny` で、Claude Code から以下を実行できないようにしている。

- production へのデプロイ（`pnpm deploy:prod`, `wrangler deploy --env production` など）
- リモート D1 への操作（`wrangler d1 * --remote`）
- `wrangler delete` / `wrangler secret put`

production への反映を行う場合は人間が手動で実行する。

## 参考

- [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Workers environments](https://developers.cloudflare.com/workers/wrangler/environments/)
