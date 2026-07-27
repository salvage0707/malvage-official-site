// テスト用の PrismaClient を用意するヘルパー。
// vitest-pool-workers が提供する本物の D1（env.DB）に @prisma/adapter-d1 で接続する。
// 本番の db.server.ts と同じ構成。migrations は setup（apply-migrations.ts）で適用済み。
// D1 ストレージはテスト間で共有されるため、beforeEach でこの関数を呼んで
// 全テーブルを空にする（Rails の DatabaseCleaner truncation 方式相当）。

import { PrismaD1 } from "@prisma/adapter-d1";
import { env } from "cloudflare:workers";
import { PrismaClient } from "#/generated/prisma/client";

export interface TestDb {
  db: PrismaClient;
  close: () => Promise<void>;
}

async function userTableNames(): Promise<Array<string>> {
  const { results } = await env.DB.prepare(
    `SELECT name FROM sqlite_master
     WHERE type = 'table'
       AND name NOT LIKE 'sqlite_%'
       AND name NOT LIKE '_cf_%'
       AND name != 'd1_migrations'`,
  ).all<{ name: string }>();
  return results.map(({ name }) => name);
}

/** 各テーブルが FK で参照している親テーブル一覧を返す。 */
async function parentTablesOf(table: string, known: Set<string>): Promise<Array<string>> {
  const { results } = await env.DB.prepare(`PRAGMA foreign_key_list("${table}")`).all<{
    table: string;
  }>();
  return results.map((row) => row.table).filter((name) => known.has(name));
}

/**
 * FK の子（参照する側）を親より先に消す順序を返す。
 * ON DELETE RESTRICT は即時に評価され PRAGMA では回避できないため、削除順で担保する。
 */
async function deletionOrder(tables: Array<string>): Promise<Array<string>> {
  const known = new Set(tables);
  const ordered: Array<string> = [];
  const seen = new Set<string>();
  const visitParentsFirst = async (table: string) => {
    if (seen.has(table)) return;
    seen.add(table);
    for (const parent of await parentTablesOf(table, known)) await visitParentsFirst(parent);
    ordered.push(table);
  };
  for (const table of tables) await visitParentsFirst(table);
  return ordered.toReversed();
}

/** migrations 管理テーブル・SQLite / D1 内部テーブル以外の全テーブルを空にする。 */
async function truncateAllTables(): Promise<void> {
  for (const name of await deletionOrder(await userTableNames())) {
    await env.DB.prepare(`DELETE FROM "${name}"`).run();
  }
}

/** 全テーブルを空にしたうえで、env.DB（本物の D1）に接続した PrismaClient を返す。 */
export async function createTestDb(): Promise<TestDb> {
  await truncateAllTables();
  const db = new PrismaClient({ adapter: new PrismaD1(env.DB) });
  return {
    db,
    close: async () => {
      await db.$disconnect();
    },
  };
}
