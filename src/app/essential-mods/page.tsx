import Link from "next/link";
import { Layers } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { ESSENTIAL_MOD_ORDER } from "@/lib/ac-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/essential-mods", {
  title: "Essential Assetto Corsa Mods & Clean Install Order",
  description:
    "Clean 2026 install order for Assetto Corsa mods: Content Manager, Custom Shaders Patch (Public vs. Preview), removing legacy Sol, Pure, SRP, and Overtake.gg safety.",
});

const MOD_FAQS: readonly FaqItem[] = [
  {
    q: "In what exact order should I install Assetto Corsa mods on a fresh PC?",
    a: "1) Launch vanilla Assetto Corsa via Steam once, 2) Install Content Manager, 3) Install Custom Shaders Patch (Public or Preview for RainFX), 4) Remove legacy Sol if migrating, 5) Extract Pure manually into the root assettocorsa folder, and 6) Add Shutoko Revival Project (SRP) and verified Overtake.gg tracks/cars.",
  },
  {
    q: "Where is the safest place to download Assetto Corsa cars, tracks, and apps?",
    a: "Overtake.gg (formerly RaceDepartment) is the gold-standard community hub for verified tracks, cars, and utility apps like FFB Clip. For No Hesi and Shutoko Revival Project, always use their official Discord release channels.",
  },
  {
    q: "Do I need Assetto Corsa Ultimate Edition for online modded servers?",
    a: "Strongly recommended. Many popular servers—including Shutoko Revival Project and No Hesi—depend on official Kunos DLC cars (especially the Japanese Pack and Dream Packs) to pass server checksums.",
  },
];

export default function EssentialModsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Layers className="h-4 w-4" />
          <span>Clean Install Sequence · Content Manager · CSP · Pure · SRP</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Essential Assetto Corsa Mods &amp; Install Order
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Installing mods out of order—or leaving legacy Sol files behind—causes 90% of first-day crashes. Follow this clean 6-step sequence, then tune your framerate with our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Generator
          </Link>{" "}
          or troubleshoot issues in the{" "}
          <Link href="/crash-troubleshooter" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crash Troubleshooter
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          6-Step Clean Mod Install Order
        </h2>
        <div className="space-y-3">
          {ESSENTIAL_MOD_ORDER.map((step) => (
            <div
              key={step.order}
              className="space-y-2 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>
                  <span className="mr-2 font-bold" style={{ color: "var(--ap-accent)" }}>
                    #{step.order}
                  </span>
                  {step.name}
                </h3>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{ backgroundColor: "rgba(234, 179, 8, 0.16)", color: "var(--ap-gold)" }}
                >
                  {step.category} · {step.source}
                </span>
              </div>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>Why:</strong> {step.whyNeeded}
              </p>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>Install Tip:</strong> {step.installNote}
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
          Next Steps After Installation
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Once Pure and SRP are installed, dial in{" "}
          <Link href="/pure-pp-filters" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Pure Config &amp; PP filters
          </Link>
          , clamp Far Plane for{" "}
          <Link href="/no-hesi-shutoko-fps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            No Hesi / Shutoko traffic
          </Link>
          , and check your{" "}
          <Link href="/ffb-wheel-presets" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            wheelbase FFB baseline
          </Link>
          .
        </p>
      </section>

      <GuideContext path="/essential-mods" />
      <GuideFaq items={MOD_FAQS} />
    </div>
  );
}
