-- CreateTable
CREATE TABLE "posts" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "body" TEXT,
    "author_id" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "created_at" BIGINT NOT NULL
);

-- CreateIndex
CREATE INDEX "idx_posts_author_created" ON "posts"("author_id", "created_at");

