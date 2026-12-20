import Link from "next/link";
import { ArrowRight, Gauge, Wrench } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";
import { REFERENCE_PRESETS } from "@/lib/ac-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { FpsGeneratorClient } from "@/components/FpsGeneratorClient";

export const metadata = pageMetadata("/", {
  title: SITE_CONFIG.fullName,
  description: SITE_CONFIG.description,
});

const HOME_FAQS: readonly FaqItem[] = [
  {
    q: "What single CSP setting gives the biggest FPS boost in Assetto Corsa?",
    a: "Disabling CSP Extra FX (or turning off Local Reflections, SSLR, and Ambient Occlusion inside Extra FX) is the largest instant GPU boost, commonly recovering 15–35+ FPS on flatscreen and even more headroom in VR.",
  },
  {
    q: "Why does lowering CSP Far Plane boost FPS on No Hesi and Shutoko servers?",
    a: "Assetto Corsa's default 30,000m Far Plane forces the engine to process distant highway geometry and traffic draw calls far beyond what you can see. Dropping Far Plane in CSP → Graphics Adjustments to 8,000–12,000m (or 4,000–6,000m in VR) frees massive CPU and GPU overhead.",
  },
  {
    q: "Should I use Pure or Sol with modern Custom Shaders Patch?",
    a: "Pure replaces legacy Sol on current CSP releases. Uninstall legacy Sol completely before installing Pure so old weather scripts and PP filters do not trigger black skies or launch crashes.",
  },
  {
    q: "Does this FPS generator work for Quest 3 and Reverb G2 VR setups?",
    a: "Yes. Select VR Headset (OpenXR) in the generator above to get VR-specific Far Plane values (4,000–6,000m), Shadow/Reflection caps, and the OpenComposite + VDXR + OpenXR Toolkit foveated rendering pipeline.",
  },
];

const QUICK_HUB = [
  {
    href: "/crash-troubleshooter",
    title: "Crash & Error Troubleshooter",
    desc: "Fix Race Cancelled, Pure black sky, No Hesi checksums, and OpenXR crashes.",
  },
  {
    href: "/csp-fps-settings",
    title: "CSP & Video FPS Guide",
    desc: "Deep dive on Extra FX, Far Plane, Shadows, Mirrors, and MSAA vs. FXAA.",
  },
  {
    href: "/no-hesi-shutoko-fps",
    title: "No Hesi & Shutoko FPS Fix",
    desc: "Eliminate highway traffic stutters and night rain frame drops.",
  },
  {
    href: "/vr-openxr-guide",
    title: "VR OpenXR & OpenComposite",
    desc: "Bypass SteamVR with VDXR + OpenXR Toolkit foveated rendering.",
  },
  {
    href: "/pure-pp-filters",
    title: "Pure Config & PP Filters",
    desc: "Pure LCS vs. Gamma, cloud/rain performance, and ReShade trade-offs.",
  },
  {
    href: "/ffb-wheel-presets",
    title: "Wheelbase FFB Presets",
    desc: "G29/G923 LUT, T300RS, Moza R5/R9, and Fanatec CSL DD baselines.",
  },
  {
    href: "/csp-030-vs-ac-evo",
    title: "CSP 0.3.0 vs 0.2.11 & AC EVO",
    desc: "Why 0.2.11 Stable wins for VR/No Hesi, rollback steps, and AC EVO Free Roam vs AC1.",
  },
];

export default function HomePage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_CONFIG.url}/#tool`,
    name: "Assetto Corsa CSP & Pure FPS Settings Generator",
    url: `${SITE_CONFIG.url}/`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(toolSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="space-y-4">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Gauge className="h-4 w-4" />
          <span>Content Manager · CSP · Pure · No Hesi &amp; VR OpenXR</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa CSP &amp; Pure FPS Optimizer
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Generate community-tested starting presets for Content Manager, Custom Shaders Patch (CSP), and Pure based on your GPU VRAM, CPU tier, and play mode (not hardware-specific benchmarks—actual FPS depends on your PP filter, track/mod density, and CSP version). Running into{" "}
          <Link href="/crash-troubleshooter" className="font-medium underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Race Cancelled or Pure black sky errors
          </Link>
          ? Jump straight to our interactive crash fixer.
        </p>

        {/* Quick Action Strip */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link
            href="/crash-troubleshooter"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ap-accent)" }}
          >
            <Wrench className="h-4 w-4" />
            Open Crash &amp; Error Troubleshooter
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/no-hesi-shutoko-fps"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-surface)",
              color: "var(--ap-text)",
            }}
          >
            No Hesi &amp; Shutoko FPS Fix
          </Link>
          <Link
            href="/vr-openxr-guide"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-surface)",
              color: "var(--ap-text)",
            }}
          >
            VR OpenXR Setup
          </Link>
        </div>
      </section>

      {/* Interactive FPS Generator */}
      <FpsGeneratorClient />

      {/* Quick Jump Hub */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa Optimization &amp; Setup Hub
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_HUB.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border p-4 transition hover:opacity-90"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                  {item.title}
                </h3>
                <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" style={{ color: "var(--ap-accent)" }} />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* SSR Plain-HTML Reference Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Community-Tested CSP &amp; Pure Starting Presets — Quick Reference Table
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Compare community-tested starting presets (not hardware-specific benchmarks; real FPS depends on PP filter, track/mod density, and CSP version) across budget 1080p rigs, mid-range No Hesi servers, and Quest 3 OpenXR VR. For full explanations of every toggle, see our{" "}
          <Link href="/csp-fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Video FPS Settings Guide
          </Link>{" "}
          and{" "}
          <Link href="/essential-mods" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Essential Mods Install Order
          </Link>
          .
        </p>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Profile</th>
                <th className="px-3.5 py-2.5 font-semibold">Target Hardware</th>
                <th className="px-3.5 py-2.5 font-semibold">Extra FX</th>
                <th className="px-3.5 py-2.5 font-semibold">Far Plane</th>
                <th className="px-3.5 py-2.5 font-semibold">Shadows</th>
                <th className="px-3.5 py-2.5 font-semibold">Reflections</th>
                <th className="px-3.5 py-2.5 font-semibold">MSAA</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE_PRESETS.map((row) => (
                <tr key={row.profile} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {row.profile}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.hardware}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-accent)" }}>
                    {row.extraFx}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-gold)" }}>
                    {row.farPlane}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.shadows}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.reflections}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.msaa}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/" />
      <GuideFaq items={HOME_FAQS} />
    </div>
  );
}
