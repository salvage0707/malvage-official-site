import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="mt-16 border-t pt-10">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <SectionHeading eyebrow="About" title="プロフィール" />
        <div className="max-w-2xl space-y-4 leading-relaxed text-foreground/75">
          <p>
            元日本料理人のWebエンジニアです。料理店で働きながら業務効率化のためにプログラミングを独学し、エンジニアへ転身しました。
          </p>
          <p>
            現在は開発リードとして、実装、レビュー、タスク運用、AI開発ツールの活用など、チームで開発を前に進めるための仕組みづくりに関わっています。自社開発メンバーやリーダーの経験をもとに、現場で無理なく運用できる提案を重視しています。
          </p>
        </div>
      </div>
    </section>
  );
}
