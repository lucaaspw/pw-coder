import type { MetadataRoute } from "next";
import { cases } from "@/data/cases";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...cases.map((c) => ({ url: `${site.url}/casos/${c.slug}` })),
  ];
}
