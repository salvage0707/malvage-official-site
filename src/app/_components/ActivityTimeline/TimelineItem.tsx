import { TimelineIcon } from "./TimelineIcon";
import type { Activity } from "./types";

interface TimelineItemProps {
  activity: Activity;
}

export function TimelineItem({ activity }: TimelineItemProps) {
  const { year, month, day, type, title, description, tags } = activity;
  const formattedDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return (
    <article className="relative pl-12">
      <TimelineIcon type={type} />

      <time className="text-sm text-muted-foreground">{formattedDate}</time>
      <h4 className="font-medium mt-1 mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground mb-2">{description}</p>

      {tags && tags.length > 0 && (
        <div className="flex gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
