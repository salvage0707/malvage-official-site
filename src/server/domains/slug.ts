// [サンプル] 4層構成の domains 例。テンプレート利用時は削除する（src/server/README.md 参照）。
// domains は pure（何も import しない）。

/** タイトルを URL 用の slug に変換する。英数字以外は `-` に畳み込む。 */
export function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
