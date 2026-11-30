# Cloudflare Workers 移行計画

## 前提

- 現在の本番 `https://malvageee.com` はVercelで配信されている。
- `malvageee.com` のネームサーバーはすでにCloudflare（`serena.ns.cloudflare.com`, `aarav.ns.cloudflare.com`）なので、レジストラ側のネームサーバー変更は不要。
- 現在のAレコードはVercel向け（確認時: `216.198.79.1`）。切替前に最新値を再確認して記録する。
- `www.malvageee.com` は現在DNS未設定。今回の必須対象は apex のみ。
- PRをマージするとVercelの自動デプロイは失敗する見込み。失敗したデプロイは本番に反映されないが、切替前は不要な通知になるため、可能ならマージ直前にVercel自動デプロイを停止する。

## 必要なアクセス

Devinにデプロイを任せる場合:

1. Cloudflare Account ID
2. Cloudflare APIトークン（`malvageee.com` ゾーンを対象）
   - Account: Workers Scripts: Edit（新規Worker作成が必要な場合はWorkers Admin相当）
   - Zone: Workers Routes: Edit
   - Zone: DNS: Edit

オーナーがダッシュボード操作する場合は、Cloudflareアカウントへのアクセスだけでよい。Vercel APIトークンは不要。Vercel自動デプロイ停止もオーナーがダッシュボードで実施できる。

## 切替手順

### 1. staging Workerで確認

PRブランチで staging Worker へデプロイする。

```bash
export CLOUDFLARE_ACCOUNT_ID="<account-id>"
export CLOUDFLARE_API_TOKEN="<api-token>"
pnpm deploy:staging
```

確認URLは `https://malvage-official-site-staging.<workers-subdomain>.workers.dev`。

確認項目:

- `/` が200で表示される
- 最新のZenn記事がActivityに表示される
- `/opengraph-image` が `/opengraph-image.png` へ301リダイレクトされる
- `/robots.txt` と `/sitemap.xml` が200
- 存在しないURLが404ページになる
- SEOメタデータ、OGP、JSON-LD、GTMがHTMLに出力される

### 2. ロールバック情報を保存

切替前に現在値を記録する。

```bash
dig +short malvageee.com A
dig +short malvageee.com AAAA
```

CloudflareダッシュボードでもDNSレコードをエクスポートしておく。Vercelプロジェクトと最後の正常な本番デプロイは削除しない。

### 3. production Workerへデプロイして独自ドメインを接続

```bash
export CLOUDFLARE_ACCOUNT_ID="<account-id>"
export CLOUDFLARE_API_TOKEN="<api-token>"
pnpm deploy:prod
```

`wrangler.jsonc` のproduction環境には `malvageee.com` のCustom Domain設定があるため、デプロイ時にCloudflareが必要なDNSレコードと証明書を作成する。Vercel側の最後のデプロイは残るため、DNSを戻せばロールバックできる。

### 4. 本番確認

DNS反映後に確認する。

```bash
curl -I https://malvageee.com/
curl -I https://malvageee.com/opengraph-image
curl https://malvageee.com/robots.txt
curl https://malvageee.com/sitemap.xml
```

あわせてブラウザでトップページ、最新Zenn記事、外部リンク、404ページを確認する。

### 5. PRマージとVercel停止

本番確認ができたらPRをマージする。マージ前または直後に、VercelプロジェクトのGit連携による自動デプロイを停止する。Vercelプロジェクト自体はロールバック用に残す。

### 6. 安定後の整理

24〜72時間ほど問題なければ、Vercel側の自動デプロイ停止状態を維持する。Vercelプロジェクト削除は別判断。今後のCloudflareデプロイはGitHub Actions化するか、手動運用にするかを決める。

## ロールバック

1. Cloudflareダッシュボードで `malvage-official-site` Workerの `malvageee.com` Custom Domainを削除する。
2. 手順2で保存したVercel向けA/AAAAレコードをDNSに戻す。
3. `https://malvageee.com/` がVercel側の最後の正常デプロイを返すことを確認する。

Cloudflare Workerだけを前の版へ戻す場合は `wrangler rollback` を使う。
