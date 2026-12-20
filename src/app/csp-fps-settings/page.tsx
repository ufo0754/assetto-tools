import Link from "next/link";
import { Sliders } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/csp-fps-settings", {
  title: "CSP & Video Settings FPS Optimization Guide",
  description:
    "Maximize Assetto Corsa FPS by tuning CSP Extra FX, Far Plane, Shadow Resolution, Reflections, Mirrors, and MSAA vs. FXAA without ruining visual clarity.",
});

const CSP_IMPACT_ROWS = [
  {
    setting: "CSP → Extra FX (SSLR / Local Reflections / AO)",
    impact: "Very High (15–35+ FPS)",
    recommended: "OFF (or disable SSLR + Local Reflections)",
    why: "Biggest single GPU drain in CSP; turning it off recovers massive framerate with minimal cockpit visual loss.",
  },
  {
    setting: "CSP → Graphics Adjustments → Far Plane",
    impact: "High (CPU + GPU)",
    recommended: "8,000–12,000 m (4,000–6,000 m VR)",
    why: "Default 30,000m renders distant map chunks and traffic draw calls far beyond visible sightlines.",
  },
  {
    setting: "Video → Shadow Resolution",
    impact: "Medium–High (VRAM + GPU)",
    recommended: "1024x1024 or 2048x2048",
    why: "4096x4096 shadows eat VRAM and tank 1% lows in multi-car grids and night lighting.",
  },
  {
    setting: "Video → Reflections Resolution & Rendering Frequency",
    impact: "Medium–High (CPU + GPU)",
    recommended: "512x512 · 2 faces/frame (or Static on 4–6GB VRAM)",
    why: "6 faces/frame re-renders the entire reflection cubemap every tick, crushing CPU overhead.",
  },
  {
    setting: "Video → Mirror Resolution",
    impact: "Medium (CPU + GPU)",
    recommended: "256x1024 or 512x1024",
    why: "Rearview mirrors render an extra viewport pass; high mirror res + Real Mirrors hurts dense servers.",
  },
  {
    setting: "Video → MSAA vs. FXAA",
    impact: "Medium (GPU)",
    recommended: "2x–4x MSAA + FXAA Off",
    why: "MSAA cleans jagged guardrails and powerlines sharply; FXAA blurs instrument clusters unless GPU-starved.",
  },
];

const CSP_FAQS: readonly FaqItem[] = [
  {
    q: "Should I disable Extra FX completely or just tweak sub-settings?",
    a: "If you are chasing 90–144 FPS, driving on No Hesi/Shutoko traffic servers, or playing in VR, disable Extra FX completely. On 16GB–24GB GPUs in single-player track mode, you can keep Extra FX on while turning off SSLR and high-cost Ambient Occlusion.",
  },
  {
    q: "Is 4x MSAA better than FXAA in Assetto Corsa?",
    a: "Yes. 4x MSAA (or 2x MSAA on 6–8GB GPUs) keeps distant brake markers, fences, and dashboard text crisp. Only enable FXAA if you must drop MSAA to Off on entry-level GPUs.",
  },
  {
    q: "How many reflection faces per frame should I use?",
    a: "Two faces per frame at 512x512 is the sweet spot for almost every rig. On 4–6GB VRAM GPUs or heavy VR setups, dropping to 1 face/frame or Static frees noticeable CPU and GPU headroom.",
  },
];

export default function CspFpsSettingsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <Sliders className="h-4 w-4" />
          <span>Custom Shaders Patch &amp; Content Manager Video Settings</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa CSP &amp; Video FPS Optimization Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Focus on the six settings that actually move the needle in Assetto Corsa. Want an automatic preset matched to your exact VRAM and CPU? Use our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Settings Generator
          </Link>{" "}
          or check our dedicated{" "}
          <Link href="/no-hesi-shutoko-fps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            No Hesi &amp; Shutoko FPS Fix
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Highest-Impact Settings Breakdown
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Setting Path</th>
                <th className="px-3.5 py-2.5 font-semibold">FPS Impact</th>
                <th className="px-3.5 py-2.5 font-semibold">Recommended Value</th>
                <th className="px-3.5 py-2.5 font-semibold">Why It Matters</th>
              </tr>
            </thead>
            <tbody>
              {CSP_IMPACT_ROWS.map((row) => (
                <tr key={row.setting} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {row.setting}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-accent)" }}>
                    {row.impact}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium" style={{ color: "var(--ap-gold)" }}>
                    {row.recommended}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-2xl border p-5" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Extra FX: Why It Costs 15–35+ FPS
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            CSP Extra FX enables deferred screen-space shaders—most notably Local Reflections (SSLR), Ambient Occlusion, and extra bounce lighting. Those passes scale with resolution and traffic headlights. Disabling Extra FX is the fastest way to lock 120–144 FPS on mid-range GPUs without dropping resolution or making tracks look flat.
          </p>
        </div>
        <div className="space-y-2 rounded-2xl border p-5" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Using CSP Render Stats to Spot Bottlenecks
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Open the in-game <strong>Render Stats</strong> app from the right-side toolbar. If <strong>CPU</strong> frame time is higher than <strong>GPU</strong>, lower Far Plane, Reflection faces/frame, and Mirror resolution. If <strong>GPU</strong> is higher, disable Extra FX, lower MSAA from 4x to 2x, and review your{" "}
            <Link href="/pure-pp-filters" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Pure PP filter &amp; cloud settings
            </Link>
            .
          </p>
        </div>
      </section>

      <GuideContext path="/csp-fps-settings" />
      <GuideFaq items={CSP_FAQS} />
    </div>
  );
}
