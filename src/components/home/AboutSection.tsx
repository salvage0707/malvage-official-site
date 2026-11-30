import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="mt-20">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <SectionHeading eyebrow="About" title="実装と運用の両方を見る" />
        <div className="space-y-4 text-base leading-relaxed text-foreground/75">
          <p>
            元日本料理人のWebエンジニアです。料理店で働きながら業務効率化のためにプログラミングを独学し、エンジニアへ転身しました。
          </p>
          <p>
            現在は開発チームのリードとして、実装だけでなくタスク運用、レビュー、ドキュメント整備、AI開発ツールの活用など、チームで開発を前に進めるための仕組みづくりに関わっています。
          </p>
          <p>
            自社開発メンバーやリーダーの経験をもとに、現場で無理なく運用できる提案を重視しています。料理・ゲーム・ものづくりが好きで、継続的に技術記事やOSSを公開しています。
          </p>
        </div>
      </div>
    </section>
  );
}
