// [サンプル] 外部向け API（Hono アプリ）の骨組み。routes/api/$.ts の catch-all から委譲される。
// controller の責務は「認証 + body 読み + useCase 呼び出し + HTTP レスポンス」のみ。
// controller はフレームワーク（Hono の c）に依存してよいが、その依存を useCase 以下に持ち込まない。
// エンドポイントは実際のものに差し替える（src/server/README.md 参照）。

import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";

export const apiApp = new Hono().basePath("/api");

// ドメインエラー → ステータスコードのマッピングはここに集約する。
// 想定外のエラーは throw して 500 に落とす（握りつぶさない）。
apiApp.onError((err, _c) => {
  if (err instanceof HTTPException) return err.getResponse();
  throw err;
});

apiApp.get("/health", (c) => c.json({ ok: true }));
