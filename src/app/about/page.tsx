import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About Assetto Corsa Tools",
  description: `About ${SITE_CONFIG.name} — unofficial fan-made CSP & Pure FPS optimizer, crash troubleshooter, VR OpenXR setup, and wheelbase FFB reference for Assetto Corsa.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        About {SITE_CONFIG.name}
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Unofficial fan-made companion tool &amp; database for Assetto Corsa. Not affiliated with or endorsed by Kunos Simulazioni or 505 Games.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} helps sim racers and highway cruise players optimize Custom Shaders Patch (CSP) and Pure graphics settings, resolve Content Manager crashes, configure OpenXR VR pipelines, and look up clean Force Feedback (FFB) baselines for popular wheelbases.
      </p>
      <h2 className="pt-2 text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
        How We Verify Guides
      </h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Every FPS preset, crash checklist, VR runtime step, and FFB baseline is cross-checked against current Steam builds (Steam App {SITE_CONFIG.steamAppId}), Content Manager official documentation, and Overtake.gg community standards. Start with the{" "}
        <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          CSP &amp; Pure FPS Settings Generator
        </Link>{" "}
        or{" "}
        <Link href="/crash-troubleshooter" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          Content Manager Crash Troubleshooter
        </Link>
        .
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        View the official{" "}
        <a
          className="underline underline-offset-2"
          href={`https://store.steampowered.com/app/${SITE_CONFIG.steamAppId}/`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--ap-accent)" }}
        >
          Assetto Corsa Steam store page
        </a>
        . To report a CSP/Pure update or correction,{" "}
        <a className="underline underline-offset-2" href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--ap-accent)" }}>
          email us
        </a>{" "}
        with the page URL and details.
      </p>
    </div>
  );
}
