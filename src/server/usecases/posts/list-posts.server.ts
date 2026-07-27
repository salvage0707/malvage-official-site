// [サンプル] 4層構成の useCase 例。テンプレート利用時は削除する（src/server/README.md 参照）。
// ctx は受け取らず、呼び出し側が取り出した素の値だけを引数にする。
// クライアントにそのまま渡せる完成 DTO を返す。

import { getDb } from "#/server/db.server";
import { toSlug } from "#/server/domains/slug";
import { findPostsByAuthor } from "#/server/repositories/post-query.server";

export async function listPosts(authorId: string) {
  const posts = await findPostsByAuthor(getDb(), authorId);
  return posts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: toSlug(post.title),
    // BigInt はクライアントに渡せないため number に正規化する
    createdAt: Number(post.createdAt),
  }));
}
