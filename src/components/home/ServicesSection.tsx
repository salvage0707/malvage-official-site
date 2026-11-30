import { services } from "#/data/services";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="mt-14">
      <SectionHeading
        eyebrow="支援内容"
        title="実装と運用の両方を支援します"
        description="対象は、社内に専任の開発組織がない会社や、小規模な開発チームです。必要な関わり方に合わせて、開発支援と技術顧問を組み合わせられます。"
      />

      <div className="mt-8 border-y">
        {services.map((service) => (
          <article
            key={service.id}
            className="grid gap-5 border-b py-7 last:border-b-0 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <div>
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {service.bestFor.join(" / ")}
              </p>
            </div>
            <div>
              <p className="leading-relaxed">{service.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-cyan-700 dark:text-cyan-300">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                {service.note}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
