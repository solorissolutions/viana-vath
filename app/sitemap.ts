import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vianavath.com";

  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/portfolio`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/press`, lastModified: new Date() },
    { url: `${base}/motion`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
  ];
}
