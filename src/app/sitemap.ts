import type { MetadataRoute } from "next";
import { siteUrl } from "./_data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }];
}
