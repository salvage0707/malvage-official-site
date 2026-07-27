#!/bin/bash
set -e
cd "$CLAUDE_PROJECT_DIR"

# node_modules は worktree 間で共有される（.claude/settings.json の symlinkDirectories）。
# ロックファイルが前回のセットアップから変わっていなければ何もしない。
# 共有先が消えたリンクが残っていると pnpm が ENOENT で落ちるため、先に外す。
[ -L node_modules ] && [ ! -e node_modules ] && rm node_modules

stamp=node_modules/.setup-deps-stamp
hash=$(cat pnpm-lock.yaml package.json pnpm-workspace.yaml | shasum | cut -d' ' -f1)
[ "$(cat "$stamp" 2>/dev/null)" = "$hash" ] && exit 0

pnpm install --frozen-lockfile >&2
pnpm exec lefthook install --force >&2
# 型チェックに必要な生成物（gitignore 対象）を揃える
# Prisma Client は postinstall で生成済み
pnpm exec wrangler types >&2
echo "$hash" >"$stamp"
