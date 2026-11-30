import { ExternalLink, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "#/components/ui/card";
import { caseStudies } from "#/data/caseStudies";
import { cn } from "#/lib/utils";
import { SectionHeading } from "./SectionHeading";

function CaseFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed">{value}</dd>
    </div>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="cases" className="mt-20">
      <SectionHeading
        eyebrow="Case Studies"
        title="AI活用・チーム運営・OSS開発の公開実績"
        description="公開記事やOSSを中心に、どんな課題に対して何をしたかを紹介します。"
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {caseStudies.map((caseStudy, index) => (
          <Card
            key={caseStudy.id}
            className={cn(
              "h-full border-cyan-100 shadow-sm",
              index === 0 &&
                "border-cyan-300 bg-gradient-to-br from-cyan-50 to-white lg:col-span-2 dark:border-cyan-800 dark:from-cyan-950/30 dark:to-card",
            )}
          >
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-100 dark:bg-red-950/40 dark:text-red-200 dark:ring-red-900">
                  {index === 0 && <Sparkles className="size-3.5" />}
                  {caseStudy.eyebrow}
                </span>
                {caseStudy.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <CardTitle className="text-xl leading-snug">
                {caseStudy.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl
                className={cn(
                  "grid gap-4",
                  index === 0 && "md:grid-cols-3 md:gap-5",
                )}
              >
                <CaseFact label="課題" value={caseStudy.problem} />
                <CaseFact label="役割" value={caseStudy.role} />
                <CaseFact label="成果" value={caseStudy.outcome} />
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {caseStudy.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors hover:border-cyan-300 hover:text-cyan-800 dark:hover:text-cyan-200"
                  >
                    {link.label}
                    <ExternalLink className="size-3.5" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
