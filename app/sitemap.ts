import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";

/**
 * A single-page site, so the sitemap has exactly one entry.
 *
 * `lastModified` is deliberately omitted: Cache Components blocks clock reads
 * during prerendering, and a fabricated or build-time-only timestamp would be
 * less accurate than simply leaving the field out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteUrl(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
