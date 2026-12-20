import Link from "next/link";
import { Glasses } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/vr-openxr-guide", {
  title: "Assetto Corsa VR OpenXR & OpenComposite Setup Guide",
  description:
    "Boost Assetto Corsa VR FPS on Quest 3 and Reverb G2 using OpenComposite, VDXR, OpenXR Toolkit fixed foveated rendering, and VR Far Plane tuning.",
});

const VR_PIPELINE_STEPS = [
  {
    title: "1. Set Content Manager Rendering Mode to OpenVR",
    body: "Open Content Manager → Settings → Assetto Corsa → Video and pick Rendering Mode: OpenVR. Even though we are targeting OpenXR, OpenComposite intercepts AC's OpenVR calls and translates them cleanly to OpenXR.",
  },
  {
    title: "2. Install OpenComposite (Per-Game DLL or Switcher)",
    body: "Use OpenComposite to bypass SteamVR's compositor overhead entirely. Dropping the OpenComposite openvr_api.dll into your root assettocorsa folder (after backing up the original) keeps other SteamVR games untouched.",
  },
  {
    title: "3. Select VDXR (Virtual Desktop) or Oculus OpenXR Runtime",
    body: "On Meta Quest 3, Virtual Desktop with VDXR selected as the OpenXR Runtime delivers the lowest latency and cleanest headroom. If using wired Quest Link, set Meta Quest Link as the active OpenXR runtime. On Reverb G2 / WMR headsets, use Windows Mixed Reality OpenXR.",
  },
  {
    title: "4. Configure OpenXR Toolkit Fixed Foveated Rendering (FFR)",
    body: "Enable Fixed Foveated Rendering (Preset: Quality or Performance) in OpenXR Toolkit to reduce pixel shading at the outer periphery of the lenses where your eyes aren't focused—typically recovering 15–25% GPU headroom with almost zero perceived blur in the center.",
  },
  {
    title: "5. Clamp CSP Far Plane to 4,000–6,000 m & Disable Extra FX",
    body: "VR renders two high-resolution views every frame. Drop CSP → Graphics Adjustments → Far Plane to 4,000–6,000 m, turn Extra FX OFF, cap Shadows to 1024–2048, Reflections to 512x512 (1–2 faces), and Mirror Resolution to 256x1024.",
  },
];

const VR_FAQS: readonly FaqItem[] = [
  {
    q: "Why is OpenComposite + VDXR so much faster than SteamVR in Assetto Corsa?",
    a: "SteamVR adds an extra compositor layer and VRAM allocation on top of Meta/WMR drivers. Translating OpenVR straight to OpenXR via OpenComposite + VDXR removes that overhead and unlocks OpenXR Toolkit features like Fixed Foveated Rendering.",
  },
  {
    q: "What Far Plane value should I use for Assetto Corsa VR?",
    a: "Set CSP → Graphics Adjustments → Far Plane to 4,000–5,000 m on mid-range CPUs or 5,500–6,000 m on high-end X3D chips. Leaving it at the 30,000 m default causes heavy VR reprojection on large maps like Shutoko.",
  },
  {
    q: "My headset shows a black screen or crashes on VR launch—what should I check?",
    a: "Verify Rendering Mode is set to OpenVR, confirm VDXR or Oculus is the active OpenXR runtime, and disable GPU overlays (GeForce Experience / RivaTuner). Walk through our Crash Troubleshooter for the full VR OpenXR checklist.",
  },
];

export default function VrOpenxrGuidePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Glasses className="h-4 w-4" />
          <span>Quest 3 · Reverb G2 · OpenComposite + VDXR + OpenXR Toolkit</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa VR OpenXR Setup &amp; FPS Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Ditch SteamVR overhead and lock smooth 72–90 Hz frametimes in VR. Generate a headset-tuned graphics preset with our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Generator
          </Link>{" "}
          (select VR Headset mode), or troubleshoot launch issues in the{" "}
          <Link href="/crash-troubleshooter" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crash Troubleshooter
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Step-by-Step OpenXR Pipeline
        </h2>
        <div className="space-y-3">
          {VR_PIPELINE_STEPS.map((item) => (
            <div
              key={item.title}
              className="space-y-1.5 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Quick Headset Baseline Comparison
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Headset</th>
                <th className="px-3.5 py-2.5 font-semibold">Recommended Runtime</th>
                <th className="px-3.5 py-2.5 font-semibold">Target Refresh</th>
                <th className="px-3.5 py-2.5 font-semibold">VR Far Plane &amp; MSAA</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>Meta Quest 3 (Wireless)</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>Virtual Desktop + VDXR + OpenComposite</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-gold)" }}>72 Hz or 90 Hz (ASW/SSW Off)</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>4,500–5,500 m · 2x–4x MSAA</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>Meta Quest 3 (Wired Link)</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>Oculus OpenXR + OpenComposite</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-gold)" }}>72 Hz or 90 Hz</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>4,500–5,500 m · 2x–4x MSAA</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>HP Reverb G2</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>WMR OpenXR + OpenComposite</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-gold)" }}>90 Hz (60 Hz fallback on 8GB GPU)</td>
                <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>4,000–5,000 m · 2x MSAA + FFR</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Also make sure your{" "}
          <Link href="/pure-pp-filters" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Pure Config &amp; PP filter
          </Link>{" "}
          uses 2D clouds and zero ReShade overlays so both VR eyes stay locked to native refresh.
        </p>
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          VR Stability Recommendation: Use CSP 0.2.11 Stable Over 0.3.0 Preview
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          CSP 0.3.0 preview builds can introduce VR FPS dips and reprojection spikes compared to{" "}
          <strong style={{ color: "var(--ap-text)" }}>CSP 0.2.11 Stable</strong>. When chasing locked 72–90 Hz OpenXR frametimes, stay on 0.2.11 Stable—see our{" "}
          <Link href="/csp-030-vs-ac-evo" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP 0.3.0 vs 0.2.11 Stable guide
          </Link>{" "}
          for exact Content Manager rollback instructions.
        </p>
      </section>

      <GuideContext path="/vr-openxr-guide" />
      <GuideFaq items={VR_FAQS} />
    </div>
  );
}
