// PrismaClient（@prisma/adapter-d1 経由で D1 に接続）の lazy singleton。
// repository は db: PrismaClient を引数に取り、useCase が getDb() で解決して渡す。
// controller は env を直接触らない。
// cloudflare:workers の env は module scope で読めないため、必ず遅延初期化する。

import { PrismaD1 } from "@prisma/adapter-d1";
import { env } from "cloudflare:workers";
import { PrismaClient } from "#/generated/prisma/client";

let client: PrismaClient | undefined;

export function getDb(): PrismaClient {
  client ??= new PrismaClient({ adapter: new PrismaD1(env.DB) });
  return client;
}
