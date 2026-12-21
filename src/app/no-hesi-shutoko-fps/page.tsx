import Link from "next/link";
import { Zap } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/no-hesi-shutoko-fps", {
  title: "No Hesi & Shutoko Revival Project (SRP) FPS Fix",
  description:
    "Fix low FPS and highway micro-stutters on Assetto Corsa No Hesi and Shutoko Revival Project (SRP) traffic servers with Far Plane, Extra FX, and Pure night tuning.",
});

const TRAFFIC_CHECKLIST = [
  {
    step: "1. Clamp CSP Far Plane to 8,000–10,000 m",
    detail:
      "Go to Content Manager → Settings → Custom Shaders Patch → Graphics Adjustments → Far Plane. Dropping from the 30,000m default to 8,000–10,000m removes thousands of distant Tokyo skyscraper and highway draw calls that bottleneck single-thread CPU performance.",
  },
  {
    step: "2. Turn OFF CSP Extra FX Completely",
    detail:
      "Nighttime Shutoko lobbies stack dozens of AI traffic headlights and reflections. Local Reflections (SSLR) and Ambient Occlusion inside Extra FX cause severe frame-time spikes when weaving through dense packs.",
  },
  {
    step: "3. Cap Shadows (1024–2048) & Reflections (512x512, 1–2 faces)",
    detail:
      "High shadow maps and 6-face dynamic reflections flood 8GB VRAM cards in 30+ player lobbies. Use 1024x1024 or 2048x2048 shadows and 512x512 reflections at 1–2 faces/frame.",
  },
  {
    step: "4. Trim Mirror Resolution to 256x1024",
    detail:
      "Inside Video settings, drop Mirror Resolution to 256x1024 and turn off heavy Real Mirrors options in CSP → Smart Mirror so rearview rendering does not double-tax your CPU.",
  },
  {
    step: "5. Dial Down Pure Rain Particles & Volumetric Clouds",
    detail:
      "On wet night No Hesi servers, open Pure Config in-game, use lightweight 2D skydome clouds, lower rain spray/particle density, and disable any external ReShade preset.",
  },
  {
    step: "6. Cap Framerate Slightly Below Your Ceiling",
    detail:
      "A flat 90 FPS lock feels dramatically smoother than bouncing between 65 and 130 FPS. Cap FPS in Video settings so your CPU thread always has breathing room for traffic physics sync.",
  },
];

const CLEAN_INSTALL_CHECKLIST = [
  {
    step: "1. Assetto Corsa Ultimate Edition",
    detail:
      "Start with Assetto Corsa Ultimate Edition—all official Kunos DLCs are required to join most public No Hesi and Shutoko traffic servers without checksum or missing-car errors.",
  },
  {
    step: "2. Content Manager + Recommended CSP",
    detail:
      "Install Content Manager and drag the recommended Custom Shaders Patch (CSP) .zip archive directly into the CM window to install cleanly.",
  },
  {
    step: "3. Cleanly Uninstall Legacy Sol Before Pure",
    detail:
      "If legacy Sol is installed, completely uninstall Sol first before installing Pure so conflicting weather scripts do not trigger black skies or frame drops.",
  },
  {
    step: "4. Install Shutoko Revival Project (SRP 0.9.3+)",
    detail:
      "Drag the Shutoko Revival Project (SRP 0.9.3+) archive directly into Content Manager and click Install from the top-right menu.",
  },
  {
    step: "5. No Hesi Discord Verification & Missing Content",
    detail:
      "Join the No Hesi Discord (your Discord account must be at least 24 hours old for verification), then use CM's \"Install Missing Content\" prompt when joining servers from nohesi.gg/servers.",
  },
];

const TRAFFIC_FAQS: readonly FaqItem[] = [
  {
    q: "Why does my RTX 4070 / 4080 still drop below 60 FPS on No Hesi servers?",
    a: "Dense Shutoko traffic servers are primarily single-thread CPU draw-call bound, not just GPU bound. Lowering CSP Far Plane from 30,000m to 8,000–10,000m and reducing reflection faces/frame immediately relieves the CPU.",
  },
  {
    q: "Does lowering Far Plane to 8,000m cause noticeable pop-in on Shutoko?",
    a: "Barely. At highway speeds on C1, Wangan, and Bayshore routes, buildings and overpasses block sightlines well before 8,000m—especially at night or in rain.",
  },
  {
    q: "Why do I get disconnected or 'Race Cancelled' when joining a No Hesi server?",
    a: "Usually a missing official Kunos DLC, an outdated car pack version, or a CSP version mismatch. Follow our Crash Troubleshooter checklist to clean-install the latest server car pack.",
  },
];

export default function NoHesiShutokoFpsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Zap className="h-4 w-4" />
          <span>Online Traffic Server Optimization · SRP &amp; No Hesi</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          No Hesi &amp; Shutoko (SRP) FPS Fix &amp; Stutter Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Online Tokyo highway servers combine massive map geometry, 100+ AI traffic vehicles, night lighting, and modded car packs. Apply these six targeted fixes—or generate a custom preset on our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Generator
          </Link>
          . Getting checksum or join errors instead? See the{" "}
          <Link href="/crash-troubleshooter" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Content Manager Crash Troubleshooter
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          6-Step Highway Traffic FPS Checklist
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {TRAFFIC_CHECKLIST.map((item) => (
            <div
              key={item.step}
              className="space-y-1.5 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                {item.step}
              </h3>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          No Hesi &amp; Shutoko Clean Install Checklist
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Setting up a fresh traffic build or fixing persistent missing-car errors? Follow this exact sequence to avoid conflicts between legacy weather scripts, outdated maps, and server car packs.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {CLEAN_INSTALL_CHECKLIST.map((item) => (
            <div
              key={item.step}
              className="space-y-1.5 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                {item.step}
              </h3>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Night &amp; Rain Traffic Server Extra Tip
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Wet night servers stack RainFX droplets, headlight shadows, and reflections simultaneously. Pair this checklist with a lightweight filter from our{" "}
          <Link href="/pure-pp-filters" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Pure &amp; PP Filters Guide
          </Link>{" "}
          and double-check that your{" "}
          <Link href="/csp-fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP Video settings
          </Link>{" "}
          have Extra FX disabled.
        </p>
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          CSP Version Tip: Stick to CSP 0.2.11 Stable for Dense Traffic
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          If you recently updated to a CSP 0.3.0 preview build and noticed new AI traffic physics quirks or heavier highway stutter, rolling back to{" "}
          <strong style={{ color: "var(--ap-text)" }}>CSP 0.2.11 Stable</strong> in Content Manager restores consistent frame pacing. Read our full{" "}
          <Link href="/csp-030-vs-ac-evo" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP 0.3.0 vs 0.2.11 Stable &amp; AC EVO comparison
          </Link>{" "}
          for rollback steps.
        </p>
      </section>

      <GuideContext path="/no-hesi-shutoko-fps" />
      <GuideFaq items={TRAFFIC_FAQS} />
    </div>
  );
}
