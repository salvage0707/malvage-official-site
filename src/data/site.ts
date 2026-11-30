export const siteUrl = "https://malvageee.com";
export const siteName = "malvageee";
export const profileName = "まるべいじ（malvageee）";
export const contactEmail = "malvageee@gmail.com";
export const siteDescription =
  "React/TypeScriptを中心に、Webアプリ開発の実装支援、技術選定、開発プロセス改善を行うまるべいじ（malvageee）の公式サイト。開発支援・技術顧問の相談、実績、技術記事を掲載。";

const contactSubject = encodeURIComponent("開発支援・技術顧問の相談");
const contactBody = encodeURIComponent(
  [
    "お世話になっております。",
    "開発支援・技術顧問について相談したく連絡しました。",
    "",
    "■困っていること",
    "",
    "■相談したい領域",
    "",
    "■希望時期",
    "",
  ].join("\n"),
);
export const contactMailto = `mailto:${contactEmail}?subject=${contactSubject}&body=${contactBody}`;
