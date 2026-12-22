import Link from "next/link";
import { Sun } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/pure-pp-filters", {
  title: "Pure Config, Weather FX & Performance PP Filters Guide",
  description:
    "Configure Pure WeatherFX on modern CSP, migrate cleanly from legacy Sol, disable heavy ReShade presets, and choose performance-friendly PP filters.",
});

const PURE_TIPS = [
  {
    title: "Pure Replaces Legacy Sol Completely",
    body: "Do not run Sol and Pure side by side. Run sol_uninstall.bat (or delete old Sol weather/python folders) before extracting Pure manually into your root assettocorsa directory.",
  },
  {
    title: "Match Your PP Filter to Pure Gamma vs. Pure LCS",
    body: "Modern Pure supports both Gamma and Linear Color Space (LCS). Always pair a Gamma PP filter with Pure Gamma and an LCS PP filter with Pure LCS—mismatched modes cause blown-out exposure or dark cockpits.",
  },
  {
    title: "2D Skydome Clouds vs. 3D Volumetric Clouds",
    body: "Pure's high-resolution 2D skydome clouds look photorealistic while costing a fraction of 3D volumetric cloud rendering. Switch to 2D clouds for VR, 8GB VRAM GPUs, and online No Hesi traffic servers.",
  },
  {
    title: "Disable External ReShade When GPU-Bound",
    body: "Heavy cinematic ReShade presets (RTGI, extra ambient occlusion, multi-pass bloom) easily steal 15–30 FPS and add input latency. Rely on a clean Pure PP filter instead for daily driving and racing.",
  },
];

const PURE_FAQS: readonly FaqItem[] = [
  {
    q: "Why shouldn't I drag-and-drop Pure into Content Manager?",
    a: "Pure's archive includes batch scripts and specific directory structures that Content Manager's automatic installer can misplace. Always extract Pure manually to the root assettocorsa folder following its bundled install instructions.",
  },
  {
    q: "What are the best performance-friendly PP filters for Pure?",
    a: "The built-in 'pure', 'pureLCS', and 'pureCandy' filters offer the cleanest baseline performance and zero script bloat. Third-party filters can look great for screenshots, but disable heavy glare/DOF passes when racing online.",
  },
  {
    q: "Why did my sky turn black after switching from Sol to Pure?",
    a: "Leftover Sol files, an outdated CSP build, or an incompatible Sol PP filter still selected in Video settings. Follow our Crash Troubleshooter's Black Sky checklist to fix it in two minutes.",
  },
];

export default function PurePpFiltersPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Sun className="h-4 w-4" />
          <span>Pure WeatherFX · LCS vs. Gamma · PP Filter Tuning</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Pure Config, Weather FX &amp; Performance PP Filters
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Get crisp lighting and realistic rain without tanking your 1% low frametimes. Combine these Pure settings with our{" "}
          <Link href="/csp-fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Video FPS Guide
          </Link>{" "}
          and{" "}
          <Link href="/essential-mods" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Essential Mods Install Order
          </Link>
          .
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {PURE_TIPS.map((tip) => (
          <div
            key={tip.title}
            className="space-y-2 rounded-2xl border p-5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              {tip.title}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {tip.body}
            </p>
          </div>
        ))}
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Rain &amp; Night Traffic Performance Checklist
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          When driving wet night sessions on{" "}
          <Link href="/no-hesi-shutoko-fps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            No Hesi or Shutoko servers
          </Link>
          , open the in-game <strong>Pure Config</strong> app, set clouds to 2D skydomes, lower rain spray particle density, and confirm that{" "}
          <Link href="/crash-troubleshooter" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP Preview
          </Link>{" "}
          is installed if you expect active windshield rain.
        </p>
      </section>

      {/* Pure vs Free Sol & Community PP Filters */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Pure vs. Free Sol &amp; Popular Community PP Filters
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Pure vs. Sol:</strong> Pure (paid via creator&apos;s Patreon) is the most advanced dynamic weather and lighting engine, while free legacy <strong>Sol</strong> can still deliver roughly 90–95% of crisp daytime visuals on mid-range setups if paired with tuned CSP settings. Never install both simultaneously.
        </p>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">PP Filter (Community Favorite)</th>
                <th className="px-3.5 py-2.5 font-semibold">Look &amp; Lighting Style</th>
                <th className="px-3.5 py-2.5 font-semibold">Performance Note</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "C13 Aegis", style: "Realistic neutral balancing & clean glare", note: "Widely praised for natural daytime and night highway lighting on Pure." },
                { name: "Exilitay / Exilitay Lite", style: "Balanced realism & clarity", note: "Lite variant is a top mid-range GPU pick for online traffic lobbies." },
                { name: "Improved Visuals Pure CS", style: "Crisp contrast & vivid sky tones", note: "Check Pure Gamma vs. LCS match to prevent blown-out highlights." },
                { name: "GarryReal", style: "Photorealistic cinematic grading", note: "Disable heavy Extra FX/DOF passes if chasing locked 60–75 FPS on No Hesi." },
              ].map((row) => (
                <tr key={row.name} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{row.name}</td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.style}</td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong>Mid-Range GPU / No Hesi Tip:</strong> Community benchmarks recommend setting Shadows to <code>1024×1024</code>, trimming Extra FX, and skipping external ReShade layers to protect stable 60–75 FPS without added input lag.
        </p>
      </section>

      <GuideContext path="/pure-pp-filters" />
      <GuideFaq items={PURE_FAQS} />
    </div>
  );
}
