// [サンプル] domains（pure）のテスト例。DB を触らない。
import { describe, expect, it } from "vitest";
import { toSlug } from "./slug";

describe("toSlug", () => {
  it("小文字化して英数字以外を - に畳み込み、前後の - を落とす", () => {
    expect(toSlug("  TanStack  Start!!  ")).toBe("tanstack-start");
  });
});
