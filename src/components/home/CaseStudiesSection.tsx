import { ExternalLink } from "lucide-react";
import { caseStudies } from "#/data/caseStudies";
import { SectionHeading } from "./SectionHeading";

function CaseFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed">{value}</dd>
    </div>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="cases" className="mt-16">
      <SectionHeading
        eyebrow="実績"
        title="公開している事例"
        description="AI活用、チーム運営、OSS開発について、課題・役割・成果の順で紹介します。"
      />

      <div className="mt-8 border-t">
        {caseStudies.map((caseStudy) => (
          <article
            key={caseStudy.id}
            className="grid gap-5 border-b py-7 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <div>
              <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                {caseStudy.eyebrow}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {caseStudy.tags.join(" / ")}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold leading-snug">
                {caseStudy.title}
              </h3>
              <dl className="mt-4 grid gap-4 md:grid-cols-3 md:gap-5">
                <CaseFact label="課題" value={caseStudy.problem} />
                <CaseFact label="役割" value={caseStudy.role} />
                <CaseFact label="成果" value={caseStudy.outcome} />
              </dl>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {caseStudy.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-200"
                  >
                    {link.label}
                    <ExternalLink className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
