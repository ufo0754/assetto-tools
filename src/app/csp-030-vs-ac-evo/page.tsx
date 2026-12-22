import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/csp-030-vs-ac-evo", {
  title: "CSP 0.3.0 vs 0.2.11 Stable & Assetto Corsa EVO Free Roam vs AC1",
  description:
    "Compare CSP 0.3.0 Preview vs 0.2.11 Stable for VR and No Hesi stability, learn how to roll back CSP in Content Manager, and see how AC EVO Eifel Free Roam stacks up against AC1 + Shutoko.",
});

const CSP_COMPARISON_ROWS = [
  {
    area: "Lighting & Visuals",
    csp030: "Updated lighting engine, richer shader hooks, and improved body deformation/damage detail",
    csp0211: "Mature, predictable lighting pipeline paired cleanly with Pure LCS and Gamma filters",
  },
  {
    area: "VR OpenXR Frametimes",
    csp030: "Preview builds can introduce VR FPS dips and uneven frame pacing on Quest 3 / Reverb G2",
    csp0211: "Consistently higher and flatter 72–90 Hz frametimes with OpenComposite + VDXR",
  },
  {
    area: "No Hesi / Shutoko Traffic",
    csp030: "Occasional AI fastlane/physics quirks and server compatibility edge cases on preview builds",
    csp0211: "Battle-tested across major SRP and No Hesi traffic lobbies with minimal stutter",
  },
  {
    area: "Web / YouTube Integration",
    csp030: "Receives ongoing preview patches for in-car Android Auto / YouTube and web media playback",
    csp0211: "Stable baseline; minor web media features may lag behind bleeding-edge preview patches",
  },
  {
    area: "Best Use Case",
    csp030: "Solo testing, screenshots, and trying new deformation/lighting features before they lock",
    csp0211: "Daily driving on online highway traffic servers, league racing, and VR sessions",
  },
];

const ROLLBACK_STEPS = [
  {
    step: "1. Open Content Manager → Settings → Custom Shaders Patch",
    detail:
      "Launch Content Manager (from acstuff.club/app/), click Settings in the top-right corner, and select the Custom Shaders Patch tab on the left.",
  },
  {
    step: "2. Go to About & Updates",
    detail:
      "In the CSP sidebar, open About & Updates. You will see your currently installed build (for example, a 0.3.0 preview build) along with the full version list on the right.",
  },
  {
    step: "3. Select 0.2.11 (Stable / Recommended)",
    detail:
      "Scroll to version 0.2.11 in the list and click Install (or Downgrade). Content Manager cleanly replaces the active CSP binaries without deleting your cars, tracks, or Pure installation.",
  },
  {
    step: "4. Verify Weather FX & Re-test Your Lobby",
    detail:
      "Confirm Weather FX still points to Pure, verify Extra FX is disabled for dense traffic or VR, and re-join your Shutoko or VR session to check frametime consistency.",
  },
];

const EVO_VS_AC1_ROWS = [
  {
    dimension: "Open-World Map",
    acEvo: "Native Eifel open-world Free Roam built around the Nürburgring region",
    ac1Mods: "Shutoko Revival Project (SRP), LA Canyons, Pacific Coast, and thousands of community free-roam maps",
  },
  {
    dimension: "Physics & Force Feedback",
    acEvo: "Next-generation native Kunos tire/suspension physics and refined out-of-the-box FFB",
    ac1Mods: "Proven AC1 engine extended by CSP physics tweaks; quality varies by mod author",
  },
  {
    dimension: "AI Traffic & Highway Flow",
    acEvo: "Early Free Roam traffic still shows rough edges: rigid AI speed caps, junction clipping, and road polish work in progress",
    ac1Mods: "Mature high-density No Hesi / SRP server traffic with custom lane behavior and 100+ AI cars",
  },
  {
    dimension: "Modding Ecosystem",
    acEvo: "Early-stage official ecosystem; custom cars, maps, and server scripts are still maturing",
    ac1Mods: "Decade-deep library of cars, tracks, Pure weather, PP filters, and custom online server plugins",
  },
  {
    dimension: "Hardware & VR Readiness",
    acEvo: "Heavier modern rendering demands; optimization continues across early updates",
    ac1Mods: "Highly tunable via CSP Far Plane, Extra FX toggles, and OpenComposite + VDXR OpenXR",
  },
];

const EVO_FREE_ROAM_FIXES = [
  {
    step: "1. Set Nvidia App DLSS Override to \"Use game settings\"",
    detail:
      "Open the Nvidia App and change the DLSS override for Assetto Corsa EVO to \"Use game settings\". Forced driver-level overrides can trigger frame-pacing spikes and visual artifacts in Free Roam builds.",
  },
  {
    step: "2. Toggle In-Game DLSS / FSR Off & Back On",
    detail:
      "If you see dashboard ghosting, smeared gauges, or shimmering foliage after loading into a session, toggle in-game DLSS or FSR off and back on once to reset the upscaler history buffer.",
  },
  {
    step: "3. Lower Vegetation, Object Detail & Grass Density",
    detail:
      "On 500-player public Free Roam servers around the Eifel region, drop vegetation render distance, object detail, and grass density first to cut CPU draw-call load and eliminate heavy stutter.",
  },
];

const PAGE_FAQS: readonly FaqItem[] = [
  {
    q: "Should I upgrade to CSP 0.3.0 Preview or stay on CSP 0.2.11 Stable?",
    a: "Stay on CSP 0.2.11 Stable if your priority is locked VR frametimes or stutter-free No Hesi and Shutoko online traffic servers. Only test CSP 0.3.0 Preview if you specifically want to experiment with its updated lighting engine, body deformation improvements, or newest web/YouTube integration patches.",
  },
  {
    q: "Will rolling back from CSP 0.3.0 to 0.2.11 delete my Pure or No Hesi mods?",
    a: "No. Switching CSP versions inside Content Manager → Settings → Custom Shaders Patch → About & Updates only swaps the shader patch files. Your tracks, cars, Pure weather files, and controller presets stay intact.",
  },
  {
    q: "Does Assetto Corsa EVO Free Roam replace Assetto Corsa 1 + Shutoko / No Hesi?",
    a: "Not yet. AC EVO delivers impressive native Eifel open-world physics and FFB, but early Free Roam updates still have rough edges around road polish, junction clipping, rigid AI traffic speed caps, and an early modding ecosystem. Original AC1 + CSP + Pure + SRP remains the go-to platform for dense highway traffic and custom modded lobbies.",
  },
  {
    q: "Where can I read official Assetto Corsa EVO announcements and get Content Manager?",
    a: "Official Kunos announcements for Assetto Corsa and Assetto Corsa EVO are published on the Steam News Hubs (App 244210 for AC1 and App 3058630 for AC EVO, including the Early Access Launch, Update 0.10 Free Roam, and Update 0.10.2 patch notes), and Content Manager is distributed via its official site at acstuff.club/app/.",
  },
];

export default function Csp030VsAcEvoPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-gold)" }}
        >
          <GitCompareArrows className="h-4 w-4" />
          <span>2026 Version &amp; Platform Comparison · CSP 0.3.0 vs 0.2.11 · AC EVO vs AC1</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          CSP 0.3.0 vs 0.2.11 Stable &amp; AC EVO Free Roam vs AC1
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Two questions dominate Assetto Corsa setups right now: whether to run bleeding-edge{" "}
          <strong style={{ color: "var(--ap-text)" }}>CSP 0.3.0 Preview</strong> over{" "}
          <strong style={{ color: "var(--ap-text)" }}>CSP 0.2.11 Stable</strong>, and whether{" "}
          <strong style={{ color: "var(--ap-text)" }}>Assetto Corsa EVO&apos;s Eifel Free Roam</strong> replaces original AC1 + Shutoko / No Hesi. Here is the honest breakdown, plus how to roll back CSP safely in Content Manager. Need exact graphics toggles after picking a build? Use our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Pure FPS Generator
          </Link>
          .
        </p>
      </section>

      {/* Section 1: CSP 0.3.0 Preview vs 0.2.11 Stable */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          CSP 0.3.0 Preview vs CSP 0.2.11 Stable
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          CSP 0.3.0 preview releases push Assetto Corsa forward with an enhanced lighting engine, improved body deformation and damage response, and ongoing patches for in-car web and YouTube media playback. However, preview branches come with real trade-offs: VR headsets frequently see noticeable FPS dips, some tracks exhibit AI fastlane or physics quirks, and busy online traffic servers can stutter more than on the proven 0.2.11 release. For competitive{" "}
          <Link href="/no-hesi-shutoko-fps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            No Hesi &amp; Shutoko traffic servers
          </Link>{" "}
          and locked{" "}
          <Link href="/vr-openxr-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            VR OpenXR frametimes
          </Link>
          , <strong style={{ color: "var(--ap-text)" }}>CSP 0.2.11 Stable</strong> remains the recommended daily driver.
        </p>

        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Category</th>
                <th className="px-3.5 py-2.5 font-semibold">CSP 0.3.0 Preview</th>
                <th className="px-3.5 py-2.5 font-semibold">CSP 0.2.11 Stable (Recommended)</th>
              </tr>
            </thead>
            <tbody>
              {CSP_COMPARISON_ROWS.map((row) => (
                <tr key={row.area} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {row.area}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.csp030}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-gold)" }}>
                    {row.csp0211}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Rollback Guide */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          How to Roll Back to CSP 0.2.11 Stable in Content Manager
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          If you updated to a 0.3.0 preview build and noticed VR reprojection or highway micro-stutters, rolling back takes under a minute inside{" "}
          <a
            href="https://acstuff.club/app/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Content Manager (official site)
          </a>
          . Pair the rollback with our{" "}
          <Link href="/csp-fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            CSP &amp; Video FPS Settings Guide
          </Link>{" "}
          to reclaim maximum headroom.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {ROLLBACK_STEPS.map((item) => (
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

      {/* Section 3: AC EVO Free Roam vs AC1 + Shutoko / No Hesi */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Assetto Corsa EVO Free Roam (Eifel) vs Original AC1 + Shutoko / No Hesi
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Following Kunos Simulazioni&apos;s{" "}
          <a
            href="https://store.steampowered.com/news/app/244210/view/626663487688409578"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Assetto Corsa EVO Early Access Launch announcement
          </a>{" "}
          and subsequent Eifel rollout in{" "}
          <a
            href="https://store.steampowered.com/news/app/3058630/view/708916237065783446"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            AC EVO Update 0.10 (Free Roam)
          </a>{" "}
          and{" "}
          <a
            href="https://store.steampowered.com/news/app/3058630/view/435323919973482826"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Update 0.10.2
          </a>
          , EVO&apos;s Eifel open-world Free Roam brings impressive native driving physics, tire feel, and out-of-the-box FFB without needing dozens of manual patches. Still, early Free Roam updates have clear rough edges—ongoing road-surface polish, occasional junction clipping, rigid AI traffic speed caps, and a young modding ecosystem. Until EVO&apos;s traffic AI and mod tooling mature, original <strong style={{ color: "var(--ap-text)" }}>AC1 + CSP 0.2.11 + Pure + SRP</strong> remains the undisputed king for dense midnight highway weaving, custom car packs, and highly tuned VR performance.
        </p>

        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", borderBottom: "1px solid var(--ap-border)" }}>
                <th className="px-3.5 py-2.5 font-semibold">Dimension</th>
                <th className="px-3.5 py-2.5 font-semibold">Assetto Corsa EVO (Eifel Free Roam)</th>
                <th className="px-3.5 py-2.5 font-semibold">Original AC1 + CSP + Pure + SRP</th>
              </tr>
            </thead>
            <tbody>
              {EVO_VS_AC1_ROWS.map((row) => (
                <tr key={row.dimension} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    {row.dimension}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.acEvo}
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: "var(--ap-text)" }}>
                    {row.ac1Mods}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: AC EVO 0.10 Free Roam FPS & Stutter Fixes */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          AC EVO 0.10 Free Roam FPS &amp; Stutter Fixes
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          If you are testing Assetto Corsa EVO&apos;s Eifel open world on crowded public servers, apply these three quick tweaks before diving into deeper graphics settings:
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {EVO_FREE_ROAM_FIXES.map((item) => (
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
        <div
          className="rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <strong style={{ color: "var(--ap-text)" }}>Update 0.10 – 0.10.2 Content Snapshot:</strong>{" "}
          Eifel Free Roam launched with open-world cruising, sprint races, and time attacks plus new vehicles including the <strong>Ferrari Purosangue</strong>, <strong>Lamborghini Temerario</strong>, <strong>Mercedes-AMG A 45 S, G 63 &amp; GT 63</strong>, and <strong>Morgan Super 3</strong>. Follow-up updates 0.10.1 and 0.10.2 added official <strong>Free Roam Mega Servers</strong> supporting up to <strong>500 players</strong> with live world map feeds.
        </div>
      </section>

      <GuideContext path="/csp-030-vs-ac-evo" />
      <GuideFaq items={PAGE_FAQS} />
    </div>
  );
}
