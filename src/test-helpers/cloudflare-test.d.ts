// cloudflare:test の env は Cloudflare.Env で型付けされる（worker-configuration.d.ts）。
// vitest.config.ts で注入するテスト専用 binding をここで追加宣言する。

import type { D1Migration } from "cloudflare:test";

declare global {
  namespace Cloudflare {
    interface Env {
      TEST_MIGRATIONS: Array<D1Migration>;
    }
  }
}
