import { ArrowRight, Bot, Code2, Users } from "lucide-react";
import { Button } from "#/components/ui/button";
import { contactMailto } from "#/data/site";
import { ProfileAvatar } from "./ProfileHeader/ProfileAvatar";
import { SocialLinks } from "./ProfileHeader/SocialLinks";

const proofPoints = [
  { icon: Users, label: "開発リード経験" },
  { icon: Bot, label: "AI開発ツール導入" },
  { icon: Code2, label: "OSS開発・技術発信" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-white dark:border-cyan-950 dark:from-cyan-950/30 dark:via-background dark:to-background">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-[1fr_300px] md:items-center md:py-20">
        <div>
          <p className="inline-flex rounded-full border border-cyan-200 bg-white/80 px-3 py-1 text-sm font-semibold text-cyan-800 shadow-sm dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200">
            開発支援 / 技術顧問
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance md:text-5xl">
            開発チームが前に進むための実装と技術判断を支えます
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            社内に専任の開発組織がない会社や、開発メンバー不足・外部レビュアーを必要としているチーム向けに、React/TypeScript中心の実装支援と、開発リード経験をもとにした技術顧問を行います。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-red-600 text-white hover:bg-red-700"
            >
              <a href={contactMailto}>
                相談する
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#cases">実績を見る</a>
            </Button>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {proofPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-foreground shadow-sm ring-1 ring-border dark:bg-card"
              >
                <Icon className="size-4 text-cyan-700 dark:text-cyan-300" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-2xl border bg-white/85 p-6 shadow-sm backdrop-blur dark:bg-card/85">
          <div className="flex items-center gap-4">
            <ProfileAvatar />
            <div>
              <p className="font-bold">まるべいじ</p>
              <p className="text-sm text-muted-foreground">
                Webエンジニア / 開発リード
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            実装だけでなく、チームで運用できる形に落とすことを重視しています。AIツールや開発プロセスの改善知見を公開しながら、現場で使える支援を行います。
          </p>
          <div className="mt-5">
            <SocialLinks />
          </div>
        </aside>
      </div>
    </section>
  );
}
