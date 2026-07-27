import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-pool-workers";
import { defineConfig } from "vitest/config";

export default defineConfig(async () => {
  // setup（apply-migrations.ts）で本物の D1 に適用するため、binding として渡す
  const migrations = await readD1Migrations("migrations");

  return {
    test: {
      passWithNoTests: true,
      projects: [
        // フロントエンド（UI コンポーネント・純粋ロジック）: jsdom
        {
          resolve: { tsconfigPaths: true },
          test: {
            name: "client",
            environment: "jsdom",
            include: ["src/**/*.test.{ts,tsx}"],
            exclude: ["src/server/**"],
          },
        },
        // バックエンド: workerd（vitest-pool-workers）上で本物の D1 に対してテストする。
        // D1 ストレージはテスト間で共有されるため、createTestDb() が beforeEach で
        // 全テーブルを空にする（ファイル間の競合を避けるため fileParallelism は無効化）。
        {
          plugins: [
            cloudflareTest({
              // wrangler.jsonc は main が server-entry を指すため参照せず、必要な設定だけ明示する
              miniflare: {
                compatibilityDate: "2025-09-02",
                compatibilityFlags: ["nodejs_compat"],
                // Prisma の workerd 向け生成物が行う `import("....wasm?module")` を
                // workerd 自身に CompiledWasm としてコンパイルさせる
                // （vite は処理できず、workerd はランタイム wasm コンパイルを禁止しているため）
                modulesRules: [
                  { type: "CompiledWasm", include: ["**/*.wasm", "**/*.wasm?module"] },
                ],
                d1Databases: ["DB"],
                bindings: { TEST_MIGRATIONS: migrations },
              },
            }),
          ],
          resolve: { tsconfigPaths: true },
          test: {
            name: "server",
            include: ["src/server/**/*.test.ts"],
            setupFiles: ["./src/test-helpers/apply-migrations.ts"],
            fileParallelism: false,
          },
        },
      ],
    },
  };
});
