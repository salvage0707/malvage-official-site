// server プロジェクト（vitest-pool-workers）の setup ファイル。
// vitest.config.ts で TEST_MIGRATIONS binding として渡された migrations/*.sql を
// 本物の D1（env.DB）に適用する。setup はテスト外で走るため、
// isolatedStorage の巻き戻し対象にならず、全テストがスキーマ適用済みの状態から始まる。

import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";

await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
