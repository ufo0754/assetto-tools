export const SITE_CONFIG = {
  name: "Assetto Corsa Tools",
  gameName: "Assetto Corsa",
  fullName: "Assetto Corsa Tools — CSP & Pure FPS Optimizer, VR OpenXR & FFB Guide",
  url: "https://www.assettocorsatools.com",
  description:
    "Optimize Assetto Corsa FPS with our interactive CSP & Pure settings generator, Content Manager crash troubleshooter, No Hesi & Shutoko traffic fixes, VR OpenXR guide, and wheelbase FFB presets.",
  email: "hello@assettocorsatools.com",
  themeKey: "ac_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "244210",
  indexNowKey: "f9a1c6e38d2b4705a3e8f1c96b4d2078",
  sisterSites: [
    { name: "Dirt Town DB", url: "https://www.dirttowndb.com" },
    { name: "Defilade DB", url: "https://www.defiladedb.com" },
    { name: "Ready or Not DB", url: "https://www.readyornotdb.com" },
    { name: "DataCenter Tycoon DB", url: "https://www.datacentertycoondb.com" },
    { name: "Abyssal Lapidary DB", url: "https://www.abyssallapidarydb.com" },
  ],
} as const;
