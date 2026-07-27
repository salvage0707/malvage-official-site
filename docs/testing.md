# Testing

Vitest を **2プロジェクト構成**で動かす。フロントは jsdom、バックエンドは workerd 上で
**本物の D1** に対して実行する（DB をモックしない）。

| プロジェクト | 環境                                         | 対象                                    |
| ------------ | -------------------------------------------- | --------------------------------------- |
| `client`     | jsdom                                        | `src/**/*.test.{ts,tsx}`（server 除く） |
| `server`     | workerd（`@cloudflare/vitest-pool-workers`） | `src/server/**/*.test.ts`               |

テストファイルは実装と同ディレクトリにコロケーションする。
コンポーネント（JSX を含む）は `*.test.tsx`、それ以外は `*.test.ts`。

## 実行

```bash
pnpm test                          # 全部
pnpm test src/path/to/file.test.ts # 単一ファイル
```

## vitest.config.ts

```ts
import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-pool-workers";
import { defineConfig } from "vitest/config";

export default defineConfig(async () => {
  // setup（apply-migrations.ts）で本物の D1 に適用するため、binding として渡す
  const migrations = await readD1Migrations("migrations");

  return {
    test: {
      passWithNoTests: true,
      projects: [
        {
          resolve: { tsconfigPaths: true },
          test: {
            name: "client",
            environment: "jsdom",
            include: ["src/**/*.test.{ts,tsx}"],
            exclude: ["src/server/**"],
          },
        },
        {
          plugins: [
            cloudflareTest({
              // wrangler.jsonc は main が server-entry を指すため参照せず、必要な設定だけ明示する
              miniflare: {
                compatibilityDate: "2025-09-02",
                compatibilityFlags: ["nodejs_compat"],
                // Prisma の workerd 向け生成物が行う import("....wasm?module") を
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
            // D1 ストレージをファイル間で共有するため直列実行
            fileParallelism: false,
          },
        },
      ],
    },
  };
});
```

## DB クリーンアップ

D1 ストレージはテスト間で共有されるため、`beforeEach` で `createTestDb()` を呼んで
全テーブルを空にする（Rails の DatabaseCleaner truncation 相当）。

`TRUNCATE` は SQLite に無く、`PRAGMA foreign_keys = OFF` も D1 では効かないため、
`PRAGMA foreign_key_list` で FK 依存を解析し **子テーブルから順に** `DELETE` する
（`src/test-helpers/create-test-db.ts`）。

```ts
import { beforeEach, afterEach } from "vitest";
import { createTestDb, type TestDb } from "#/test-helpers/create-test-db";

let testDb: TestDb;
beforeEach(async () => {
  testDb = await createTestDb();
});
afterEach(() => testDb.close());
```

## ファクトリ

[fishery](https://github.com/thoughtbot/fishery) で FactoryBot 相当のファクトリを
`src/test-helpers/factories/` に置く。Prisma の `*UncheckedCreateInput` 型で定義すると、
nullable 列を省略して必須列だけ書ける。

```ts
// src/test-helpers/factories/post-factory.ts
import { Factory } from "fishery";
import type { Prisma } from "#/generated/prisma/client";

export const postFactory = Factory.define<Prisma.PostUncheckedCreateInput>(({ sequence }) => ({
  title: `post-${sequence}`,
  authorId: TEST_AUTHOR_ID,
  createdAt: Date.UTC(2026, 0, 1),
}));
```

テストからは `factories(db)` でテスト DB に束縛した factory を取り出す（FactoryBot.create 相当）。

```ts
const post = factories(testDb.db).post;
await post.create({ title: "Mine" });
await post.createMany([{ title: "a" }, { title: "b" }]);
```

繰り返し使う属性の組み合わせは `.params()` で trait として重ねる
（`factories(db).post.params({ published: true })`）。

## 何をテストするか

| 層               | テスト方針                                                         |
| ---------------- | ------------------------------------------------------------------ |
| **domains**      | pure なので普通のユニットテスト（DB を触らない）                   |
| **repositories** | 本物の D1 に対して。SQL と型変換（BigInt→number）が主対象          |
| **usecases**     | 本物の D1 に対して。集計結果・0埋め・境界値が主対象                |
| **controllers**  | Hono の `app.request()` でステータスコードとエラーマッピングを検証 |
| **components**   | Testing Library。表示ロジックのみ（データ取得はモック）            |

Server Function（`createServerFn`）自体はテストしない。薄いアダプターなので、
中身の useCase をテストすれば足りる。
