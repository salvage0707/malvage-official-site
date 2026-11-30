import { ArrowRight, Mail } from "lucide-react";
import { Button } from "#/components/ui/button";
import { contactEmail, contactMailto } from "#/data/site";

const inquiryItems = ["困っていること", "相談したい領域", "希望時期"];

export function ContactSection() {
  return (
    <section id="contact" className="mt-20">
      <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-lg">
        <div className="grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
              <Mail className="size-4" />
              Contact
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              開発支援・技術顧問の相談を受け付けています
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
              開発メンバーの不足、AIツール導入、レビュー体制、開発プロセスの改善など、現状の課題を聞かせてください。内容を確認して折り返します。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {inquiryItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200 ring-1 ring-white/15"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <Button
              asChild
              size="lg"
              className="bg-red-600 text-white hover:bg-red-700"
            >
              <a href={contactMailto}>
                メールで相談する
                <ArrowRight />
              </a>
            </Button>
            <a
              href={`mailto:${contactEmail}`}
              className="text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline"
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
