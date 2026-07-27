// [サンプル] Post（posts テーブル）の factory（FactoryBot 相当、fishery）。
// 自分のモデルの factory に差し替える（src/server/README.md 参照）。
// Prisma の UncheckedCreateInput 型を使うので、nullable 列は省略でき必須列だけ定義する。

import { Factory } from "fishery";
import type { Prisma } from "#/generated/prisma/client";

/** テスト行のデフォルト著者。 */
export const TEST_AUTHOR_ID = "author-1";
/** 別の著者（他人の行が結果に混ざらないことの検証用）。 */
export const OTHER_AUTHOR_ID = "author-2";

export const postFactory = Factory.define<Prisma.PostUncheckedCreateInput>(({ sequence }) => ({
  title: `post-${sequence}`,
  authorId: TEST_AUTHOR_ID,
  createdAt: Date.UTC(2026, 0, 1),
}));
