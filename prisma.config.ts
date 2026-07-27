// Prisma CLI 設定（generate / migrate diff 用）。
// 実行時（Cloudflare Workers）は使われず、@prisma/adapter-d1 で D1 に接続する。
// migrate diff の比較対象となるローカル D1 の sqlite パスは、
// package.json の db:diff スクリプトが glob で解決して DATABASE_URL に渡す。

import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // db:diff 実行時に DATABASE_URL（ローカル D1 の sqlite ファイル）を渡す。
    // generate 時は DATABASE_URL 不要なため、未設定でもロードが落ちないよう
    // env() は使わず process.env をフォールバック付きで直接参照する（ダミー既定値）。
    url: process.env.DATABASE_URL ?? "file:./.wrangler/dummy.db",
  },
});
