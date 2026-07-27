// [サンプル] useCase の結合テスト例。本物の D1 に対して実行する（詳細: docs/testing.md）。

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createTestDb, type TestDb } from "#/test-helpers/create-test-db";
import { factories, OTHER_AUTHOR_ID, TEST_AUTHOR_ID } from "#/test-helpers/factories";
import { listPosts } from "./list-posts.server";

let testDb: TestDb;

beforeEach(async () => {
  testDb = await createTestDb();
});

afterEach(async () => {
  await testDb.close();
});

describe("listPosts", () => {
  it("著者の投稿だけを新しい順に返し、slug を付与する", async () => {
    const post = factories(testDb.db).post;
    await post.createMany([
      { title: "Old Post", createdAt: Date.UTC(2026, 0, 1) },
      { title: "New Post", createdAt: Date.UTC(2026, 0, 2) },
      { title: "Theirs", authorId: OTHER_AUTHOR_ID },
    ]);

    const result = await listPosts(TEST_AUTHOR_ID);

    expect(result.map((p) => p.title)).toEqual(["New Post", "Old Post"]);
    expect(result[0]?.slug).toBe("new-post");
    // BigInt ではなく number で返る（クライアントにそのまま渡せる）
    expect(typeof result[0]?.createdAt).toBe("number");
  });
});
