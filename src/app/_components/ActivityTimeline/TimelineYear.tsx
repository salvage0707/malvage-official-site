import { TimelineItem } from "./TimelineItem";
import type { Activity } from "./types";

interface TimelineYearProps {
  year: number;
  activities: Activity[];
}

export function TimelineYear({ year, activities }: TimelineYearProps) {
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
