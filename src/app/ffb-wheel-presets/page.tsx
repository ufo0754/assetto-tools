import Link from "next/link";
import { Disc } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { WHEELBASE_PRESETS } from "@/lib/ac-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/ffb-wheel-presets", {
  title: "Assetto Corsa Wheelbase FFB Settings Reference",
  description:
    "Quick baseline Force Feedback (FFB) settings for Logitech G29/G920/G923 (with LUT), Thrustmaster T300RS, Moza R5/R9, and Fanatec CSL DD with CSP Alternative FFB.",
});

const FFB_FAQS: readonly FaqItem[] = [
  {
    q: "Do I still need a LUT file for Logitech G29 / G920 / G923 in Assetto Corsa?",
    a: "A WheelCheck + LUT Generator file (with Min Force set to 0%) remains the cleanest way to eliminate the G29/G920/G923 center deadzone. Alternatively, you can skip the LUT and use CSP FFB Tweaks Range Compression (110–125%) with 8–12% Min Force.",
  },
  {
    q: "Should I use a LUT file on a Direct Drive wheel like Moza R5/R9 or Fanatec CSL DD?",
    a: "No. Direct Drive motors already output linear torque. Run 100% torque in Moza Pit House or FanaLab, set in-game AC Gain to 50–70%, set Min Force to 0%, and enable CSP Alternative/Extended FFB.",
  },
  {
    q: "How do I check if my Force Feedback is clipping?",
    a: "Watch the default Pedals app's grey/red FFB bar (or install the FFB Clip app from Overtake.gg). If the bar turns red during normal cornering, lower per-car FFB gain using the numpad minus (-) key.",
  },
];

export default function FfbWheelPresetsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Disc className="h-4 w-4" />
          <span>Quick Baseline Lookup · Logitech · Thrustmaster · Moza · Fanatec</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa Wheelbase FFB Settings Reference
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Clean, no-clipping Force Feedback baselines for the most popular gear, belt, and Direct Drive wheelbases. Once your steering feels dialed in, optimize your frametimes with our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Generator
          </Link>{" "}
          and install the FFB Clip app via our{" "}
          <Link href="/essential-mods" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Essential Mods Guide
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Quick Wheelbase FFB Comparison Table
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Wheelbase</th>
                <th className="px-3.5 py-2.5 font-semibold">Drive / Torque</th>
                <th className="px-3.5 py-2.5 font-semibold">In-Game Gain</th>
                <th className="px-3.5 py-2.5 font-semibold">Min Force</th>
                <th className="px-3.5 py-2.5 font-semibold">LUT Needed?</th>
                <th className="px-3.5 py-2.5 font-semibold">Road / Kerb / Slip</th>
              </tr>
            </thead>
            <tbody>
              {WHEELBASE_PRESETS.map((row) => (
                <tr key={row.wheel} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {row.wheel}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.driveType} · {row.torque}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-accent)" }}>
                    {row.inGameGain}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.minForce}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-gold)" }}>
                    {row.lutNeeded}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.roadKerbSlip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {WHEELBASE_PRESETS.map((row) => (
          <div
            key={row.wheel}
            className="space-y-2 rounded-2xl border p-4"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>
                {row.wheel}
              </h3>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: "rgba(234, 179, 8, 0.16)", color: "var(--ap-gold)" }}
              >
                {row.torque}
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              <strong style={{ color: "var(--ap-text)" }}>Driver Software:</strong> {row.driverSoftware}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              <strong style={{ color: "var(--ap-text)" }}>CSP FFB Tweaks:</strong> {row.cspFfbNote}
            </p>
          </div>
        ))}
      </section>

      <GuideContext path="/ffb-wheel-presets" />
      <GuideFaq items={FFB_FAQS} />
    </div>
  );
}
