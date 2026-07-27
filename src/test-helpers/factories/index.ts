// factory の公開入口。factories(db) がテスト DB に束縛された factory 群を返す
// （FactoryBot.create 相当）。build は永続化なし、create* は Prisma で直接 INSERT し、
// DB 採番の id を含む永続化済みレコード（Model 型）を返す。
// D1 のバインド上限（1文100変数）があるため、複数行も 1 行ずつ create する
// （テストは行数が少ない前提。バルク INSERT が必要なら repository を使う）。
// trait を重ねるときは .params() を使う（返り値も束縛済み factory）。
//
//   const publishedPost = factories(testDb.db).post.params({ published: true });
//   await publishedPost.createMany([{ title: "a" }, { title: "b" }]);

import type { DeepPartial, Factory } from "fishery";
import type { Post, Prisma, PrismaClient } from "#/generated/prisma/client";
import { postFactory } from "./post-factory";

export { postFactory, OTHER_AUTHOR_ID, TEST_AUTHOR_ID } from "./post-factory";

export interface BoundFactory<TInput, TModel> {
  /** trait 相当。デフォルト値を上書きした新しい束縛済み factory を返す。 */
  params(params: DeepPartial<TInput>): BoundFactory<TInput, TModel>;
  /** 永続化せず CreateInput を組み立てる。 */
  build(params?: DeepPartial<TInput>): TInput;
  buildList(count: number, params?: DeepPartial<TInput>): Array<TInput>;
  /** 行を INSERT し、DB 採番の id を含む永続化済みレコードを返す。 */
  create(params?: DeepPartial<TInput>): Promise<TModel>;
  createList(count: number, params?: DeepPartial<TInput>): Promise<Array<TModel>>;
  /** 個別 override の行をまとめて INSERT する。 */
  createMany(paramsList: Array<DeepPartial<TInput>>): Promise<Array<TModel>>;
}

export type PostFactory = BoundFactory<Prisma.PostUncheckedCreateInput, Post>;

function bind<TInput, TModel>(
  factory: Factory<TInput>,
  insertOne: (row: TInput) => Promise<TModel>,
): BoundFactory<TInput, TModel> {
  const insertAll = async (rows: Array<TInput>) => {
    const created: Array<TModel> = [];
    for (const row of rows) created.push(await insertOne(row));
    return created;
  };
  return {
    params: (params) => bind(factory.params(params), insertOne),
    build: (params) => factory.build(params),
    buildList: (count, params) => factory.buildList(count, params),
    create: (params) => insertOne(factory.build(params)),
    createList: (count, params) => insertAll(factory.buildList(count, params)),
    createMany: (paramsList) => insertAll(paramsList.map((params) => factory.build(params))),
  };
}

export interface TestFactories {
  post: PostFactory;
}

/** テスト DB に束縛された factory 群を返す（FactoryBot.create 相当の入口）。 */
export function factories(db: PrismaClient): TestFactories {
  return {
    post: bind<Prisma.PostUncheckedCreateInput, Post>(postFactory, (data) =>
      db.post.create({ data }),
    ),
  };
}
