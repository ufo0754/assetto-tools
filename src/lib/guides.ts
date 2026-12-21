export const reviewedOn = "2026-12-21";

const OFFICIAL_SOURCES = [
  ["Steam Store (App 244210)", "https://store.steampowered.com/app/244210/"],
  ["Content Manager Official", "https://acstuff.club/app/"],
  ["Overtake.gg Community", "https://www.overtake.gg/"],
] as const;

export const guides = {
  "/": {
    label: "CSP & Pure FPS Settings Generator",
    answer:
      "Generate a tailored Assetto Corsa Content Manager, Custom Shaders Patch (CSP), and Pure graphics preset for your GPU VRAM, CPU tier, play mode (Track, No Hesi / Shutoko Traffic, or VR OpenXR), and target framerate.",
    sources: OFFICIAL_SOURCES,
  },
  "/crash-troubleshooter": {
    label: "Content Manager & CSP Crash Troubleshooter",
    answer:
      "Diagnose and fix the six most common Assetto Corsa Content Manager and CSP errors: Race Cancelled, Pure black sky, No Hesi missing car or checksum mismatches, VR OpenXR crashes, CSP version mismatches, and highway traffic micro-stutter.",
    sources: OFFICIAL_SOURCES,
  },
  "/csp-fps-settings": {
    label: "CSP & Video Settings FPS Guide",
    answer:
      "The biggest FPS gains in Assetto Corsa come from disabling or trimming CSP Extra FX (SSLR, Local Reflections, Ambient Occlusion), clamping Far Plane from 30,000m down to 8,000–12,000m, and setting Shadows to 1024–2048 and Reflections to 512x512.",
    sources: OFFICIAL_SOURCES,
  },
  "/no-hesi-shutoko-fps": {
    label: "No Hesi & Shutoko (SRP) FPS Fix",
    answer:
      "Dense online traffic servers like No Hesi and Shutoko Revival Project hammer single-thread CPU draw calls and VRAM. Lower Far Plane to 8,000–10,000m, turn off Extra FX, trim mirror resolution to 256x1024, reduce Pure rain and cloud density at night, and follow our clean install checklist (Ultimate Edition, CSP, Sol removal before Pure, SRP 0.9.3+, and No Hesi Discord verification).",
    sources: OFFICIAL_SOURCES,
  },
  "/vr-openxr-guide": {
    label: "VR OpenXR & OpenComposite Setup",
    answer:
      "Bypassing SteamVR with OpenComposite + VDXR (Virtual Desktop) or Oculus OpenXR plus OpenXR Toolkit fixed foveated rendering and a 4,000–6,000m CSP Far Plane recovers 20–40% headroom on Quest 3 and Reverb G2 headsets.",
    sources: OFFICIAL_SOURCES,
  },
  "/pure-pp-filters": {
    label: "Pure Config & PP Filters Guide",
    answer:
      "Pure replaces legacy Sol on modern CSP builds. Remove old Sol files before installing Pure, disable heavy external ReShade presets when GPU-bound, and dial down Pure volumetric clouds and rain particles for stable online frametimes.",
    sources: OFFICIAL_SOURCES,
  },
  "/ffb-wheel-presets": {
    label: "Wheelbase FFB Settings Reference",
    answer:
      "Gear-driven Logitech G29/G920/G923 wheels benefit from a WheelCheck LUT (or light CSP FFB Tweaks) to eliminate center deadzone, Thrustmaster T300RS runs best at 75–85% gain without LUT, and Moza R5/R9 or Fanatec CSL DD should run 100% wheelbase torque with 50–70% in-game gain and CSP Alternative/Extended FFB.",
    sources: OFFICIAL_SOURCES,
  },
  "/essential-mods": {
    label: "Essential Mods & Install Order",
    answer:
      "Install Assetto Corsa mods in a clean sequence: launch vanilla AC once, install Content Manager, add Custom Shaders Patch (Public or Preview for RainFX), uninstall legacy Sol if present, install Pure manually, and download verified tracks and cars from Overtake.gg.",
    sources: OFFICIAL_SOURCES,
  },
  "/csp-030-vs-ac-evo": {
    label: "CSP 0.3.0 vs 0.2.11 Stable & AC EVO Free Roam",
    answer:
      "CSP 0.3.0 preview builds add lighting and body deformation upgrades but can introduce VR FPS dips and AI fastlane quirks, making CSP 0.2.11 Stable the safer pick for No Hesi traffic and VR. Meanwhile, Assetto Corsa EVO's Eifel Free Roam offers strong native physics (apply our AC EVO 0.10 FPS & stutter fixes on 500-player servers), but original AC1 + CSP + Pure + SRP remains king for dense highway traffic and custom mods.",
    sources: [
      ["Steam News — AC EVO Early Access Launch", "https://store.steampowered.com/news/app/244210/view/626663487688409578"],
      ["Steam News — AC EVO Update 0.10 Free Roam", "https://store.steampowered.com/news/app/3058630/view/708916237065783446"],
      ["Steam News — AC EVO Update 0.10.2", "https://store.steampowered.com/news/app/3058630/view/435323919973482826"],
      ["Content Manager Official", "https://acstuff.club/app/"],
      ["Steam Store (App 244210)", "https://store.steampowered.com/app/244210/"],
    ] as const,
  },
} as const;
