import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { BookOpen, PenLine, Rocket } from "lucide-react";
import type { Activity, ActivityType } from "../types";

interface TimelineIconProps {
  type: ActivityType;
}

function TimelineIcon({ type }: TimelineIconProps) {
  const iconMap = {
    project: <Rocket className="w-4 h-4 text-primary" />,
    article: <PenLine className="w-4 h-4 text-primary" />,
    news: <BookOpen className="w-4 h-4 text-primary" />,
  };

  return (
    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
      {iconMap[type]}
    </div>
  );
}

interface TimelineItemProps {
  activity: Activity;
}

function TimelineItem({ activity }: TimelineItemProps) {
  const { year, month, day, type, title, description, link } = activity;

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
        <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded">{typeLabel}</span>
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
        </a>
      ) : (
        <h4 className="text-base font-medium mt-1 mb-2">{title}</h4>
      )}

      {description && <p className="text-sm text-muted-foreground mb-2">{description}</p>}
    </article>
  );
}

interface TimelineYearProps {
  year: number;
  activities: Array<Activity>;
}

function TimelineYear({ year, activities }: TimelineYearProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-6 pl-12">{year}</h3>
      <div className="space-y-8">
        {activities.map((activity) => (
          <TimelineItem key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}

interface ActivityTimelineProps {
  activities: Array<Activity>;
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  // 年ごとにグルーピング
  const groupedByYear = activities.reduce(
    (acc, activity) => {
      if (!acc[activity.year]) {
        acc[activity.year] = [];
      }
      acc[activity.year].push(activity);
      return acc;
    },
    {} as Record<number, Array<Activity>>,
  );

  // 年を降順にソート
  const years = Object.keys(groupedByYear)
    .map(Number)
    .toSorted((a, b) => b - a);

  return (
    <section>
      <h2 className="text-xl font-bold mb-8">Activity</h2>

      <div className="relative">
        {/* Timeline vertical line */}
        <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border" />

        <div className="space-y-12">
          {years.map((year) => (
            <TimelineYear key={year} year={year} activities={groupedByYear[year]} />
          ))}
        </div>
      </div>
    </section>
  );
}
