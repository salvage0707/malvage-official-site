import { createServerFn } from "@tanstack/react-start";
import type { Activity } from "#/components/home/ActivityTimeline";
import activitiesData from "#/data/activities.json";

const zennFeedUrl = "https://zenn.dev/salvage0707/feed";
const cacheTtlMs = 60 * 60 * 1000;
const manualActivities = activitiesData as Activity[];

let zennCache: { expiresAt: number; activities: Activity[] } | undefined;

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCharCode(Number.parseInt(code, 16)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function readTag(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

function parseZennFeed(xml: string): Activity[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, item]) => {
    const title = readTag(item, "title");
    const link = readTag(item, "link");
    const publishedAt = new Date(readTag(item, "pubDate"));

    if (!title || !link || Number.isNaN(publishedAt.getTime())) {
      return [];
    }

    const jstPublishedAt = new Date(publishedAt.getTime() + 9 * 60 * 60 * 1000);

    return [
      {
        id: `zenn-${link.split("/").pop()}`,
        year: jstPublishedAt.getUTCFullYear(),
        month: jstPublishedAt.getUTCMonth() + 1,
        day: jstPublishedAt.getUTCDate(),
        type: "article" as const,
        title,
        link,
      },
    ];
  });
}

async function fetchZennActivities() {
  if (zennCache && zennCache.expiresAt > Date.now()) {
    return zennCache.activities;
  }

  try {
    const response = await fetch(zennFeedUrl, {
      headers: {
        accept: "application/rss+xml, application/xml, text/xml",
        "user-agent": "malvage-official-site/1.0",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`Zenn feed request failed: ${response.status}`);
    }

    const activities = parseZennFeed(await response.text());
    zennCache = {
      expiresAt: Date.now() + cacheTtlMs,
      activities,
    };
    return activities;
  } catch (error) {
    if (zennCache) {
      return zennCache.activities;
    }
    throw error;
  }
}

function activityTime(activity: Activity) {
  return Date.UTC(activity.year, activity.month - 1, activity.day);
}

function sortActivities(activities: Activity[]) {
  return activities.toSorted((a, b) => activityTime(b) - activityTime(a));
}

function uniqueActivities(activities: Activity[]) {
  const seen = new Set<string>();
  return activities.filter((activity) => {
    const key = activity.link ?? activity.id;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export const getActivities = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const zennActivities = await fetchZennActivities();

      if (zennActivities.length === 0) {
        return sortActivities(manualActivities);
      }

      const zennLinks = new Set(
        zennActivities.map((activity) => activity.link).filter(Boolean),
      );
      const curatedActivities = manualActivities.filter(
        (activity) =>
          !(
            activity.type === "article" &&
            activity.link &&
            zennLinks.has(activity.link)
          ),
      );

      return uniqueActivities(
        sortActivities([...curatedActivities, ...zennActivities]),
      );
    } catch {
      return sortActivities(manualActivities);
    }
  },
);
