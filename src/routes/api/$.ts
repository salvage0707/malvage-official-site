// [サンプル] /api/* への全リクエストを Hono アプリ（server/controllers）に委譲する catch-all。
// 外部向け API が不要ならこのファイルごと削除する（src/server/README.md 参照）。
import { createFileRoute } from "@tanstack/react-router";
import { apiApp } from "#/server/controllers/api-app.server";

const serve = ({ request }: { request: Request }) => apiApp.fetch(request);

export const Route = createFileRoute("/api/$")({
  server: {
    handlers: {
      ANY: serve,
    },
  },
});
