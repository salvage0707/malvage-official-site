export type ActivityType = "project" | "article" | "news";

export interface Activity {
  id: string;
  year: number;
  month: number;
  day: number;
  type: ActivityType;
  title: string;
  description?: string;
  link?: string;
  tags?: Array<string>;
}
