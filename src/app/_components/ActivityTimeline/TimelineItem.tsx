import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { ExternalLink } from "lucide-react";
import { TimelineIcon } from "./TimelineIcon";
import type { Activity } from "./types";

interface TimelineItemProps {
  activity: Activity;
}

export function TimelineItem({ activity }: TimelineItemProps) {
  const { year, month, day, type, title, description, link } = activity;

  // Date オブジェクトを作成
  const date = new Date(year, month - 1, day);

  // date-fns で日付をフォーマット（ゼロ埋めなし）
  const formattedDate = format(date, "M月d日", { locale: ja });

  const typeLabel = {
    project: "プロジェクト",
    article: "記事",
    news: "ニュース",
  }[type];

  return (
    <article className="relative pl-12">
      <TimelineIcon type={type} />

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded">
          {typeLabel}
        </span>
        <time>{formattedDate}</time>
      </div>

      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-base font-medium mt-1 mb-2 hover:text-primary transition-colors"
        >
          {title}
          <ExternalLink className="w-4 h-4" />
        </a>
      ) : (
        <h4 className="text-base font-medium mt-1 mb-2">{title}</h4>
      )}

      {description && (
        <p className="text-sm text-muted-foreground mb-2">{description}</p>
      )}
    </article>
  );
}
