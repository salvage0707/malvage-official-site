import { Button } from "#/components/ui/button";
import { xProfileUrl } from "#/data/site";
import { ProfileAvatar } from "./ProfileHeader/ProfileAvatar";
import { SocialLinks } from "./ProfileHeader/SocialLinks";

const consultationTopics = [
  "Webサイト・Webアプリの新規開発・改修",
  "既存システムの改善・運用",
  "AIツール導入や開発進め方の相談",
];

const strengths = [
  "Webエンジニアとしての実装経験",
  "開発リードとしてのチーム運営経験",
  "技術発信・OSS開発の実績",
];

export function HeroSection() {
  return (
    <section className="border-b border-border bg-white dark:bg-background">
      <div className="mx-auto max-w-5xl px-6 pb-14 pt-6 md:pb-20">
        <nav className="mb-12 flex items-center justify-between text-sm">
          <a href="/" className="font-bold tracking-tight">
            malvageee
          </a>
          <div className="flex gap-3 text-xs text-muted-foreground sm:gap-5 sm:text-sm">
            <a href="#services" className="hover:text-foreground">
              支援内容
            </a>
            <a href="#cases" className="hover:text-foreground">
              実績
            </a>
            <a href="#contact" className="hover:text-foreground">
              相談
            </a>
          </div>
        </nav>

        <div className="grid gap-10 md:grid-cols-[1fr_260px] md:items-start">
          <div>
            <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
              開発支援・技術顧問
            </p>
            <h1 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight md:text-5xl">
              Web開発の実装と
              <br />
              運用を支えます
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              社内に開発組織がない会社や、エンジニア不足のチーム向けに、Web開発全般を受託・支援します。
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 font-medium marker:text-cyan-700">
              {consultationTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-red-600 font-bold text-white hover:bg-red-700"
              >
                <a href={xProfileUrl} target="_blank" rel="noopener noreferrer">
                  XのDMで相談する
                </a>
              </Button>
              <a
                href="#cases"
                className="text-sm font-bold text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-200"
              >
                実績を見る
              </a>
            </div>
          </div>

          <aside className="border-t pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="flex items-center gap-4 md:block">
              <ProfileAvatar />
              <div className="md:mt-4">
                <p className="font-black">まるべいじ</p>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  Webエンジニア / 開発リード
                </p>
              </div>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-cyan-700">
              {strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
