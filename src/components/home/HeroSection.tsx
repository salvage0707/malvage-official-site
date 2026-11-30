import { Button } from "#/components/ui/button";
import { xProfileUrl } from "#/data/site";
import { ProfileAvatar } from "./ProfileHeader/ProfileAvatar";
import { SocialLinks } from "./ProfileHeader/SocialLinks";

const proofPoints = ["開発リード経験", "AI開発ツール導入", "OSS開発・技術発信"];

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

        <div className="grid gap-10 md:grid-cols-[1fr_240px] md:items-start">
          <div>
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
              開発支援・技術顧問
            </p>
            <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              実装から運用まで、
              <br />
              開発を前に進めます
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              React/TypeScriptを中心に、社内に専任の開発組織がない会社や、人手不足の開発チームを支援します。機能開発からAIツール導入、レビュー体制づくりまで相談できます。
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-red-600 text-white hover:bg-red-700"
              >
                <a href={xProfileUrl} target="_blank" rel="noopener noreferrer">
                  XのDMで相談する
                </a>
              </Button>
              <a
                href="#cases"
                className="text-sm font-medium text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-200"
              >
                実績を見る
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {proofPoints.join(" / ")}
            </p>
          </div>

          <aside className="border-t pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="flex items-center gap-4 md:block">
              <ProfileAvatar />
              <div className="md:mt-4">
                <p className="font-bold">まるべいじ</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Webエンジニア / 開発リード
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              実装だけでなく、チームで運用できる形に落とすことを重視しています。
            </p>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
