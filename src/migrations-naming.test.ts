import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// migration は `pnpm db:new <name>` で UTC タイムスタンプ形式に統一する。
// 連番（0001_ など）は複数ブランチの並行開発で番号が衝突するため使わない。

describe("migrations/ の命名規則", () => {
  const names = readdirSync("migrations").filter((name) => name.endsWith(".sql"));

  it("UTC タイムスタンプ形式（YYYYMMDDHHMMSS_<name>.sql）", () => {
    for (const name of names) {
      expect(
        name,
        `${name}: 連番ではなく pnpm db:new <name> でタイムスタンプ形式の migration を作成する`,
      ).toMatch(/^\d{14}_[a-z0-9_]+\.sql$/);
    }
  });

  it("実行可能な SQL を含む（コメント・空行のみの migration は禁止）", () => {
    for (const name of names) {
      const hasSql = readFileSync(join("migrations", name), "utf8")
        .split("\n")
        .some((line) => {
          const trimmed = line.trim();
          return trimmed !== "" && !trimmed.startsWith("--");
        });
      expect(hasSql, `${name}: 実行可能な SQL が無い。不要ならファイルごと削除する`).toBe(true);
    }
  });

  it("数値プレフィックスが重複しない（wrangler は数値順で適用するため）", () => {
    const prefixes = names.map((name) => name.split("_")[0]);
    expect(new Set(prefixes).size, `重複あり: ${names.join(", ")}`).toBe(prefixes.length);
  });
});
