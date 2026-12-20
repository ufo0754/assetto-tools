import Link from "next/link";
import { Wrench } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { CRASH_SYMPTOMS } from "@/lib/ac-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { CrashTroubleshooterClient } from "@/components/CrashTroubleshooterClient";

export const metadata = pageMetadata("/crash-troubleshooter", {
  title: "Content Manager & CSP Crash Troubleshooter",
  description:
    "Fix Assetto Corsa Race Cancelled errors, Pure black sky bugs, No Hesi missing car checksum mismatches, VR OpenXR launch crashes, and CSP version mismatches.",
});

const CRASH_FAQS: readonly FaqItem[] = [
  {
    q: "Why does Assetto Corsa say 'Race cancelled' immediately after loading?",
    a: "The top causes are a missing car/track dependency on a multiplayer server, an outdated or mismatched CSP version, a corrupted shader cache, or a broken config file inside Documents\\Assetto Corsa\\cfg. Test a vanilla Kunos car on Monza first to isolate whether the issue is base AC/CSP or a specific mod.",
  },
  {
    q: "How do I fix a completely black sky after installing Pure?",
    a: "Uninstall legacy Sol completely, extract Pure manually into your root assettocorsa directory (never drag-and-drop Pure into Content Manager), select Pure in CSP → Weather FX, and pick a Pure-compatible PP filter that matches your Gamma or LCS weather mode.",
  },
  {
    q: "Why do I get a checksum error on No Hesi or Shutoko Revival Project servers?",
    a: "Checksum errors mean your local car or track data differs from the server. Delete the old car folder in assettocorsa\\content\\cars before extracting the latest server car pack, and verify that you own the required official Kunos DLCs.",
  },
  {
    q: "Do I need CSP Preview to join servers with rain?",
    a: "Yes. Active RainFX rendering is included in CSP Preview builds (Patreon), not the free Public build. If you use free Public CSP, stick to dry weather presets to avoid script errors.",
  },
];

export default function CrashTroubleshooterPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Wrench className="h-4 w-4" />
          <span>Interactive Diagnostic Tool · Content Manager &amp; CSP</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Content Manager &amp; CSP Crash Troubleshooter
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Pick your exact error message or symptom below to walk through verified fixes for{" "}
          <Link href="/no-hesi-shutoko-fps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            No Hesi / Shutoko traffic servers
          </Link>
          ,{" "}
          <Link href="/pure-pp-filters" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Pure WeatherFX
          </Link>
          , and{" "}
          <Link href="/vr-openxr-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            VR OpenXR
          </Link>
          .
        </p>
      </section>

      <CrashTroubleshooterClient />

      {/* SSR Reference Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa Error Quick-Reference Matrix
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Symptom</th>
                <th className="px-3.5 py-2.5 font-semibold">Category</th>
                <th className="px-3.5 py-2.5 font-semibold">Primary Root Cause</th>
                <th className="px-3.5 py-2.5 font-semibold">First Action</th>
              </tr>
            </thead>
            <tbody>
              {CRASH_SYMPTOMS.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {item.title}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-gold)" }}>
                    {item.badge}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {item.rootCause}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {item.steps[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/crash-troubleshooter" />
      <GuideFaq items={CRASH_FAQS} />
    </div>
  );
}
