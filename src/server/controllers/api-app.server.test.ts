// [サンプル] controller のテスト例。app.request() でステータスコードを検証する。
import { describe, expect, it } from "vitest";
import { apiApp } from "./api-app.server";

describe("apiApp", () => {
  it("GET /api/health は 200、未定義パスは 404", async () => {
    const ok = await apiApp.request("/api/health");
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ ok: true });

    expect((await apiApp.request("/api/unknown")).status).toBe(404);
  });
});
