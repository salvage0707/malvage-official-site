// [サンプル] 4層構成の repository 例。テンプレート利用時は削除する（src/server/README.md 参照）。
// db は引数で受け取る（自分で getDb() を呼ばない）。ビジネスロジックは書かない。

import type { PrismaClient } from "#/generated/prisma/client";

export function findPostsByAuthor(db: PrismaClient, authorId: string) {
  return db.post.findMany({
    where: { authorId },
    orderBy: { createdAt: "desc" },
  });
}
