import { CheckCircle2, Code2, MessagesSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#/components/ui/card";
import { services } from "#/data/services";
import { SectionHeading } from "./SectionHeading";

const serviceIcons = {
  development: Code2,
  advisory: MessagesSquare,
};

export function ServicesSection() {
  return (
    <section id="services" className="mt-16">
      <SectionHeading
        eyebrow="Services"
        title="受託に近い開発支援と、現場寄りの技術顧問"
        description="社内に専任の開発組織がない会社や、開発組織が小さいチームに対して、実装と運用の両面から支援します。"
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {services.map((service) => {
          const Icon = serviceIcons[service.id];
          return (
            <Card key={service.id} className="h-full border-cyan-100 shadow-sm">
              <CardHeader>
                <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">
                  <Icon className="size-5" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {service.summary}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <p className="text-sm font-semibold">こんな状況に</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {service.bestFor.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-cyan-50 px-3 py-1 text-sm text-cyan-900 ring-1 ring-cyan-100 dark:bg-cyan-950/50 dark:text-cyan-100 dark:ring-cyan-900"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-relaxed"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-red-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="rounded-lg bg-muted p-3 text-sm leading-relaxed text-muted-foreground">
                  {service.note}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
