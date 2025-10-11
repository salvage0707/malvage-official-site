import { BookOpen, PenLine, Rocket } from "lucide-react";
import type { ActivityType } from "./types";

interface TimelineIconProps {
  type: ActivityType;
}

export function TimelineIcon({ type }: TimelineIconProps) {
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
