import { TimelineYear } from "./TimelineYear";
import type { Activity } from "./types";

interface ActivityTimelineProps {
  activities: Activity[];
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
    {} as Record<number, Activity[]>,
  );

  // 年を降順にソート
  const years = Object.keys(groupedByYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <section>
      <h2 className="text-xl font-bold mb-8">Activity</h2>

      <div className="relative">
        {/* Timeline vertical line */}
        <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border" />

        <div className="space-y-12">
          {years.map((year) => (
            <TimelineYear
              key={year}
              year={year}
              activities={groupedByYear[year]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
