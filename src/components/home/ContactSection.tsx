import { Button } from "#/components/ui/button";
import { contactEmail, contactMailto } from "#/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="mt-16 border-t pt-10">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div>
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
            Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
            相談する
          </h2>
        </div>
        <div className="max-w-2xl">
          <p className="leading-relaxed text-muted-foreground">
            開発メンバーの不足、AIツール導入、レビュー体制、開発プロセスの改善など、現状の課題を聞かせてください。困っていること、相談したい領域、希望時期が分かると話を進めやすいです。
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-red-600 text-white hover:bg-red-700"
            >
              <a href={contactMailto}>メールで相談する</a>
            </Button>
            <a
              href={`mailto:${contactEmail}`}
              className="text-sm font-medium text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-200"
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
