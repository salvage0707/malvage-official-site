import { TimelineYear } from "./TimelineYear";
import type { Activity } from "./types";

interface ActivityTimelineProps {
  activities: Activity[];
  limit?: number;
}

export function ActivityTimeline({ activities, limit }: ActivityTimelineProps) {
  const visibleActivities = limit ? activities.slice(0, limit) : activities;

  // 年ごとにグルーピング
  const groupedByYear = visibleActivities.reduce(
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
    <section id="activity" className="mt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-wide text-cyan-700 uppercase dark:text-cyan-300">
            Activity
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
            最新の発信と活動
          </h2>
        </div>
        <a
          href="https://zenn.dev/salvage0707"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-200"
        >
          すべての記事をZennで見る
        </a>
      </div>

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
