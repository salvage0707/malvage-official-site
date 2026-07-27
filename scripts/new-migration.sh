#!/usr/bin/env bash
# 新しい migration ファイルを migrations/ に生成する。
# 使い方: pnpm db:new <name>（例: pnpm db:new add_posts_table）
#
# ファイル名は UTC タイムスタンプ形式（YYYYMMDDHHMMSS_<name>.sql）。
# 連番（0001_ など）は並行開発でブランチ間衝突するため使わない。
# wrangler / readD1Migrations は先頭 `_` より前を数値として昇順適用するので、
# タイムスタンプ形式でも時系列で正しく並ぶ。
set -euo pipefail

cd "$(dirname "$0")/.."

name="${1:-}"
if [[ -z "$name" ]]; then
  echo "使い方: pnpm db:new <name>（例: pnpm db:new add_posts_table）" >&2
  exit 1
fi
if [[ ! "$name" =~ ^[a-z0-9_]+$ ]]; then
  echo "エラー: 名前は小文字英数字とアンダースコアのみ（例: add_posts_table）" >&2
  exit 1
fi

mkdir -p migrations
tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT

if ! ls migrations/*.sql >/dev/null 2>&1; then
  # 初回。比較対象のローカル D1 がまだ無いので空のスキーマから差分を取る
  pnpm -s exec prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script > "$tmp"
else
  # db:diff はローカル D1 の sqlite と比較するため、未作成なら先に migrate が必要
  if ! ls .wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite >/dev/null 2>&1; then
    echo "エラー: ローカル D1 が見つかりません。先に pnpm db:migrate を実行してください" >&2
    exit 1
  fi
  pnpm -s db:diff > "$tmp"
fi

# 差分ゼロのとき Prisma は「-- This is an empty migration.」のみを出力する。
# 実行可能な SQL（コメント・空行以外）が無ければ migration は作らない
if ! grep -qvE '^[[:space:]]*(--.*)?$' "$tmp"; then
  echo "スキーマ差分なし。migration は作成しません" >&2
  exit 1
fi

file="migrations/$(date -u +%Y%m%d%H%M%S)_${name}.sql"
mv "$tmp" "$file"
trap - EXIT

echo "作成しました: $file"
echo ""
echo "次にやること:"
echo "  1. SQL を目視レビューする"
echo "     - RedefineTables ブロックは BigInt↔INTEGER 由来の固定ノイズなので削除する"
echo "     - ノイズを除いて差分が残らなければ、このファイルごと削除する"
echo "  2. pnpm db:migrate でローカル D1 に適用する"
