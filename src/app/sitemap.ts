import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-23", changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/crash-troubleshooter`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/csp-fps-settings`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/no-hesi-shutoko-fps`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/vr-openxr-guide`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pure-pp-filters`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/ffb-wheel-presets`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/essential-mods`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/csp-030-vs-ac-evo`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
  ];
}
